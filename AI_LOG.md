# AI log

## Overall use of AI

I designed the app, chose the dishes and categories, wrote the recipes and ran all manual testing on my iPhone using Expo Go.

I used AI coding tools as a helper during development, especially for:

- fixing TypeScript errors and mismatched types,
- debugging the Nearby restaurants / location feature (Overpass timeouts, HTTP 502, non-JSON responses),
- writing some React Native code that I could not write confidently from my web development background alone,
- drafting parts of the README and this log.

I reviewed the code, accepted what made sense, changed what did not fit, and verified the final behaviour on a real device. No API keys or personal data are in the code or in this log.

## Representative examples

### 1. Choosing the APIs

I wanted free services with no API key so the assessor could run the app without paying. I chose Wikipedia for dish details, OpenStreetMap Overpass for restaurants, and Nominatim for converting a typed city into coordinates.

I checked the services with curl from my Ubuntu terminal. Overpass sometimes returned 502 "at capacity", so I added a fallback to overpass.openstreetmap.fr.

Accepted: the API design and query structure.
Rejected: Photon and Nominatim for restaurant search, because they returned random or very limited results. They are only used for place lookup where appropriate.

### 2. Fixing the Nearby location feature

The Nearby search kept failing with "Something went wrong", then "not valid JSON", then timeouts.

How I debugged it:

- added temporary console.log for coordinates, request URL, HTTP status and result counts,
- checked that GPS permission and Nominatim geocoding worked,
- saw HTTP status: 502 from overpass-api.de and an HTML page from kumi.systems,
- tested overpass.openstreetmap.fr and it returned JSON with 6 Tampere restaurants.

What I changed: added the French mirror as fallback, made http.ts read the response as text before JSON parsing, and showed a clear "service busy" message with Retry instead of "not valid JSON".

How I verified: logs showed Overpass raw elements = 6 and Nearby: results = 6, and the screen displayed the 6 restaurants for both city search and GPS.

### 3. Local dish images and layout

I had 10 downloaded images with different sizes and formats. They were showing zoomed or cropped.

Tried and rejected: resizeMode="cover" made portrait images crop badly.

Accepted: imageUrl: number | string, require('../../assets/...') in the dish data, and resizeMode="contain" with an adjusted photo height in the detail screen. I tested each dish on the phone and adjusted until Dhindo and the others looked correct.

### 4. Types and recipes

The project had many TypeScript errors after I changed the dish list and recipe structure.

I used AI to help add dishId and keywords consistently, fix DishDetails and openNow types, and update the recipe data for all 10 dishes.

I checked every dish detail screen on the phone to confirm the recipe section appeared instead of the "coming soon" message.

### 5. English/Finnish language switch and cloche category explorer

I wanted Finnish users to be able to read recipes and UI labels, and a more interesting way to pick categories than a row of chips.

### 6. Spinning cloche category table (idea and learning)

I wanted a more playful way to choose categories than the chips, so I came up with the idea of a cloche lid opening and a round brass table with bowls on the rim; the table spins and the bowl under the red marker becomes the chosen category. The idea was mine, not something I asked AI to invent.

I used AI to help implement the gesture and animation logic in React Native, especially:

- rotating the table from finger angle with `PanResponder`,
- snapping to the nearest bowl and selecting it,
- keeping bowl labels upright while the table spins,
- hiding the cloche plate when open,
- making the dish cards drop in with `Animated`,
- preventing the outer ScrollView from stealing the spin gesture.

Tried and rejected: `react-native-reanimated` + gesture-handler version caused Expo Go compatibility and timing issues; a vertical category list was simpler but less fun. The final version uses only React Native `Animated` and `PanResponder`, so it works reliably in Expo Go.

How I verified: opened the cloche, spun the table with a finger inside the brass plate (page did not scroll), released and saw it snap to a bowl; tapped bowls and centre; checked labels stayed upright; selected a category and saw the dish cards drop in; switched EN/FI and saw hint text change.

What was added:

- `src/i18n/LanguageContext.tsx` with `language: 'en' | 'fi'`
- `src/i18n/strings.ts` with English and Finnish UI labels
- `src/data/dishDescriptionsFi.ts` with Finnish dish descriptions
- `src/data/recipesFi.ts` with Finnish ingredients and steps
- `src/components/LanguageSwitch.tsx` shown on Home and ScreenHeader
- `src/components/ClocheExplorer.tsx` — a simple cloche-shaped toggle that opens a vertical list of categories

What was tried and rejected: an animated cloche lid with steam and a horizontal snapping carousel were attempted first, but they did not work reliably inside a FlatList header and were replaced with a simple non-animated component.

How I verified: switched EN/FI on the phone, checked Home labels, dish description, recipe ingredients/steps and Nearby labels; opened the cloche, selected a category, and confirmed the list filtered; tapped the cloche again to close.

## What was verified

| Check | Result |
| --- | --- |
| npm run typecheck | 0 errors (final state) |
| iPhone + Expo Go | Main flows, recipes, GPS location, city search, permission denial, error/Retry all tested manually |
| Overpass live query from Ubuntu terminal | Returned 6 Tampere restaurants (HTTP 200) |
| Overpass from phone | Works with overpass.openstreetmap.fr fallback; overpass-api.de sometimes 502 |
| Automated tests | Some older tests are outdated; manual testing was used for final verification |
| Spinning cloche | Tested spin, snap, tap bowl, centre All, labels upright, no page scroll during spin, dish drop-in on iPhone |

## What I learned

- A public API can be available from a PC and fail from a phone on the same network, or fail intermittently due to server capacity.
- Always check the HTTP status and response body before assuming JSON.
- React Native image sizing needs testing with real mixed-size images, not just one sample.
- Clear error states with Retry make debugging and user experience much better.
-Components inside a FlatList header can remount and lose state; moving complex UI outside the header or simplifying it is more reliable.
- Localization is more than a dictionary: dish names, descriptions and recipes all need handling.