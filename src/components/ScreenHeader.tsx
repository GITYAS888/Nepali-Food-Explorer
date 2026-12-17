import { StyleSheet, View } from 'react-native';
import { IconButton, Text } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLanguage } from '../i18n/LanguageContext';
import { strings } from '../i18n/strings';
import { LanguageSwitch } from './LanguageSwitch';
import { colors, fonts, spacing } from '../theme/theme';

type Props = {
  eyebrow: string;
  title: string;
  onBack: () => void;
};

export function ScreenHeader({ eyebrow, title, onBack }: Props) {
  const insets = useSafeAreaInsets();
  const { language } = useLanguage();

  return (
    <View style={[styles.bar, { paddingTop: insets.top + spacing.md }]}>
      <IconButton
        icon="arrow-left"
        size={24}
        onPress={onBack}
        accessibilityLabel={strings[language].header.back}
        containerColor="#FFFFFF"
        iconColor={colors.ink}
        style={styles.back}
      />
      <View style={styles.titles}>
        <Text style={styles.eyebrow}>{eyebrow}</Text>
        <Text style={styles.title} numberOfLines={1} accessibilityRole="header">
          {title}
        </Text>
      </View>
      <LanguageSwitch />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    backgroundColor: colors.cream,
    gap: spacing.md,
  },
  back: {
    margin: 0,
  },
  titles: {
    flex: 1,
  },
  eyebrow: {
    fontFamily: fonts.medium,
    fontSize: 11,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.red,
  },
  title: {
    fontFamily: fonts.serif,
    fontSize: 24,
    color: colors.ink,
  },
});