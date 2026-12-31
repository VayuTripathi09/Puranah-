import React, { useMemo, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Image } from 'expo-image';

export interface PuranahEmblem3DProps {
  assemblyProgress?: number;
  autoRotate?: boolean;
  size?: number;
  userRotationY?: number;
  lightingPreset?: 'temple' | 'dawn' | 'royal';
}

function EmblemAssemblyWeb({
  assemblyProgress = 1,
  autoRotate = true,
  userRotationY = 0,
  lightingPreset = 'temple',
}: Omit<PuranahEmblem3DProps, 'size'>) {
  const rootRef = useRef<THREE.Group>(null);
  const mandalaRef = useRef<THREE.Group>(null);
  const shikharaRef = useRef<THREE.Group>(null);
  const leftPageRef = useRef<THREE.Group>(null);
  const rightPageRef = useRef<THREE.Group>(null);

  const goldMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#D5A441',
        metalness: 0.9,
        roughness: 0.22,
        emissive: '#3D2306',
        emissiveIntensity: lightingPreset === 'dawn' ? 0.36 : 0.2,
      }),
    [lightingPreset]
  );
  const antiqueGold = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#B88636',
        metalness: 0.85,
        roughness: 0.32,
      }),
    []
  );
  const vermilionMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#A83216',
        metalness: 0.16,
        roughness: 0.42,
      }),
    []
  );
  const ivoryMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#FFF1D6',
        metalness: 0.04,
        roughness: 0.7,
      }),
    []
  );

  const shikharaGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.56, -0.58),
      new THREE.Vector2(0.52, -0.35),
      new THREE.Vector2(0.46, 0.0),
      new THREE.Vector2(0.39, 0.32),
      new THREE.Vector2(0.3, 0.62),
      new THREE.Vector2(0.2, 0.88),
      new THREE.Vector2(0.11, 1.0),
      new THREE.Vector2(0.21, 1.08),
      new THREE.Vector2(0.22, 1.13),
      new THREE.Vector2(0.14, 1.19),
      new THREE.Vector2(0.06, 1.22),
      new THREE.Vector2(0.11, 1.3),
      new THREE.Vector2(0.01, 1.54),
    ];
    return new THREE.LatheGeometry(pts, 16);
  }, []);

  useFrame((state, delta) => {
    const t = Math.min(1, Math.max(0, assemblyProgress));
    const easeOut = 1 - Math.pow(1 - t, 3);
    if (rootRef.current) {
      if (autoRotate) {
        rootRef.current.rotation.y =
          userRotationY + Math.sin(state.clock.elapsedTime * 0.65) * 0.3 + (1 - easeOut) * 1.15;
      } else {
        rootRef.current.rotation.y += (userRotationY - rootRef.current.rotation.y) * Math.min(1, delta * 8);
      }
      rootRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.25) * 0.045;
    }
    if (mandalaRef.current) {
      const s = 0.22 + 0.78 * Math.min(1, t * 1.25);
      mandalaRef.current.scale.set(s, s, s);
      mandalaRef.current.rotation.z += delta * 0.16;
    }
    if (shikharaRef.current) {
      shikharaRef.current.position.y = (1 - easeOut) * -0.58;
      const sc = 0.45 + 0.55 * easeOut;
      shikharaRef.current.scale.set(sc, sc, sc);
    }
    const unfold = Math.min(1, Math.max(0, (t - 0.28) / 0.65));
    if (leftPageRef.current && rightPageRef.current) {
      leftPageRef.current.rotation.z = 0.12 + (1 - unfold) * 0.72;
      rightPageRef.current.rotation.z = -0.12 - (1 - unfold) * 0.72;
    }
  });

  const petalAngles = useMemo(() => Array.from({ length: 12 }, (_, i) => (i * Math.PI * 2) / 12), []);

  return (
    <group ref={rootRef} scale={0.95}>
      <group ref={mandalaRef} position={[0, 0.22, -0.32]}>
        <mesh material={goldMaterial}>
          <torusGeometry args={[1.05, 0.036, 10, 48]} />
        </mesh>
        <mesh material={antiqueGold}>
          <torusGeometry args={[0.72, 0.022, 8, 36]} />
        </mesh>
        {petalAngles.map((angle, i) => (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.84, Math.sin(angle) * 0.84, -0.02]}
            rotation={[0, 0, angle - Math.PI / 2]}
            material={i % 2 === 0 ? goldMaterial : antiqueGold}
          >
            <coneGeometry args={[0.145, 0.44, 4]} />
          </mesh>
        ))}
      </group>

      <group ref={shikharaRef}>
        <mesh geometry={shikharaGeo} material={goldMaterial} scale={[1, 1, 0.68]} />
        <mesh position={[-0.5, -0.28, 0]} material={antiqueGold}>
          <boxGeometry args={[0.24, 0.56, 0.34]} />
        </mesh>
        <mesh position={[0.5, -0.28, 0]} material={antiqueGold}>
          <boxGeometry args={[0.24, 0.56, 0.34]} />
        </mesh>
        <mesh position={[0, -0.14, 0.28]} material={vermilionMat}>
          <boxGeometry args={[0.46, 0.54, 0.14]} />
        </mesh>
        <mesh position={[0, 0.1, 0.32]} material={goldMaterial}>
          <torusGeometry args={[0.27, 0.042, 10, 28]} />
        </mesh>
        <mesh position={[-0.07, 0.06, 0.39]} material={goldMaterial}>
          <torusGeometry args={[0.085, 0.022, 8, 20]} />
        </mesh>
        <mesh position={[-0.06, -0.08, 0.39]} material={goldMaterial}>
          <torusGeometry args={[0.1, 0.024, 8, 20]} />
        </mesh>
        <mesh position={[0.08, -0.07, 0.39]} material={goldMaterial}>
          <torusGeometry args={[0.075, 0.02, 8, 18]} />
        </mesh>
        <mesh position={[0.04, 0.21, 0.39]} material={goldMaterial}>
          <boxGeometry args={[0.16, 0.028, 0.036]} />
        </mesh>
        <mesh position={[0.05, 0.28, 0.39]} material={goldMaterial}>
          <sphereGeometry args={[0.032, 12, 12]} />
        </mesh>
      </group>

      <group position={[0, -0.74, 0]}>
        <group ref={leftPageRef}>
          <mesh position={[-0.6, 0.04, 0]} material={ivoryMat}>
            <boxGeometry args={[1.18, 0.06, 1.06]} />
          </mesh>
        </group>
        <group ref={rightPageRef}>
          <mesh position={[0.6, 0.04, 0]} material={ivoryMat}>
            <boxGeometry args={[1.18, 0.06, 1.06]} />
          </mesh>
        </group>
      </group>

      <group position={[0, -0.96, 0]}>
        <mesh material={vermilionMat}>
          <boxGeometry args={[2.38, 0.24, 1.16]} />
        </mesh>
        <mesh position={[-0.72, 0, 0]} material={goldMaterial}>
          <boxGeometry args={[0.11, 0.26, 1.22]} />
        </mesh>
        <mesh position={[0.72, 0, 0]} material={goldMaterial}>
          <boxGeometry args={[0.11, 0.26, 1.22]} />
        </mesh>
        <mesh position={[0, 0, 0.61]} material={goldMaterial}>
          <torusGeometry args={[0.095, 0.026, 8, 20]} />
        </mesh>
      </group>
    </group>
  );
}

