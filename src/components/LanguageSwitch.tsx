import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { useLanguage } from '../i18n/LanguageContext';
import { colors, fonts, radius } from '../theme/theme';

type Props = {
  light?: boolean;
};

export function LanguageSwitch({ light }: Props) {
  const { language, setLanguage } = useLanguage();

  return (
    <View style={[styles.wrap, light && styles.wrapLight]}>
      <Pressable
        onPress={() => setLanguage('en')}
        style={[styles.item, language === 'en' && styles.active]}
        accessibilityRole="button"
        accessibilityLabel="English"
      >
        <Text style={[styles.text, language === 'en' && styles.activeText]}>EN</Text>
      </Pressable>
      <Pressable
        onPress={() => setLanguage('fi')}
        style={[styles.item, language === 'fi' && styles.active]}
        accessibilityRole="button"
        accessibilityLabel="Suomi"
      >
        <Text style={[styles.text, language === 'fi' && styles.activeText]}>FI</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    backgroundColor: colors.paper,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: 'hidden',
  },
  wrapLight: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderColor: 'rgba(255,255,255,0.35)',
  },
  item: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  active: {
    backgroundColor: colors.red,
  },
  text: {
    fontFamily: fonts.bold,
    fontSize: 12,
    color: colors.ink,
  },
  activeText: {
    color: colors.onHero,
  },
});