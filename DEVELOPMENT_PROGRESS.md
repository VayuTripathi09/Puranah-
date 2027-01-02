# PURANAH (पुराण) — Development Progress

**Tagline:** Ancient Wisdom. Reimagined for Everyone.  
**Last Updated:** 2027-01-01  
**Current Stage Completed:** Stage 1 — Foundation  
**Next Planned Stage:** Stage 2 — Branding and Opening

---

## 1. Stage Completion Tracker

| Stage | Scope | Status | Notes |
| --- | --- | --- | --- |
| **Stage 1** | Foundation (Repo audit, Expo/TS/ESLint, tokens, env, Supabase client, modular boundaries) | **Completed & Verified** | `tsc`, `expo lint`, and `expo-doctor` (20/20) all pass. |
| **Stage 2** | Branding and Opening (Emblem, Wordmark lockup, 3D assembly, Morpankh, Silk cloth, 8 Scriptures, Mantra audio, reduced motion) | **Pending (Next)** | Reusable baseline exists in `src/app/intro.tsx`, `src/components/brand/`, `src/components/three/`, and `assets/brand/`; requires alignment to Section 3 & 4 specs. |
| **Stage 3** | User Entry (5-slide onboarding, full Auth flows incl. Forgot Password/Email Verification/Google Sign-In/Guest, Profile setup, 11 languages) | **Pending** | Existing 3-step onboarding (`src/app/onboarding.tsx`) and inline profile email auth (`src/app/profile.tsx`) will be expanded. |
| **Stage 4** | Dashboard & Main Navigation (5 tabs: Home, Explore, Watch, Library, Profile; 12 dashboard sections) | **Pending** | Existing tabs are Home, Library, Stories, Devotional, Explore; will realign to spec tabs and dashboard sections. |
| **Stage 5** | Scripture Engine (Expanded categories, editions/translators, Read/Listen/Watch/Characters 4-experience book detail, in-text search, highlights) | **Pending** | Existing reader (`src/app/reader/[scriptureId]/[chapterId].tsx`) and sample corpus (`src/data/scriptures.ts`) will be reused and extended. |
| **Stage 6** | Audio and Video (Narrated audio playback speed/background/repeat, `expo-video` player, vertical short-video feed, episode series, captions) | **Pending** | Instrumental audio engine exists (`expo-audio`); video playback contract created in `src/services/video/`. |
| **Stage 7** | Character Universe (Expanded Mahabharata/Ramayana/Shaiva roster, timelines, family trees, relationship maps, regional tradition labels) | **Pending** | Initial character directory exists (`src/data/characters.ts`, `src/app/character/[id].tsx`). |
| **Stage 8** | Devotional Experience (Morning/Evening/Deity Aartis, Hanuman Chalisa, Bhajans, Stuti, Stotras, lyrics/meanings, playlists, notifications) | **Pending** | Initial devotional screen & 108-bead Japa counter exist (`src/app/(tabs)/devotional.tsx`). |
| **Stage 9** | Dharma AI (RAG pipeline, multilingual scripture-grounded answers, source citations, traditional vs modern distinction) | **Pending** | Provider-independent adapter, Edge Function, and FastAPI proxy exist; grounded Demo Mode works locally; RAG retrieval pipeline & multilingual prompt flows pending. |
| **Stage 10** | Personalisation & Journal (Private journal, daily reflections, separate read/listen/watch history, streaks, recommendations, festival calendar, shareable cards) | **Pending** | Bookmarks, verse notes, XP, and streaks exist in `useLibraryStore`; dedicated Journal and history views pending. |
| **Stage 11** | Backend & Offline (`expo-sqlite` local database, verified binary offline downloads, conflict-safe sync, full 24-entity SQL migrations & RLS) | **Pending** | Initial 14-table migration (`0001_initial_schema.sql`) and AsyncStorage sync queue exist; 10 remaining entities + SQLite pending. |
| **Stage 12** | Monetisation (PURANAH PLUS freemium plans, payment integration, trusted server-side entitlement validation) | **Pending** | Feature-flagged boundary created (`src/features/subscriptions/`, default `free`). |
| **Stage 13** | Quality Assurance (Device testing, navigation, animation/reduced motion, accessibility, performance, security, offline, build verification) | **Pending** | Continuous validation via `tsc`, `expo lint`, and `expo-doctor` active from Stage 1. |

---

## 2. Existing Repository Audit & Reusable Baseline

Inspected prior to any modifications. The repository already contains an Expo SDK 58 cross-platform baseline (`commit 57cf1d7`) with the following reusable assets and modules:

