import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { BRAND_COLORS } from '@/theme';

export function SacredDivider({
  color = BRAND_COLORS.templeGold,
  opacity = 0.55,
  width = '100%',
}: {
  color?: string;
  opacity?: number;
  width?: number | `${number}%`;
}) {
  return (
    <View style={[styles.dividerWrap, { width, opacity }]}>
      <Svg width="100%" height={18} viewBox="0 0 280 18" preserveAspectRatio="xMidYMid meet">
        <Line x1="8" y1="9" x2="112" y2="9" stroke={color} strokeWidth={1} />
        <Line x1="168" y1="9" x2="272" y2="9" stroke={color} strokeWidth={1} />
        <Circle cx="122" cy="9" r="2.2" fill={color} />
        <Circle cx="158" cy="9" r="2.2" fill={color} />
        <Path
          d="M 140 2 L 147 9 L 140 16 L 133 9 Z"
          fill="none"
          stroke={color}
          strokeWidth={1.4}
        />
        <Circle cx="140" cy="9" r="2.2" fill={color} />
      </Svg>
    </View>
  );
}

export function TempleCornerPattern({
  color = BRAND_COLORS.templeGold,
  size = 110,
  opacity = 0.14,
}: {
  color?: string;
  size?: number;
  opacity?: number;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120" style={{ opacity }} pointerEvents="none">
      <Circle cx="120" cy="0" r="96" fill="none" stroke={color} strokeWidth={1.2} />
      <Circle cx="120" cy="0" r="76" fill="none" stroke={color} strokeWidth={0.9} strokeDasharray="4 4" />
      <Circle cx="120" cy="0" r="54" fill="none" stroke={color} strokeWidth={1.2} />
      {[15, 30, 45, 60, 75].map((deg) => {
        const rad = ((90 + deg) * Math.PI) / 180;
        const x2 = 120 + 96 * Math.cos(rad);
        const y2 = 96 * Math.sin(rad);
        return <Line key={deg} x1="120" y1="0" x2={x2} y2={y2} stroke={color} strokeWidth={0.8} />;
      })}
    </Svg>
  );
}

const styles = StyleSheet.create({
  dividerWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
  },
});
