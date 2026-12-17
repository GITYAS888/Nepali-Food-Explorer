// Selects Google Places or OpenStreetMap based on env.
import { getGooglePlacesKey } from './config';
import { fetchRestaurantsFromGoogle } from './googlePlaces';
import { fetchRestaurantsFromOverpass } from './restaurants';
import { ApiError } from './http';
import type { Coordinates, Restaurant, RestaurantSource } from '../types';

export function restaurantSource(): RestaurantSource {
  return getGooglePlacesKey() ? 'google' : 'osm';
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new ApiError('timeout', 'The request took too long.'));
    }, ms);

    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}

export async function fetchNearbyRestaurants(
  origin: Coordinates,
  radiusKm: number
): Promise<Restaurant[]> {
  const source = restaurantSource();

  const request =
    source === 'google'
      ? fetchRestaurantsFromGoogle(origin, radiusKm)
      : fetchRestaurantsFromOverpass(origin, radiusKm);

  return withTimeout(request, 25000);
}