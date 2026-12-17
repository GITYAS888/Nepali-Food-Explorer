import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Icon, Text } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { RecipeSection } from '../components/RecipeSection';
import { ScreenHeader } from '../components/ScreenHeader';
import { DISH_DESCRIPTIONS_FI } from '../data/dishDescriptionsFi';
import { findRecipe } from '../data/recipes';
import { useLanguage } from '../i18n/LanguageContext';
import { strings } from '../i18n/strings';
import type { DishDetailProps } from '../navigation/types';
import { colors, fonts, radius, spacing } from '../theme/theme';

export function DishDetailScreen({ navigation, route }: DishDetailProps) {
  const { dish } = route.params;
  const insets = useSafeAreaInsets();
  const { language } = useLanguage();
  const s = strings[language];
  const recipe = findRecipe(dish.name);

  const description =
    language === 'fi'
      ? DISH_DESCRIPTIONS_FI[dish.id] ?? dish.description
      : dish.description;

  return (
    <View style={styles.screen}>
      <ScreenHeader
        eyebrow={dish.category}
        title={dish.name}
        onBack={navigation.goBack}
      />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + spacing.xxl },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.photoWrap, recipe ? styles.photoWrapWithCard : undefined]}>
          {dish.imageUrl ? (
            <Image
              source={typeof dish.imageUrl === 'string' ? { uri: dish.imageUrl } : dish.imageUrl}
              style={styles.photo}
              resizeMode="cover"
              accessibilityLabel={s.dish.photoOf(dish.name)}
            />
          ) : (
            <View style={[styles.photo, styles.photoPlaceholder]}>
              <Icon source="silverware-fork-knife" size={48} color={colors.muted} />
            </View>
          )}

          {recipe && (
            <View style={styles.difficultyCard}>
              <Text style={styles.difficultyLabel}>{s.dish.difficulty}</Text>
              <Text style={styles.difficultyValue}>{s.difficulty[recipe.difficulty]}</Text>
            </View>
          )}
        </View>

        {!!description && <Text style={styles.description}>{description}</Text>}

        {recipe && <RecipeSection recipe={recipe} />}

        {!recipe && (
          <View style={styles.noRecipe}>
            <Icon source="book-open-variant" size={32} color={colors.muted} />
            <Text style={styles.noRecipeText}>{s.dish.comingSoon(dish.name)}</Text>
          </View>
        )}

        <Button
          mode="contained"
          onPress={() => navigation.navigate('Nearby')}
          style={styles.ctaButton}
          contentStyle={styles.ctaContent}
          labelStyle={styles.ctaLabel}
          icon="map-marker"
        >
          {s.dish.findRestaurants(dish.name)}
        </Button>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingHorizontal: spacing.md, paddingTop: spacing.sm, gap: spacing.xl },
  photoWrap: {
    borderRadius: 28,
    backgroundColor: colors.paper,
    shadowColor: '#4A0F14',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 8,
  },
  photoWrapWithCard: { marginBottom: 30 },
  photo: { width: '100%', height: 380, borderRadius: 28, backgroundColor: colors.redSoft },
  photoPlaceholder: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.paper },
  difficultyCard: {
    position: 'absolute',
    bottom: -30,
    left: '14%',
    right: '14%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderRadius: radius.md + 4,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 6,
  },
  difficultyLabel: { fontFamily: fonts.regular, fontSize: 14, color: colors.muted },
  difficultyValue: { fontFamily: fonts.bold, fontSize: 18, color: colors.green },
  description: { fontFamily: fonts.serif, fontSize: 22, lineHeight: 30, color: colors.ink },
  noRecipe: { alignItems: 'center', paddingVertical: spacing.xl, gap: spacing.md },
  noRecipeText: { fontFamily: fonts.regular, fontSize: 14, color: colors.muted, textAlign: 'center' },
  ctaButton: { borderRadius: 14 },
  ctaContent: { minHeight: 56 },
  ctaLabel: { fontFamily: fonts.bold, fontSize: 16 },
});