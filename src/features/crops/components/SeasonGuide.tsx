import { ScrollView, Text, View } from 'react-native';

import { useI18n } from '@/core/i18n';

import { SEASON_GUIDE } from '../data/seasons';

/** Swipeable Rabi / Kharif / Zaid cards: the first thing a new farmer should know. */
export function SeasonGuide() {
  const { t, pick } = useI18n();

  return (
    <View className="gap-2">
      <Text className="text-lg font-bold text-ink">{t('fasal.seasonsTitle')}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="gap-3"
      >
        {SEASON_GUIDE.map((s) => (
          // Fixed width + wrapping text: Hindi lines are taller and English ones longer,
          // so cards grow in height instead of cutting text.
          <View
            key={s.key}
            className="w-64 gap-1.5 rounded-2xl border border-border bg-surface p-4"
          >
            <View className="flex-row items-center gap-2">
              <View className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
              <Text className="flex-1 text-base font-bold text-ink">{pick(s.title)}</Text>
            </View>
            <Text className="text-sm text-ink">
              {t('fasal.sowing')} <Text className="font-semibold">{pick(s.sowing)}</Text> •{' '}
              {t('fasal.harvest')} <Text className="font-semibold">{pick(s.harvest)}</Text>
            </Text>
            <Text className="text-sm text-ink-muted">{pick(s.weather)}</Text>
            <Text className="text-sm text-ink-muted">
              {t('fasal.examples', { list: pick(s.examples) })}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
