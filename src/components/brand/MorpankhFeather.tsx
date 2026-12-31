import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Defs, Ellipse, G, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedG = Animated.createAnimatedComponent(G);

interface MorpankhFeatherProps {
  /** Trigger playback of the sweeping peacock feather entrance */
  active: boolean;
  width?: number;
  height?: number;
}

/**
 * Krishna's graceful Morpankh (peacock feather) animation for Scene 3.
 * Emerges as a delicate golden-emerald stroke near the Hindi wordmark,
 * curves upward around the lettering, blooms into emerald/turquoise/royal blue/gold barbs,
 * reveals its luminous eye pattern, and settles gently above the wordmark.
 */
export function MorpankhFeather({ active, width = 220, height = 112 }: MorpankhFeatherProps) {
  const strokeProgress = useSharedValue(0);
  const plumeOpacity = useSharedValue(0);
  const eyeScale = useSharedValue(0.2);
  const floatY = useSharedValue(0);
  const enterX = useSharedValue(-42);
  const enterRotate = useSharedValue(-28);

  useEffect(() => {
    if (!active) {
      strokeProgress.value = 0;
      plumeOpacity.value = 0;
      eyeScale.value = 0.2;
      enterX.value = -42;
      enterRotate.value = -28;
      floatY.value = 0;
      return;
    }

    strokeProgress.value = withTiming(1, {
      duration: 900,
      easing: Easing.out(Easing.cubic),
    });
    enterX.value = withTiming(0, {
      duration: 1100,
      easing: Easing.out(Easing.cubic),
    });
    enterRotate.value = withTiming(0, {
      duration: 1150,
      easing: Easing.out(Easing.back(1.25)),
    });
    plumeOpacity.value = withDelay(
      340,
      withTiming(1, { duration: 720, easing: Easing.out(Easing.quad) })
    );
    eyeScale.value = withDelay(
      640,
      withTiming(1, { duration: 540, easing: Easing.out(Easing.back(1.4)) })
    );
    floatY.value = withDelay(
      1150,
      withRepeat(
        withSequence(
          withTiming(-4, { duration: 1900, easing: Easing.inOut(Easing.sin) }),
          withTiming(2, { duration: 1900, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        true
      )
    );
  }, [active, strokeProgress, plumeOpacity, eyeScale, enterX, enterRotate, floatY]);

  const containerStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: enterX.value },
      { translateY: floatY.value },
      { rotate: `${enterRotate.value}deg` },
    ],
  }));

  const stemProps = useAnimatedProps(() => ({
    strokeDashoffset: 280 * (1 - strokeProgress.value),
  }));

  const plumeProps = useAnimatedProps(() => ({
    opacity: plumeOpacity.value,
  }));

  const eyeProps = useAnimatedProps(() => ({
    opacity: plumeOpacity.value,
    scale: eyeScale.value,
  }));

  return (
    <Animated.View style={[styles.wrap, { width, height }, containerStyle]} pointerEvents="none">
      <Svg width={width} height={height} viewBox="0 0 260 130">
        <Defs>
          <LinearGradient id="mpStem" x1="0%" y1="100%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor="#D5A441" />
            <Stop offset="45%" stopColor="#E5C77D" />
            <Stop offset="78%" stopColor="#1BA9A0" />
            <Stop offset="100%" stopColor="#0E7C66" />
          </LinearGradient>
          <RadialGradient id="mpPlume" cx="72%" cy="38%" r="54%">
            <Stop offset="0%" stopColor="#D5A441" stopOpacity="0.92" />
            <Stop offset="34%" stopColor="#1BA9A0" stopOpacity="0.86" />
            <Stop offset="68%" stopColor="#0E7C66" stopOpacity="0.72" />
            <Stop offset="100%" stopColor="#0A3A3A" stopOpacity="0" />
          </RadialGradient>
          <RadialGradient id="mpEyeBlue" cx="50%" cy="46%" r="50%">
            <Stop offset="0%" stopColor="#14274E" />
            <Stop offset="55%" stopColor="#1D4E89" />
            <Stop offset="100%" stopColor="#1BA9A0" />
          </RadialGradient>
          <LinearGradient id="mpGoldGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#FFF1D6" />
            <Stop offset="50%" stopColor="#D5A441" />
            <Stop offset="100%" stopColor="#0E7C66" />
          </LinearGradient>
        </Defs>

        {/* Soft luminous plume halo */}
        <AnimatedG animatedProps={plumeProps}>
          <Ellipse cx="182" cy="48" rx="58" ry="34" transform="rotate(-18 182 48)" fill="url(#mpPlume)" />
          {/* Delicate radiant feather barbs */}
          {[
            'M 140 62 Q 162 28 202 18',
            'M 148 56 Q 174 22 216 20',
            'M 156 54 Q 186 24 228 29',
            'M 164 52 Q 198 30 234 42',
            'M 170 54 Q 204 42 232 56',
            'M 160 62 Q 194 58 220 70',
            'M 146 68 Q 178 72 204 82',
            'M 132 74 Q 160 80 184 90',
          ].map((d, i) => (
            <Path
              key={i}
              d={d}
              fill="none"
              stroke={i % 2 === 0 ? '#1BA9A0' : '#D5A441'}
              strokeWidth={i < 4 ? 1.5 : 1.2}
              strokeOpacity={0.78}
              strokeLinecap="round"
            />
          ))}
        </AnimatedG>

        {/* Sweeping golden-emerald rachis stem */}
        <AnimatedPath
          d="M 18 112 C 62 98, 102 62, 146 52 C 166 47, 178 46, 189 45"
          fill="none"
          stroke="url(#mpStem)"
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeDasharray="280"
          animatedProps={stemProps}
        />

        {/* Iridescent Peacock Eye (Chandrika) */}
        <AnimatedG
          x={186}
          y={45}
          rotation={-16}
          animatedProps={eyeProps}
        >
          {/* Outer bronze-gold halo */}
          <Ellipse cx={0} cy={0} rx={24} ry={17} fill="#D5A441" opacity={0.86} />
          {/* Emerald ring */}
          <Ellipse cx={1} cy={0} rx={20} ry={14} fill="#0E7C66" />
          {/* Turquoise brilliance */}
          <Ellipse cx={2} cy={0} rx={15.5} ry={10.5} fill="#1BA9A0" />
          {/* Royal blue inner iris */}
          <Ellipse cx={3} cy={1} rx={11} ry={7.8} fill="url(#mpEyeBlue)" />
          {/* Deep indigo velvet pupil with subtle heart notch */}
          <Path
            d="M 3 -4.5 C -2.5 -4.5, -5.5 0, -2.2 4.5 C 0.5 7.5, 5.5 7.5, 8.2 4.2 C 11.2 0, 8.2 -4.5, 3 -4.5 Z"
            fill="#0F1B3D"
          />
          {/* Shimmer glint */}
          <Ellipse cx={-1} cy={-2.5} rx={3} ry={1.5} fill="#FFF1D6" opacity={0.85} />
          {/* Fine golden rim */}
          <Ellipse cx={0} cy={0} rx={24} ry={17} fill="none" stroke="url(#mpGoldGlow)" strokeWidth={1.1} />
        </AnimatedG>
      </Svg>
      <View style={styles.srOnly} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  srOnly: {
    width: 0,
    height: 0,
  },
});
