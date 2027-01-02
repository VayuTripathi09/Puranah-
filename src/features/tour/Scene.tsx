import React, { useEffect, useRef } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { createWorld } from './world';

type Props = {
  position: React.RefObject<number>;
  day: number;
  dark: boolean;
  active: boolean;
  onReady: () => void;
  onFail: () => void;
};

function TourRenderer({ day, dark, position, onReady, onFail }: Props) {
  const world = useRef<ReturnType<typeof createWorld> | null>(null);
  const rendered = useRef(false);
  const gl = useThree((state) => state.gl);
  const stats = useRef({ time: 0, count: 0 });
  const callbacks = useRef({ onReady, onFail });
  useEffect(() => {
    const lost = () => callbacks.current.onFail();
    gl.domElement.addEventListener?.('webglcontextlost', lost);
    world.current = createWorld(day, lost);
    return () => {
      gl.domElement.removeEventListener?.('webglcontextlost', lost);
      world.current?.dispose();
      world.current = null;
    };
  }, [day, gl]);
  useFrame(({ size, setDpr, viewport }, dt) => {
    if (!world.current || size.height < 1 || size.width < 1) return;
    if (rendered.current && position.current === 0) return;
    try {
      world.current.render(gl, position.current, dark, dt, size.width / size.height);
      if (!rendered.current) {
        rendered.current = true;
        callbacks.current.onReady();
      }
      if (Platform.OS === 'web') {
        const s = stats.current;
        s.time += Math.min(0.1, dt);
        if (++s.count >= 45) {
          const avg = s.time / s.count;
          const next =
            avg > 0.037
              ? Math.max(0.62, viewport.dpr * 0.8)
              : avg < 0.019
                ? Math.min(1.5, viewport.initialDpr, viewport.dpr * 1.1)
                : viewport.dpr;
          if (Math.abs(next - viewport.dpr) > 0.02) setDpr(next);
          s.time = s.count = 0;
        }
      }
    } catch (error) {
      if (__DEV__) console.warn('Temple tour fallback', error);
      callbacks.current.onFail();
    }
  }, 1);
  return null;
}

export default function Scene(props: Props) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Canvas
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 1.5]}
        frameloop={props.active ? 'always' : 'never'}
      >
        <TourRenderer {...props} />
      </Canvas>
    </View>
  );
}
