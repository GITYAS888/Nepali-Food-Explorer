import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Icon, Text } from 'react-native-paper';
import { DISH_DESCRIPTIONS_FI } from '../data/dishDescriptionsFi';
import { useLanguage } from '../i18n/LanguageContext';
import { strings } from '../i18n/strings';
import { colors, fonts, radius, spacing } from '../theme/theme';
import type { Dish } from '../types';

type Props = {
  dish: Dish;
  onPress: (dish: Dish) => void;
  isWide?: boolean;
};

export function DishCard({ dish, onPress, isWide }: Props) {
  const { language } = useLanguage();
  const s = strings[language].dish;

  const description =
    language === 'fi'
      ? DISH_DESCRIPTIONS_FI[dish.id] ?? dish.description
      : dish.description;

  return (
    <Pressable
      onPress={() => onPress(dish)}
      accessibilityRole="button"
      accessibilityLabel={`${dish.name}. ${s.viewDetails}`}
      style={({ pressed }) => [
        styles.card,
        isWide && styles.wideCard,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.imageWrap}>
        <Image
          source={typeof dish.imageUrl === 'string' ? { uri: dish.imageUrl } : dish.imageUrl}
          style={styles.image}
          resizeMode="cover"
          accessibilityIgnoresInvertColors
        />
        {dish.badge && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{dish.badge}</Text>
          </View>
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {dish.name}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {description}
        </Text>
        <View style={styles.footer}>
          <Text style={styles.viewRecipe}>{s.viewRecipe}</Text>
          <Icon source="arrow-right" size={16} color={colors.red} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.paper,
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    marginHorizontal: spacing.xs,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  wideCard: {
    flex: undefined,
    width: '100%',
  },
  pressed: {
    opacity: 0.85,
  },
  imageWrap: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 160,
    backgroundColor: colors.redSoft,
  },
  badge: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    backgroundColor: 'rgba(35, 31, 27, 0.85)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
  },
  badgeText: {
    fontFamily: fonts.medium,
    fontSize: 11,
    color: colors.onHero,
  },
  content: {
    padding: spacing.lg,
  },
  name: {
    fontFamily: fonts.serif,
    fontSize: 20,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  description: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.muted,
    lineHeight: 18,
    marginBottom: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  viewRecipe: {
    fontFamily: fonts.bold,
    fontSize: 13,
    color: colors.red,
  },
});