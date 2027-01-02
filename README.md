# PURANAH (पुराण)

**Ancient Wisdom. Reimagined for Everyone.**

A cross-platform React Native + Expo ecosystem for Hindu scriptures, Puranas, Vedic knowledge, interactive mythology storytelling, character exploration, devotional audio & 108-bead Japa practice, and a provider-independent scripture study AI assistant.

> **Project status:** Active staged implementation. See [`DEVELOPMENT_PROGRESS.md`](./DEVELOPMENT_PROGRESS.md) for verified completed stages, reusable baseline modules, pending roadmap stages (Stages 2–13), test results, and required credentials/content.

---

## Key Highlights

- **Signature Unified 3D Emblem** (`assets/3d/puranah-emblem.glb`, `assets/brand/`, `src/components/brand/`, `src/components/three/`):
  - Combines a stepped Hindu Temple Shikhara, 12-petal sacred Lotus Mandala halo, Pranav Om (`ॐ`), open ancient scripture pages, and bound Pothi manuscript base into one cohesive silhouette readable even at `48×48` px.
  - Includes Primary 3D PNG, Transparent PNG, SVG vector, Monochrome SVG/PNG, App Icon, Adaptive Icon layers, Favicon, Lottie animation JSON, and a valid binary glTF 2.0 `.glb` model (`8 meshes`, `5,144 triangles`, `4 PBR materials`).
- **5-Scene Cinematic App Opening (`src/app/intro.tsx`, ~9 seconds)**:
  1. Deep maroon opening with golden particles, radiant light, and optional gentle instrumental tanpura/bell audio
  2. Live Three.js / React Three Fiber 3D metallic gold emblem assembly
  3. `PURANAH` / `पुराण` wordmark with animated Krishna Morpankh (peacock feather) stroke
  4. Sacred red silk cloth parting from the center with zari gold border glow
  5. Eight emerging sacred scriptures (`Bhagavad Gita`, `Shiva Purana`, `Bhagavata Purana`, `Vishnu Purana`, `Rigveda`, `Yajurveda`, `Ramayana`, `Mahabharata`) -> `"Welcome to PURANAH"`
  - Includes `Skip Intro`, `Sound / Mute` toggle, interactive scene stepper, and persisted intro preferences.
- **Full Functional Ecosystem**:
  - **Onboarding** (`/onboarding`): Audience mode, curiosity topics, theme & soundscape setup.
  - **Home** (`/(tabs)`): Daily Shloka (Sanskrit + IAST + EN + HI + bell chime + bookmark), Continue Reading, quick spiritual widgets, Scripture Shelves, Featured Story, Character Spotlight.
  - **Library** (`/(tabs)/library`): Search, category filters, offline-first toggles, reading progress.
  - **Warm Ivory / Night Maroon Reader** (`/reader/[scriptureId]/[chapterId]`): Independent Sanskrit, IAST, English & Hindi toggles, font sizing, word-by-word glossary, bookmarking, and personal notes modal.
  - **Interactive Mythology Stories** (`/(tabs)/stories`, `/story/[id]`): Episodic visual chapters, perspective choices, reflection prompts, character cameos.
  - **Devotional Audio & 108-Bead Japa Counter** (`/(tabs)/devotional`): `expo-audio` playback over bundled instrumental soundscapes, persistent Mini Audio Player, explicit audio authenticity badges, and haptic 108-bead Rudraksha counter.
  - **Characters, Quiz & 3D Brand Lab** (`/(tabs)/explore`, `/character/[id]`, `/quiz`, `/brand-showcase`).
  - **Acharya AI Companion** (`/companion`): Provider-independent adapter (`demo`, `supabase-edge`, `fastapi-proxy`). Default grounded Demo Mode cites real bundled verses with zero private API keys in the client.
  - **Profile, Auth & Sync Queue** (`/profile`): Supabase Auth (or Offline Guest Mode), Theme switch (`Maroon Night` / `Warm Ivory` / `System`), Replay Intro, Sync Queue inspector & flush action.

## Validation Commands

```bash
npx tsc --noEmit
npx expo lint
npx expo-doctor
```

## Quick Start

```bash
npm ci
copy .env.example .env
npx expo start --web
# or
npx expo start --android
npx expo start --ios
```

## Backend & AI Architecture

- **Supabase SQL & RLS**: `supabase/migrations/0001_initial_schema.sql` and `supabase/seed.sql`
- **Supabase Edge Function**: `supabase/functions/ai-companion/index.ts` (server-side Gemini / OpenAI-compatible routing)
- **Optional FastAPI Proxy**: `backend/fastapi_proxy/` (see its `README.md`)
- Private API keys (`GEMINI_API_KEY`, `OPENAI_API_KEY`) must **never** be placed in `EXPO_PUBLIC_*` client variables.

## Audio Authenticity

Bundled audio (`tanpura-ambient.wav`, `temple-bell.wav`) consists strictly of original synthesized peaceful instrumental sounds. The opening mantra **`ॐ गं गणपतये नमः॥`** uses a clearly labeled slot awaiting a licensed, human-reviewed recording — see [`assets/audio/README.md`](assets/audio/README.md).

## Regenerating Brand / 3D / Audio Assets

```bash
python scripts/generate_puranah_assets.py
```
