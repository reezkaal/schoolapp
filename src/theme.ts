import { Platform, type TextStyle, type ViewStyle } from 'react-native';

export const colors = {
  primary: {
    50: '#EDF9F7',
    100: '#D4F0EC',
    200: '#A9E1DA',
    300: '#7BCFC5',
    400: '#4EBBAE',
    500: '#2BA89B',
    600: '#1E7F75',
    700: '#17635B',
    800: '#114842',
    900: '#0B302C',
  },
  secondary: {
    500: '#FFB84D',
    soft: '#FFF3DE',
  },
  accent: {
    coral: '#FF8A7A',
    lavender: '#B6A8F0',
    lavenderSoft: '#F1EEFC',
  },
  semantic: {
    success: '#34B27B',
    successSoft: '#E8F7F0',
    warning: '#F5A524',
    warningSoft: '#FEF4E2',
    error: '#E5534B',
    errorSoft: '#FCEBE9',
    info: '#4C9BE8',
    infoSoft: '#E9F3FC',
  },
  neutral: {
    bg: '#FFFBF4',
    surface: '#FFFFFF',
    surfaceAlt: '#FAF4E8',
    border: '#EFE8DC',
    textPrimary: '#2B2D42',
    textSecondary: '#6B6F80',
  },
  role: {
    admin: '#2BA89B',
    adminSoft: '#EDF9F7',
    guru: '#4C9BE8',
    guruSoft: '#E9F3FC',
    wali: '#B6A8F0',
    waliSoft: '#F1EEFC',
  },
} as const;

export const fontFamilies = {
  headingBold: 'Poppins_700Bold',
  bodyRegular: 'NunitoSans_400Regular',
  bodyMedium: 'NunitoSans_500Medium',
  bodySemiBold: 'NunitoSans_600SemiBold',
} as const;

export const typography: Record<
  'display' | 'h1' | 'h2' | 'body' | 'bodySemiBold' | 'caption',
  TextStyle
> = {
  display: {
    fontFamily: fontFamilies.headingBold,
    fontSize: 28,
    lineHeight: 36,
    color: colors.neutral.textPrimary,
  },
  h1: {
    fontFamily: fontFamilies.headingBold,
    fontSize: 22,
    lineHeight: 30,
    color: colors.neutral.textPrimary,
  },
  h2: {
    fontFamily: fontFamilies.headingBold,
    fontSize: 18,
    lineHeight: 26,
    color: colors.neutral.textPrimary,
  },
  body: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: 15,
    lineHeight: 22,
    color: colors.neutral.textPrimary,
  },
  bodySemiBold: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 15,
    lineHeight: 22,
    color: colors.neutral.textPrimary,
  },
  caption: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
    color: colors.neutral.textSecondary,
  },
};

export const spacing = {
  4: 4,
  8: 8,
  12: 12,
  16: 16,
  20: 20,
  24: 24,
  32: 32,
} as const;

export const radius = {
  button: 16,
  card: 20,
  chip: 999,
} as const;

/**
 * Shadow ringan (disederhanakan dari 2-layer drop shadow di design-system.png)
 * agar tetap hemat GPU/render di Android RAM 2-4 GB.
 */
export const shadows: Record<'none' | 'soft', ViewStyle> = {
  none: {
    elevation: 0,
  },
  soft: Platform.select<ViewStyle>({
    android: {
      elevation: 2,
      shadowColor: '#000000',
    },
    default: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 6,
    },
  }),
};

export const theme = {
  colors,
  fontFamilies,
  typography,
  spacing,
  radius,
  shadows,
} as const;
