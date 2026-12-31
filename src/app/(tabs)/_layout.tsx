import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MiniAudioPlayer } from '@/components/ui/MiniAudioPlayer';
import { usePuranahTheme } from '@/hooks/usePuranahTheme';
import { FONT_FAMILIES } from '@/theme';

const TAB_CONFIG: {
  name: string;
  label: string;
  activeIcon: keyof typeof Ionicons.glyphMap;
  inactiveIcon: keyof typeof Ionicons.glyphMap;
}[] = [
  { name: 'index', label: 'Home', activeIcon: 'home', inactiveIcon: 'home-outline' },
  { name: 'library', label: 'Library', activeIcon: 'book', inactiveIcon: 'book-outline' },
  { name: 'stories', label: 'Stories', activeIcon: 'film', inactiveIcon: 'film-outline' },
  {
    name: 'devotional',
    label: 'Devotional',
    activeIcon: 'musical-notes',
    inactiveIcon: 'musical-notes-outline',
  },
  { name: 'explore', label: 'Explore', activeIcon: 'compass', inactiveIcon: 'compass-outline' },
];

type CustomTabBarProps = Parameters<NonNullable<React.ComponentProps<typeof Tabs>['tabBar']>>[0];

function PuranahTabBar({ state, emitter, navigateToTab, insets }: CustomTabBarProps) {
  const theme = usePuranahTheme();

  return (
    <View style={[styles.outer, { backgroundColor: theme.colors.background }]}>
      <MiniAudioPlayer />
      <View
        style={[
          styles.bar,
          {
            backgroundColor: theme.colors.tabBarBackground,
            borderTopColor: theme.colors.tabBarBorder,
            paddingBottom: Math.max(insets.bottom, 8),
          },
        ]}
      >
        {state.routes.map((route, index) => {
          const cfg = TAB_CONFIG.find((t) => t.name === route.name) ?? TAB_CONFIG[0];
          const focused = state.index === index;
          const color = focused ? theme.colors.tabActive : theme.colors.tabInactive;

          const onPress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={cfg.label}
              style={styles.tabItem}
            >
              <View
                style={[
                  styles.iconPill,
                  focused && { backgroundColor: theme.colors.badgeBackground },
                ]}
              >
                <Ionicons
                  name={focused ? cfg.activeIcon : cfg.inactiveIcon}
                  size={21}
                  color={color}
                />
              </View>
              <Text style={[styles.label, { color }]}>{cfg.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <PuranahTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="library" options={{ title: 'Library' }} />
      <Tabs.Screen name="stories" options={{ title: 'Stories' }} />
      <Tabs.Screen name="devotional" options={{ title: 'Devotional' }} />
      <Tabs.Screen name="explore" options={{ title: 'Explore' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  outer: {
    width: '100%',
  },
  bar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingTop: 6,
    minHeight: 62,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  iconPill: {
    paddingHorizontal: 14,
    paddingVertical: 3,
    borderRadius: 999,
  },
  label: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 11,
  },
});
