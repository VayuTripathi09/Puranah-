# PURANAH Audio Assets & Authenticity Policy

## Included Original Instrumental Audio
These files were generated procedurally as peaceful, original instrumental audio via `scripts/generate_puranah_assets.py`:

| File | Description | Duration | Verification Status |
| --- | --- | --- | --- |
| `tanpura-ambient.wav` | Soft C#-Sa / Pa / Sa' harmonic tanpura drone for Scene 1 & devotional meditation | 12.0s (loopable) | Original instrumental synthesis |
| `temple-bell.wav` | Warm brass temple bell (ghanta) chime with harmonic decay for Scene 1 & Japa milestones | 4.8s | Original instrumental synthesis |

## Sacred Opening Mantra Slot (`ॐ गं गणपतये नमः॥`)
In keeping with PURANAH's authenticity standards, **no synthetic text-to-speech recording is bundled or presented as an authentic Vedic chant.**

To enable the vocal opening mantra:
1. Obtain a properly licensed or original recording of **ॐ गं गणपतये नमः॥** (*Om Gam Ganapataye Namah*), reviewed for clear pronunciation and peaceful devotional delivery.
2. Save the short clip (recommended: 4–6 seconds, normalized to `-16 LUFS`, MP3 or WAV) at:
   ```text
   assets/audio/ganapati-mantra.mp3
   ```
3. Update `src/services/audio/catalog.ts` (`status: 'verified-recording'`, `artist`, `license`, and `reviewedBy`) and swap the `source` require in `src/services/audio/assets.ts`.
4. Users can always toggle sound/mantra playback off in Onboarding or Profile Settings; playback never autoplays unexpectedly when muted.
