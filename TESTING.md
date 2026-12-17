# Manual test plan

Device tested: iPhone with Expo Go (iOS).  
How started: `npx expo start --tunnel --clear`, QR code scanned in Expo Go.  
Date / tester: 16–17 December 2026, Yashasvi Neupane.  
Restaurant source on Nearby screen: OpenStreetMap (Overpass, primary overpass-api.de with fallback overpass.openstreetmap.fr).  
Expo Go version: supports SDK 58.

## Test table

| ID | Scenario | Steps | Expected result | Actual result | Pass? |
| --- | --- | --- | --- | --- | --- |
| T01 | Main flow with GPS | Open Momo → Find restaurants → Use my location → Allow | Recipe visible; permission dialog appears; restaurants sorted by distance from current location | Permission granted in Hervanta; 6 Tampere restaurants shown at about 6.4–6.7 km | Yes |
| T02 | Home and all dishes | Open app, then open the cloche and select All | Only popular dishes at first; the cloche gives access to all 10 dishes by category, with local photos | Matched the expected result | Yes |
| T03 | Search | Type "momo", then "thukpa", then clear | List shows matching dishes; clearing restores the starting list | Matched the expected result | Yes |
| T04 | Empty search | Type "pizza" | "No dishes found" message | Message appeared | Yes |
| T05 | Dish details | Open all 10 dishes | Each has its own photo, description, recipe and nearby button | All shown; photos not badly cropped | Yes |
| T06 | Back navigation | Home → Dish → Nearby, then back | One screen back each time | Worked as expected | Yes |
| T07 | City search, Tampere | Type "Tampere" → Search | Restaurants sorted by distance from city centre | 6 places, e.g. Baglung Durbar 360 m, The Everest Cuisine 429 m, Subham 449 m | Yes |
| T08 | City search, Kathmandu | Type "Kathmandu" → Search | Restaurants near Kathmandu centre | Results shown with distances, e.g. 360 m, 411 m | Yes |
| T09 | Permission denied | Deny location, then search "Tampere" | Clear message; city search still works | Worked as expected | Yes |
| T10 | Radius and empty result | From Hervanta GPS, switch 10, 5 and 25 km | List updates; 5 km shows "No Nepali restaurants found" | List updated; empty message shown at 5 km | Yes |
| T11 | Unknown place | Search "Qwertyqwerty" | "Could not find" message | Message shown, no Retry button | Yes |
| T12 | Server busy and retry | Overpass 502 response (observed during development) | Clear message and Retry; no crash | Busy message shown; fallback and Retry returned results without restart | Yes |
| T13 | No network | Airplane mode, search a new city, reconnect, tap Retry | Error with Retry; results load after reconnecting | Matched the expected result | Yes |
| T14 | Open in maps | Tap Directions on a restaurant | Apple Maps opens at that place | Apple Maps opened correctly | Yes |
| T15 | Keyboard | Tap City field on Nearby | Field, button and messages stay visible | Nothing important was covered | Yes |
| T16 | Readability and safe areas | Check all screens on iPhone | Text readable; nothing behind system bars | Matched the expected result | Yes |
| T17 | Finnish Home | Tap FI on Home | Labels, category names and buttons in Finnish | Matched the expected result | Yes |
| T18 | Finnish dish detail | Open Momo with FI active | Description, recipe facts, ingredients and steps in Finnish | Matched the expected result | Yes |
| T19 | Finnish Nearby | Open Nearby with FI active | Labels and messages in Finnish; restaurant data unchanged | Matched the expected result | Yes |
| T20 | Back to English | Tap EN | UI and recipes return to English | Matched the expected result | Yes |
| T21 | Cloche open and close | Open, close and reopen the cloche | Spinning table appears and closes; plate line hidden when open | Matched the expected result | Yes |
| T22 | Spin gesture | Drag inside the brass plate | Table rotates smoothly, labels stay upright, page does not scroll | Matched the expected result | Yes |
| T23 | Snap and select | Release the spin | Table snaps to the nearest bowl and selects its category | Matched the expected result | Yes |
| T24 | Tap a bowl | Tap a rim bowl | Table turns the shortest way; dish list filters | Matched the expected result | Yes |
| T25 | All categories | Tap the centre bowl | All selected and all bowls lit | Matched the expected result | Yes |
| T26 | Dish drop-in | Select a category | Dish cards drop in softly | Matched the expected result | Yes |