import { Platform } from 'react-native';

import type { Coordinates } from '../types';

/**
 * A link that opens the place in the phone's own maps app:
 *  - iPhone: Apple Maps (the "geo:" link does not exist on iOS)
 *  - Android: "geo:" opens whichever maps app the user prefers
 * `os` is a parameter only so tests can try both platforms.
 */
export function buildMapsUrl(name: string, { latitude, longitude }: Coordinates, os: string = Platform.OS): string {
  const label = encodeURIComponent(name);
  if (os === 'ios') {
    return `http://maps.apple.com/?ll=${latitude},${longitude}&q=${label}`;
  }
  return `geo:${latitude},${longitude}?q=${latitude},${longitude}(${label})`;
}
