# Manual test plan

Device tested: iPhone with Expo Go (iOS).  
How started: npx expo start --tunnel --clear, QR code scanned in Expo Go.  
Date / tester: 16 December 2026, Yashasvi Neupane.

Restaurant source shown on Nearby screen: OpenStreetMap (Overpass, primary overpass-api.de with fallback overpass.openstreetmap.fr).  
Expo Go version: supports SDK 58.

## Test table

| ID | Scenario | Steps | Expected result | Actual result | Pass? |
| --- | --- | --- | --- | --- | --- |
| T01 | Main flow | Start app → tap Momo → read recipe → tap Find restaurants → tap Use my location | Dishes and recipe visible; permission dialog appears; restaurants appear sorted by distance or a clear message | Momo opens with photo, full recipe and button; Nearby requests permission and shows 6 Tampere restaurants with distances from GPS | Yes |

| T02 | Explore list | Open app | 10 dishes across 5 categories, local photos, search box | All 10 dishes appear grouped by category with local photos and search box | Yes |

| T03 | Search / filter | Type "momo", then "thukpa", then clear | List narrows; clearing shows all 10 again | List filtered correctly and cleared back to all 10 | Yes |

| T04 | Empty search | Type "pizza" | "No dishes found" message | No dishes found message appeared | Yes |

| T05 | Dish details | Open Momo and Thukpa | Photo, description, full recipe, button to nearby | Both showed photo, description, recipe and nearby button | Yes |

| T06 | Back navigation | Home → Dish → Nearby, then back arrow / swipe | Returns one screen each time | Back navigation returned one screen each time | Yes |

| T07 | City search | Type "Tampere" → Search | 6 Tampere restaurants sorted by distance from city centre | 6 places found near Tampere: Baglung Durbar 360 m, The Everest Cuisine 429 m, Subham 449 m, Ravintola Aama 542 m, Yak-Nak, Momo Hub | Yes |

| T08 | City search – Kathmandu | Type "Kathmandu" → Search | Restaurants near Kathmandu centre | Restaurants shown with distances from Kathmandu centre (e.g. 411 m, 360 m) | Yes |

| T09 | GPS search | Tap Use my location → Allow | Coordinates from phone; restaurants sorted by distance from current location | Permission granted; GPS from Hervanta; same 6 Tampere restaurants shown at ~6.4–6.7 km from current location | Yes |

| T10 | Permission denied | Deny location permission; then type "Tampere" | Clear denied message; typed city search still works | Denied message appeared; typed city search still returned results | Yes |

| T11 | Radius change | After results, switch 10 km → 5 km → 25 km | List updates; at 5 km from Hervanta GPS no Tampere restaurants (empty state) | List updated when radius changed; 5 km from Hervanta returned the empty state | Yes |

| T12 | Empty restaurant result | Search a small place far from Nepali restaurants or use 5 km radius in Hervanta |0 places found near your current location, followed by "No Nepali restaurants found in this area. Try a larger radius." | Empty state message appeared | Yes |

| T13 | Server busy / error | Trigger when Overpass returns 502/timeout (observed during development) | Clear message + Retry button; no crash | overpass-api.de returned 502 capacity page during testing; app showed clear busy message with Retry and fallback overpass.openstreetmap.fr returned results | Yes |

| T14 | Retry | After T13, tap Retry when network is back | Results load without restarting app | Retry loaded results without restarting the app | Yes |

| T15 | Unknown place | Search "Qwertyqwerty" | "Could not find ... Check the spelling" | Message shown and no Retry button | Yes |

| T16 | Open in maps | Tap Directions on a restaurant | Apple Maps opens at that place | Apple Maps opened at the restaurant | Yes |

| T17 | Keyboard and layout | Tap City field on Nearby | Keyboard does not hide field, Search button, or validation message | Keyboard did not cover field or Search button | Yes |

| T18 | Recipes for all dishes | Open all 10 dishes | Every dish shows a recipe (no "coming soon") | All 10 dishes showed recipe with ingredients and steps | Yes |

| T19 | Local images | Open all 10 dishes | Every dish shows its own local photo, not zoomed or cut off | All 10 dishes showed their own local photo; detail layout adjusted so none were badly cropped | Yes |

| T20 | Readability / safe areas | Check all screens on iPhone with notch/Dynamic Island | Text readable, nothing hidden behind system bars | Text readable; nothing hidden behind system bars | Yes |

| T21 | Language switch EN → FI | On Home tap FI | Home hero, search placeholder, popular title, category labels, CTA button change to Finnish | | |

| T22 | Finnish dish detail | Open Momo with FI active | Description, difficulty label, recipe facts, ingredients and steps in Finnish | | |

| T23 | Finnish Nearby | Open Nearby with FI active | Labels and messages in Finnish; restaurant names/addresses stay as data | | |

| T24 | Cloche opens categories | Tap the cloche on Home | Cloche opens a vertical list of categories below it | | |

| T25 | Category selection | Tap a category in the cloche list | List filters to that category and cloche closes | | |

| T26 | Cloche close/reopen | Tap cloche again or select a category | Cloche closes; tapping again reopens | | |

| T27 | Language switch back to EN | Tap EN | UI and recipes return to English | | |

| T28 | Cloche spin gesture | Open cloche, put finger inside brass plate, drag around | Table rotates smoothly; page does not scroll while finger is inside plate | | |

| T29 | Cloche snap and select | Release spin | Table snaps to nearest bowl under red marker and selects that category | | |

| T30 | Cloche tap bowl | Tap a rim bowl | Table turns shortest way, bowl selected, category list filtered | | |
| T31 | Cloche centre All | Tap centre bowl | Selects All; all bowls lit | | |

| T32 | Labels upright | While spinning, observe bowl labels | Labels stay upright (do not rotate/slant with table) | | |

| T33 | Dish drop-in | Select a category | Dish cards drop in slowly and softly | | |

| T34 | Cloche no plate line | Open cloche | Thin plate line is hidden when table is open | | |