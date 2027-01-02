/**
 * PURANAH (पुराण) — Canonical Brand Identity & Navigation Constants
 */

export const BRAND_IDENTITY = {
  englishName: 'PURANAH',
  hindiName: 'पुराण',
  tagline: 'Ancient Wisdom. Reimagined for Everyone.',
  openingMantra: 'ॐ गं गणपतये नमः॥',
  openingMantraIast: 'oṁ gaṁ gaṇapataye namaḥ ||',
  welcomeHeading: 'Welcome to PURANAH',
  welcomeSubtitle: 'Your journey through eternal wisdom begins.',
  scheme: 'puranah',
  emblemElements: [
    'Temple Shikhara',
    'Lotus Mandala',
    'Pranav Om',
    'Open Scripture',
    'Ancient Pothi',
  ] as const,
  openingScriptureTitles: [
    'Bhagavad Gita',
    'Shiva Purana',
    'Bhagavata Purana',
    'Vishnu Purana',
    'Rigveda',
    'Yajurveda',
    'Ramayana',
    'Mahabharata',
  ] as const,
} as const;

/**
 * Planned 5-tab architecture from Section 6 of the PURANAH specification.
 * Tab route realignment is scheduled for Stage 4 (Dashboard).
 */
export const PLANNED_PRIMARY_TABS = [
  { id: 'home', label: 'Home' },
  { id: 'explore', label: 'Explore' },
  { id: 'watch', label: 'Watch' },
  { id: 'library', label: 'Library' },
  { id: 'profile', label: 'Profile' },
] as const;
