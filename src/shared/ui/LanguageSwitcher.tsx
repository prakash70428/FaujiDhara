import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, Text, View } from 'react-native';

import { LANG_LABEL, LANGS, useI18n } from '@/core/i18n';
import { cn } from '@/shared/lib/cn';
import { useThemeColors } from '@/shared/theme/ThemeProvider';

/**
 * Compact `EN | हिं | Hing` toggle for a green header bar.
 * Each option is labelled in its own script, so anyone can find their language.
 */
export function LanguagePill() {
  const { lang, setLang, t } = useI18n();
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={t('lang.switchLabel')}
      className="mr-3 flex-row rounded-full bg-white/15 p-0.5"
    >
      {LANGS.map((l) => {
        const active = l === lang;
        return (
          <Pressable
            key={l}
            accessibilityRole="radio"
            accessibilityState={{ checked: active }}
            accessibilityLabel={LANG_LABEL[l].long}
            hitSlop={4}
            onPress={() => setLang(l)}
            className={cn(
              'h-8 min-w-[40px] items-center justify-center rounded-full px-2.5',
              active && 'bg-white',
            )}
          >
            <Text className={cn('text-xs font-bold', active ? 'text-primary-700' : 'text-white')}>
              {LANG_LABEL[l].short}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** Full-width language list for the Profile / settings screen. */
export function LanguagePicker() {
  const colors = useThemeColors();
  const { lang, setLang, t } = useI18n();
  return (
    <View className="gap-3">
      <View className="gap-0.5">
        <Text className="text-base font-bold text-ink">{t('lang.title')}</Text>
        <Text className="text-sm text-ink-muted">{t('lang.subtitle')}</Text>
      </View>
      <View accessibilityRole="radiogroup" className="gap-2">
        {LANGS.map((l) => {
          const active = l === lang;
          return (
            <Pressable
              key={l}
              accessibilityRole="radio"
              accessibilityState={{ checked: active }}
              onPress={() => setLang(l)}
              className={cn(
                'h-14 flex-row items-center justify-between rounded-xl border-2 px-4',
                active ? 'border-primary-600 bg-primary-50' : 'border-border bg-surface',
              )}
            >
              <Text className={cn('text-base', active ? 'font-bold text-primary-700' : 'text-ink')}>
                {LANG_LABEL[l].long}
              </Text>
              <Ionicons
                name={active ? 'radio-button-on' : 'radio-button-off'}
                size={22}
                color={active ? colors.primary[600] : colors.ink.muted}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
