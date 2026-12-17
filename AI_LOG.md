# AI log

## Overall use of AI

Tools and models: Lovable, and Claude Sonnet (free plan).

AI tools were used to write about 60–70% of the code. I did not simply copy and paste it: I decided how the app should look and work, and asked AI for help when I could not solve something on my own. I designed the app, chose the dishes and categories, and ran the manual tests. The recipes are based on recipes I found online; I pasted them to Claude, which rewrote them into the app's format.

I used AI coding tools especially for:

- fixing TypeScript errors and mismatched types,
- debugging the Nearby restaurants / location feature (Overpass timeouts, HTTP 502, non-JSON responses),
- writing some React Native code that I could not write confidently from my web development background alone,
- drafting parts of the README and this log.

I reviewed the code, accepted what made sense, changed what did not fit, and verified the behaviour on a real device. No API keys or personal data are in the code or in this log.

## Representative examples

The prompts are short summaries, not exact quotes.

### 1. Choosing the APIs

**Prompt:** "Find free APIs without keys for dish details and Nepali restaurants."

I wanted free services so the assessor could run the app without paying. I chose Wikipedia for dish details, OpenStreetMap Overpass for restaurants, and Nominatim for converting a typed city into coordinates. I checked the services with curl from my Ubuntu terminal.

Accepted: the API design and query structure.
Rejected: Photon and Nominatim for restaurant search, because they returned random or very limited results. Nominatim is used only for place lookup.

### 2. Fixing the Nearby location feature

**Prompt:** "Nearby search fails with errors and timeouts. Help me debug it."

The search failed with "Something went wrong", then "not valid JSON", then timeouts. I added temporary console logs, checked GPS permission and geocoding, and saw HTTP 502 from overpass-api.de. I also tested the kumi.systems server, which returned an HTML page, so it is not used in the app. overpass.openstreetmap.fr returned JSON with 6 Tampere restaurants.

Changed: added that server as a fallback, safer response parsing, and a clear error with Retry.
Verified: the logs and the screen showed 6 restaurants for both city search and GPS.

### 3. Local dish images and layout

**Prompt:** "My dish photos look zoomed or cropped. Fix the layout."

Rejected: resizeMode="cover", which cropped portrait images badly.
Accepted: local images with require(), resizeMode="contain" and an adjusted photo height in the detail screen.
Verified: opened each dish on the phone and adjusted until all looked correct.

### 4. Types and recipes

**Prompt:** "Fix the TypeScript errors and put these recipes into the app's format."

AI helped add dishId and keywords consistently, fix the DishDetails and openNow types, and format the recipes for all 10 dishes.
Verified: every dish detail screen showed its recipe.

### 5. English/Finnish language switch

**Prompt:** "Add an English/Finnish switch for labels, descriptions and recipes."

Added: LanguageContext.tsx, strings.ts, dishDescriptionsFi.ts, recipesFi.ts and LanguageSwitch.tsx.
Verified: switched languages on Home, Dish details and Nearby.

### 6. Spinning cloche category table

**Prompt:** "Make a cloche that opens a spinning table where I pick a category."

I wanted a more playful way to choose categories than chips. The idea of a cloche opening to a round brass table with bowls in a rotating the table was mine which Ai helped me build, snapping to the nearest bowl, keeping labels upright, preventing the page from scrolling during a spin, and dropping in the dish cards with Animated.

Rejected: a Reanimated and gesture-handler version that caused problems in Expo Go, a cloche with steam and a horizontal carousel that did not work reliably, and a plain vertical list that was less fun.
Verified: spun the table, tapped bowls and the centre Home bowl, checked that labels stayed upright and the page did not scroll, and saw the dish cards drop in.

## What was verified

| Check | Result |
| --- | --- |
| npm run typecheck | 0 errors (final state) |
| iPhone + Expo Go | Main flows, recipes, GPS location, city search, permission denial and error/Retry tested manually |
| Overpass query from Ubuntu terminal | Returned 6 Tampere restaurants (HTTP 200) |
| Overpass from phone | Works with the fallback server; overpass-api.de sometimes returns 502 |
| Spinning cloche | Spin, snap, tap bowl, centre Home, upright labels and dish drop-in tested on iPhone |

## What I learned

- A public API can fail intermittently, so check the HTTP status before parsing JSON.
- Clear error messages and Retry help both users and debugging.
- Images of different sizes need testing on a real device.
- Components inside a FlatList header can remount and lose state.
- Translation covers descriptions and recipes, not only buttons.