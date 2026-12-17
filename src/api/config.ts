export const WIKIPEDIA_API_URL =
  process.env.EXPO_PUBLIC_WIKIPEDIA_URL ||
  'https://en.wikipedia.org/w/api.php';

export const OVERPASS_API_URL =
  process.env.EXPO_PUBLIC_OVERPASS_URL ||
  'https://overpass-api.de/api/interpreter';

export const NOMINATIM_API_URL =
  process.env.EXPO_PUBLIC_NOMINATIM_URL ||
  'https://nominatim.openstreetmap.org/search';

export const GOOGLE_PLACES_URL =
  process.env.EXPO_PUBLIC_GOOGLE_PLACES_URL ||
  'https://places.googleapis.com/v1/places:searchText';

export function getGooglePlacesKey(): string | undefined {
  const key = process.env.EXPO_PUBLIC_GOOGLE_PLACES_API_KEY;
  return key && key.trim().length > 0 ? key.trim() : undefined;
}

export const USER_AGENT = 'NepaliCuisineExplorer/1.0 (Yashasvi neupane project)';