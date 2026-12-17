import { USER_AGENT, WIKIPEDIA_API_URL } from './config';
import { asString, isRecord } from './guards';
import { ApiError, buildUrl, getJson } from './http';
import type { Dish, DishDetails } from '../types';
import { capitalize } from '../utils/text';
import { DISHES } from '../data/dishes';

const headers = { 'User-Agent': USER_AGENT };

function titleKey(title: string): string {
  return title.replace(/_/g, ' ').trim().toLowerCase();
}

export function buildDishListUrl(): string {
  return buildUrl(WIKIPEDIA_API_URL, {
    action: 'query',
    format: 'json',
    formatversion: 2,
    redirects: 1,
    titles: DISHES.map((dish) => dish.name).join('|'),
    prop: 'pageimages|pageterms',
    piprop: 'thumbnail',
    pithumbsize: 500,
    wbptterms: 'description',
  });
}

export function parseDishList(json: unknown): Dish[] {
  if (!isRecord(json)) {
    throw new ApiError('parse', 'The dish information could not be read.');
  }

  if (isRecord(json.error)) {
    throw new ApiError('parse', 'Wikipedia reported a problem. Please try again.');
  }

  const pages =
    isRecord(json.query) && Array.isArray(json.query.pages)
      ? json.query.pages
      : [];

  const wikipediaPages = new Map<string, Record<string, unknown>>();

  for (const page of pages) {
    if (!isRecord(page)) continue;

    const title = asString(page.title);
    if (!title) continue;

    wikipediaPages.set(titleKey(title), page);
  }

  return DISHES.map((catalogueDish) => {
    const page = wikipediaPages.get(titleKey(catalogueDish.name));

    const terms =
      page && isRecord(page.terms) && Array.isArray(page.terms.description)
        ? page.terms.description
        : [];

    const description =
      catalogueDish.description ??
      asString(terms[0]) ??
      (page ? asString(page.description) : undefined) ??
      '';

    return {
      id: catalogueDish.id,
      name: catalogueDish.name,
      category: catalogueDish.category,
      description: catalogueDish.description ?? capitalize(description),
      imageUrl: catalogueDish.imageUrl,
    };
  });
}

export async function fetchDishes(): Promise<Dish[]> {
  const localDishes: Dish[] = DISHES.map((dish) => ({
    id: dish.id,
    name: dish.name,
    category: dish.category,
    description: '',
    imageUrl: dish.imageUrl,
  }));

  try {
    const json = await getJson(buildDishListUrl(), { headers });
    return parseDishList(json);
  } catch {
    return localDishes;
  }
}

export function buildDishDetailsUrl(title: string): string {
  return buildUrl(WIKIPEDIA_API_URL, {
    action: 'query',
    format: 'json',
    formatversion: 2,
    redirects: 1,
    titles: title,
    prop: 'extracts|pageimages|info',
    exintro: 1,
    explaintext: 1,
    inprop: 'url',
    piprop: 'thumbnail',
    pithumbsize: 900,
  });
}

export function parseDishDetails(json: unknown, requestedTitle: string): DishDetails {
  const pages =
    isRecord(json) && isRecord(json.query) && Array.isArray(json.query.pages)
      ? json.query.pages
      : [];

  const page = pages.find(isRecord);

  if (!page || page.missing === true) {
    throw new ApiError('parse', 'This dish could not be found on Wikipedia.');
  }

  const title = asString(page.title) ?? requestedTitle;
  const thumbnail = isRecord(page.thumbnail)
    ? asString(page.thumbnail.source)
    : undefined;

  return {
    title,
    summary: (asString(page.extract) ?? '').trim(),
    imageUrl: thumbnail,
    pageUrl:
      asString(page.fullurl) ??
      `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`,
  };
}

export async function fetchDishDetails(title: string): Promise<DishDetails> {
  const json = await getJson(buildDishDetailsUrl(title), { headers });
  return parseDishDetails(json, title);
}