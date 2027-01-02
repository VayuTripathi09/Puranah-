/**
 * PURANAH (पुराण) — Layout, Motion, Accessibility, and Z-Index Design Tokens
 */

export const MOTION_TOKENS = {
  fastMs: 180,
  standardMs: 320,
  slowMs: 600,
  cinematicMs: 900,
  reducedMotionMs: 1,
  introTimelineMs: {
    scene1End: 1000,
    scene2End: 3000,
    scene3End: 4500,
    scene4End: 7000,
    totalDuration: 9000,
    skipUnlockAt: 1000,
  },
} as const;

export const LAYOUT_TOKENS = {
  minTouchTarget: 44,
  screenHorizontalPadding: 16,
  sectionGap: 18,
  cardPadding: 16,
  maxReadingWidth: 680,
  maxContentWidth: 960,
  breakpoints: {
    compact: 360,
    tablet: 768,
    desktop: 1024,
  },
} as const;

export const Z_INDEX = {
  base: 0,
  elevated: 10,
  sticky: 20,
  overlay: 40,
  modal: 60,
  toast: 80,
} as const;
