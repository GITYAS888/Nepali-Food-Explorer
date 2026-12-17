import { Pressable, StyleSheet, View } from 'react-native';
import { Icon, Text } from 'react-native-paper';

import { colors, fonts, radius, spacing } from '../theme/theme';
import type { Restaurant } from '../types';
import { formatDistance } from '../utils/distance';

type Props = {
  restaurant: Restaurant;
  onPress: (restaurant: Restaurant) => void;
};

export function RestaurantCard({ restaurant, onPress }: Props) {
  return (
    <Pressable
      onPress={() => onPress(restaurant)}
      accessibilityRole="button"
      accessibilityLabel={`${restaurant.name}, ${formatDistance(restaurant.distanceKm)} away. Open in maps`}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.tile}>
        <Icon source="storefront-outline" size={36} color={colors.red} />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{formatDistance(restaurant.distanceKm)}</Text>
        </View>
      </View>

      <View style={styles.copy}>
        <Text style={styles.type} numberOfLines={1}>
          {restaurant.cuisine ?? 'Nepali food'}
        </Text>
        <Text style={styles.name} numberOfLines={2}>
          {restaurant.name}
        </Text>
        {restaurant.rating !== undefined && (
          <View style={styles.row}>
            <Icon source="star" size={17} color={colors.gold} />
            <Text style={styles.ratingValue}>{restaurant.rating.toFixed(1)}</Text>
            {restaurant.reviewCount !== undefined && (
              <Text style={styles.meta}>({restaurant.reviewCount} reviews)</Text>
            )}
          </View>
        )}
        <View style={styles.row}>
          <Icon source="map-marker-outline" size={17} color={colors.red} />
          <Text style={styles.meta} numberOfLines={2}>
            {restaurant.address}
          </Text>
        </View>
        {restaurant.openNow !== undefined && (
          <View style={styles.row}>
            <Icon source="clock-outline" size={17} color={restaurant.openNow ? colors.green : colors.muted} />
            <Text style={[styles.meta, restaurant.openNow && styles.openNow]}>
              {restaurant.openNow ? 'Open now' : 'Closed now'}
            </Text>
          </View>
        )}
        {restaurant.openingHours && (
          <View style={styles.row}>
            <Icon source="clock-outline" size={17} color={colors.red} />
            <Text style={styles.meta} numberOfLines={2}>
              {restaurant.openingHours}
            </Text>
          </View>
        )}
      </View>

      <Icon source="chevron-right" size={24} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.paper,
  },
  pressed: { opacity: 0.85 },
  tile: {
    width: 92,
    height: 112,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.redSoft,
  },
  badge: {
    position: 'absolute',
    right: 6,
    bottom: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.sm,
    backgroundColor: 'rgba(35, 31, 27, 0.8)',
  },
  badgeText: { fontFamily: fonts.bold, fontSize: 11, color: '#FFFFFF' },
  copy: { flex: 1, gap: 4 },
  type: {
    fontFamily: fonts.bold,
    fontSize: 10,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.red,
  },
  name: { fontFamily: fonts.serif, fontSize: 20, lineHeight: 22, color: colors.ink },
  row: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  meta: { flexShrink: 1, fontFamily: fonts.regular, fontSize: 13, lineHeight: 17, color: colors.muted },
  ratingValue: { fontFamily: fonts.bold, fontSize: 13, color: colors.ink },
  openNow: { fontFamily: fonts.bold, color: colors.green },
});