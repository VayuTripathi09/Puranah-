/**
 * Extensible language registry for PURANAH (Section 5).
 * Only languages with verified translations should report `uiStringsReady: true`.
 */

import type { SupportedLanguageCode } from '@/types/models';

export interface LanguageOption {
  code: SupportedLanguageCode;
  englishName: string;
  nativeName: string;
  script: string;
  rtl: boolean;
  /** True only when core UI strings have been translated and verified. */
  uiStringsReady: boolean;
  /** True when bundled scripture texts include passages in this language. */
  scriptureContentAvailable: boolean;
}

export const SUPPORTED_LANGUAGES: readonly LanguageOption[] = [
  {
    code: 'en',
    englishName: 'English',
    nativeName: 'English',
    script: 'Latin',
    rtl: false,
    uiStringsReady: true,
    scriptureContentAvailable: true,
  },
  {
    code: 'hi',
    englishName: 'Hindi',
    nativeName: 'हिन्दी',
    script: 'Devanagari',
    rtl: false,
    uiStringsReady: false,
    scriptureContentAvailable: true,
  },
  {
    code: 'sa',
    englishName: 'Sanskrit',
    nativeName: 'संस्कृतम्',
    script: 'Devanagari',
    rtl: false,
    uiStringsReady: false,
    scriptureContentAvailable: true,
  },
  {
    code: 'bn',
    englishName: 'Bengali',
    nativeName: 'বাংলা',
    script: 'Bengali',
    rtl: false,
    uiStringsReady: false,
    scriptureContentAvailable: false,
  },
  {
    code: 'mr',
    englishName: 'Marathi',
    nativeName: 'मराठी',
    script: 'Devanagari',
    rtl: false,
    uiStringsReady: false,
    scriptureContentAvailable: false,
  },
  {
    code: 'gu',
    englishName: 'Gujarati',
    nativeName: 'ગુજરાતી',
    script: 'Gujarati',
    rtl: false,
    uiStringsReady: false,
    scriptureContentAvailable: false,
  },
  {
    code: 'ta',
    englishName: 'Tamil',
    nativeName: 'தமிழ்',
    script: 'Tamil',
    rtl: false,
    uiStringsReady: false,
    scriptureContentAvailable: false,
  },
  {
    code: 'te',
    englishName: 'Telugu',
    nativeName: 'తెలుగు',
    script: 'Telugu',
    rtl: false,
    uiStringsReady: false,
    scriptureContentAvailable: false,
  },
  {
    code: 'kn',
    englishName: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    script: 'Kannada',
    rtl: false,
    uiStringsReady: false,
    scriptureContentAvailable: false,
  },
  {
    code: 'ml',
    englishName: 'Malayalam',
    nativeName: 'മലയാളം',
    script: 'Malayalam',
    rtl: false,
    uiStringsReady: false,
    scriptureContentAvailable: false,
  },
  {
    code: 'pa',
    englishName: 'Punjabi',
    nativeName: 'ਪੰਜਾਬੀ',
    script: 'Gurmukhi',
    rtl: false,
    uiStringsReady: false,
    scriptureContentAvailable: false,
  },
] as const;

export function getLanguageByCode(code: SupportedLanguageCode): LanguageOption {
  return SUPPORTED_LANGUAGES.find((lang) => lang.code === code) ?? SUPPORTED_LANGUAGES[0];
}
