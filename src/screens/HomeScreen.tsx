import { useMemo, useRef, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button, Icon, Searchbar, Text } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ClocheExplorer, DropIn } from '../components/ClocheExplorer';
import { DishCard } from '../components/DishCard';
import { LanguageSwitch } from '../components/LanguageSwitch';
import { EmptyView } from '../components/StateViews';
import {
  DISH_CATEGORIES,
  getPopularDishes,
  searchDishes,
} from '../data/dishes';
import { useLanguage } from '../i18n/LanguageContext';
import { strings } from '../i18n/strings';
import type { HomeProps } from '../navigation/types';
import { colors, fonts, radius, spacing } from '../theme/theme';
import type { Dish } from '../types';

export function HomeScreen({ navigation }: HomeProps) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const compact = width <= 390;
  const { language } = useLanguage();
  const s = strings[language].home;

  const scrollRef = useRef<any>(null);

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [clocheOpen, setClocheOpen] = useState(false);

  const popularDishes = useMemo(() => getPopularDishes(), []);

  const showFullList = query.trim().length > 0 || activeCategory !== 'All';

  const filteredDishes = useMemo(() => {
    if (!showFullList) return [];
    let dishes = searchDishes(query);
    if (activeCategory !== 'All') {
      dishes = dishes.filter((d) => d.category === activeCategory);
    }
    return dishes;
  }, [query, activeCategory, showFullList]);

  const openDish = (dish: Dish) => {
    navigation.navigate('DishDetail', { dish });
  };

  const openNearby = () => {
    navigation.navigate('Nearby');
  };

  const selectCategory = (cat: string) => {
    setActiveCategory(cat);
    setClocheOpen(false);
    scrollRef.current?.scrollTo({ y: 300, animated: true });
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + spacing.xxl },
        ]}
      >
        <LinearGradient
          colors={[colors.heroStart, colors.heroEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.hero, { paddingTop: insets.top + spacing.xl }]}
        >
          <View style={styles.brandRow}>
            <View style={styles.brand}>
              <View style={styles.brandMark}>
                <Icon source="silverware-fork-knife" size={22} color={colors.red} />
              </View>
              <View style={styles.brandText}>
                <Text style={styles.brandEyebrow}>{s.brandEyebrow}</Text>
                <Text style={styles.brandTitle} accessibilityRole="header">
                  {s.brandTitle}
                </Text>
              </View>
            </View>
            <LanguageSwitch light />
          </View>

          <Text style={styles.kicker}>{s.kicker}</Text>
          <Text style={styles.heroTitle}>{s.heroTitle}</Text>
          <Text style={styles.heroCopy}>{s.heroCopy}</Text>

          <Searchbar
            placeholder={s.searchPlaceholder}
            value={query}
            onChangeText={setQuery}
            style={styles.searchbar}
            inputStyle={styles.searchInput}
            iconColor={colors.muted}
            placeholderTextColor={colors.muted}
          />
        </LinearGradient>

        {!query && activeCategory === 'All' && popularDishes.length > 0 && (
          <View style={styles.popularSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{s.popularTitle}</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>
                  {s.dishesCount(popularDishes.length)}
                </Text>
              </View>
            </View>
            {popularDishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                onPress={openDish}
                isWide
              />
            ))}
          </View>
        )}

        <ClocheExplorer
          categories={DISH_CATEGORIES}
          activeCategory={activeCategory}
          open={clocheOpen}
          onToggleOpen={() => setClocheOpen((v) => !v)}
          onSelectCategory={selectCategory}
        />

        {showFullList && (
          <Text style={styles.resultsCount}>
            {s.resultsCount(
              filteredDishes.length,
              activeCategory !== 'All'
                ? strings[language].category[activeCategory]
                : undefined
            )}
          </Text>
        )}

        {showFullList ? (
          filteredDishes.length === 0 ? (
            <EmptyView message={s.empty} />
          ) : (
            <View key={activeCategory} style={styles.grid}>
              {filteredDishes.map((dish, index) => (
                <View
                  key={dish.id}
                  style={compact ? styles.fullWidth : styles.halfWidth}
                >
                  <DropIn index={index}>
                    <DishCard
                      dish={dish}
                      onPress={openDish}
                      isWide={compact}
                    />
                  </DropIn>
                </View>
              ))}
            </View>
          )
        ) : null}
      </ScrollView>

      <View style={[styles.ctaBar, { paddingBottom: insets.bottom + spacing.md }]}>
        <Button
          mode="contained"
          onPress={openNearby}
          style={styles.ctaButton}
          contentStyle={styles.ctaContent}
          icon="map-marker"
        >
          {s.cta}
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  hero: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },
  brand: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  brandMark: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.onHero,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: { flex: 1 },
  brandEyebrow: {
    fontFamily: fonts.medium,
    fontSize: 10,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.kickerOnHero,
  },
  brandTitle: { fontFamily: fonts.serif, fontSize: 20, color: colors.onHero },
  kicker: {
    fontFamily: fonts.medium,
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.kickerOnHero,
    marginBottom: spacing.sm,
  },
  heroTitle: {
    fontFamily: fonts.serif,
    fontSize: 36,
    lineHeight: 42,
    color: colors.onHero,
    marginBottom: spacing.md,
  },
  heroCopy: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 22,
    color: colors.onHeroMuted,
    marginBottom: spacing.xl,
  },
  searchbar: {
    backgroundColor: colors.paper,
    borderRadius: radius.lg,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  searchInput: { fontFamily: fonts.regular, fontSize: 15, color: colors.ink },
  popularSection: { paddingHorizontal: spacing.lg, paddingTop: spacing.xl },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  sectionTitle: { fontFamily: fonts.serif, fontSize: 28, color: colors.ink },
  countBadge: {
    backgroundColor: colors.greenSoft,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  countText: { fontFamily: fonts.medium, fontSize: 12, color: colors.green },
  resultsCount: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.muted,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  listContent: { paddingBottom: spacing.xxl },
  fullWidth: { paddingHorizontal: spacing.lg },
  halfWidth: { flex: 1, paddingHorizontal: spacing.xs },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
  },
  ctaBar: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    backgroundColor: colors.cream,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  ctaButton: { borderRadius: radius.lg },
  ctaContent: { paddingVertical: spacing.sm },
});