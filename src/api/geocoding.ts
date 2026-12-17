import { NOMINATIM_API_URL, USER_AGENT } from './config';
import { buildUrl, getJson, ApiError } from './http';
import { asString, isRecord } from './guards';
import type { Coordinates } from '../types';

export type GeocodedPlace = Coordinates & { label: string };

export function parseGeocode(json: unknown): GeocodedPlace | null {
  if (!Array.isArray(json)) {
    throw new ApiError('parse', 'The place information could not be read.');
  }
  if (json.length === 0) return null;

  const first = json[0];
  if (!isRecord(first)) {
    throw new ApiError('parse', 'The place information could not be read.');
  }

  const latitude = Number(first.lat);
  const longitude = Number(first.lon);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;

  const label = asString(first.display_name)?.split(',')[0]?.trim();
  if (!label) return null;
  return { latitude, longitude, label };
}

export async function geocodePlace(query: string): Promise<GeocodedPlace | null> {
  const url = buildUrl(NOMINATIM_API_URL, {
    q: query,
    format: 'json',
    limit: 1,
  });

  const json = await getJson(url, {
    headers: { 'User-Agent': USER_AGENT },
    timeoutMs: 10000,
  });
  return parseGeocode(json);
}