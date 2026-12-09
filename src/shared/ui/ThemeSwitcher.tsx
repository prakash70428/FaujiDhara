import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Pressable, Text, View } from 'react-native';

import { useI18n, type MessageKey } from '@/core/i18n';
import { cn } from '@/shared/lib/cn';
import { useTheme, useThemeColors, type ThemeMode } from '@/shared/theme/ThemeProvider';

import { LanguagePill } from './LanguageSwitcher';

/**
 * One-tap sun/moon button for the green header. It flips what the user sees now;
 * "follow the phone" (System) is chosen in Profile.
 */
export function ThemeToggle() {
  const { scheme, setMode } = useTheme();
  const { t } = useI18n();
  const toDark = scheme === 'light';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={toDark ? t('theme.toDark') : t('theme.toLight')}
      hitSlop={6}
      onPress={() => setMode(toDark ? 'dark' : 'light')}
      className="mr-2 h-9 w-9 items-center justify-center rounded-full bg-white/15 active:bg-white/25"
    >
      <Ionicons name={toDark ? 'moon' : 'sunny'} size={18} color="#fff" />
    </Pressable>
  );
}

/** Header right side on every tab: theme toggle, then language. */
export function HeaderActions() {
  return (
    <View className="flex-row items-center">
      <ThemeToggle />
      <LanguagePill />
    </View>
  );
}

const OPTIONS: {
  mode: ThemeMode;
  label: MessageKey;
  icon: ComponentProps<typeof Ionicons>['name'];
}[] = [
  { mode: 'system', label: 'theme.system', icon: 'phone-portrait-outline' },
  { mode: 'light', label: 'theme.light', icon: 'sunny-outline' },
  { mode: 'dark', label: 'theme.dark', icon: 'moon-outline' },
];

/** Full theme choice for Profile: System / Light / Dark. */
export function ThemePicker() {
  const { mode, setMode } = useTheme();
  const colors = useThemeColors();
  const { t } = useI18n();
  return (
    <View className="gap-3">
      <View className="gap-0.5">
        <Text className="text-base font-bold text-ink">{t('theme.title')}</Text>
        <Text className="text-sm text-ink-muted">{t('theme.subtitle')}</Text>
      </View>
      <View accessibilityRole="radiogroup" className="gap-2">
        {OPTIONS.map((o) => {
          const active = o.mode === mode;
          return (
            <Pressable
              key={o.mode}
              accessibilityRole="radio"
              accessibilityState={{ checked: active }}
              onPress={() => setMode(o.mode)}
              className={cn(
                'h-14 flex-row items-center gap-3 rounded-xl border-2 px-4',
                active ? 'border-primary-600 bg-primary-50' : 'border-border bg-surface',
              )}
            >
              <Ionicons
                name={o.icon}
                size={20}
                color={active ? colors.primary[700] : colors.ink.muted}
              />
              <Text
                className={cn(
                  'flex-1 text-base',
                  active ? 'font-bold text-primary-700' : 'text-ink',
                )}
              >
                {t(o.label)}
              </Text>
              <Ionicons
                name={active ? 'radio-button-on' : 'radio-button-off'}
                size={22}
                color={active ? colors.primary[700] : colors.ink.muted}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
