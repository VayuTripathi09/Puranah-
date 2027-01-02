/**
 * PURANAH (पुराण) — Core Brand Palette & Theme Tokens
 * Ancient Wisdom. Reimagined for Everyone.
 */

export const BRAND_COLORS = {
  vermilion: '#A83216',
  saffron: '#F28C28',
  templeGold: '#D5A441',
  deepMaroon: '#32111D',
  warmIvory: '#FFF1D6',

  // Supporting sacred palette
  antiqueGold: '#B88636',
  lightSaffron: '#FCE2B5',
  cream: '#FFF9EE',
  darkBrown: '#44271D',
  mutedGold: '#E5C77D',

  // Cinematic & Morpankh accents
  maroonObsidian: '#1D0810',
  maroonElevated: '#421826',
  maroonSoft: '#521E2F',
  vermilionBright: '#C94524',
  vermilionDeep: '#6B1C14',
  morpankhEmerald: '#0E7C66',
  morpankhTurquoise: '#1BA9A0',
  morpankhRoyalBlue: '#1D4E89',
  morpankhIndigo: '#14274E',

  // Semantic
  success: '#2E7D4F',
  warning: '#D97706',
  error: '#B91C1C',
  info: '#1D4E89',
} as const;

export type ThemeMode = 'dark' | 'light' | 'system';

export interface PuranahTheme {
  mode: 'dark' | 'light';
  isDark: boolean;
  colors: {
    background: string;
    backgroundElevated: string;
    backgroundSubtle: string;
    surface: string;
    surfacePressed: string;
    surfaceBorder: string;
    surfaceBorderStrong: string;
    readingSurface: string;
    readingText: string;
    readingMuted: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    textOnAccent: string;
    textOnMaroon: string;
    primary: string;
    primaryPressed: string;
    secondary: string;
    gold: string;
    goldMuted: string;
    goldDeep: string;
    vermilion: string;
    tabBarBackground: string;
    tabBarBorder: string;
    tabActive: string;
    tabInactive: string;
    headerBackground: string;
    badgeBackground: string;
    badgeText: string;
    overlay: string;
    shimmer: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  radius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    pill: number;
  };
  shadows: {
    card: {
      shadowColor: string;
      shadowOffset: { width: number; height: number };
      shadowOpacity: number;
      shadowRadius: number;
      elevation: number;
    };
    glowGold: {
      shadowColor: string;
      shadowOffset: { width: number; height: number };
      shadowOpacity: number;
      shadowRadius: number;
      elevation: number;
    };
  };
}

const SHARED_METRICS = {
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 },
  radius: { sm: 8, md: 14, lg: 20, xl: 28, pill: 999 },
};

export const DARK_THEME: PuranahTheme = {
  mode: 'dark',
  isDark: true,
  colors: {
    background: BRAND_COLORS.maroonObsidian,
    backgroundElevated: BRAND_COLORS.deepMaroon,
    backgroundSubtle: '#280D17',
    surface: '#3D1624',
    surfacePressed: '#4C1D2D',
    surfaceBorder: 'rgba(213, 164, 65, 0.24)',
    surfaceBorderStrong: 'rgba(213, 164, 65, 0.56)',
    readingSurface: '#2A1019',
    readingText: BRAND_COLORS.warmIvory,
    readingMuted: '#D6BFA0',
    textPrimary: BRAND_COLORS.warmIvory,
    textSecondary: BRAND_COLORS.mutedGold,
    textMuted: '#C5A78C',
    textOnAccent: BRAND_COLORS.maroonObsidian,
    textOnMaroon: BRAND_COLORS.warmIvory,
    primary: BRAND_COLORS.templeGold,
    primaryPressed: BRAND_COLORS.antiqueGold,
    secondary: BRAND_COLORS.saffron,
    gold: BRAND_COLORS.templeGold,
    goldMuted: BRAND_COLORS.mutedGold,
    goldDeep: BRAND_COLORS.antiqueGold,
    vermilion: BRAND_COLORS.vermilion,
    tabBarBackground: '#240B14',
    tabBarBorder: 'rgba(213, 164, 65, 0.25)',
    tabActive: BRAND_COLORS.saffron,
    tabInactive: '#B89A82',
    headerBackground: '#260C15',
    badgeBackground: 'rgba(242, 140, 40, 0.18)',
    badgeText: BRAND_COLORS.lightSaffron,
    overlay: 'rgba(20, 6, 11, 0.82)',
    shimmer: 'rgba(255, 241, 214, 0.08)',
  },
  ...SHARED_METRICS,
  shadows: {
    card: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.42,
      shadowRadius: 16,
      elevation: 8,
    },
    glowGold: {
      shadowColor: BRAND_COLORS.templeGold,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.32,
      shadowRadius: 14,
      elevation: 6,
    },
  },
};

export const LIGHT_THEME: PuranahTheme = {
  mode: 'light',
  isDark: false,
  colors: {
    background: BRAND_COLORS.cream,
    backgroundElevated: BRAND_COLORS.warmIvory,
    backgroundSubtle: '#F6E8CC',
    surface: '#FFFFFF',
    surfacePressed: BRAND_COLORS.lightSaffron,
    surfaceBorder: 'rgba(184, 134, 54, 0.28)',
    surfaceBorderStrong: 'rgba(168, 50, 22, 0.45)',
    readingSurface: BRAND_COLORS.warmIvory,
    readingText: BRAND_COLORS.darkBrown,
    readingMuted: '#7A5442',
    textPrimary: BRAND_COLORS.deepMaroon,
    textSecondary: BRAND_COLORS.darkBrown,
    textMuted: '#7D5B4B',
    textOnAccent: BRAND_COLORS.cream,
    textOnMaroon: BRAND_COLORS.warmIvory,
    primary: BRAND_COLORS.vermilion,
    primaryPressed: BRAND_COLORS.vermilionDeep,
    secondary: BRAND_COLORS.saffron,
    gold: BRAND_COLORS.antiqueGold,
    goldMuted: BRAND_COLORS.templeGold,
    goldDeep: '#8E6320',
    vermilion: BRAND_COLORS.vermilion,
    tabBarBackground: BRAND_COLORS.cream,
    tabBarBorder: 'rgba(184, 134, 54, 0.30)',
    tabActive: BRAND_COLORS.vermilion,
    tabInactive: '#8A6756',
    headerBackground: BRAND_COLORS.warmIvory,
    badgeBackground: 'rgba(242, 140, 40, 0.16)',
    badgeText: BRAND_COLORS.vermilionDeep,
    overlay: 'rgba(50, 17, 29, 0.62)',
    shimmer: 'rgba(213, 164, 65, 0.12)',
  },
  ...SHARED_METRICS,
  shadows: {
    card: {
      shadowColor: BRAND_COLORS.darkBrown,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.11,
      shadowRadius: 14,
      elevation: 4,
    },
    glowGold: {
      shadowColor: BRAND_COLORS.saffron,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.22,
      shadowRadius: 12,
      elevation: 4,
    },
  },
};
