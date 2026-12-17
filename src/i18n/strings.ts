export type Strings = {
  home: {
    brandEyebrow: string;
    brandTitle: string;
    kicker: string;
    heroTitle: string;
    heroCopy: string;
    searchPlaceholder: string;
    popularTitle: string;
    dishesCount: (n: number) => string;
    startExploring: string;
    resultsCount: (n: number, category?: string) => string;
    empty: string;
    cta: string;
  };
  category: Record<string, string>;
  header: { back: string };
  state: { errorTitle: string; tryAgain: string };
  dish: {
    viewRecipe: string;
    viewDetails: string;
    difficulty: string;
    comingSoon: (name: string) => string;
    findRestaurants: (name: string) => string;
    photoOf: (name: string) => string;
  };
  difficulty: Record<'Easy' | 'Medium' | 'Hard', string>;
  recipe: {
    prep: string;
    cook: string;
    serves: string;
    whatYouNeed: string;
    ingredients: string;
    method: string;
    preparation: string;
    toTaste: string;
  };
  nearby: {
    eyebrow: string;
    title: string;
    useMyLocation: string;
    orSearchPlace: string;
    cityLabel: string;
    searchRestaurants: string;
    radius: string;
    idleMessage: string;
    locating: string;
    loading: string;
    deniedTitle: string;
    deniedMessage: string;
    resultsCount: (n: number, place?: string) => string;
    empty: string;
    directions: string;
    noMapsTitle: string;
    noMapsMessage: string;
    yourLocation: string;
    distanceFromCentre: string;
    unknownPlace: (place: string) => string;
  };
  validation: {
    empty: string;
    tooShort: string;
    tooLong: string;
    lettersOnly: string;
  };
};

