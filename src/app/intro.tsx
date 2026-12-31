import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { MorpankhFeather } from '@/components/brand/MorpankhFeather';
import { PuranahLogo } from '@/components/brand/PuranahLogo';
import { SacredDivider } from '@/components/brand/SacredOrnament';
import { PuranahEmblem3D } from '@/components/three/PuranahEmblem3D';
import { SacredButton } from '@/components/ui/SacredButton';
import { OPENING_MANTRA } from '@/data/audio';
import { SCRIPTURES } from '@/data/scriptures';
import { playIntroAmbientSound, stopIntroAmbientSound } from '@/services/audio/engine';
import { usePreferencesStore } from '@/store/usePreferencesStore';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';

const INTRO_DURATION_MS = 9000;
const SCENE_LABELS = ['Dawn', 'Emblem', 'Morpankh', 'Silk Reveal', 'Scriptures'];

interface ParticleSpec {
  id: number;
  xPct: number;
  yPct: number;
  size: number;
  alpha: number;
  drift: number;
}

function GoldenParticle({ spec }: { spec: ParticleSpec }) {
  const y = useSharedValue(0);
  const o = useSharedValue(spec.alpha * 0.4);

  useEffect(() => {
    y.value = withRepeat(
      withSequence(
        withTiming(-spec.drift, { duration: 2400 + spec.id * 110, easing: Easing.inOut(Easing.sin) }),
        withTiming(spec.drift * 0.5, { duration: 2400 + spec.id * 110, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
    o.value = withRepeat(
      withSequence(
        withTiming(spec.alpha, { duration: 1500 + spec.id * 90 }),
        withTiming(spec.alpha * 0.25, { duration: 1500 + spec.id * 90 })
      ),
      -1,
      true
    );
  }, [y, o, spec]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: o.value,
    transform: [{ translateY: y.value }],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left: `${spec.xPct}%`,
          top: `${spec.yPct}%`,
          width: spec.size,
          height: spec.size,
          borderRadius: spec.size / 2,
          backgroundColor: spec.id % 3 === 0 ? BRAND_COLORS.warmIvory : BRAND_COLORS.templeGold,
        },
        animStyle,
      ]}
    />
  );
}

/**
 * PHASE 4 — 7–9 Second Choreographed Cinematic Opening Experience
 * Scene 1 (0–1.0s): Dark maroon + golden particles + light + gentle instrumental audio
 * Scene 2 (1.0–3.1s): Animated 3D PURANAH emblem emerging & unfolding
 * Scene 3 (3.0–4.6s): PURANAH / पुराण wordmark + animated Krishna Morpankh feather
 * Scene 4 (4.6–6.9s): Sacred red silk cloth reveal parting smoothly from the center
 * Scene 5 (6.8–9.0s): 8 ancient scriptures emerge around the central emblem -> Welcome
 */
export default function CinematicIntroScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const markIntroSeen = usePreferencesStore((s) => s.markIntroSeen);
  const hasCompletedOnboarding = usePreferencesStore((s) => s.hasCompletedOnboarding);
  const introSoundEnabled = usePreferencesStore((s) => s.introSoundEnabled);
  const setIntroSoundEnabled = usePreferencesStore((s) => s.setIntroSoundEnabled);
  const alwaysShowIntro = usePreferencesStore((s) => s.alwaysShowIntro);
  const setAlwaysShowIntro = usePreferencesStore((s) => s.setAlwaysShowIntro);

  const [elapsedMs, setElapsedMs] = useState(0);
  const [soundActive, setSoundActive] = useState(false);
  const startTimeRef = useRef<number>(Date.now());
  const offsetMsRef = useRef<number>(0);
  const completedRef = useRef(false);

  const featuredBooks = useMemo(() => SCRIPTURES.filter((s) => s.featuredInIntro), []);

  const particles = useMemo<ParticleSpec[]>(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        xPct: ((i * 37 + 11) % 92) + 4,
        yPct: ((i * 23 + 7) % 88) + 6,
        size: i % 4 === 0 ? 5 : i % 2 === 0 ? 3.5 : 2.5,
        alpha: 0.45 + ((i * 13) % 5) * 0.11,
        drift: 14 + (i % 4) * 8,
      })),
    []
  );

  // Scene index calculation
  const scene =
    elapsedMs < 1000
      ? 1
      : elapsedMs < 3100
        ? 2
        : elapsedMs < 4700
          ? 3
          : elapsedMs < 6900
            ? 4
            : 5;

  const canSkip = elapsedMs >= 950;
  const assemblyProgress = Math.min(1, Math.max(0, (elapsedMs - 950) / 1850));
  const silkOpenProgress = Math.min(1, Math.max(0, (elapsedMs - 5100) / 1600));
  const clothEase = 1 - Math.pow(1 - silkOpenProgress, 3);
  const curtainShift = clothEase * (width * 0.62);

  useEffect(() => {
    startTimeRef.current = Date.now();
    const timer = setInterval(() => {
      const next = offsetMsRef.current + (Date.now() - startTimeRef.current);
      if (next >= INTRO_DURATION_MS) {
        setElapsedMs(INTRO_DURATION_MS);
        clearInterval(timer);
      } else {
        setElapsedMs(next);
      }
    }, 50);

    return () => {
      clearInterval(timer);
      stopIntroAmbientSound();
    };
  }, []);

  useEffect(() => {
    if (introSoundEnabled && Platform.OS !== 'web') {
      playIntroAmbientSound(true);
      setSoundActive(true);
    }
    return () => stopIntroAmbientSound();
  }, [introSoundEnabled]);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    stopIntroAmbientSound();
    markIntroSeen();
    if (hasCompletedOnboarding) {
      router.replace('/(tabs)');
    } else {
      router.replace('/onboarding');
    }
  }, [markIntroSeen, hasCompletedOnboarding, router]);

  const toggleSound = () => {
    const next = !introSoundEnabled;
    setIntroSoundEnabled(next);
    if (next) {
      playIntroAmbientSound(true);
      setSoundActive(true);
    } else {
      stopIntroAmbientSound();
      setSoundActive(false);
    }
  };

  const jumpToScene = (targetScene: number) => {
    const targets = [0, 200, 2200, 3800, 5600, 8200];
    const targetMs = targets[targetScene] ?? 0;
    offsetMsRef.current = targetMs;
    startTimeRef.current = Date.now();
    setElapsedMs(targetMs);
  };

  const replayIntro = () => {
    offsetMsRef.current = 0;
    startTimeRef.current = Date.now();
    setElapsedMs(0);
    if (introSoundEnabled) {
      playIntroAmbientSound(true);
      setSoundActive(true);
    }
  };

  const emblemSize = Math.min(280, Math.min(width * 0.66, height * 0.34));
  const bookOrbitRadius = Math.min(168, width * 0.36);

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={['#1A060D', BRAND_COLORS.deepMaroon, '#431521', '#1D0710']}
        locations={[0, 0.35, 0.72, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Ambient golden particles (present across Scenes 1–5) */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        {particles.map((p) => (
          <GoldenParticle key={p.id} spec={p} />
        ))}
      </View>

      {/* Radial golden aura emerging from the center */}
      <View
        pointerEvents="none"
        style={[
          styles.centerAura,
          {
            width: emblemSize * (scene === 1 ? 1.15 : 1.55),
            height: emblemSize * (scene === 1 ? 1.15 : 1.55),
            borderRadius: emblemSize,
            opacity: scene === 1 ? Math.min(0.65, elapsedMs / 900) : 0.45,
          },
        ]}
      />

      <SafeAreaView style={styles.safeArea}>
        {/* Top Control Bar: Sound Toggle & Skip Intro */}
        <View style={styles.topBar}>
          <Pressable
            onPress={toggleSound}
            accessibilityRole="button"
            accessibilityLabel={introSoundEnabled ? 'Mute intro audio' : 'Enable intro audio'}
            style={styles.pillBtn}
          >
            <Ionicons
              name={introSoundEnabled ? (soundActive ? 'volume-high' : 'volume-medium') : 'volume-mute'}
              size={16}
              color={BRAND_COLORS.templeGold}
            />
            <Text style={styles.pillText}>
              {introSoundEnabled ? 'Sound On' : 'Muted'}
            </Text>
          </Pressable>

          <View style={styles.topRight}>
            {canSkip && (
              <Pressable
                onPress={finishIntro}
                accessibilityRole="button"
                accessibilityLabel="Skip Intro"
                style={[styles.pillBtn, styles.skipBtn]}
              >
                <Text style={[styles.pillText, { color: BRAND_COLORS.warmIvory }]}>Skip Intro</Text>
                <Ionicons name="arrow-forward" size={14} color={BRAND_COLORS.warmIvory} />
              </Pressable>
            )}
          </View>
        </View>

        {/* Central Choreography Stage */}
        <View style={styles.stage}>
          {/* SCENE 1: Sacred Opening Light & Mantra */}
          {scene === 1 && (
            <View style={styles.sceneBlock}>
              <View style={styles.dawnCore}>
                <View style={styles.dawnStar} />
              </View>
              <Text style={styles.mantraDevanagari}>{OPENING_MANTRA.sanskrit}</Text>
              <Text style={styles.mantraSub}>{OPENING_MANTRA.transliteration}</Text>
            </View>
          )}

          {/* SCENE 2: Live 3D Metallic Gold PURANAH Emblem */}
          {scene === 2 && (
            <View style={styles.sceneBlock}>
              <View style={styles.emblemStage}>
                <PuranahEmblem3D
                  size={emblemSize}
                  assemblyProgress={assemblyProgress}
                  autoRotate
                  lightingPreset="temple"
                />
              </View>
              <Text style={styles.sceneCaption}>
                Temple Shikhara · Lotus Mandala · Pranav Om · Ancient Pothi
              </Text>
            </View>
          )}

          {/* SCENE 3: Wordmark + Animated Krishna Morpankh Feather */}
          {scene === 3 && (
            <View style={styles.sceneBlock}>
              <View style={styles.morpankhWrap}>
                <MorpankhFeather active={scene === 3} width={236} height={116} />
              </View>
              <Text style={styles.wordmarkEn}>PURANAH</Text>
              <Text style={styles.wordmarkHi}>पुराण</Text>
              <SacredDivider width={210} color={BRAND_COLORS.templeGold} opacity={0.75} />
              <Text style={styles.tagline}>Ancient Wisdom. Eternal Stories.</Text>
            </View>
          )}

          {/* SCENE 4: Sacred Red Silk Cloth Reveal */}
          {scene === 4 && (
            <View style={[styles.sceneBlock, styles.silkContainer]}>
              {/* Revealed glowing scripture core underneath */}
              <View style={styles.revealedCore}>
                <PuranahLogo size={118} variant="color" />
                <Text style={styles.revealTitle}>Sacred Treasury Revealed</Text>
                <Text style={styles.revealSub}>
                  Vedas · Puranas · Itihasa · Upanishads
                </Text>
              </View>

              {/* Left Silk Curtain Panel */}
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.silkCurtain,
                  styles.silkLeft,
                  {
                    width: width * 0.52,
                    transform: [{ translateX: -curtainShift }],
                  },
                ]}
              >
                <Image
                  source={require('@/assets/images/sacred-silk-cloth.jpg')}
                  style={[styles.silkImage, { width: width * 1.04 }]}
                  contentFit="cover"
                />
                <View style={[styles.zariEdge, styles.zariRight]} />
              </Animated.View>

              {/* Right Silk Curtain Panel */}
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.silkCurtain,
                  styles.silkRight,
                  {
                    width: width * 0.52,
                    transform: [{ translateX: curtainShift }],
                  },
                ]}
              >
                <Image
                  source={require('@/assets/images/sacred-silk-cloth.jpg')}
                  style={[styles.silkImage, { width: width * 1.04, left: -width * 0.52 }]}
                  contentFit="cover"
                />
                <View style={[styles.zariEdge, styles.zariLeft]} />
              </Animated.View>

              {/* Glowing saffron light spilling through the parting seam */}
              <View
                pointerEvents="none"
                style={[
                  styles.seamGlow,
                  {
                    opacity: Math.max(0.1, 1 - clothEase * 0.85),
                    width: 14 + clothEase * 90,
                  },
                ]}
              />
            </View>
          )}

          {/* SCENE 5: 8 Sacred Scriptures Emerge Around Central Emblem */}
          {scene === 5 && (
            <View style={styles.sceneBlock}>
              <View style={[styles.orbitBox, { width: bookOrbitRadius * 2 + 110, height: 320 }]}>
                <View style={styles.orbitCenter}>
                  <Image
                    source={require('@/assets/brand/puranah-logo-3d.png')}
                    style={{ width: 120, height: 120, borderRadius: 28 }}
                    contentFit="contain"
                  />
                </View>

                {featuredBooks.map((book, idx) => {
                  const angle = (idx / featuredBooks.length) * Math.PI * 2 - Math.PI / 2;
                  const rx = Math.min(bookOrbitRadius, 152);
                  const ry = 114;
                  const appearAt = 6850 + idx * 140;
                  const visible = elapsedMs >= appearAt;
                  const bx = Math.cos(angle) * rx;
                  const by = Math.sin(angle) * ry;

                  return (
                    <View
                      key={book.id}
                      style={[
                        styles.floatingBook,
                        {
                          transform: [
                            { translateX: bx },
                            { translateY: by },
                            { scale: visible ? 1 : 0.45 },
                          ],
                          opacity: visible ? 1 : 0,
                          borderColor: BRAND_COLORS.templeGold,
                          backgroundColor: book.accentColor,
                        },
                      ]}
                    >
                      <Text style={styles.floatingBookText} numberOfLines={2}>
                        {book.title}
                      </Text>
                    </View>
                  );
                })}
              </View>

              <Text style={styles.welcomeHeading}>Welcome to PURANAH</Text>
              <Text style={styles.welcomeSub}>
                Your journey through eternal wisdom begins.
              </Text>

              <View style={styles.ctaRow}>
                <SacredButton
                  label={hasCompletedOnboarding ? 'Enter Sanctuary' : 'Begin Your Journey'}
                  icon="sparkles"
                  onPress={finishIntro}
                  style={styles.ctaBtn}
                />
                <Pressable onPress={replayIntro} style={styles.replayLink}>
                  <Ionicons name="refresh" size={14} color={BRAND_COLORS.mutedGold} />
                  <Text style={styles.replayText}>Replay Opening</Text>
                </Pressable>
              </View>
            </View>
          )}
        </View>

        {/* Bottom Progress, Interactive Scene Stepper & Mantra Preference */}
        <View style={styles.footer}>
          <View style={styles.sceneStepper}>
            {SCENE_LABELS.map((label, idx) => {
              const sNum = idx + 1;
              const isActive = scene === sNum;
              return (
                <Pressable
                  key={label}
                  onPress={() => jumpToScene(sNum)}
                  accessibilityRole="button"
                  accessibilityLabel={`Jump to scene ${sNum}: ${label}`}
                  style={[styles.sceneDotWrap, isActive && styles.sceneDotActiveWrap]}
                >
                  <View
                    style={[
                      styles.sceneDot,
                      {
                        backgroundColor: isActive
                          ? BRAND_COLORS.templeGold
                          : 'rgba(255, 241, 214, 0.28)',
                      },
                    ]}
                  />
                  <Text
                    style={[
                      styles.sceneLabel,
                      isActive && { color: BRAND_COLORS.warmIvory },
                    ]}
                  >
                    {label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${Math.min(100, (elapsedMs / INTRO_DURATION_MS) * 100)}%` },
              ]}
            />
          </View>

          <Pressable
            onPress={() => setAlwaysShowIntro(!alwaysShowIntro)}
            style={styles.prefRow}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: alwaysShowIntro }}
          >
            <Ionicons
              name={alwaysShowIntro ? 'checkbox' : 'square-outline'}
              size={15}
              color={BRAND_COLORS.mutedGold}
            />
            <Text style={styles.prefText}>
              Play cinematic opening every time (otherwise replay anytime in Settings)
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BRAND_COLORS.maroonObsidian,
    overflow: 'hidden',
  },
  safeArea: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  centerAura: {
    position: 'absolute',
    alignSelf: 'center',
    top: '28%',
    backgroundColor: 'rgba(242, 140, 40, 0.16)',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 20,
  },
  topRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(213, 164, 65, 0.45)',
    backgroundColor: 'rgba(30, 8, 16, 0.65)',
  },
  skipBtn: {
    backgroundColor: 'rgba(168, 50, 22, 0.55)',
    borderColor: BRAND_COLORS.templeGold,
  },
  pillText: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 12,
    color: BRAND_COLORS.mutedGold,
  },
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sceneBlock: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dawnCore: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: 'rgba(213, 164, 65, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
    borderWidth: 1,
    borderColor: 'rgba(255, 241, 214, 0.3)',
  },
  dawnStar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: BRAND_COLORS.warmIvory,
    shadowColor: BRAND_COLORS.saffron,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 24,
  },
  mantraDevanagari: {
    fontFamily: FONT_FAMILIES.sanskritBold,
    fontSize: 28,
    lineHeight: 44,
    color: BRAND_COLORS.warmIvory,
    textAlign: 'center',
  },
  mantraSub: {
    fontFamily: FONT_FAMILIES.sansMedium,
    fontSize: 14,
    color: BRAND_COLORS.mutedGold,
    marginTop: 6,
    letterSpacing: 0.6,
  },
  emblemStage: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  sceneCaption: {
    fontFamily: FONT_FAMILIES.sansMedium,
    fontSize: 12,
    letterSpacing: 0.8,
    color: BRAND_COLORS.mutedGold,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  morpankhWrap: {
    marginBottom: -12,
    zIndex: 4,
  },
  wordmarkEn: {
    fontFamily: FONT_FAMILIES.sansExtraBold,
    fontSize: 44,
    letterSpacing: 8,
    color: BRAND_COLORS.templeGold,
    textAlign: 'center',
  },
  wordmarkHi: {
    fontFamily: FONT_FAMILIES.sanskritBold,
    fontSize: 32,
    lineHeight: 48,
    color: BRAND_COLORS.warmIvory,
    marginTop: 2,
  },
  tagline: {
    fontFamily: FONT_FAMILIES.sansMedium,
    fontSize: 15,
    color: BRAND_COLORS.lightSaffron,
    letterSpacing: 0.9,
    marginTop: 4,
  },
  silkContainer: {
    flex: 1,
    minHeight: 380,
    width: '100%',
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: 'rgba(213, 164, 65, 0.35)',
  },
  revealedCore: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  revealTitle: {
    fontFamily: FONT_FAMILIES.sansBold,
    fontSize: 22,
    color: BRAND_COLORS.warmIvory,
    marginTop: 14,
    textAlign: 'center',
  },
  revealSub: {
    fontFamily: FONT_FAMILIES.sansMedium,
    fontSize: 13,
    color: BRAND_COLORS.mutedGold,
    marginTop: 6,
    letterSpacing: 0.6,
  },
  silkCurtain: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  silkLeft: { left: 0 },
  silkRight: { right: 0 },
  silkImage: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    height: '100%',
  },
  zariEdge: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 6,
    backgroundColor: BRAND_COLORS.templeGold,
  },
  zariRight: { right: 0 },
  zariLeft: { left: 0 },
  seamGlow: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    alignSelf: 'center',
    backgroundColor: 'rgba(242, 140, 40, 0.35)',
  },
  orbitBox: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 8,
  },
  orbitCenter: {
    width: 132,
    height: 132,
    borderRadius: 66,
    backgroundColor: 'rgba(50, 17, 29, 0.85)',
    borderWidth: 1.5,
    borderColor: BRAND_COLORS.templeGold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingBook: {
    position: 'absolute',
    width: 92,
    minHeight: 42,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  floatingBookText: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 10.5,
    lineHeight: 13,
    color: BRAND_COLORS.cream,
    textAlign: 'center',
  },
  welcomeHeading: {
    fontFamily: FONT_FAMILIES.sansExtraBold,
    fontSize: 28,
    color: BRAND_COLORS.warmIvory,
    textAlign: 'center',
    marginTop: 6,
  },
  welcomeSub: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 15,
    color: BRAND_COLORS.mutedGold,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 18,
  },
  ctaRow: {
    alignItems: 'center',
    gap: 10,
  },
  ctaBtn: {
    minWidth: 230,
  },
  replayLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  replayText: {
    fontFamily: FONT_FAMILIES.sansMedium,
    fontSize: 12.5,
    color: BRAND_COLORS.mutedGold,
  },
  footer: {
    gap: 10,
    paddingTop: 8,
  },
  sceneStepper: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  sceneDotWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  sceneDotActiveWrap: {
    backgroundColor: 'rgba(213, 164, 65, 0.16)',
  },
  sceneDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  sceneLabel: {
    fontFamily: FONT_FAMILIES.sansMedium,
    fontSize: 11,
    color: 'rgba(255, 241, 214, 0.56)',
  },
  progressTrack: {
    height: 3,
    width: '100%',
    borderRadius: 2,
    backgroundColor: 'rgba(255, 241, 214, 0.16)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: BRAND_COLORS.templeGold,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 2,
  },
  prefText: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 11.5,
    color: 'rgba(229, 199, 125, 0.85)',
    textAlign: 'center',
  },
});
