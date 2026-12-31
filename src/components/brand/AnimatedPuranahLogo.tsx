import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { PuranahLogo } from './PuranahLogo';

interface AnimatedPuranahLogoProps {
  size?: number;
  showAura?: boolean;
}

/**
 * Lightweight Reanimated 4 animated brand emblem for headers, onboarding, and showcases.
 */
export function AnimatedPuranahLogo({ size = 128, showAura = true }: AnimatedPuranahLogoProps) {
  const pulse = useSharedValue(1);
  const floatY = useSharedValue(0);
  const haloRotate = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.06, { duration: 2200, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.97, { duration: 2200, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
    floatY.value = withRepeat(
      withSequence(
        withTiming(-4, { duration: 2400, easing: Easing.inOut(Easing.sin) }),
        withTiming(4, { duration: 2400, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
    haloRotate.value = withRepeat(
      withTiming(360, { duration: 24000, easing: Easing.linear }),
      -1,
      false
    );
  }, [pulse, floatY, haloRotate]);

  const emblemStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }, { scale: pulse.value }],
  }));

  const auraStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${haloRotate.value}deg` }],
  }));

  return (
    <View style={[styles.wrap, { width: size * 1.18, height: size * 1.18 }]}>
      {showAura && (
        <Animated.View
          style={[
            styles.auraRing,
            {
              width: size * 1.12,
              height: size * 1.12,
              borderRadius: size * 0.56,
            },
            auraStyle,
          ]}
        />
      )}
      <Animated.View style={emblemStyle}>
        <PuranahLogo size={size} variant="color" />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  auraRing: {
    position: 'absolute',
    borderWidth: 1.5,
    borderColor: 'rgba(213, 164, 65, 0.42)',
    borderStyle: 'dashed',
  },
});
