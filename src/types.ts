export type Dish = {
  id: string;
  name: string;
  category: DishCategory;
  description: string;
  imageUrl: string;
  isPopular?: boolean;
  badge?: string;
};

export type DishCategory =
  | 'Newari Cuisine'
  | 'Street Food'
  | 'Traditional Meals'
  | 'Himalayan'
  | 'Snacks';

export type DishDetails = {
  title: string;
  summary: string;
  imageUrl?: string;
  pageUrl: string;
};

export type Recipe = {
  dishId: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  prepMinutes: number;
  cookMinutes: number;
  serves: number;
  ingredients: { amount: string; item: string }[];
  steps: string[];
};

export type Coordinates = {
  latitude: number;
  longitude: number;
};

export type Restaurant = {
  id: string;
  name: string;
  address: string;
  cuisine?: string;
  openingHours?: string;
  phone?: string;
  website?: string;
  rating?: number;
  reviewCount?: number;
  openNow?: boolean;
  distanceKm: number;
  coordinates: Coordinates;
};

export type RestaurantSource = 'google' | 'osm';