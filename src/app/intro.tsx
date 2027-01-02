import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  AppState,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { PuranahLogo } from '@/components/brand/PuranahLogo';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { usePuranahTheme } from '@/hooks/usePuranahTheme';
import { usePreferencesStore } from '@/store/usePreferencesStore';
import { playIntroAmbientSound, stopIntroAmbientSound } from '@/services/audio/engine';
import { FONT_FAMILIES as font } from '@/theme';
import { advance, clamp, end, first, last, smooth } from '@/features/tour/path';
import { exhibits, temples, templeImages } from '@/features/tour/temples';

const Scene = lazy(() => import('@/features/tour/Scene'));
const Home = lazy(() => import('@/features/home/HomeScreen'));
const gold = '#ffda91';
const ivory = '#fff7e5';
const serif = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' });
const icons = [
  'flower-outline',
  'flame-outline',
  'book-outline',
  'film-outline',
  'leaf-outline',
  'sunny-outline',
] as const;
const approach = [
  'Ancient Wisdom. Reimagined for Everyone.',
  'Explore sacred stories and Sanskrit verses.',
  'Listen, read and test your knowledge.',
  'Your journey through eternal wisdom begins.',
];

class PosterFallback extends React.Component<
  React.PropsWithChildren<{ onFail: () => void }>,
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function Control({
  label,
  onPress,
  icon,
  text,
}: {
  label: string;
  onPress: () => void;
  icon: keyof typeof Ionicons.glyphMap;
  text?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [s.control, !!text && s.pill, pressed && s.pressed]}
    >
      {text && <Text style={s.buttonText}>{text}</Text>}
      <Ionicons name={icon} size={text ? 16 : 19} color={ivory} />
    </Pressable>
  );
}

