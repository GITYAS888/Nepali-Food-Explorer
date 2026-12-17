import { useCallback, useRef, useState } from 'react';
import * as Location from 'expo-location';
import { describeError } from '../api/http';
import { fetchNearbyRestaurants } from '../api/nearby';
import { geocodePlace } from '../api/geocoding';
import { useLanguage } from '../i18n/LanguageContext';
import { strings } from '../i18n/strings';
import type { Coordinates, Restaurant } from '../types';

type State =
  | { phase: 'idle' }
  | { phase: 'locating' }
  | { phase: 'loading' }
  | { phase: 'success'; restaurants: Restaurant[]; locationName?: string }
  | { phase: 'error'; message: string; canRetry: boolean }
  | { phase: 'denied'; message: string };

export function useNearbyRestaurants() {
  const { language } = useLanguage();
  const s = strings[language].nearby;

  const [state, setState] = useState<State>({ phase: 'idle' });
  const [radiusKm, setRadiusKm] = useState(10);
  const lastSearch = useRef<
    | { type: 'gps'; coords: Coordinates }
    | { type: 'place'; place: string }
    | null
  >(null);

  const resolveRestaurants = useCallback(
    async (origin: Coordinates, label?: string): Promise<State> => {
      try {
        const restaurants = await fetchNearbyRestaurants(origin, radiusKm);
        return { phase: 'success', restaurants, locationName: label };
      } catch (error) {
        return {
          phase: 'error',
          message: describeError(error),
          canRetry: true,
        };
      }
    },
    [radiusKm]
  );

  const searchByGps = useCallback(async () => {
    setState({ phase: 'locating' });
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setState({
          phase: 'denied',
          message: s.deniedMessage,
        });
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const coords: Coordinates = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };
      lastSearch.current = { type: 'gps', coords };
      setState({ phase: 'loading' });

      const nextState = await resolveRestaurants(coords, s.yourLocation);
      setState(nextState);
    } catch (error) {
      setState({
        phase: 'error',
        message: describeError(error),
        canRetry: true,
      });
    }
  }, [resolveRestaurants, s.deniedMessage, s.yourLocation]);

  const searchByPlace = useCallback(
    async (place: string) => {
      setState({ phase: 'loading' });
      try {
        const geocoded = await geocodePlace(place);

        if (!geocoded) {
          setState({
            phase: 'error',
            message: s.unknownPlace(place),
            canRetry: false,
          });
          return;
        }

        lastSearch.current = { type: 'place', place: geocoded.label };
        const nextState = await resolveRestaurants(geocoded, geocoded.label);
        setState(nextState);
      } catch (error) {
        setState({
          phase: 'error',
          message: describeError(error),
          canRetry: true,
        });
      }
    },
    [resolveRestaurants, s.unknownPlace]
  );

  const retry = useCallback(async () => {
    const last = lastSearch.current;
    if (!last) return;
    if (last.type === 'gps') {
      await searchByGps();
    } else {
      await searchByPlace(last.place);
    }
  }, [searchByGps, searchByPlace]);

  return {
    state,
    radiusKm,
    setRadiusKm,
    searchByGps,
    searchByPlace,
    retry,
  };
}