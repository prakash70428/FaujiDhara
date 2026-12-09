import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, Text, View } from 'react-native';

import { useI18n } from '@/core/i18n';
import { useThemeColors } from '@/shared/theme/ThemeProvider';

import { stateText } from '../data/statesText';
import type { IndianState } from '../domain/types';

type StateListItemProps = { state: IndianState; onPress: () => void };

export function StateListItem({ state, onPress }: StateListItemProps) {
  const colors = useThemeColors();
  const { pick } = useI18n();
  const text = stateText(state);
  const name = pick(text.name);
  const region = pick(text.region);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}, ${region}`}
      onPress={onPress}
      className="flex-row items-center gap-3 rounded-2xl border border-border bg-surface p-4 active:bg-primary-50"
    >
      <View className="h-11 w-11 items-center justify-center rounded-xl bg-primary-50">
        <Text className="text-base font-bold text-primary-700">{name.charAt(0)}</Text>
      </View>
      <View className="flex-1 gap-0.5">
        {/* flex-wrap: a long name (or Hindi script) pushes the region chip to a new line
            instead of squeezing it. */}
        <View className="flex-row flex-wrap items-center gap-x-2 gap-y-1">
          <Text className="text-base font-semibold text-ink">{name}</Text>
          <Text className="rounded-md bg-wheat-100 px-1.5 py-0.5 text-[11px] font-medium text-earth-700">
            {region}
          </Text>
        </View>
        <Text numberOfLines={1} className="text-sm text-ink-muted">
          {pick(text.about)}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.ink.muted} />
    </Pressable>
  );
}