export default function Intro() {
  const [day, setDay] = useState(() => new Date().getDay());
  const t = temples[day];
  const rooms = exhibits(t);
  const { width, height } = useWindowDimensions();
  const inset = useSafeAreaInsets();
  const wide = width >= height;
  const small = height < 520;
  const edge = wide ? Math.min(width * 0.055, 96) : 20;
  const { isDark } = usePuranahTheme();
  const { setThemeMode, markIntroSeen, introSoundEnabled, setIntroSoundEnabled } =
    usePreferencesStore();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [muted, setMuted] = useState(Platform.OS === 'web' || !introSoundEnabled);
  const [stage, setStage] = useState(0);
  const [picker, setPicker] = useState(false);
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const target = useRef(0);
  const position = useRef(0);
  const ending = useRef(false);
  const [fade] = useState(() => new Animated.Value(1));
  const [poster] = useState(() => new Animated.Value(1));
  const [copy] = useState(() => new Animated.Value(1));
  const [progress] = useState(() => new Animated.Value(0));
  // Keep the travel distance fixed for this visit. Changing it mid-rotation
  // can clamp the native offset to the new end before JS restores the pose.
  const [range] = useState(() => Math.max(width, height) * 7);
  const room = stage >= first && stage <= last ? rooms[stage - first] : undefined;
  const vista = stage > last;
  const still = reduced || failed || !ready;

  const finish = useCallback(() => {
    if (ending.current) return;
    ending.current = true;
    stopIntroAmbientSound();
    markIntroSeen();
    router.replace('/(tabs)');
  }, [markIntroSeen]);

  useFocusEffect(
    useCallback(() => {
      setActive(AppState.currentState !== 'background');
      const sub = AppState.addEventListener('change', (v) => setActive(v === 'active'));
      return () => {
        sub.remove();
        setActive(false);
      };
    }, []),
  );

  useEffect(() => {
    if (!active || muted) return;
    playIntroAmbientSound(true);
    return stopIntroAmbientSound;
  }, [active, muted]);

  useEffect(() => {
    if (!active) return;
    let id = 0,
      previous = 0,
      speed = 0,
      prior = -1;
    function tick(time: number) {
      const goal = target.current;
      if (position.current !== goal || prior < 0) {
        const next = reduced
          ? { position: goal, velocity: 0 }
          : advance(position.current, speed, goal, previous ? (time - previous) / 1000 : 0);
        const p = (position.current = next.position);
        speed = next.velocity;
        const step = Math.min(10, Math.round(p));
        if (prior !== step) setStage(step);
        prior = step;
        copy.setValue(still || p > 9.92 ? 1 : 1 - smooth((Math.abs(p - step) - 0.25) / 0.25));
        poster.setValue(still ? 1 : 1 - smooth((p - 0.08) / 0.48));
        progress.setValue(p / end);
        fade.setValue(reduced || goal < end ? 1 : 1 - smooth((p - 10.54) / 0.46));
        if (p === end) {
          finish();
          return;
        }
      }
      previous = time;
      id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [active, finish, still, reduced, copy, fade, progress, poster]);

  function jump(p: number) {
    setPicker(false);
    target.current = p;
    position.current = p;
    // Keep the scroll position authoritative even when a shortcut is used.
    scroll.current?.scrollTo({ y: (p / end) * range, animated: false });
    setStage(p);
    copy.setValue(1);
    poster.setValue(still || p === 0 ? 1 : 0);
    progress.setValue(p / end);
    fade.setValue(1);
  }

  const horizontal = { left: edge + inset.left, right: edge + inset.right };
  const railBottom = inset.bottom + (small ? 6 : 22);
  const titleSize = small ? 34 : wide ? Math.min(width * 0.055, 94) : Math.min(width * 0.112, 60);
  const heading =
    room?.name ??
    (vista
      ? 'Carry it with you'
      : stage === 0
        ? t.name
        : stage === 1
          ? t.god
          : stage === 2
            ? 'Sacred learning'
            : 'Step inside');
  const subtitle = room?.copy ?? (vista ? 'Return to your daily shloka.' : approach[stage]);
  const scale = wide
    ? Math.max(height, (width * 0.78) / 1.78)
    : Math.min(height * 0.57, width * 1.04);
  const picture = room
    ? Math.min(width * (wide ? 0.45 : 0.85), height * (wide ? 0.65 : 0.37))
    : scale;
  return (
    <View style={s.root}>
      {vista && !reduced && (
        <View
          pointerEvents="none"
          aria-hidden
          importantForAccessibility="no-hide-descendants"
          style={StyleSheet.absoluteFill}
        >
          <Suspense fallback={null}>
            <Home />
          </Suspense>
        </View>
      )}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: fade }]}>
        {!failed && !reduced && (
          <PosterFallback onFail={() => setFailed(true)}>
            <Suspense fallback={null}>
              <Scene
                key={day}
                day={day}
                dark={isDark}
                active={active}
                position={position}
                onReady={() => setReady(true)}
                onFail={() => setFailed(true)}
              />
            </Suspense>
          </PosterFallback>
        )}
        <Animated.View
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, { opacity: poster, backgroundColor: '#080f21' }]}
        >
          {room && (
            <Image
              source={templeImages[day]}
              style={[StyleSheet.absoluteFill, { opacity: 0.36 }]}
              blurRadius={30}
            />
          )}
          <View
            style={{
              position: 'absolute',
              width: room ? picture : scale * 1.79,
              height: picture,
              left: width * (wide ? 0.69 : 0.5) - (room ? picture / 2 : scale * 0.895),
              top: height * (wide ? 0.5 : 0.36) - picture / 2,
            }}
          >
            <Image
              source={room?.image ?? templeImages[vista ? 7 : day]}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
            />
            {!room && (
              <>
                <LinearGradient
                  colors={['#080f21', '#080f2100', '#080f2100', '#080f21']}
                  locations={[0, 0.22, 0.86, 1]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={StyleSheet.absoluteFill}
                />
                <LinearGradient
                  colors={['#080f21', '#080f2100', '#080f2100', '#080f21']}
                  locations={[0, 0.14, 0.76, 1]}
                  style={StyleSheet.absoluteFill}
                />
              </>
            )}
          </View>
          {!isDark && (
            <LinearGradient
              style={StyleSheet.absoluteFill}
              colors={['#ffb25455', '#ffab4822', '#39150877']}
            />
          )}
        </Animated.View>
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          <LinearGradient
            colors={['#050816a6', 'transparent', 'transparent', '#050711ed']}
            locations={[0, 0.17, wide ? 0.77 : 0.52, 1]}
            style={StyleSheet.absoluteFill}
          />
          <LinearGradient
            colors={['#070b19fa', '#080c1eab', 'transparent']}
            locations={[0, 0.49, 1]}
            start={wide ? { x: 0, y: 0 } : { x: 0, y: 1 }}
            end={wide ? { x: 0.57, y: 0 } : { x: 0, y: 0.52 }}
            style={StyleSheet.absoluteFill}
          />
        </View>
        <ScrollView
          ref={scroll}
          style={StyleSheet.absoluteFill}
          accessibilityLabel="Scroll through the temple"
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
          bounces={false}
          onScroll={({ nativeEvent: e }) => {
            const p = e.contentOffset.y >= range - 1 ? end : clamp(e.contentOffset.y / range) * end;
            target.current = reduced && p < end ? Math.min(10, Math.round(p)) : p;
          }}
        >
          <View style={{ height: range + height }} />
        </ScrollView>
        <View
          pointerEvents="box-none"
          style={[s.row, horizontal, { position: 'absolute', top: inset.top + (small ? 6 : 18) }]}
        >
          <Pressable
            accessibilityLabel="Choose a weekday temple"
            accessibilityRole="button"
            onPress={() => setPicker(!picker)}
            style={s.row}
          >
            <PuranahLogo size={40} variant="icon" />
            {width >= 375 && (
              <Text style={[s.brand, width < 460 && { fontSize: 14, letterSpacing: 1 }]}>
                PURANAH
              </Text>
            )}
            <Ionicons name="chevron-down" size={15} color={gold} />
          </Pressable>
          <View style={{ flex: 1 }} pointerEvents="none" />
          <Control
            icon={muted ? 'volume-mute-outline' : 'volume-high-outline'}
            label={muted ? 'Play sound' : 'Mute sound'}
            onPress={() => {
              setIntroSoundEnabled(muted);
              setMuted(!muted);
            }}
          />
          <Control
            icon={isDark ? 'sunny-outline' : 'moon-outline'}
            label={isDark ? 'Switch to dawn' : 'Switch to dusk'}
            onPress={() => setThemeMode(isDark ? 'light' : 'dark')}
          />
          <Control
            icon="arrow-forward"
            text={width < 460 ? 'Skip' : 'Skip to Home'}
            label="Skip to Home"
            onPress={finish}
          />
        </View>
        <Animated.View
          pointerEvents="box-none"
          style={[
            s.caption,
            {
              opacity: copy,
              left: horizontal.left,
              width: wide ? width * 0.41 : width - horizontal.left - horizontal.right,
            },
            wide
              ? { top: height * 0.16, height: height * 0.65, justifyContent: 'center' }
              : { bottom: railBottom + 64 },
          ]}
        >
          <View pointerEvents="none" style={{ gap: small ? 6 : 12 }}>
            <View style={s.row}>
              <View style={s.line} />
              <Text style={s.label}>
                {room
                  ? '0' + (stage - first + 1) + '  /  06     •     ' + t.vara
                  : vista
                    ? 'THE RETURN'
                    : t.day + '   •   ' + t.vara + '   /   ' + t.god}
              </Text>
            </View>
            <Text
              adjustsFontSizeToFit
              numberOfLines={2}
              style={{
                fontFamily: serif,
                fontSize: titleSize,
                lineHeight: titleSize * 1.05,
                color: ivory,
                letterSpacing: -0.9,
              }}
            >
              {heading}
            </Text>
            {stage === 0 && (
              <View style={s.row}>
                <Ionicons name="location-outline" size={15} color={gold} />
                <Text style={s.place}>
                  {t.place} · {t.weather}
                </Text>
              </View>
            )}
            <Text style={[s.body, small && { fontSize: 13, lineHeight: 18 }]}>{subtitle}</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => (room ? router.push(room.href) : vista ? finish() : jump(first))}
            style={({ pressed }) => [s.action, pressed && s.pressed]}
          >
            <Ionicons
              name={
                room
                  ? 'arrow-forward-circle-outline'
                  : vista
                    ? 'home-outline'
                    : 'arrow-down-circle-outline'
              }
              size={22}
              color={gold}
            />
            <Text style={s.link}>
              {room?.action ??
                (vista ? 'Enter Home' : reduced ? 'Visit first room' : 'Scroll to explore')}
            </Text>
          </Pressable>
        </Animated.View>
        <View
          pointerEvents="box-none"
          style={[
            s.row,
            horizontal,
            { position: 'absolute', bottom: railBottom, justifyContent: 'space-between' },
          ]}
        >
          <View style={[s.row, { gap: 0 }]}>
            {rooms.map((item, i) => (
              <Pressable
                key={item.name}
                accessibilityRole="button"
                accessibilityLabel={'Room ' + (i + 1) + ' · ' + item.name}
                accessibilityState={{ selected: i + first === stage }}
                onPress={() => jump(i + first)}
                style={({ pressed }) => [
                  s.stop,
                  {
                    width: Math.min(56, (width - horizontal.left - horizontal.right - 60) / 6),
                    borderColor: i + first === stage ? gold : '#ffffff45',
                  },
                  pressed && s.pressed,
                ]}
              >
                <Ionicons name={icons[i]} size={20} color={i + first === stage ? gold : ivory} />
              </Pressable>
            ))}
          </View>
          <Control
            icon={vista ? 'home-outline' : 'chevron-down'}
            label={vista ? 'Go Home' : 'Next stop'}
            text={
              wide
                ? vista
                  ? 'Home'
                  : stage < first
                    ? 'Darshan'
                    : stage === last
                      ? 'The return'
                      : rooms[stage - first + 1]?.name
                : undefined
            }
            onPress={() => (vista ? finish() : jump(stage < first ? first : stage + 1))}
          />
        </View>
        <Animated.View
          style={[
            s.progress,
            { width: progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) },
          ]}
        />
        {picker && (
          <View style={[StyleSheet.absoluteFill, { backgroundColor: '#020512aa' }]}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close temple menu"
              style={StyleSheet.absoluteFill}
              onPress={() => setPicker(false)}
            />
            <ScrollView
              style={[
                s.menu,
                {
                  left: horizontal.left,
                  top: inset.top + 12,
                  maxHeight: height - inset.top - inset.bottom - 26,
                  width: Math.min(365, width - 2 * edge),
                },
              ]}
            >
              {temples.map((x) => (
                <Pressable
                  key={x.day}
                  accessibilityRole="button"
                  accessibilityState={{ selected: day === x.id }}
                  style={s.choice}
                  onPress={() => {
                    if (day !== x.id) setReady(false);
                    setDay(x.id);
                    jump(0);
                  }}
                >
                  <Image
                    source={templeImages[x.id]}
                    style={{ width: 56, height: 44, borderRadius: 6 }}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={s.place}>
                      {x.day} · {x.god}
                    </Text>
                    <Text style={s.buttonText}>{x.name}</Text>
                  </View>
                  {day === x.id && <Ionicons name="checkmark" size={18} color={gold} />}
                </Pressable>
              ))}
            </ScrollView>
          </View>
        )}
      </Animated.View>
    </View>
  );
}
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#170914', overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  control: {
    borderRadius: 28,
    height: 44,
    minWidth: 44,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    borderWidth: 1,
    borderColor: '#fff2d155',
    backgroundColor: '#0a08174d',
  },
  pressed: { backgroundColor: '#cc873078' },
  pill: { paddingHorizontal: 15 },
  buttonText: { fontFamily: font.sansSemiBold, color: ivory, fontSize: 13 },
  brand: { fontFamily: serif, color: ivory, fontSize: 17, letterSpacing: 2 },
  caption: { position: 'absolute', alignItems: 'flex-start' },
  label: {
    fontSize: 10.5,
    fontFamily: font.sansBold,
    letterSpacing: 1.9,
    color: gold,
    textTransform: 'uppercase',
  },
  line: { width: 27, height: 1, backgroundColor: gold },
  place: { fontSize: 13, color: gold, fontFamily: font.sansMedium },
  body: {
    color: '#eee7dc',
    fontSize: 16,
    lineHeight: 24,
    fontFamily: font.sansRegular,
    maxWidth: 390,
  },
  action: { flexDirection: 'row', alignItems: 'center', gap: 9, minHeight: 44, marginTop: 8 },
  link: { fontFamily: font.sansSemiBold, color: ivory, fontSize: 14 },
  stop: {
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 2,
    marginRight: 1,
  },
  progress: { position: 'absolute', bottom: 0, left: 0, height: 3, backgroundColor: '#ffb35d' },
  menu: {
    position: 'absolute',
    backgroundColor: '#121424',
    paddingHorizontal: 14,
    borderRadius: 15,
  },
  choice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#ffffff18',
  },
});
