/**
 * Typography tokens supporting Inter (English UI),
 * Noto Sans Devanagari (Hindi UI), and Noto Serif Devanagari (Sanskrit verses & Vedic diacritics).
 */

export const FONT_FAMILIES = {
  sansRegular: 'Inter_400Regular',
  sansMedium: 'Inter_500Medium',
  sansSemiBold: 'Inter_600SemiBold',
  sansBold: 'Inter_700Bold',
  sansExtraBold: 'Inter_800ExtraBold',

  devanagariRegular: 'NotoSansDevanagari_400Regular',
  devanagariMedium: 'NotoSansDevanagari_500Medium',
  devanagariSemiBold: 'NotoSansDevanagari_600SemiBold',
  devanagariBold: 'NotoSansDevanagari_700Bold',

  sanskritRegular: 'NotoSerifDevanagari_400Regular',
  sanskritSemiBold: 'NotoSerifDevanagari_600SemiBold',
  sanskritBold: 'NotoSerifDevanagari_700Bold',
} as const;

export const TYPE_SCALE = {
  heroTitle: {
    fontFamily: FONT_FAMILIES.sansExtraBold,
    fontSize: 34,
    lineHeight: 40,
    letterSpacing: 3.5,
  },
  pageTitle: {
    fontFamily: FONT_FAMILIES.sansBold,
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: 0.2,
  },
  sectionTitle: {
    fontFamily: FONT_FAMILIES.sansBold,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 0.2,
  },
  cardTitle: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 15,
    lineHeight: 20,
  },
  body: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 14,
    lineHeight: 21,
  },
  bodyMedium: {
    fontFamily: FONT_FAMILIES.sansMedium,
    fontSize: 14,
    lineHeight: 21,
  },
  caption: {
    fontFamily: FONT_FAMILIES.sansMedium,
    fontSize: 12,
    lineHeight: 16,
  },
  label: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.8,
    textTransform: 'uppercase' as const,
  },
  devanagariDisplay: {
    fontFamily: FONT_FAMILIES.sanskritBold,
    fontSize: 28,
    lineHeight: 42,
  },
  sanskritVerse: {
    fontFamily: FONT_FAMILIES.sanskritSemiBold,
    fontSize: 20,
    lineHeight: 34,
  },
  hindiBody: {
    fontFamily: FONT_FAMILIES.devanagariRegular,
    fontSize: 15,
    lineHeight: 25,
  },
} as const;
