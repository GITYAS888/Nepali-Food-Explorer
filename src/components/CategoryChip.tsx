import { Pressable, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { useLanguage } from '../i18n/LanguageContext';
import { strings } from '../i18n/strings';
import { colors, fonts, radius, spacing } from '../theme/theme';

type Props = {
  label: string;
  isActive: boolean;
  onPress: () => void;
};

export function CategoryChip({ label, isActive, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, isActive && styles.activeChip]}
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
    >
      <Text style={[styles.label, isActive && styles.activeLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    marginRight: spacing.sm,
  },
  activeChip: {
    backgroundColor: colors.red,
    borderColor: colors.red,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.ink,
  },
  activeLabel: {
    color: colors.onHero,
  },
});