import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { AnimatedPuranahLogo } from '@/components/brand/AnimatedPuranahLogo';
import { SacredDivider } from '@/components/brand/SacredOrnament';
import { SacredButton } from '@/components/ui/SacredButton';
import { usePreferencesStore } from '@/store/usePreferencesStore';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';
import type { AudienceMode } from '@/types/models';

const AUDIENCE_OPTIONS: {
  id: AudienceMode;
  title: string;
  desc: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  {
    id: 'explorer',
    title: 'Young Explorer',
    desc: 'Interactive stories, vivid characters, and playful quizzes.',
    icon: 'planet',
  },
  {
    id: 'student',
    title: 'Student & Learner',
    desc: 'Sanskrit verses with IAST transliteration, glossary, and Acharya AI.',
    icon: 'school',
  },
  {
    id: 'family',
    title: 'Family Reading',
    desc: 'Shared stories, values, festivals, and bedtime reflections.',
    icon: 'people',
  },
  {
    id: 'scholar',
    title: 'Devotional Scholar',
    desc: 'Deep reading mode, notes, bookmarks, and cross-referenced shlokas.',
    icon: 'book',
  },
];

const INTEREST_TOPICS = [
  'Bhagavad Gita',
  'Vedas & Upanishads',
  'Puranic Stories',
  'Ramayana & Mahabharata',
  'Daily Mantras',
  'Sanskrit Learning',
  'Deities & Symbolism',
  'Meditation & Peace',
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const {
    audienceMode,
    setAudienceMode,
    interests,
    toggleInterest,
    themeMode,
    setThemeMode,
    introSoundEnabled,
    setIntroSoundEnabled,
    completeOnboarding,
  } = usePreferencesStore();

  const handleFinish = () => {
    completeOnboarding();
    router.replace('/(tabs)');
  };

  return (
    <LinearGradient
      colors={[BRAND_COLORS.maroonObsidian, BRAND_COLORS.deepMaroon, '#240B14']}
      style={styles.root}
    >
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.stepLabel}>STEP {step + 1} OF 3</Text>
          <Pressable onPress={handleFinish} hitSlop={10}>
            <Text style={styles.skip}>Skip</Text>
          </Pressable>
        </View>

        <View style={styles.progressBar}>
          {[0, 1, 2].map((idx) => (
            <View
              key={idx}
              style={[
                styles.progressDot,
                {
                  flex: idx === step ? 2 : 1,
                  backgroundColor:
                    idx <= step ? BRAND_COLORS.templeGold : 'rgba(255,241,214,0.2)',
                },
              ]}
            />
          ))}
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {step === 0 && (
            <>
              <View style={styles.logoCenter}>
                <AnimatedPuranahLogo size={104} />
              </View>
              <Text style={styles.title}>How would you like to journey through PURANAH?</Text>
              <Text style={styles.sub}>
                We tailor stories, verse notes, and suggested wisdom paths to suit your pace.
              </Text>
              <SacredDivider opacity={0.45} />

              <View style={styles.cardList}>
                {AUDIENCE_OPTIONS.map((opt) => {
                  const active = audienceMode === opt.id;
                  return (
                    <Pressable
                      key={opt.id}
                      onPress={() => setAudienceMode(opt.id)}
                      style={[
                        styles.optionCard,
                        active && styles.optionCardActive,
                      ]}
                    >
                      <View
                        style={[
                          styles.optIcon,
                          active && { backgroundColor: BRAND_COLORS.templeGold },
                        ]}
                      >
                        <Ionicons
                          name={opt.icon}
                          size={22}
                          color={active ? BRAND_COLORS.maroonObsidian : BRAND_COLORS.templeGold}
                        />
                      </View>
                      <View style={styles.optText}>
                        <Text style={styles.optTitle}>{opt.title}</Text>
                        <Text style={styles.optDesc}>{opt.desc}</Text>
                      </View>
                      <Ionicons
                        name={active ? 'checkmark-circle' : 'ellipse-outline'}
                        size={22}
                        color={active ? BRAND_COLORS.templeGold : 'rgba(255,241,214,0.35)'}
                      />
                    </Pressable>
                  );
                })}
              </View>
            </>
          )}

          {step === 1 && (
            <>
              <Text style={[styles.title, { marginTop: 18 }]}>
                Choose your areas of curiosity
              </Text>
              <Text style={styles.sub}>
                Pick as many topics as you like — you can always explore every scripture anytime.
              </Text>
              <SacredDivider opacity={0.45} />

              <View style={styles.chipGrid}>
                {INTEREST_TOPICS.map((topic) => {
                  const active = interests.includes(topic);
                  return (
                    <Pressable
                      key={topic}
                      onPress={() => toggleInterest(topic)}
                      style={[styles.chip, active && styles.chipActive]}
                    >
                      {active && (
                        <Ionicons name="checkmark" size={14} color={BRAND_COLORS.maroonObsidian} />
                      )}
                      <Text style={[styles.chipText, active && styles.chipTextActive]}>
                        {topic}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </>
          )}

          {step === 2 && (
            <>
              <Text style={[styles.title, { marginTop: 18 }]}>
                Design your sacred reading atmosphere
              </Text>
              <Text style={styles.sub}>
                Switch anytime between Cinematic Maroon night theme and Warm Ivory manuscript light.
              </Text>
              <SacredDivider opacity={0.45} />

              <View style={styles.themeGrid}>
                {(
                  [
                    {
                      id: 'dark',
                      title: 'Temple Night',
                      sub: 'Deep Maroon & Gold',
                      bg: BRAND_COLORS.deepMaroon,
                      fg: BRAND_COLORS.warmIvory,
                    },
                    {
                      id: 'light',
                      title: 'Warm Ivory',
                      sub: 'Manuscript Daylight',
                      bg: BRAND_COLORS.warmIvory,
                      fg: BRAND_COLORS.deepMaroon,
                    },
                  ] as const
                ).map((item) => {
                  const selected = themeMode === item.id;
                  return (
                    <Pressable
                      key={item.id}
                      onPress={() => setThemeMode(item.id)}
                      style={[
                        styles.themeCard,
                        { backgroundColor: item.bg },
                        selected && styles.themeCardSelected,
                      ]}
                    >
                      <Text style={[styles.themeTitle, { color: item.fg }]}>{item.title}</Text>
                      <Text style={[styles.themeSub, { color: item.fg }]}>{item.sub}</Text>
                      <Text style={[styles.themePreview, { color: BRAND_COLORS.templeGold }]}>
                        ॐ
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <Pressable
                onPress={() => setIntroSoundEnabled(!introSoundEnabled)}
                style={styles.soundCard}
              >
                <Ionicons
                  name={introSoundEnabled ? 'volume-high' : 'volume-mute'}
                  size={24}
                  color={BRAND_COLORS.templeGold}
                />
                <View style={styles.optText}>
                  <Text style={styles.optTitle}>Optional Opening Soundscape</Text>
                  <Text style={styles.optDesc}>
                    Gentle instrumental tanpura & temple bell chime. Opening mantra vocal slot stays muted unless a verified recording is added.
                  </Text>
                </View>
                <Ionicons
                  name={introSoundEnabled ? 'toggle' : 'toggle-outline'}
                  size={34}
                  color={introSoundEnabled ? BRAND_COLORS.saffron : BRAND_COLORS.mutedGold}
                />
              </Pressable>
            </>
          )}
        </ScrollView>

        <View style={styles.footer}>
          {step > 0 && (
            <SacredButton
              label="Back"
              variant="outline"
              onPress={() => setStep(step - 1)}
              style={styles.backBtn}
            />
          )}
          <SacredButton
            label={step < 2 ? 'Continue' : 'Open PURANAH'}
            icon={step < 2 ? 'arrow-forward' : 'sparkles'}
            onPress={() => (step < 2 ? setStep(step + 1) : handleFinish())}
            style={styles.nextBtn}
          />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1, paddingHorizontal: 20, paddingVertical: 12 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepLabel: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 11,
    letterSpacing: 1.4,
    color: BRAND_COLORS.mutedGold,
  },
  skip: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 14,
    color: BRAND_COLORS.warmIvory,
  },
  progressBar: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 12,
    marginBottom: 12,
  },
  progressDot: {
    height: 4,
    borderRadius: 2,
  },
  content: {
    paddingBottom: 24,
  },
  logoCenter: {
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 8,
  },
  title: {
    fontFamily: FONT_FAMILIES.sansBold,
    fontSize: 24,
    lineHeight: 31,
    color: BRAND_COLORS.warmIvory,
    textAlign: 'center',
  },
  sub: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 14,
    lineHeight: 20,
    color: BRAND_COLORS.mutedGold,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  cardList: {
    gap: 12,
    marginTop: 10,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 18,
    backgroundColor: 'rgba(66, 24, 38, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(213, 164, 65, 0.24)',
  },
  optionCardActive: {
    borderColor: BRAND_COLORS.templeGold,
    backgroundColor: 'rgba(82, 30, 47, 0.92)',
  },
  optIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(213, 164, 65, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optText: { flex: 1 },
  optTitle: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 15,
    color: BRAND_COLORS.warmIvory,
  },
  optDesc: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 12.5,
    lineHeight: 17,
    color: BRAND_COLORS.mutedGold,
    marginTop: 2,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'center',
    marginTop: 14,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(213, 164, 65, 0.36)',
    backgroundColor: 'rgba(66, 24, 38, 0.7)',
  },
  chipActive: {
    backgroundColor: BRAND_COLORS.templeGold,
    borderColor: BRAND_COLORS.templeGold,
  },
  chipText: {
    fontFamily: FONT_FAMILIES.sansMedium,
    fontSize: 13.5,
    color: BRAND_COLORS.warmIvory,
  },
  chipTextActive: {
    color: BRAND_COLORS.maroonObsidian,
    fontFamily: FONT_FAMILIES.sansSemiBold,
  },
  themeGrid: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  themeCard: {
    flex: 1,
    borderRadius: 20,
    padding: 18,
    minHeight: 148,
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: 'rgba(213, 164, 65, 0.25)',
  },
  themeCardSelected: {
    borderColor: BRAND_COLORS.saffron,
  },
  themeTitle: {
    fontFamily: FONT_FAMILIES.sansBold,
    fontSize: 16,
  },
  themeSub: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 12,
    opacity: 0.78,
  },
  themePreview: {
    fontFamily: FONT_FAMILIES.sanskritBold,
    fontSize: 34,
    textAlign: 'right',
  },
  soundCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 18,
    marginTop: 18,
    backgroundColor: 'rgba(66, 24, 38, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(213, 164, 65, 0.3)',
  },
  footer: {
    flexDirection: 'row',
    gap: 12,
    paddingTop: 10,
  },
  backBtn: {
    minWidth: 96,
  },
  nextBtn: {
    flex: 1,
  },
});