- **Expo / React Native / Metro setup:** `app.json`, `tsconfig.json` (`strict: true`, `@/*` aliases), `metro.config.js` (`.glb`/`.gltf`/`.wav` asset extensions + Three.js ESM resolution for Hermes), Google Fonts (`Inter`, `NotoSansDevanagari`, `NotoSerifDevanagari`).
- **Brand & 3D Assets:** `assets/3d/puranah-emblem.glb`, `assets/animations/puranah-emblem.json`, `assets/brand/*` (SVG, monochrome, 3D PNG, transparent PNG, app icon, favicon-48), `assets/images/sacred-silk-cloth.jpg`, `assets/audio/{tanpura-ambient.wav,temple-bell.wav}`, `scripts/generate_puranah_assets.py`.
- **UI & Brand Components:** `src/components/brand/{PuranahLogo,AnimatedPuranahLogo,MorpankhFeather,SacredOrnament}.tsx`, `src/components/three/PuranahEmblem3D{.tsx,.web.tsx}`, `src/components/ui/{SacredButton,ScriptureCoverCard,MiniAudioPlayer}.tsx`.
- **Screens & Navigation:** `src/app/{_layout,index,intro,onboarding,bookmarks,brand-showcase,companion,profile,quiz}.tsx`, `src/app/(tabs)/*`, `src/app/scripture/[id].tsx`, `src/app/reader/[scriptureId]/[chapterId].tsx`, `src/app/story/[id].tsx`, `src/app/character/[id].tsx`.
- **State, Services & Backend Scaffolds:** Zustand stores (`usePreferencesStore`, `useLibraryStore`, `useAudioStore`, `useCompanionStore`), `AuthContext`, `src/services/{supabase,ai,audio}/`, `supabase/migrations/0001_initial_schema.sql`, `supabase/seed.sql`, `supabase/functions/ai-companion/index.ts`, `backend/fastapi_proxy/`.

---

## 3. Stage 1 — Foundation Changes

### Files Created
- `eslint.config.js` — Expo SDK 58 flat ESLint config (`eslint-config-expo/flat`) with scoped `react/no-unknown-property` override for React Three Fiber components (`src/components/three/**`).
- `src/constants/brand.ts` — Canonical brand identity constants (`PURANAH`, `पुराण`, tagline `"Ancient Wisdom. Reimagined for Everyone."`, opening mantra, 8 opening scriptures, planned 5-tab spec).
- `src/constants/languages.ts` — Extensible 11-language registry (`en`, `hi`, `sa`, `bn`, `mr`, `gu`, `ta`, `te`, `kn`, `ml`, `pa`) with explicit readiness flags.
- `src/constants/env.ts` — Centralized typed public environment reader (`APP_ENV`) and `getMissingEnvironmentItems()` diagnostics helper.
- `src/constants/index.ts` — Barrel exports for constants.
- `src/theme/tokens.ts` — Motion timings (including intro scene milestones & reduced motion), responsive layout breakpoints, touch targets, and z-index layers.
- `src/hooks/useReducedMotion.ts` — Cross-platform OS reduced-motion accessibility hook.
- `src/services/offline/storage.ts` & `src/services/offline/index.ts` — Offline download registry foundation enforcing honesty (`status === 'downloaded'`).
- `src/services/sync/index.ts` — Canonical sync service boundary wrapping Supabase queue flush.
- `src/services/video/index.ts` — Typed Stage 6 video asset & subtitle boundary (zero fabricated media URLs).
- `src/features/{authentication,scriptures,storytelling,characters,devotional,dharma-ai,journal,downloads,subscriptions}/index.ts` — Modular domain boundaries keeping business logic outside `src/app/`.
- `DEVELOPMENT_PROGRESS.md` — This progress log.

### Files Updated
- `package.json` & `package-lock.json` — Installed dependencies cleanly and added SDK-compatible `eslint` (`^9.39.5`) and `eslint-config-expo` (`~58.0.4`) via `npx expo install --dev`.
- `app.json` — Updated web title tagline to `"PURANAH — Ancient Wisdom. Reimagined for Everyone."`.
- `.env.example` — Documented all safe `EXPO_PUBLIC_*` variables, added `EXPO_PUBLIC_ENABLE_SUBSCRIPTIONS=false`, reinforced server-side secret rule.
- `src/theme/colors.ts` & `src/theme/index.ts` — Aligned tagline header and re-exported layout/motion/z-index tokens.
- `src/types/models.ts` — Added foundational ecosystem contracts (`SupportedLanguageCode`, `AppEnvironment`, `SubscriptionTier`, `ScriptureEditionMeta`, `ListeningProgress`, `ViewingProgress`, `JournalEntry`, `Playlist`, `DownloadRecord`, `ContentReport`).
- `src/services/supabase/client.ts` — Wired to centralized `APP_ENV` and added `getSupabaseStatus()`.
- `src/services/ai/providers.ts` — Wired to centralized `APP_ENV`.
- `src/context/AuthContext.tsx` — Fixed `react-hooks/set-state-in-effect` lint violation.
- `src/app/intro.tsx` — Fixed `react-hooks/purity` (`Date.now()` in `useRef` initializer) and `react-hooks/set-state-in-effect` lint violations.
- `src/app/companion.tsx` — Fixed `react-hooks/purity` (`Date.now()` in render scope) using a pure module-level `createMessageId()` helper.
- `README.md` — Updated tagline to `"Ancient Wisdom. Reimagined for Everyone."`, added validation commands, and linked `DEVELOPMENT_PROGRESS.md`.

