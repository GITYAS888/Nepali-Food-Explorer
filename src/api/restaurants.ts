import { OVERPASS_API_URL, USER_AGENT } from './config';
import { ApiError, buildUrl, getJson } from './http';
import { asNumber, asString, isRecord } from './guards';
import type { Coordinates, Restaurant } from '../types';
import { distanceKm } from '../utils/distance';
import { capitalize } from '../utils/text';

const OVERPASS_FALLBACKS = [
  OVERPASS_API_URL,
  'https://overpass.openstreetmap.fr/api/interpreter',
];

export function buildOverpassQuery(origin: Coordinates, radiusKm: number): string {
  const meters = Math.round(radiusKm * 1000);
  return (
    '[out:json][timeout:20];' +
    `nwr["amenity"~"^(restaurant|fast_food|cafe)$"]["cuisine"~"nepal",i]` +
    `(around:${meters},${origin.latitude},${origin.longitude});` +
    'out tags center 100;'
  );
}

export function buildOverpassUrl(origin: Coordinates, radiusKm: number): string {
  return buildUrl(OVERPASS_API_URL, {
    data: buildOverpassQuery(origin, radiusKm),
  });
}

export function parseRestaurants(
  json: unknown,
  origin: Coordinates,
  radiusKm?: number
): Restaurant[] {
  if (!isRecord(json)) {
    throw new ApiError('parse', 'The restaurant data could not be read.');
  }

  const remark = asString(json.remark);
  if (remark?.toLowerCase().includes('timed out')) {
    throw new ApiError('parse', 'The restaurant search is too busy. Please try again.');
  }

  if (!Array.isArray(json.elements)) {
    throw new ApiError('parse', 'The restaurant data could not be read.');
  }

  return json.elements
    .map((element): Restaurant | null => {
      if (!isRecord(element)) return null;

      const latitude =
        asNumber(element.lat) ??
        (isRecord(element.center) ? asNumber(element.center.lat) : undefined);
      const longitude =
        asNumber(element.lon) ??
        (isRecord(element.center) ? asNumber(element.center.lon) : undefined);
      if (latitude === undefined || longitude === undefined) return null;

      const tags = isRecord(element.tags) ? element.tags : {};
      const name = asString(tags.name);
      if (!name) return null;

      const addressParts = [
        [asString(tags['addr:housenumber']), asString(tags['addr:street'])]
          .filter(Boolean)
          .join(' '),
        asString(tags['addr:city']),
      ].filter(Boolean);
      const address = addressParts.join(', ') || 'Address not listed';

      const cuisine = asString(tags.cuisine)
        ?.split(';')
        .map((part) => capitalize(part.trim()))
        .filter(Boolean)
        .join(' · ');

      const distance = distanceKm(origin, { latitude, longitude });
      if (radiusKm !== undefined && distance > radiusKm) return null;

      const elementType = asString(element.type);
      const elementId = asNumber(element.id);
      if (!elementType || elementId === undefined) return null;

      return {
        id: `${elementType}/${elementId}`,
        name,
        address,
        cuisine,
        openingHours: asString(tags.opening_hours),
        phone: asString(tags.phone),
        website: asString(tags.website),
        distanceKm: distance,
        coordinates: { latitude, longitude },
      };
    })
    .filter((restaurant): restaurant is Restaurant => restaurant !== null)
    .sort((a, b) => a.distanceKm - b.distanceKm);
}

export async function fetchRestaurantsFromOverpass(
  origin: Coordinates,
  radiusKm: number
): Promise<Restaurant[]> {
  const query = buildOverpassQuery(origin, radiusKm);
  let lastError: unknown;

  for (const base of OVERPASS_FALLBACKS) {
    try {
      const url = buildUrl(base, { data: query });
      const json = await getJson(url, {
        headers: { 'User-Agent': USER_AGENT },
        timeoutMs: 8000,
      });
      return parseRestaurants(json, origin, radiusKm);
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError;
}