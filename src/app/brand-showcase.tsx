import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { AnimatedPuranahLogo } from '@/components/brand/AnimatedPuranahLogo';
import { MorpankhFeather } from '@/components/brand/MorpankhFeather';
import { PuranahLogo } from '@/components/brand/PuranahLogo';
import { SacredDivider } from '@/components/brand/SacredOrnament';
import { PuranahEmblem3D } from '@/components/three/PuranahEmblem3D';
import { SacredButton } from '@/components/ui/SacredButton';
import { usePuranahTheme } from '@/hooks/usePuranahTheme';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';

const PALETTE = [
  { name: 'Vermilion Red', hex: BRAND_COLORS.vermilion },
  { name: 'Saffron', hex: BRAND_COLORS.saffron },
  { name: 'Temple Gold', hex: BRAND_COLORS.templeGold },
  { name: 'Deep Maroon', hex: BRAND_COLORS.deepMaroon },
  { name: 'Warm Ivory', hex: BRAND_COLORS.warmIvory },
  { name: 'Antique Gold', hex: BRAND_COLORS.antiqueGold },
  { name: 'Light Saffron', hex: BRAND_COLORS.lightSaffron },
  { name: 'Cream', hex: BRAND_COLORS.cream },
  { name: 'Dark Brown', hex: BRAND_COLORS.darkBrown },
  { name: 'Muted Gold', hex: BRAND_COLORS.mutedGold },
];

