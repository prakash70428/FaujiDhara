import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, Text, View } from 'react-native';

import { useI18n } from '@/core/i18n';
import { cn } from '@/shared/lib/cn';
import { useThemeColors } from '@/shared/theme/ThemeProvider';

import { plantNames } from '../data/labels';

import type { PlantLink } from '../hooks/usePlantDetail';

type CompanionListProps = {
  title: string;
  tone: 'good' | 'bad';
  links: PlantLink[];
  onOpen: (plantId: string) => void;
};

/** "Saathi paudhe" (grow together) or "Inse door rakhein" (keep apart), each with the reason. */
export function CompanionList({ title, tone, links, onOpen }: CompanionListProps) {
  const colors = useThemeColors();
  const { lang } = useI18n();
  if (links.length === 0) return null;
  const good = tone === 'good';

  return (
    <View className="gap-2">
      <View className="flex-row items-center gap-2">
        <Ionicons
          name={good ? 'people' : 'close-circle'}
          size={18}
          color={good ? colors.success : colors.danger}
        />
        <Text className="text-lg font-bold text-ink">{title}</Text>
      </View>
      {links.map(({ plant, why }) => {
        const names = plantNames(plant, lang);
        return (
          <Pressable
            key={plant.id}
            accessibilityRole="button"
            onPress={() => onOpen(plant.id)}
            className={cn(
              'flex-row items-center gap-3 rounded-xl border bg-surface p-3 active:bg-primary-50',
              good ? 'border-success/40' : 'border-danger/40',
            )}
          >
            <View className="h-9 w-9 rounded-full" style={{ backgroundColor: plant.color }} />
            <View className="flex-1">
              <Text className="text-sm font-semibold text-ink">
                {names.primary}{' '}
                <Text className="font-normal text-ink-muted">({names.secondary})</Text>
              </Text>
              <Text className="text-sm text-ink-muted">{why}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.ink.muted} />
          </Pressable>
        );
      })}
    </View>
  );
}