---

## 4. Dependencies & Environment Variables

### Key Installed Versions
- `expo`: `~58.1.5`
- `react`: `19.3.0` / `react-native`: `0.88.2`
- `expo-router`: `~58.1.2`
- `typescript`: `~6.0.3` (strict mode enabled)
- `eslint`: `^9.39.5` / `eslint-config-expo`: `~58.0.4`
- `react-native-reanimated`: `4.7.1`, `three`: `^0.188.0`, `@react-three/fiber`: `^9.8.2`
- `@supabase/supabase-js`: `^2.121.0`, `zustand`: `^5.1.1`

### Environment Variables
| Variable | Scope | Required For | Fallback When Missing |
| --- | --- | --- | --- |
| `EXPO_PUBLIC_SUPABASE_URL` | Client (Public) | Supabase Auth, Postgres, Storage, Sync | Offline Guest Mode (`AsyncStorage`) |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Client (Public) | Supabase client auth with RLS | Offline Guest Mode (`AsyncStorage`) |
| `EXPO_PUBLIC_AI_PROVIDER` | Client (Public) | `demo` \| `supabase-edge` \| `fastapi-proxy` | `demo` (local corpus-grounded) |
| `EXPO_PUBLIC_AI_PROXY_URL` | Client (Public) | Optional FastAPI backend proxy | Falls back to `demo` |
| `EXPO_PUBLIC_APP_ENV` | Client (Public) | `development` \| `staging` \| `production` | `development` |
| `EXPO_PUBLIC_ENABLE_SUBSCRIPTIONS` | Client (Public) | Stage 12 PURANAH PLUS feature flag | `false` (`free` tier) |
| `GEMINI_API_KEY` / `OPENAI_API_KEY` | Server Secret ONLY | Live Dharma AI in Edge Function / FastAPI | Local corpus Demo Mode |

---

## 5. Verification & Test Results (Stage 1)

| Command | Result | Notes |
| --- | --- | --- |
| `npx tsc --noEmit` | **PASS** (exit 0) | 0 TypeScript errors in strict mode. |
| `npx expo lint` | **PASS** (exit 0) | 0 errors, 0 warnings across all source files. |
| `npx expo-doctor` | **PASS** (20/20 checks) | No dependency, config, or SDK issues detected. |

---

## 6. Missing Credentials, Assets, Content & External Services

1. **Supabase Project Credentials:** Live `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` (plus Google OAuth provider configuration in Supabase Dashboard for Stage 3) are required to activate cloud authentication, storage, and sync.
2. **Server-Side AI Provider Keys:** `GEMINI_API_KEY` or `OPENAI_API_KEY` must be configured exclusively in Supabase Edge Function secrets (`supabase/functions/ai-companion`) or `backend/fastapi_proxy/.env` for live LLM responses (Stage 9).
3. **Reviewed Opening Mantra Vocal Recording:** `assets/audio/ganapati-mantra.mp3` (**ॐ गं गणपतये नमः॥**) is intentionally left empty awaiting a licensed, human-reviewed recording (see `assets/audio/README.md`).
4. **Licensed Scripture Editions, Devotional Recordings & Video Media:** Complete verified editions for the 18 Maha Puranas, 4 Vedas, Upanishads, Itihasas, regional translations (11 languages), devotional Aarti/Bhajan tracks, and animated storytelling video episodes require licensed/public-domain content ingestion (Stages 5, 6, 8).
5. **Payment & Entitlement Service (Stage 12):** Payment gateway (Google Play Billing / Apple IAP / Razorpay / RevenueCat) and server-side entitlement validation endpoint are not yet provisioned.

---

## 7. Known Limitations (As of Stage 1)

- `src/app/intro.tsx` still displays the previous tagline (`"Ancient Wisdom. Eternal Stories."`), places the Morpankh above the English wordmark instead of emerging near `पुराण`, and does not yet honor `useReducedMotion()` or stagger all 5 emblem sub-elements sequentially — scheduled for **Stage 2: Branding and Opening**.
- Bottom navigation currently uses 5 initial tabs (`Home`, `Library`, `Stories`, `Devotional`, `Explore`) rather than the specification's `Home`, `Explore`, `Watch`, `Library`, `Profile` — scheduled for **Stage 4: Dashboard**.
- Local persistence currently uses `AsyncStorage`; structured `expo-sqlite` offline storage and the remaining 10 database tables from Section 17 are scheduled for **Stage 11: Backend and Offline**.
- Runtime manual verification on physical Android/iOS devices and Metro web preview has not yet been performed in this session.