export default function BrandShowcaseScreen() {
  const theme = usePuranahTheme();
  const router = useRouter();
  const [rotY, setRotY] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [preset, setPreset] = useState<'temple' | 'dawn' | 'royal'>('temple');
  const [featherRun, setFeatherRun] = useState(true);

  const replayFeather = () => {
    setFeatherRun(false);
    setTimeout(() => setFeatherRun(true), 60);
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={10} accessibilityLabel="Back">
          <Ionicons name="arrow-back" size={22} color={theme.colors.textPrimary} />
        </Pressable>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>
          Brand & 3D Emblem Lab
        </Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Interactive Live 3D Emblem */}
        <View style={[styles.card, { backgroundColor: BRAND_COLORS.deepMaroon, borderColor: BRAND_COLORS.templeGold }]}>
          <Text style={styles.cardKicker}>INTERACTIVE 3D MODEL (THREE.JS / R3F + GLB ASSET)</Text>
          <View style={styles.center}>
            <PuranahEmblem3D
              size={240}
              assemblyProgress={1}
              autoRotate={autoRotate}
              userRotationY={rotY}
              lightingPreset={preset}
            />
          </View>
          <View style={styles.controlRow}>
            <Pressable
              onPress={() => {
                setAutoRotate(false);
                setRotY((r) => r - 0.65);
              }}
              style={styles.ctrlBtn}
            >
              <Ionicons name="arrow-undo" size={16} color={BRAND_COLORS.templeGold} />
              <Text style={styles.ctrlText}>Rotate L</Text>
            </Pressable>
            <Pressable
              onPress={() => setAutoRotate((a) => !a)}
              style={[styles.ctrlBtn, autoRotate && styles.ctrlBtnActive]}
            >
              <Ionicons
                name={autoRotate ? 'pause' : 'play'}
                size={15}
                color={autoRotate ? BRAND_COLORS.maroonObsidian : BRAND_COLORS.templeGold}
              />
              <Text style={[styles.ctrlText, autoRotate && { color: BRAND_COLORS.maroonObsidian }]}>
                Auto
              </Text>
            </Pressable>
            <Pressable
              onPress={() => {
                setAutoRotate(false);
                setRotY((r) => r + 0.65);
              }}
              style={styles.ctrlBtn}
            >
              <Ionicons name="arrow-redo" size={16} color={BRAND_COLORS.templeGold} />
              <Text style={styles.ctrlText}>Rotate R</Text>
            </Pressable>
          </View>

          <View style={styles.controlRow}>
            {(['temple', 'dawn', 'royal'] as const).map((p) => (
              <Pressable
                key={p}
                onPress={() => setPreset(p)}
                style={[styles.ctrlBtn, preset === p && styles.ctrlBtnActive]}
              >
                <Text style={[styles.ctrlText, preset === p && { color: BRAND_COLORS.maroonObsidian }]}>
                  {p[0].toUpperCase() + p.slice(1)} Light
                </Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.assetNote}>
            Bundled GLB file: `assets/3d/puranah-emblem.glb` · glTF 2.0 · 8 meshes · 5,144 triangles · 4 PBR materials
          </Text>
        </View>

        {/* Primary 3D Render & Required Logo Variants */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder },
          ]}
        >
          <Text style={[styles.secTitle, { color: theme.colors.textPrimary }]}>
            Signature Logo Suite
          </Text>
          <View style={styles.logoGrid}>
            <View style={styles.logoTile}>
              <Image
                source={require('@/assets/brand/puranah-logo-3d.png')}
                style={{ width: 92, height: 92, borderRadius: 18 }}
                contentFit="contain"
              />
              <Text style={[styles.logoLbl, { color: theme.colors.textSecondary }]}>Primary 3D</Text>
            </View>
            <View style={styles.logoTile}>
              <Image
                source={require('@/assets/brand/puranah-logo-transparent.png')}
                style={{ width: 92, height: 92 }}
                contentFit="contain"
              />
              <Text style={[styles.logoLbl, { color: theme.colors.textSecondary }]}>Transparent PNG</Text>
            </View>
            <View style={styles.logoTile}>
              <PuranahLogo size={92} variant="color" />
              <Text style={[styles.logoLbl, { color: theme.colors.textSecondary }]}>SVG Vector</Text>
            </View>
            <View style={styles.logoTile}>
              <PuranahLogo size={92} variant="monochrome" monochromeColor={theme.colors.textPrimary} />
              <Text style={[styles.logoLbl, { color: theme.colors.textSecondary }]}>Monochrome</Text>
            </View>
            <View style={styles.logoTile}>
              <AnimatedPuranahLogo size={76} />
              <Text style={[styles.logoLbl, { color: theme.colors.textSecondary }]}>Animated SVG</Text>
            </View>
            <View style={styles.logoTile}>
              <View style={styles.favBox}>
                <Image
                  source={require('@/assets/brand/favicon-48.png')}
                  style={{ width: 48, height: 48, borderRadius: 10 }}
                  contentFit="contain"
                />
              </View>
              <Text style={[styles.logoLbl, { color: theme.colors.textSecondary }]}>48×48 Icon Test</Text>
            </View>
          </View>
        </View>

        {/* Morpankh Replay Lab */}
        <View style={[styles.card, { backgroundColor: BRAND_COLORS.deepMaroon, borderColor: 'rgba(27,169,160,0.55)' }]}>
          <Text style={styles.cardKicker}>KRISHNA MORPANKH ANIMATION (SCENE 3)</Text>
          <View style={styles.center}>
            <MorpankhFeather active={featherRun} width={250} height={122} />
            <Text style={styles.wordmark}>PURANAH · पुराण</Text>
          </View>
          <SacredButton label="Replay Feather Animation" icon="refresh" onPress={replayFeather} />
        </View>

        {/* Brand Palette */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder },
          ]}
        >
          <Text style={[styles.secTitle, { color: theme.colors.textPrimary }]}>
            Core Brand Colors
          </Text>
          <View style={styles.swatchGrid}>
            {PALETTE.map((c) => (
              <View key={c.name} style={styles.swatchItem}>
                <View style={[styles.swatchBox, { backgroundColor: c.hex }]} />
                <Text style={[styles.swatchName, { color: theme.colors.textPrimary }]}>{c.name}</Text>
                <Text style={[styles.swatchHex, { color: theme.colors.textMuted }]}>{c.hex}</Text>
              </View>
            ))}
          </View>
        </View>

        <SacredDivider opacity={0.4} />

        {/* Typography Specimen */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder },
          ]}
        >
          <Text style={[styles.secTitle, { color: theme.colors.textPrimary }]}>
            Devanagari & Sanskrit Typography
          </Text>
          <Text style={[styles.specSanskrit, { color: theme.colors.gold }]}>
            ॐ गं गणपतये नमः॥
          </Text>
          <Text style={[styles.specDeva, { color: theme.colors.textPrimary }]}>
            कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।
          </Text>
          <Text style={[styles.specIast, { color: theme.colors.textSecondary }]}>
            karmaṇy evādhikāras te mā phaleṣu kadācana ||
          </Text>
          <Text style={[styles.specEn, { color: theme.colors.textMuted }]}>
            Inter + Noto Sans Devanagari + Noto Serif Devanagari supporting ligatures, conjuncts & IAST diacritics.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 19 },
  scroll: { padding: 16, gap: 14, paddingBottom: 34 },
  card: { borderRadius: 20, padding: 16, borderWidth: 1, gap: 12 },
  cardKicker: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 1,
    color: BRAND_COLORS.lightSaffron,
    textAlign: 'center',
  },
  center: { alignItems: 'center', justifyContent: 'center' },
  controlRow: { flexDirection: 'row', justifyContent: 'center', gap: 8, flexWrap: 'wrap' },
  ctrlBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(213,164,65,0.45)',
  },
  ctrlBtnActive: {
    backgroundColor: BRAND_COLORS.templeGold,
    borderColor: BRAND_COLORS.templeGold,
  },
  ctrlText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 12, color: BRAND_COLORS.templeGold },
  assetNote: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 11.5,
    color: BRAND_COLORS.mutedGold,
    textAlign: 'center',
  },
  secTitle: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 17 },
  logoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between' },
  logoTile: { width: '30%', alignItems: 'center', gap: 6 },
  logoLbl: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 11, textAlign: 'center' },
  favBox: {
    width: 92,
    height: 92,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(213,164,65,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordmark: {
    fontFamily: FONT_FAMILIES.sanskritBold,
    fontSize: 22,
    color: BRAND_COLORS.warmIvory,
    marginTop: 4,
  },
  swatchGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  swatchItem: { width: '47%', flexDirection: 'row', alignItems: 'center', gap: 8 },
  swatchBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(128,128,128,0.28)',
  },
  swatchName: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 11.5, flex: 1 },
  swatchHex: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 10.5 },
  specSanskrit: { fontFamily: FONT_FAMILIES.sanskritBold, fontSize: 24, textAlign: 'center' },
  specDeva: { fontFamily: FONT_FAMILIES.devanagariSemiBold, fontSize: 18, textAlign: 'center' },
  specIast: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 13.5, fontStyle: 'italic', textAlign: 'center' },
  specEn: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 12.5, textAlign: 'center', lineHeight: 18 },
});
