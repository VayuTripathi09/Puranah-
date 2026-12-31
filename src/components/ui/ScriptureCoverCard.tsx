import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';
import type { Scripture } from '@/types/models';
import { triggerHaptic } from '@/utils/haptics';

interface ScriptureCoverCardProps {
  scripture: Scripture;
  onPress: () => void;
  progressPercent?: number;
  offlineSaved?: boolean;
  compact?: boolean;
  width?: number;
}

export function ScriptureCoverCard({
  scripture,
  onPress,
  progressPercent = 0,
  offlineSaved = false,
  compact = false,
  width = 160,
}: ScriptureCoverCardProps) {
  const height = compact ? 186 : 218;

  return (
    <Pressable
      onPress={() => {
        triggerHaptic('light');
        onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel={`Open ${scripture.title}`}
      style={({ pressed }) => [
        styles.outer,
        { width, height },
        pressed && { transform: [{ scale: 0.97 }], opacity: 0.94 },
      ]}
    >
      <LinearGradient
        colors={[scripture.accentColor, scripture.coverSecondary]}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={styles.cover}
      >
        {/* Embossed gold spine detail */}
        <View style={styles.spine} />
        {/* Inner sacred double-border frame */}
        <View style={styles.goldFrame}>
          <View style={styles.topRow}>
            <Text style={styles.category}>{scripture.category}</Text>
            {offlineSaved && (
              <Ionicons name="cloud-done" size={14} color={BRAND_COLORS.mutedGold} />
            )}
          </View>

          <View style={styles.center}>
            <Text style={styles.omMark}>ॐ</Text>
            <Text style={styles.sanskritTitle} numberOfLines={2}>
              {scripture.sanskritTitle}
            </Text>
          </View>

          <View style={styles.bottom}>
            <Text style={styles.title} numberOfLines={2}>
              {scripture.title}
            </Text>
            <Text style={styles.meta}>
              {scripture.chapters.length} sample ch · {scripture.totalChaptersCount} total
            </Text>
            {progressPercent > 0 && (
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${Math.min(100, progressPercent)}%` }]} />
              </View>
            )}
          </View>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  outer: {
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.32,
    shadowRadius: 12,
    elevation: 6,
  },
  cover: {
    flex: 1,
    padding: 8,
    paddingLeft: 14,
    position: 'relative',
  },
  spine: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 8,
    backgroundColor: 'rgba(213, 164, 65, 0.36)',
    borderRightWidth: 1,
    borderRightColor: 'rgba(255, 241, 214, 0.25)',
  },
  goldFrame: {
    flex: 1,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: 'rgba(229, 199, 125, 0.56)',
    padding: 10,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 9,
    letterSpacing: 0.9,
    textTransform: 'uppercase',
    color: BRAND_COLORS.lightSaffron,
    opacity: 0.9,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  omMark: {
    fontFamily: FONT_FAMILIES.sanskritBold,
    fontSize: 24,
    color: BRAND_COLORS.templeGold,
    lineHeight: 30,
  },
  sanskritTitle: {
    fontFamily: FONT_FAMILIES.sanskritSemiBold,
    fontSize: 13,
    lineHeight: 20,
    color: BRAND_COLORS.warmIvory,
    textAlign: 'center',
    marginTop: 2,
  },
  bottom: {
    gap: 3,
  },
  title: {
    fontFamily: FONT_FAMILIES.sansBold,
    fontSize: 14,
    lineHeight: 18,
    color: '#FFFFFF',
  },
  meta: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 10,
    color: BRAND_COLORS.mutedGold,
    opacity: 0.88,
  },
  progressTrack: {
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255,241,214,0.2)',
    overflow: 'hidden',
    marginTop: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: BRAND_COLORS.saffron,
  },
});