export const strings: Record<'en' | 'fi', Strings> = {
  en: {
    home: {
      brandEyebrow: 'Taste the Himalayas',
      brandTitle: 'Nepali Cuisine Explorer',
      kicker: 'From the foothills to your table',
      heroTitle: 'Discover food with a story.',
      heroCopy:
        "Explore beloved Nepali dishes, learn how they're made, and find a table nearby.",
      searchPlaceholder: 'Search Nepali dishes',
      popularTitle: 'Popular dishes',
      dishesCount: (n) => `${n} ${n === 1 ? 'dish' : 'dishes'}`,
      startExploring: 'Start exploring',
      resultsCount: (n, category) =>
        `${n} ${n === 1 ? 'dish' : 'dishes'}${category ? ` in ${category}` : ''}`,
      empty: 'No dishes found. Try a different search or category.',
      cta: 'Find nearby restaurants',
    },
    category: {
      All: 'All',
      'Newari Cuisine': 'Newari Cuisine',
      'Street Food': 'Street Food',
      'Traditional Meals': 'Traditional Meals',
      Himalayan: 'Himalayan',
      Snacks: 'Snacks',
    },
    header: { back: 'Go back' },
    state: { errorTitle: 'Something went wrong', tryAgain: 'Try again' },
    dish: {
      viewRecipe: 'View recipe',
      viewDetails: 'View details',
      difficulty: 'Difficulty',
      comingSoon: (name) => `A detailed recipe for ${name} is coming soon. Check back later!`,
      findRestaurants: (name) => `Find restaurants serving ${name}`,
      photoOf: (name) => `Photo of ${name}`,
    },
    difficulty: { Easy: 'Easy', Medium: 'Medium', Hard: 'Hard' },
    recipe: {
      prep: 'Prep',
      cook: 'Cook',
      serves: 'Serves',
      whatYouNeed: 'What you’ll need',
      ingredients: 'Ingredients',
      method: 'Method',
      preparation: 'Preparation',
      toTaste: 'To taste',
    },
    nearby: {
      eyebrow: 'Find a table',
      title: 'Nearby restaurants',
      useMyLocation: 'Use my location',
      orSearchPlace: 'or search a place',
      cityLabel: 'City or area',
      searchRestaurants: 'Search restaurants',
      radius: 'Radius',
      idleMessage: "Tap 'Use my location' or type a city to find Nepali restaurants.",
      locating: 'Getting your location…',
      loading: 'Searching for Nepali restaurants…',
      deniedTitle: 'Location permission needed',
      deniedMessage:
        'Location permission was denied. You can still search by typing a city below.',
      resultsCount: (n, place) =>
        `${n} ${n === 1 ? 'place' : 'places'} found${place ? ` near ${place}` : ''}`,
      empty: 'No Nepali restaurants found in this area. Try a larger radius.',
      directions: 'Directions',
      noMapsTitle: 'No maps app found',
      noMapsMessage: 'Install a maps app to see the route.',
      yourLocation: 'your current location',
      distanceFromCentre: 'distance from city centre',
      unknownPlace: (place) =>
        `Could not find "${place}". Check the spelling and try again.`,
    },
    validation: {
      empty: 'Enter a city or area, for example Tampere.',
      tooShort: 'Enter at least 2 characters.',
      tooLong: 'That is too long. Use 60 characters or fewer.',
      lettersOnly: 'Use a place name with letters, not only numbers or symbols.',
    },
  },
  fi: {
    home: {
      brandEyebrow: 'Maista Himalaja',
      brandTitle: 'Nepalilainen ruokaopas',
      kicker: 'Vuorten juurelta pöytääsi',
      heroTitle: 'Löydä ruokia, joilla on tarina.',
      heroCopy:
        'Tutustu rakastettuihin nepalilaisiin ruokiin, opi valmistamaan ne ja löydä pöytä läheltäsi.',
      searchPlaceholder: 'Hae nepalilaisia ruokia',
      popularTitle: 'Suositut ruoat',
      dishesCount: (n) => `${n} ${n === 1 ? 'ruoka' : 'ruokaa'}`,
      startExploring: 'Aloita tutkiminen',
      resultsCount: (n, category) =>
        `${n} ${n === 1 ? 'ruoka' : 'ruokaa'}${category ? ` – ${category}` : ''}`,
      empty: 'Ruokia ei löytynyt. Kokeile toista hakua tai kategoriaa.',
      cta: 'Etsi lähiravintoloita',
    },
    category: {
      All: 'Kaikki',
      'Newari Cuisine': 'Newarilainen keittiö',
      'Street Food': 'Katuruoka',
      'Traditional Meals': 'Perinteiset ateriat',
      Himalayan: 'Himalajalainen',
      Snacks: 'Välipalat',
    },
    header: { back: 'Takaisin' },
    state: { errorTitle: 'Jokin meni pieleen', tryAgain: 'Yritä uudelleen' },
    dish: {
      viewRecipe: 'Katso resepti',
      viewDetails: 'Katso tiedot',
      difficulty: 'Vaikeustaso',
      comingSoon: (name) =>
        `Yksityiskohtainen resepti ruoalle ${name} tulee pian. Tarkista myöhemmin!`,
      findRestaurants: (name) =>
        `Etsi ravintoloita, joissa tarjoillaan: ${name}`,
      photoOf: (name) => `Kuva: ${name}`,
    },
    difficulty: { Easy: 'Helppo', Medium: 'Keskitaso', Hard: 'Vaikea' },
    recipe: {
      prep: 'Valmistelu',
      cook: 'Kypsennys',
      serves: 'Annoksia',
      whatYouNeed: 'Tarvitset',
      ingredients: 'Ainekset',
      method: 'Valmistustapa',
      preparation: 'Valmistus',
      toTaste: 'Maun mukaan',
    },
    nearby: {
      eyebrow: 'Löydä pöytä',
      title: 'Lähellä olevat ravintolat',
      useMyLocation: 'Käytä sijaintiani',
      orSearchPlace: 'tai hae paikkakuntaa',
      cityLabel: 'Kaupunki tai alue',
      searchRestaurants: 'Hae ravintoloita',
      radius: 'Säde',
      idleMessage:
        'Napauta ”Käytä sijaintiani” tai kirjoita kaupunki löytääksesi nepalilaisia ravintoloita.',
      locating: 'Haetaan sijaintia…',
      loading: 'Haetaan nepalilaisia ravintoloita…',
      deniedTitle: 'Sijaintilupa tarvitaan',
      deniedMessage:
        'Sijaintilupa evättiin. Voit silti hakea kirjoittamalla kaupungin nimen alle.',
      resultsCount: (n, place) =>
        `${n} ${n === 1 ? 'paikka' : 'paikkaa'} löytyi${place ? ` – ${place}` : ''}`,
      empty:
        'Nepalilaisia ravintoloita ei löytynyt tältä alueelta. Kokeile suurempaa sädettä.',
      directions: 'Reittiohjeet',
      noMapsTitle: 'Karttasovellusta ei löytynyt',
      noMapsMessage: 'Asenna karttasovellus nähdäksesi reitin.',
      yourLocation: 'nykyinen sijaintisi',
      distanceFromCentre: 'etäisyys kaupungin keskustasta',
      unknownPlace: (place) =>
        `Paikkaa "${place}" ei löytynyt. Tarkista kirjoitusasu ja yritä uudelleen.`,
    },
    validation: {
      empty: 'Anna kaupunki tai alue, esimerkiksi Tampere.',
      tooShort: 'Kirjoita vähintään 2 merkkiä.',
      tooLong: 'Liian pitkä. Käytä enintään 60 merkkiä.',
      lettersOnly:
        'Käytä paikan nimeä, jossa on kirjaimia – ei pelkkiä numeroita tai symboleita.',
    },
  },
};