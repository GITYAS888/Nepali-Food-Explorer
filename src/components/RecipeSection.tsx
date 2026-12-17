import { StyleSheet, View } from 'react-native';
import { Icon, Text } from 'react-native-paper';

import { RECIPES_FI } from '../data/recipesFi';
import { useLanguage } from '../i18n/LanguageContext';
import { strings } from '../i18n/strings';
import { colors, fonts, radius, spacing } from '../theme/theme';

type RecipeView = {
  dishId?: string;
  prepMinutes: number;
  cookMinutes: number;
  serves: number;
  ingredients: Array<{ amount: string; item: string }>;
  steps: string[];
};

function SectionTitle({
  icon,
  kicker,
  title,
}: {
  icon: string;
  kicker: string;
  title: string;
}) {
  return (
    <View style={styles.titleRow}>
      <View style={styles.iconTile}>
        <Icon source={icon} size={24} color={colors.red} />
      </View>
      <View style={styles.titleText}>
        <Text style={styles.kicker}>{kicker}</Text>
        <Text style={styles.heading} accessibilityRole="header">
          {title}
        </Text>
      </View>
    </View>
  );
}

export function RecipeSection({ recipe }: { recipe: RecipeView }) {
  const { language } = useLanguage();
  const s = strings[language].recipe;

  const fi = language === 'fi' && recipe.dishId ? RECIPES_FI[recipe.dishId] : undefined;
  const ingredients = fi?.ingredients ?? recipe.ingredients;
  const steps = fi?.steps ?? recipe.steps;

  const translateAmount = (amount: string) =>
    amount === 'To taste' ? s.toTaste : amount;

  const facts = [
    { label: s.prep, value: `${recipe.prepMinutes} min` },
    { label: s.cook, value: `${recipe.cookMinutes} min` },
    { label: s.serves, value: String(recipe.serves) },
  ];

  return (
    <View style={styles.wrap}>
      <View style={styles.facts}>
        {facts.map((fact, index) => (
          <View
            key={fact.label}
            style={[styles.fact, index < facts.length - 1 && styles.factDivider]}
          >
            <Text style={styles.factLabel}>{fact.label}</Text>
            <Text style={styles.factValue}>{fact.value}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <SectionTitle icon="chef-hat" kicker={s.whatYouNeed} title={s.ingredients} />
        <View style={styles.grid}>
          {ingredients.map((ingredient, index) => (
            <View key={`${index}-${ingredient.item}`} style={styles.ingredient}>
              <Text style={styles.amount}>{translateAmount(ingredient.amount)}</Text>
              <Text style={styles.item}>{ingredient.item}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <SectionTitle
          icon="format-list-bulleted"
          kicker={s.method}
          title={s.preparation}
        />
        <View style={styles.steps}>
          {steps.map((step, index) => (
            <View key={`${index}-${step}`} style={styles.step}>
              <Text style={styles.stepNumber}>
                {String(index + 1).padStart(2, '0')}
              </Text>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 32 },
  facts: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.line,
  },
  fact: { flex: 1, gap: 6, paddingVertical: spacing.lg + 2, paddingHorizontal: spacing.lg },
  factDivider: { borderRightWidth: 1, borderRightColor: colors.line },
  factLabel: {
    fontFamily: fonts.regular,
    fontSize: 12,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  factValue: { fontFamily: fonts.medium, fontSize: 22, color: colors.ink },
  section: { gap: spacing.lg },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  titleText: { flex: 1 },
  iconTile: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.redSoft,
  },
  kicker: {
    fontFamily: fonts.bold,
    fontSize: 12,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.red,
  },
  heading: { fontFamily: fonts.serif, fontSize: 30, lineHeight: 36, color: colors.ink },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  ingredient: {
    width: '47%',
    gap: 6,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  amount: {
    fontFamily: fonts.bold,
    fontSize: 12,
    textTransform: 'uppercase',
    color: colors.red,
  },
  item: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 22, color: colors.ink },
  steps: { gap: spacing.md },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.paper,
  },
  stepNumber: { fontFamily: fonts.serif, fontSize: 28, color: colors.red },
  stepText: { flex: 1, fontFamily: fonts.regular, fontSize: 16, lineHeight: 23, color: '#514A43' },
});