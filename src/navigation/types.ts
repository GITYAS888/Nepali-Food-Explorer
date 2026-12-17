import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { Dish } from '../types';

export type RootStackParamList = {
  Home: undefined;
  DishDetail: { dish: Dish };
  Nearby: undefined;
};

export type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
export type DishDetailProps = NativeStackScreenProps<RootStackParamList, 'DishDetail'>;
export type NearbyProps = NativeStackScreenProps<RootStackParamList, 'Nearby'>;