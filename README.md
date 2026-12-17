# Nepali Cuisine Explorer

A React Native + Expo app for students, travellers and anyone interested in Nepali food. You can browse dishes, read recipes with ingredients and steps, and find Nepali restaurants near you or in a city you type.

Course project: Mobile App Development 2 (TAMK).  
Author: Yashasvi Neupane

## Screens and features

| Screen | What you can do |
| --- | --- |
| **Explore** | See 10 Nepali dishes grouped by category (Himalayan, Newari Cuisine, Street Food, Traditional Meals, Snacks). Each card has a local photo and a short description. Search dishes by name. Switch the UI between English and Finnish. Use the interactive cloche with a spinning brass table: open the cloche, spin or tap a bowl to pick a category, then the dish list filters and the cards drop in. |
| **Dish details** | Read the dish description, see the full recipe (prep/cook time, servings, ingredients, numbered steps), and open a button to find restaurants serving that dish. |
| **Nearby restaurants** | Use your GPS location or type a city. Choose 5, 10 or 25 km radius. See Nepali restaurants sorted by distance, with address, cuisine and a button that opens Apple Maps (or a maps app on Android). |

## Platform

- Target: **iPhone using Expo Go** (React Native + Expo).
- Code is shared; Android should also work but I tested on a physical iPhone with Expo Go.
- I used `npx expo start --tunnel --clear` because normal LAN mode was blocked on my network.

## Language switch

The app has an English/Finnish switch on the Home hero and on the ScreenHeader of Dish details and Nearby. Switching to Finnish translates:

- UI labels (Home, dish detail, Nearby, recipe section, error/empty states, validation messages)
- category names
- dish descriptions
- recipe facts labels, ingredients and steps

Dish names (Momo, Thukpa, etc.) stay in their original form. Finnish translations are local static strings in `src/i18n/strings.ts`, `src/data/dishDescriptionsFi.ts`, and `src/data/recipesFi.ts` — they are not fetched from an API. Finnish is not persisted after app restart.

## Where the data comes from

| Data | Source | Key needed? |
| --- | --- | --- |
| Dish catalogue (names, categories, descriptions, local photos) | Local file `src/data/dishes.ts` and images in `assets/` | No |
| Dish details (extra description, Wikipedia link) | Wikipedia REST API (MediaWiki Action API) | No |
| Nearby restaurants | OpenStreetMap Overpass API (default) | No |
| Place search (city → coordinates) | Nominatim (OpenStreetMap) | No |
| Recipes (ingredients, steps, times) | Bundled in `src/data/recipes.ts` | No |
| Optional ratings/open now | Google Places API (New) if you set a key in `.env` | Yes, optional |

The app uses OpenStreetMap automatically when no Google Places key is set. This means the assessor can run the app without creating an account, getting an API key, or paying for anything. No API keys are included in the submission.

## Requirements to run

| Tool | Version |
| --- | --- |
| Node.js | 22.x (20+ should work) |
| npm | 10.x |
| Expo SDK | 58 |
| React Native | 0.88.2 |
| React | 19.3.0 |
| React Native Paper | 5.15.5 |
| React Navigation | 7.x |
| TypeScript | 6.0.3 |

You need an iPhone with Expo Go installed (or Android with Expo Go / emulator).

## Run the app

In the terminal, run these commands:

    cd nepali-food-explorer
    npm install
    npm run typecheck
    npx expo start --tunnel --clear

On the iPhone, open Expo Go and scan the QR code. Tunnel mode is useful if the phone and laptop are on a network that blocks local connections.

## How location and permissions work

- Tap **Use my location** on the Nearby screen.
- iOS asks for permission only when you tap that button.
- If you allow it, the app gets your coordinates and searches Overpass for Nepali restaurants within the chosen radius.
- If you deny it, a message says permission was denied and you can still search by typing a city.

## Project structure

    App.tsx
    src/
      api/          dishes.ts (Wikipedia), restaurants.ts (Overpass), nearby.ts (chooses source),
                    geocoding.ts (Nominatim), http.ts (fetch + timeout), guards.ts, config.ts
      data/        dishes.ts (10 dishes + local images), recipes.ts (10 recipes)
      state/       DishesContext.tsx
      hooks/       useNearbyRestaurants.ts, useDishDetails.ts
      screens/     HomeScreen, DishDetailScreen, NearbyScreen
      components/  DishCard, RestaurantCard, RecipeSection, ScreenHeader, StateViews
      navigation/  AppNavigator.tsx, types.ts
      theme/       theme.ts
      utils/       distance.ts, validation.ts, maps.ts, text.ts
    assets/        10 local dish images (Momo.png, Thukpa.jpg, ...)

## Known limitations

1. **Restaurant data depends on OpenStreetMap.** Not every Nepali restaurant is mapped, and outside Nepal the results can be very sparse. The public Overpass servers are sometimes busy and return 502/timeout; the app then shows a clear error with Retry and tries a fallback mirror (`overpass.openstreetmap.fr`).
2. **Distances are straight-line** (Haversine), not walking or driving. When you search a city, distances are from the city centre. When you use GPS, distances are from your current position.
3. **Recipes are bundled locally** and written with AI help; times and quantities are approximate.
4. **No favourites or saved data.**
5. **Google Places is optional and not used by default.** The assessor does not need a key.
6. **Images are local** in `assets/`; sources and licences are listed in `assets/ATTRIBUTION.md`.
7. **Tunnel mode** was used for testing because LAN mode was blocked on the test Wi-Fi.
8. **Expo Go version** must support SDK 58.
9. **Finnish translations are static local strings**, not API data. Finnish is not persisted after restart.
10. **Category explorer** is a simple cloche-styled toggle with a spinning brass table (React Native Animated + PanResponder, not Reanimated). It is intended as a playful extra feature, not a production-grade carousel.

## Testing

I tested the main flows on a physical iPhone with Expo Go. The manual test table is in `TESTING.md`. Some older automated tests may not match the final dish list, so `npm test` may fail; manual testing is the main verification for this submission.

## AI use

I used AI tools to help with parts of the code (especially fixing the location/Overpass issues and some React Native logic). I designed the app, made the dish/category/recipe decisions, and ran all manual tests on my iPhone.The idea for the spinning cloche table was mine; I wanted to try something interactive and fun, and I learned the animation/gesture handling while building it with AI help. Full details are in `AI_LOG.md`.

## Image attribution

Dish images are stored locally in `assets/`. Sources and licences are recorded in `assets/ATTRIBUTION.md`.