class WebGLBoundary extends React.Component<
  { size: number; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <Image
          source={require('@/assets/brand/puranah-logo-3d.png')}
          style={{ width: this.props.size, height: this.props.size, borderRadius: 24 }}
          contentFit="contain"
        />
      );
    }
    return this.props.children;
  }
}

function canUseWebGL(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export function PuranahEmblem3D(props: PuranahEmblem3DProps) {
  const size = props.size ?? 240;
  const webglReady = useMemo(() => canUseWebGL(), []);
  const keyColor =
    props.lightingPreset === 'dawn'
      ? '#FCE2B5'
      : props.lightingPreset === 'royal'
        ? '#E5C77D'
        : '#FFF1D6';

  if (!webglReady) {
    return (
      <View style={[styles.box, { width: size, height: size }]}>
        <Image
          source={require('@/assets/brand/puranah-logo-3d.png')}
          style={{ width: size, height: size, borderRadius: 24 }}
          contentFit="contain"
        />
      </View>
    );
  }

  return (
    <View style={[styles.box, { width: size, height: size }]}>
      <WebGLBoundary size={size}>
        <Canvas
          camera={{ position: [0, 0.15, 4.1], fov: 40 }}
          gl={{ alpha: true, antialias: true }}
          style={{ width: size, height: size }}
        >
          <ambientLight intensity={0.7} color="#FFF1D6" />
          <directionalLight position={[3, 4, 4]} intensity={2.5} color={keyColor} />
          <directionalLight position={[-3, 1, 2]} intensity={1.15} color="#F28C28" />
          <pointLight position={[0, 0.4, 2.4]} intensity={1.6} color="#D5A441" distance={8} />
          <EmblemAssemblyWeb
            assemblyProgress={props.assemblyProgress}
            autoRotate={props.autoRotate}
            userRotationY={props.userRotationY}
            lightingPreset={props.lightingPreset}
          />
        </Canvas>
      </WebGLBoundary>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
