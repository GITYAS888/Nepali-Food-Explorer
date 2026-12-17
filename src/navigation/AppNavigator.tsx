import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DishDetailScreen } from '../screens/DishDetailScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { NearbyScreen } from '../screens/NearbyScreen';
import { colors } from '../theme/theme';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.cream },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ statusBarStyle: 'light' }} />
      <Stack.Screen name="DishDetail" component={DishDetailScreen} />
      <Stack.Screen name="Nearby" component={NearbyScreen} />
    </Stack.Navigator>
  );
}