import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Text, View } from 'react-native';

import { useI18n } from '@/core/i18n';
import { useThemeColors } from '@/shared/theme/ThemeProvider';

import { LEVEL_TEXT, LIFECYCLE_TEXT, monthLabel, SEASON_TEXT, SUN_TEXT } from '../data/labels';
import { formatMonths } from '../domain/format';
import type { Month, Plant } from '../domain/types';

type Fact = { icon: ComponentProps<typeof Ionicons>['name']; label: string; value: string };

/** Quick farming facts in a 2-column grid. */
export function PlantFacts({ plant, sowMonths }: { plant: Plant; sowMonths: readonly Month[] }) {
  const colors = useThemeColors();
  const { t, pick, lang } = useI18n();

  const facts: Fact[] = [
    {
      icon: 'calendar',
      label: t('facts.sowing'),
      value: formatMonths(sowMonths, (m) => monthLabel(m, lang), t('months.allYear')),
    },
    { icon: 'time', label: t('facts.harvest'), value: plant.harvest },
    {
      icon: 'partly-sunny',
      label: t('facts.season'),
      value: plant.seasons.map((s) => pick(SEASON_TEXT[s])).join(', '),
    },
    { icon: 'water', label: t('facts.water'), value: pick(LEVEL_TEXT[plant.water]) },
    { icon: 'sunny', label: t('facts.sun'), value: pick(SUN_TEXT[plant.sun]) },
    { icon: 'repeat', label: t('facts.lifecycle'), value: pick(LIFECYCLE_TEXT[plant.lifecycle]) },
  ];

  return (
    <View className="gap-2">
      <View className="flex-row flex-wrap gap-2">
        {facts.map((f) => (
          <View
            key={f.icon}
            className="min-w-[46%] flex-1 gap-1 rounded-xl border border-border bg-surface p-3"
          >
            <View className="flex-row items-center gap-1.5">
              <Ionicons name={f.icon} size={14} color={colors.primary[600]} />
              <Text className="text-xs text-ink-muted">{f.label}</Text>
            </View>
            <Text className="text-sm font-semibold text-ink">{f.value}</Text>
          </View>
        ))}
      </View>
      <View className="flex-row gap-2 rounded-xl border border-border bg-surface p-3">
        <Ionicons name="layers" size={16} color={colors.earth[500]} />
        <View className="flex-1">
          <Text className="text-xs text-ink-muted">{t('facts.soil')}</Text>
          <Text className="text-sm font-semibold text-ink">{plant.soil}</Text>
        </View>
      </View>
    </View>
  );
}
