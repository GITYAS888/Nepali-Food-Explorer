import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Icon, Text } from 'react-native-paper';
import { useLanguage } from '../i18n/LanguageContext';
import { strings } from '../i18n/strings';
import { colors, fonts, spacing } from '../theme/theme';

export function LoadingView({ message }: { message: string }) {
  return (
    <View style={styles.box} accessibilityRole="progressbar" accessibilityLabel={message}>
      <ActivityIndicator size="large" color={colors.red} />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

type ErrorViewProps = {
  message: string;
  title?: string;
  onRetry?: () => void;
};

export function ErrorView({ message, title, onRetry }: ErrorViewProps) {
  const { language } = useLanguage();
  const s = strings[language].state;
  const shownTitle = title ?? s.errorTitle;
  
  return (
    <View style={styles.box} accessibilityRole="alert">
      <Icon source="alert-circle-outline" size={40} color={colors.red} />
      <Text style={styles.title}>{shownTitle}</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry && (
        <Button mode="contained" onPress={onRetry} style={styles.button}>
          Try again
        </Button>
      )}
    </View>
  );
}

export function EmptyView({ message, icon = 'magnify' }: { message: string; icon?: string }) {
  return (
    <View style={styles.box}>
      <Icon source={icon} size={40} color={colors.muted} />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxl,
    gap: spacing.md,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 18,
    color: colors.ink,
  },
  message: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 20,
  },
  button: {
    marginTop: spacing.sm,
  },
});