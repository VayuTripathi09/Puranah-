import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { usePuranahTheme } from '@/hooks/usePuranahTheme';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';
import { triggerHaptic } from '@/utils/haptics';

interface SacredButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'gold' | 'vermilion' | 'outline' | 'ghost';
  icon?: keyof typeof Ionicons.glyphMap;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  accessibilityLabel?: string;
}

export function SacredButton({
  label,
  onPress,
  variant = 'gold',
  icon,
  loading = false,
  disabled = false,
  style,
  accessibilityLabel,
}: SacredButtonProps) {
  const theme = usePuranahTheme();

  const handlePress = () => {
    if (disabled || loading) return;
    triggerHaptic('light');
    onPress();
  };

  if (variant === 'gold' || variant === 'vermilion') {
    const colors: [string, string] =
      variant === 'gold'
        ? ['#E5C77D', BRAND_COLORS.templeGold]
        : [BRAND_COLORS.vermilionBright, BRAND_COLORS.vermilion];
    const fg = variant === 'gold' ? BRAND_COLORS.maroonObsidian : BRAND_COLORS.cream;

    return (
      <Pressable
        onPress={handlePress}
        disabled={disabled || loading}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        style={({ pressed }) => [
          styles.base,
          disabled && styles.disabled,
          pressed && styles.pressed,
          style,
        ]}
      >
        <LinearGradient
          colors={colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.gradient, theme.shadows.glowGold]}
        >
          {loading ? (
            <ActivityIndicator color={fg} size="small" />
          ) : (
            <>
              {icon && <Ionicons name={icon} size={18} color={fg} />}
              <Text style={[styles.label, { color: fg }]}>{label}</Text>
            </>
          )}
        </LinearGradient>
      </Pressable>
    );
  }

  const isOutline = variant === 'outline';
  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      style={({ pressed }) => [
        styles.base,
        styles.flat,
        isOutline && {
          borderWidth: 1,
          borderColor: theme.colors.surfaceBorderStrong,
          backgroundColor: theme.isDark ? 'rgba(213,164,65,0.08)' : 'rgba(168,50,22,0.05)',
        },
        pressed && { opacity: 0.78 },
        disabled && styles.disabled,
        style,
      ]}
    >
      {icon && <Ionicons name={icon} size={18} color={theme.colors.gold} />}
      <Text style={[styles.label, { color: isOutline ? theme.colors.textPrimary : theme.colors.gold }]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 999,
    overflow: 'hidden',
  },
  gradient: {
    minHeight: 48,
    paddingHorizontal: 22,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 999,
  },
  flat: {
    minHeight: 46,
    paddingHorizontal: 20,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 999,
  },
  label: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 15,
    letterSpacing: 0.3,
  },
  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.92,
  },
  disabled: {
    opacity: 0.48,
  },
});
