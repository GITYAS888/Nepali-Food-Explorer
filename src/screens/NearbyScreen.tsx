import { useState } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Button,
  HelperText,
  Icon,
  SegmentedButtons,
  Text,
  TextInput,
} from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenHeader } from '../components/ScreenHeader';
import { EmptyView, ErrorView, LoadingView } from '../components/StateViews';
import { useNearbyRestaurants } from '../hooks/useNearbyRestaurants';
import { useLanguage } from '../i18n/LanguageContext';
import { strings } from '../i18n/strings';
import type { NearbyProps } from '../navigation/types';
import { colors, fonts, radius, spacing } from '../theme/theme';
import type { Restaurant } from '../types';
import { buildMapsUrl } from '../utils/maps';
import { validatePlaceName } from '../utils/validation';

const RADIUS_OPTIONS = [
  { value: '5', label: '5 km' },
  { value: '10', label: '10 km' },
  { value: '25', label: '25 km' },
];

export function NearbyScreen({ navigation }: NearbyProps) {
  const { state, radiusKm, setRadiusKm, searchByGps, searchByPlace, retry } =
    useNearbyRestaurants();
  const insets = useSafeAreaInsets();
  const { language } = useLanguage();
  const s = strings[language].nearby;
  const v = strings[language].validation;

  const [place, setPlace] = useState('');
  const [placeError, setPlaceError] = useState<string | undefined>();

  const busy = state.phase === 'locating' || state.phase === 'loading';

  const submitPlace = () => {
    const result = validatePlaceName(place);
    if (!result.valid) {
      setPlaceError(v.empty);
      return;
    }
    setPlaceError(undefined);
    Keyboard.dismiss();
    void searchByPlace(result.value);
  };

  const openInMaps = async (restaurant: Restaurant) => {
    try {
      await Linking.openURL(
        buildMapsUrl(restaurant.name, restaurant.coordinates)
      );
    } catch {
      Alert.alert(s.noMapsTitle, s.noMapsMessage);
    }
  };

  return (
    <View style={styles.screen}>
      <ScreenHeader eyebrow={s.eyebrow} title={s.title} onBack={navigation.goBack} />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingBottom: insets.bottom + spacing.xxl },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.controls}>
            <Button
              mode="contained"
              onPress={() => void searchByGps()}
              loading={state.phase === 'locating'}
              disabled={busy}
              icon="crosshairs-gps"
              style={styles.gpsButton}
              contentStyle={styles.gpsContent}
            >
              {s.useMyLocation}
            </Button>

            <Text style={styles.orText}>{s.orSearchPlace}</Text>

            <TextInput
              mode="outlined"
              label={s.cityLabel}
              value={place}
              onChangeText={(text) => {
                setPlace(text);
                setPlaceError(undefined);
              }}
              onSubmitEditing={submitPlace}
              error={!!placeError}
              disabled={busy}
              left={<TextInput.Icon icon="map-marker" />}
              style={styles.input}
            />
            <HelperText type="error" visible={!!placeError}>
              {placeError}
            </HelperText>

            <Button
              mode="outlined"
              onPress={submitPlace}
              disabled={busy}
              loading={state.phase === 'loading'}
              style={styles.searchButton}
            >
              {s.searchRestaurants}
            </Button>

            <Text style={styles.radiusLabel}>{s.radius}</Text>
            <SegmentedButtons
              value={String(radiusKm)}
              onValueChange={(v) => setRadiusKm(Number(v))}
              buttons={RADIUS_OPTIONS.map((option) => ({
                ...option,
                disabled: busy,
              }))}
              style={styles.segmented}
            />
          </View>

          {state.phase === 'idle' && (
            <EmptyView icon="storefront-outline" message={s.idleMessage} />
          )}

          {state.phase === 'locating' && <LoadingView message={s.locating} />}

          {state.phase === 'loading' && <LoadingView message={s.loading} />}

          {state.phase === 'error' && (
            <ErrorView
              message={state.message}
              onRetry={state.canRetry ? () => void retry() : undefined}
            />
          )}

          {state.phase === 'denied' && (
            <ErrorView title={s.deniedTitle} message={s.deniedMessage} />
          )}

          {state.phase === 'success' && (
            <View>
              <Text style={styles.resultCount}>
                {s.resultsCount(
                  state.restaurants.length,
                  state.locationName
                )}
              </Text>

              {state.restaurants.length === 0 ? (
                <EmptyView icon="storefront-outline" message={s.empty} />
              ) : (
                state.restaurants.map((restaurant) => (
                  <RestaurantCardInner
                    key={restaurant.id}
                    restaurant={restaurant}
                    onPress={() => void openInMaps(restaurant)}
                  />
                ))
              )}
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

function RestaurantCardInner({
  restaurant,
  onPress,
}: {
  restaurant: Restaurant;
  onPress: () => void;
}) {
  const { language } = useLanguage();
  const s = strings[language].nearby;

  return (
    <View style={styles.restaurantCard}>
      <View style={styles.restaurantTile}>
        <Icon source="storefront-outline" size={32} color={colors.red} />
        <View style={styles.distanceBadge}>
          <Text style={styles.distanceText}>
            {restaurant.distanceKm < 1
              ? `${Math.round(restaurant.distanceKm * 1000)} m`
              : `${restaurant.distanceKm.toFixed(1)} km`}
          </Text>
        </View>
      </View>
      <View style={styles.restaurantInfo}>
        <Text style={styles.restaurantName} numberOfLines={1}>
          {restaurant.name}
        </Text>
        <Text style={styles.restaurantAddress} numberOfLines={2}>
          {restaurant.address}
        </Text>
        {restaurant.cuisine && (
          <Text style={styles.restaurantCuisine}>{restaurant.cuisine}</Text>
        )}
        {restaurant.rating && (
          <View style={styles.ratingRow}>
            <Icon source="star" size={14} color={colors.gold} />
            <Text style={styles.ratingText}>
              {restaurant.rating.toFixed(1)}
              {restaurant.reviewCount &&
                ` (${restaurant.reviewCount} reviews)`}
            </Text>
          </View>
        )}
      </View>
      <Button
        mode="text"
        onPress={onPress}
        icon="directions"
        compact
        style={styles.directionsButton}
      >
        {s.directions}
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  flex: { flex: 1 },
  content: { paddingHorizontal: spacing.lg },
  controls: { marginBottom: spacing.xl },
  gpsButton: { borderRadius: radius.lg, marginBottom: spacing.md },
  gpsContent: { paddingVertical: spacing.sm },
  orText: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.muted,
    textAlign: 'center',
    marginVertical: spacing.sm,
  },
  input: { backgroundColor: colors.paper },
  searchButton: { marginTop: spacing.sm, borderRadius: radius.md },
  radiusLabel: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.muted,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  segmented: { backgroundColor: colors.paper },
  resultCount: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.ink,
    marginBottom: spacing.md,
  },
  restaurantCard: {
    flexDirection: 'row',
    backgroundColor: colors.paper,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    alignItems: 'center',
    gap: spacing.md,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  restaurantTile: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    backgroundColor: colors.redSoft,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  distanceBadge: {
    position: 'absolute',
    bottom: -6,
    backgroundColor: colors.green,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  distanceText: {
    fontFamily: fonts.bold,
    fontSize: 10,
    color: colors.onHero,
  },
  restaurantInfo: { flex: 1 },
  restaurantName: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.ink,
    marginBottom: 2,
  },
  restaurantAddress: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.muted,
    lineHeight: 16,
  },
  restaurantCuisine: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.green,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  ratingText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.ink,
  },
  directionsButton: { alignSelf: 'center' },
});