import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAudioStore } from '@/store/useAudioStore';
import { pauseTrackAudio, playTrackAudio, stopTrackAudio } from '@/services/audio/engine';
import { usePuranahTheme } from '@/hooks/usePuranahTheme';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';

export function MiniAudioPlayer() {
  const theme = usePuranahTheme();
  const router = useRouter();
  const { currentTrack, isPlaying } = useAudioStore();

  if (!currentTrack) return null;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.isDark ? '#3D1624' : BRAND_COLORS.deepMaroon,
          borderColor: BRAND_COLORS.templeGold,
        },
      ]}
    >
      <Pressable
        style={styles.meta}
        onPress={() => router.push('/(tabs)/devotional')}
        accessibilityLabel="Open Devotional Player"
      >
        <View style={styles.iconCircle}>
          <Ionicons name="musical-notes" size={16} color={BRAND_COLORS.maroonObsidian} />
        </View>
        <View style={styles.textCol}>
          <Text style={styles.title} numberOfLines={1}>
            {currentTrack.title}
          </Text>
          <Text style={styles.sub} numberOfLines={1}>
            {currentTrack.status === 'original-instrumental'
              ? isPlaying
                ? 'Playing instrumental soundscape'
                : 'Paused'
              : 'Text guide · vocal slot awaiting reviewed chant'}
          </Text>
        </View>
      </Pressable>

      <View style={styles.controls}>
        <Pressable
          hitSlop={10}
          accessibilityLabel={isPlaying ? 'Pause audio' : 'Play audio'}
          onPress={() => {
            if (isPlaying) pauseTrackAudio();
            else playTrackAudio(currentTrack, true);
          }}
        >
          <Ionicons
            name={isPlaying ? 'pause-circle' : 'play-circle'}
            size={30}
            color={BRAND_COLORS.templeGold}
          />
        </Pressable>
        <Pressable hitSlop={10} accessibilityLabel="Stop audio" onPress={stopTrackAudio}>
          <Ionicons name="close" size={20} color={BRAND_COLORS.mutedGold} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 12,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    gap: 10,
  },
  meta: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: BRAND_COLORS.templeGold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: {
    flex: 1,
  },
  title: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 13,
    color: BRAND_COLORS.warmIvory,
  },
  sub: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 11,
    color: BRAND_COLORS.mutedGold,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
