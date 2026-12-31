import React from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

export type PuranahLogoVariant = 'color' | 'monochrome' | 'icon';

interface PuranahLogoProps {
  size?: number;
  variant?: PuranahLogoVariant;
  monochromeColor?: string;
}

function lotusPetalPath(
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  halfAngleDeg: number,
  angleDeg: number
): string {
  const a0 = (angleDeg * Math.PI) / 180;
  const al = ((angleDeg - halfAngleDeg) * Math.PI) / 180;
  const ar = ((angleDeg + halfAngleDeg) * Math.PI) / 180;
  const rm = rIn + (rOut - rIn) * 0.62;
  const x0 = cx + rIn * Math.cos(a0);
  const y0 = cy + rIn * Math.sin(a0);
  const xt = cx + rOut * Math.cos(a0);
  const yt = cy + rOut * Math.sin(a0);
  const xl = cx + rm * Math.cos(al);
  const yl = cy + rm * Math.sin(al);
  const xr = cx + rm * Math.cos(ar);
  const yr = cy + rm * Math.sin(ar);
  return `M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${xl.toFixed(1)} ${yl.toFixed(1)} ${xt.toFixed(1)} ${yt.toFixed(1)} Q ${xr.toFixed(1)} ${yr.toFixed(1)} ${x0.toFixed(1)} ${y0.toFixed(1)} Z`;
}

/**
 * Unified PURANAH (पुराण) SVG vector brand emblem.
 * Combines: Temple Shikhara + Sacred Lotus Mandala + Pranav Om + Open Scripture + Pothi Base.
 */
