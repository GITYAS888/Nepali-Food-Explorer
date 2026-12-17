import { MD3LightTheme, type MD3Theme } from 'react-native-paper';

export const colors = {
  cream: '#F5EFE7',
  paper: '#FFFDF9',
  red: '#A9292E',
  redDark: '#7E191F',
  redSoft: '#F1D9D6',
  ink: '#231F1B',
  muted: '#766D65',
  line: '#DDD3C8',
  gold: '#DCA43B',
  green: '#344B3D',
  greenSoft: '#DFE8DF',
  heroStart: '#4A0F14',
  heroEnd: '#99242A',
  onHero: '#FFFFFF',
  onHeroMuted: '#F4DEDD',
  kickerOnHero: '#EFB5B2',
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28 } as const;

export const radius = { sm: 7, md: 12, lg: 20, pill: 30 } as const;

export const fonts = {
  regular: 'DMSans_400Regular',
  medium: 'DMSans_500Medium',
  bold: 'DMSans_700Bold',
  serif: 'DMSerifDisplay_400Regular',
} as const;

export const theme: MD3Theme = {
  ...MD3LightTheme,
  roundness: 3,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.red,
    onPrimary: '#FFFFFF',
    primaryContainer: colors.redSoft,
    onPrimaryContainer: colors.redDark,
    secondary: colors.green,
    secondaryContainer: colors.greenSoft,
    onSecondaryContainer: colors.green,
    background: colors.cream,
    surface: colors.paper,
    onSurface: colors.ink,
    onSurfaceVariant: colors.muted,
    outline: colors.line,
    error: colors.red,
  },
};