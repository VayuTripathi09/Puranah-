import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SacredDivider } from '@/components/brand/SacredOrnament';
import { AUDIO_TRACKS, OPENING_MANTRA } from '@/data/audio';
import { usePuranahTheme } from '@/hooks/usePuranahTheme';
import {
  pauseTrackAudio,
  playTempleBellChime,
  playTrackAudio,
  toggleMuteAudio,
} from '@/services/audio/engine';
import { useAudioStore } from '@/store/useAudioStore';
import { useLibraryStore } from '@/store/useLibraryStore';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';
import { triggerHaptic } from '@/utils/haptics';

export default function DevotionalScreen() {
  const theme = usePuranahTheme();
  const { currentTrack, isPlaying, isLooping, isMuted, setIsLooping } = useAudioStore();
  const {
    japaCurrentRound,
    japaTotalBeads,
    japaCompletedRounds,
    incrementJapaBead,
    resetJapaRound,
  } = useLibraryStore();

  const handleBeadTap = () => {
    const res = incrementJapaBead();
    if (res.roundCompleted) {
      triggerHaptic('success');
      playTempleBellChime(true);
    } else {
      triggerHaptic('light');
    }
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Devotional & Japa</Text>
          <Text style={[styles.sub, { color: theme.colors.textMuted }]}>
            भक्ति एवं नाद · Soundscapes, authentic mantra slots & 108-bead counter
          </Text>
        </View>
        <Pressable
          onPress={() => toggleMuteAudio(!isMuted)}
          style={[
            styles.muteBtn,
            { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder },
          ]}
          accessibilityLabel={isMuted ? 'Unmute audio' : 'Mute audio'}
        >
          <Ionicons
            name={isMuted ? 'volume-mute' : 'volume-high'}
            size={20}
            color={isMuted ? BRAND_COLORS.vermilion : theme.colors.gold}
          />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Interactive 108-Bead Japa Counter */}
        <LinearGradient
          colors={[BRAND_COLORS.deepMaroon, '#4C1A28', BRAND_COLORS.vermilionDeep]}
          style={[styles.japaCard, theme.shadows.card]}
        >
          <Text style={styles.japaKicker}>108-BEAD RUDRAKSHA JAPA COUNTER</Text>
          <Text style={styles.japaMantra}>{OPENING_MANTRA.sanskrit}</Text>
          <Text style={styles.japaIast}>{OPENING_MANTRA.transliteration}</Text>

          <Pressable
            onPress={handleBeadTap}
            accessibilityRole="button"
            accessibilityLabel={`Count Japa bead. Currently ${japaCurrentRound} of 108.`}
            style={({ pressed }) => [styles.beadCircle, pressed && { transform: [{ scale: 0.95 }] }]}
          >
            <Text style={styles.beadCount}>{japaCurrentRound}</Text>
            <Text style={styles.beadMax}>/ 108 beads</Text>
            <Text style={styles.beadHint}>Tap to chant</Text>
          </Pressable>

          <View style={styles.japaBarTrack}>
            <View
              style={[styles.japaBarFill, { width: `${(japaCurrentRound / 108) * 100}%` }]}
            />
          </View>

          <View style={styles.japaStats}>
            <Text style={styles.japaStat}>Rounds: {japaCompletedRounds}</Text>
            <Text style={styles.japaStat}>Lifetime Beads: {japaTotalBeads}</Text>
            <Pressable onPress={resetJapaRound} hitSlop={8}>
              <Text style={[styles.japaStat, { color: BRAND_COLORS.templeGold }]}>Reset Round</Text>
            </Pressable>
          </View>
        </LinearGradient>

        <SacredDivider opacity={0.45} />

        {/* Audio Tracks Catalog */}
        <View style={styles.secRow}>
          <Text style={[styles.secTitle, { color: theme.colors.textPrimary }]}>
            Sacred Audio & Soundscapes
          </Text>
          <Pressable
            onPress={() => setIsLooping(!isLooping)}
            style={[styles.loopPill, { borderColor: theme.colors.surfaceBorderStrong }]}
          >
            <Ionicons
              name="repeat"
              size={14}
              color={isLooping ? BRAND_COLORS.saffron : theme.colors.textMuted}
            />
            <Text style={[styles.loopText, { color: theme.colors.textSecondary }]}>
              Loop {isLooping ? 'On' : 'Off'}
            </Text>
          </Pressable>
        </View>

        {AUDIO_TRACKS.map((track) => {
          const isCurrent = currentTrack?.id === track.id;
          const activePlaying = isCurrent && isPlaying;
          const playable = track.assetKey !== null;

          return (
            <View
              key={track.id}
              style={[
                styles.trackCard,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: isCurrent ? BRAND_COLORS.templeGold : theme.colors.surfaceBorder,
                },
              ]}
            >
              <View style={[styles.trackIcon, { backgroundColor: track.accentColor }]}>
                <Ionicons
                  name={playable ? 'musical-note' : 'mic-outline'}
                  size={20}
                  color={BRAND_COLORS.warmIvory}
                />
              </View>

              <View style={styles.trackInfo}>
                <Text style={[styles.trackSanskrit, { color: theme.colors.gold }]}>
                  {track.sanskritTitle}
                </Text>
                <Text style={[styles.trackTitle, { color: theme.colors.textPrimary }]}>
                  {track.title}
                </Text>
                <Text style={[styles.trackSub, { color: theme.colors.textMuted }]}>
                  {track.subtitle}
                </Text>
                <View style={styles.statusTag}>
                  <Ionicons
                    name={
                      track.status === 'original-instrumental'
                        ? 'checkmark-circle'
                        : 'information-circle'
                    }
                    size={13}
                    color={
                      track.status === 'original-instrumental'
                        ? BRAND_COLORS.morpankhTurquoise
                        : BRAND_COLORS.saffron
                    }
                  />
                  <Text
                    style={[
                      styles.statusText,
                      {
                        color:
                          track.status === 'original-instrumental'
                            ? BRAND_COLORS.morpankhTurquoise
                            : BRAND_COLORS.saffron,
                      },
                    ]}
                  >
                    {track.status === 'original-instrumental'
                      ? 'Original Instrumental Audio'
                      : 'Awaiting Human-Reviewed Vocal Recording'}
                  </Text>
                </View>
                {track.pronunciationNote && (
                  <Text style={[styles.noteText, { color: theme.colors.textSecondary }]}>
                    {track.pronunciationNote}
                  </Text>
                )}
              </View>

              {playable ? (
                <Pressable
                  onPress={() => {
                    triggerHaptic('light');
                    if (activePlaying) pauseTrackAudio();
                    else playTrackAudio(track, isLooping);
                  }}
                  accessibilityLabel={activePlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                >
                  <Ionicons
                    name={activePlaying ? 'pause-circle' : 'play-circle'}
                    size={40}
                    color={BRAND_COLORS.templeGold}
                  />
                </Pressable>
              ) : (
                <View style={styles.slotBadge}>
                  <Text style={styles.slotBadgeText}>Text Only</Text>
                </View>
              )}
            </View>
          );
        })}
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
    paddingTop: 10,
    paddingBottom: 6,
  },
  title: { fontFamily: FONT_FAMILIES.sansExtraBold, fontSize: 24 },
  sub: { fontFamily: FONT_FAMILIES.devanagariRegular, fontSize: 12, marginTop: 2 },
  muteBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { paddingHorizontal: 16, paddingBottom: 32, gap: 14 },
  japaCard: {
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(213,164,65,0.48)',
  },
  japaKicker: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 1.2,
    color: BRAND_COLORS.lightSaffron,
  },
  japaMantra: {
    fontFamily: FONT_FAMILIES.sanskritBold,
    fontSize: 24,
    color: BRAND_COLORS.warmIvory,
    marginTop: 8,
  },
  japaIast: {
    fontFamily: FONT_FAMILIES.sansMedium,
    fontSize: 12.5,
    color: BRAND_COLORS.mutedGold,
    fontStyle: 'italic',
  },
  beadCircle: {
    width: 156,
    height: 156,
    borderRadius: 78,
    marginVertical: 18,
    borderWidth: 3,
    borderColor: BRAND_COLORS.templeGold,
    backgroundColor: 'rgba(29,8,16,0.52)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  beadCount: { fontFamily: FONT_FAMILIES.sansExtraBold, fontSize: 44, color: BRAND_COLORS.warmIvory },
  beadMax: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 12, color: BRAND_COLORS.mutedGold },
  beadHint: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 11, color: BRAND_COLORS.saffron, marginTop: 4 },
  japaBarTrack: {
    width: '100%',
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(255,241,214,0.2)',
    overflow: 'hidden',
  },
  japaBarFill: { height: '100%', backgroundColor: BRAND_COLORS.templeGold },
  japaStats: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  japaStat: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 12, color: BRAND_COLORS.warmIvory },
  secRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  secTitle: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 18 },
  loopPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  loopText: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 11.5 },
  trackCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
  },
  trackIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trackInfo: { flex: 1, gap: 2 },
  trackSanskrit: { fontFamily: FONT_FAMILIES.sanskritSemiBold, fontSize: 13 },
  trackTitle: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 14.5 },
  trackSub: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 12 },
  statusTag: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  statusText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 10.5 },
  noteText: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 11, lineHeight: 16, marginTop: 4 },
  slotBadge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(242,140,40,0.18)',
  },
  slotBadgeText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 10, color: BRAND_COLORS.saffron },
});
