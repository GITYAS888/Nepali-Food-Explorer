import type { Dish } from '../types';

export const DISH_CATEGORIES = [
  'All',
  'Newari Cuisine',
  'Street Food',
  'Traditional Meals',
  'Himalayan',
  'Snacks',
] as const;

export const DISHES: Dish[] = [
  // ─── HIMALAYAN ───
  {
    id: 'momo',
    name: 'Momo',
    category: 'Himalayan',
    description:
      'Steamed dumplings filled with warmly spiced vegetables or meat, served with a bright tomato achar.',
    imageUrl: require('../../assets/Momo.png'),
    isPopular: true,
    badge: 'Most loved',
  },
  {
    id: 'thukpa',
    name: 'Thukpa',
    category: 'Himalayan',
    description:
      'Hearty noodle soup with vegetables or meat, perfect for cold mountain evenings.',
    imageUrl: require('../../assets/Thukpa.jpg'),
  },

  // ─── NEWARI CUISINE ───
  {
    id: 'samay-baji',
    name: 'Samay Baji',
    category: 'Newari Cuisine',
    description:
      'A traditional Newari platter with beaten rice, black soybeans, spicy potato, and marinated meat.',
    imageUrl: require('../../assets/Samay-baji.jpg'),
  },
  {
    id: 'yomari',
    name: 'Yomari',
    category: 'Newari Cuisine',
    description:
      'Teardrop-shaped steamed dumpling filled with sweet molasses and sesame seeds.',
    imageUrl: require('../../assets/Yomari.jpg'),
  },

  // ─── STREET FOOD ───
  {
    id: 'alu-chop',
    name: 'Alu Chop',
    category: 'Street Food',
    description:
      'Crispy spiced potato fritters, a popular Nepali street snack served with tangy chutney.',
    imageUrl: require('../../assets/Alu-chop.jpg'),
  },
  {
    id: 'chatpate',
    name: 'Chatpate',
    category: 'Street Food',
    description:
      'A crunchy, tangy Nepali street snack made with puffed rice, potato, chickpeas, onion, chilli and lime.',
    imageUrl: require('../../assets/chatpate.jpg'),
  },

  // ─── TRADITIONAL MEALS ───
  {
    id: 'thakali-set',
    name: 'Thakali Set',
    category: 'Traditional Meals',
    description:
      'A hearty platter from the Thakali people — rice, lentils, greens, curry, and pickles.',
    imageUrl: require('../../assets/Thakali-set.png'),
    isPopular: true,
    badge: 'Traditional favourite',
  },
  {
    id: 'dhindo',
    name: 'Dhindo',
    category: 'Traditional Meals',
    description:
      'Traditional thick porridge made from buckwheat or millet flour, served with gundruk.',
    imageUrl: require('../../assets/Dhindo-set.jpg'),
  },

  // ─── SNACKS ───
  {
    id: 'sukuti',
    name: 'Sukuti',
    category: 'Snacks',
    description:
      'Dried meat, usually buffalo or yak, seasoned and served as a chewy savoury snack.',
    imageUrl: require('../../assets/Sukuti.png'),
  },
  {
    id: 'sekuwa',
    name: 'Sekuwa',
    category: 'Snacks',
    description:
      'Smoky grilled meat skewers marinated with Nepali spices, a favourite street-side snack.',
    imageUrl: require('../../assets/Sekuwa.jpg'),
  },
];

export const getDishById = (id: string): Dish | undefined =>
  DISHES.find((d) => d.id === id);

export const getPopularDishes = (): Dish[] =>
  DISHES.filter((d) => d.isPopular);

export const getDishesByCategory = (category: string): Dish[] => {
  if (category === 'All') return DISHES;
  return DISHES.filter((d) => d.category === category);
};

export const searchDishes = (query: string): Dish[] => {
  const q = query.toLowerCase().trim();
  if (!q) return DISHES;
  return DISHES.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q)
  );
};