// Bottom tab bar. The (tabs) folder name is in brackets, so it is a "group":
// it organizes files but does not appear in the URL/route.
import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import type { ColorValue } from 'react-native';

import { useI18n } from '@/core/i18n';
import { useThemeColors } from '@/shared/theme/ThemeProvider';
import { HeaderActions } from '@/shared/ui';

type IconName = ComponentProps<typeof Ionicons>['name'];

// Returns a named component (named so React DevTools and the linter can identify it).
function tabIcon(name: IconName) {
  return function TabBarIcon({ color, size }: { color: ColorValue; size: number }) {
    // React Navigation types color as ColorValue (can be null or a number);
    // the icon accepts only string colors. Our tint colors are always strings.
    const iconColor = typeof color === 'number' || color == null ? undefined : color;
    return <Ionicons name={name} color={iconColor} size={size} />;
  };
}

/**
 * Four tabs, always visible: Feed, Khet, Fasal, Profile.
 * Fasal is the `index` route, so the app opens on the one feature that fully works
 * offline. Feed, Khet and Profile show a "coming soon" screen until their feature flag
 * (src/core/config/features.ts) is switched on.
 */
export default function TabsLayout() {
  const colors = useThemeColors();
  const { t } = useI18n();
  return (
    <Tabs
      screenOptions={{
        // primary-700 is dark green in light theme and light green in dark: readable in both.
        tabBarActiveTintColor: colors.primary[700],
        tabBarInactiveTintColor: colors.ink.muted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        headerStyle: { backgroundColor: colors.primary[600] },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '700' },
        // Theme + language switches on every tab, not only Crop Calendar.
        headerRight: HeaderActions,
      }}
    >
      <Tabs.Screen name="feed" options={{ title: t('tab.feed'), tabBarIcon: tabIcon('people') }} />
      <Tabs.Screen name="khet" options={{ title: t('tab.khet'), tabBarIcon: tabIcon('leaf') }} />
      <Tabs.Screen
        name="index"
        options={{
          title: t('title.fasal'),
          tabBarLabel: t('tab.fasal'),
          tabBarIcon: tabIcon('calendar'),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: t('tab.profile'), tabBarIcon: tabIcon('person') }}
      />
    </Tabs>
  );
}
