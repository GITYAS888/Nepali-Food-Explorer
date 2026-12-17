import { GOOGLE_PLACES_URL, getGooglePlacesKey } from './config';
import { asNumber, asString, isRecord } from './guards';
import { ApiError, postJson } from './http';
import type { Coordinates, Restaurant } from '../types';
import { distanceKm } from '../utils/distance';

export const GOOGLE_FIELD_MASK = [
  'places.id',
  'places.displayName',
  'places.formattedAddress',
  'places.location',
  'places.rating',
  'places.userRatingCount',
  'places.currentOpeningHours',
  'places.nationalPhoneNumber',
  'places.websiteUri',
].join(',');

const MAX_RADIUS_METERS = 50000;

export function buildGoogleRequestBody(origin: Coordinates, radiusKm: number) {
  return {
    textQuery: 'Nepalese restaurant',
    maxResultCount: 20,
    locationBias: {
      circle: {
        center: { latitude: origin.latitude, longitude: origin.longitude },
        radius: Math.min(Math.round(radiusKm * 1000), MAX_RADIUS_METERS),
      },
    },
  };
}

export function parseGooglePlaces(json: unknown, origin: Coordinates, radiusKm: number): Restaurant[] {
  if (!isRecord(json)) {
    throw new ApiError('parse', 'The restaurant data could not be read.');
  }
  if (isRecord(json.error)) {
    throw new ApiError('http', 'Google Places reported a problem.', asNumber(json.error.code));
  }

  const places = Array.isArray(json.places) ? json.places : [];
  const restaurants: Restaurant[] = [];

  for (const place of places) {
    if (!isRecord(place)) continue;
    const name = isRecord(place.displayName) ? asString(place.displayName.text) : undefined;
    const location = isRecord(place.location) ? place.location : undefined;
    const latitude = asNumber(location?.latitude);
    const longitude = asNumber(location?.longitude);
    if (!name || latitude === undefined || longitude === undefined) continue;

    const coordinates = { latitude, longitude };
    const distance = distanceKm(origin, coordinates);
    if (distance > radiusKm) continue;

    restaurants.push({
      id: `google/${asString(place.id) ?? name}`,
      name,
      address: asString(place.formattedAddress) ?? 'Address not listed',
      rating: asNumber(place.rating),
      reviewCount: asNumber(place.userRatingCount),
      openNow:
        isRecord(place.currentOpeningHours) && typeof place.currentOpeningHours.openNow === 'boolean'
          ? place.currentOpeningHours.openNow
          : undefined,
      phone: asString(place.nationalPhoneNumber),
      website: asString(place.websiteUri),
      coordinates,
      distanceKm: distance,
    });
  }

  return restaurants.sort((a, b) => a.distanceKm - b.distanceKm);
}

export async function fetchRestaurantsFromGoogle(origin: Coordinates, radiusKm: number): Promise<Restaurant[]> {
  const json = await postJson(GOOGLE_PLACES_URL, buildGoogleRequestBody(origin, radiusKm), {
    headers: {
      'X-Goog-Api-Key': getGooglePlacesKey() ?? '',
      'X-Goog-FieldMask': GOOGLE_FIELD_MASK,
    },
  });
  return parseGooglePlaces(json, origin, radiusKm);
}