export function PuranahLogo({
  size = 96,
  variant = 'color',
  monochromeColor = '#FFF1D6',
}: PuranahLogoProps) {
  const isMono = variant === 'monochrome';
  const isIcon = variant === 'icon';
  const petalCount = isIcon ? 8 : 12;

  const goldMain = isMono ? monochromeColor : 'url(#plGoldMain)';
  const goldVert = isMono ? monochromeColor : 'url(#plGoldVert)';
  const goldSoft = isMono ? monochromeColor : 'url(#plGoldSoft)';
  const vermilion = isMono ? monochromeColor : 'url(#plVermilion)';
  const ivoryPage = isMono ? monochromeColor : 'url(#plIvory)';
  const edge = isMono ? 'none' : '#5B3710';

  return (
    <Svg width={size} height={size} viewBox="0 0 512 512" accessibilityLabel="PURANAH emblem">
      {!isMono && (
        <Defs>
          <RadialGradient id="plAura" cx="50%" cy="46%" r="50%">
            <Stop offset="0%" stopColor="#F28C28" stopOpacity="0.42" />
            <Stop offset="60%" stopColor="#D5A441" stopOpacity="0.14" />
            <Stop offset="100%" stopColor="#D5A441" stopOpacity="0" />
          </RadialGradient>
          <LinearGradient id="plGoldMain" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#FFF1D6" />
            <Stop offset="35%" stopColor="#E5C77D" />
            <Stop offset="68%" stopColor="#D5A441" />
            <Stop offset="100%" stopColor="#8C5F1C" />
          </LinearGradient>
          <LinearGradient id="plGoldVert" x1="50%" y1="0%" x2="50%" y2="100%">
            <Stop offset="0%" stopColor="#FFF5DE" />
            <Stop offset="42%" stopColor="#E5C77D" />
            <Stop offset="75%" stopColor="#D5A441" />
            <Stop offset="100%" stopColor="#9A6C24" />
          </LinearGradient>
          <LinearGradient id="plGoldSoft" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#FCE2B5" />
            <Stop offset="60%" stopColor="#D5A441" />
            <Stop offset="100%" stopColor="#9C6B20" />
          </LinearGradient>
          <LinearGradient id="plVermilion" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#C94524" />
            <Stop offset="65%" stopColor="#A83216" />
            <Stop offset="100%" stopColor="#5B1618" />
          </LinearGradient>
          <LinearGradient id="plIvory" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#FFF9EE" />
            <Stop offset="75%" stopColor="#FFF1D6" />
            <Stop offset="100%" stopColor="#E5C77D" />
          </LinearGradient>
        </Defs>
      )}

      {!isMono && <Circle cx="256" cy="232" r="186" fill="url(#plAura)" />}

      {/* 1. Lotus Mandala Halo */}
      <G>
        <Circle
          cx="256"
          cy="232"
          r="160"
          fill="none"
          stroke={goldMain}
          strokeWidth={isIcon ? 4 : 2.5}
          opacity={0.72}
        />
        {Array.from({ length: petalCount }).map((_, i) => (
          <Path
            key={`p-${i}`}
            d={lotusPetalPath(
              256,
              232,
              86,
              isIcon ? 158 : 152,
              isIcon ? 16 : 11.5,
              -90 + i * (360 / petalCount)
            )}
            fill={goldSoft}
            opacity={isMono ? 0.34 : 0.92}
            stroke={edge}
            strokeWidth={isMono ? 0 : 2.2}
          />
        ))}
      </G>

      {/* 2. Hindu Temple Shikhara */}
      <G>
        <Path d="M 256 44 L 264 66 L 248 66 Z" fill={goldVert} />
        <Circle cx="256" cy="70" r="7.5" fill={goldVert} />
        <Ellipse cx="256" cy="86" rx="22" ry="9" fill={goldVert} stroke={edge} strokeWidth={2} />
        <Path
          d="M 256 92 C 216 116, 184 186, 174 306 L 338 306 C 328 186, 296 116, 256 92 Z"
          fill={goldVert}
          stroke={edge}
          strokeWidth={2.4}
        />
        <Path d="M 176 234 Q 160 264 156 308 L 194 308 L 194 242 Z" fill={goldVert} stroke={edge} strokeWidth={2} />
        <Path d="M 336 234 Q 352 264 356 308 L 318 308 L 318 242 Z" fill={goldVert} stroke={edge} strokeWidth={2} />
        {/* Horizontal bhumi ribs */}
        {!isIcon && (
          <>
            <Path d="M 224 130 Q 256 122 288 130" fill="none" stroke={edge} strokeWidth={3} opacity={0.48} />
            <Path d="M 206 164 Q 256 154 306 164" fill="none" stroke={edge} strokeWidth={3} opacity={0.48} />
            <Path d="M 192 204 Q 256 192 320 204" fill="none" stroke={edge} strokeWidth={3} opacity={0.48} />
          </>
        )}
        {/* Gavaksha Arch */}
        <Path
          d="M 256 184 C 212 198, 200 236, 200 306 L 312 306 C 312 236, 300 198, 256 184 Z"
          fill={isMono ? '#32111D' : vermilion}
          opacity={isMono ? 0.25 : 1}
          stroke={goldMain}
          strokeWidth={4.5}
        />
        {/* 3. Pranav Om inside the temple arch */}
        <G transform="translate(256, 258) scale(0.95)">
          <Path
            d="M -27 -12 C -26 -24, -10 -29, -2 -20 C 4 -14, 0 -4, -9 -1 C 1 1, 7 12, 1 22 C -6 32, -25 32, -31 20 C -33 15, -31 10, -26 10 C -22 10, -21 15, -18 18 C -13 23, -5 20, -4 13 C -4 6, -12 2, -19 2 L -19 -5 C -12 -5, -7 -9, -8 -14 C -9 -20, -19 -19, -20 -11 Z"
            fill={goldMain}
          />
          <Path
            d="M -1 6 C 7 1, 13 -6, 17 -1 C 21 5, 19 22, 11 26 C 6 28, 3 25, 5 20 C 7 16, 12 16, 12 10 C 12 5, 7 6, 1 11 Z"
            fill={goldMain}
          />
          <Path d="M -6 -29 C 2 -23, 15 -24, 21 -31 C 19 -20, 4 -16, -6 -24 Z" fill={goldMain} />
          <Circle cx="8" cy="-35" r="4.4" fill={goldMain} />
        </G>
      </G>

      {/* 4. Open Ancient Scripture */}
      <G>
        <Path
          d="M 256 322 C 210 302, 148 296, 96 314 L 84 366 C 142 350, 204 358, 256 382 Z"
          fill={ivoryPage}
          opacity={isMono ? 0.88 : 1}
          stroke={goldMain}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        <Path
          d="M 256 322 C 302 302, 364 296, 416 314 L 428 366 C 370 350, 308 358, 256 382 Z"
          fill={ivoryPage}
          opacity={isMono ? 0.88 : 1}
          stroke={goldMain}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        {!isIcon && !isMono && (
          <>
            <Path d="M 118 326 Q 178 314 234 332" fill="none" stroke="#44271D" strokeWidth={2.4} opacity={0.34} />
            <Path d="M 112 342 Q 176 330 234 348" fill="none" stroke="#44271D" strokeWidth={2.4} opacity={0.28} />
            <Path d="M 394 326 Q 334 314 278 332" fill="none" stroke="#44271D" strokeWidth={2.4} opacity={0.34} />
            <Path d="M 400 342 Q 336 330 278 348" fill="none" stroke="#44271D" strokeWidth={2.4} opacity={0.28} />
          </>
        )}
        <Path d="M 256 316 L 256 386" stroke={isMono ? monochromeColor : '#5B3710'} strokeWidth={4} opacity={0.7} />
      </G>

      {/* 5. Ancient Pothi Manuscript Base */}
      <G>
        <Rect
          x="108"
          y="384"
          width="296"
          height="36"
          rx="10"
          fill={vermilion}
          opacity={isMono ? 0.72 : 1}
          stroke={goldMain}
          strokeWidth={4.5}
        />
        <Rect x="158" y="384" width="12" height="36" fill={goldMain} />
        <Rect x="342" y="384" width="12" height="36" fill={goldMain} />
        <Circle cx="256" cy="402" r="10" fill={goldMain} />
        <Circle cx="256" cy="402" r="4" fill={isMono ? '#32111D' : vermilion} />
      </G>
    </Svg>
  );
}
