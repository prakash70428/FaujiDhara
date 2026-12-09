import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

import { useI18n } from '@/core/i18n';
import { CompanionList } from '@/features/crops/components/CompanionList';
import { ExpertTip } from '@/features/crops/components/ExpertTip';
import { PlantFacts } from '@/features/crops/components/PlantFacts';
import { CATEGORY_TEXT, plantNames } from '@/features/crops/data/labels';
import { usePlantDetail } from '@/features/crops/hooks/usePlantDetail';
import { Plant3DCard } from '@/features/plant3d/components/Plant3DCard';
import { Screen } from '@/shared/ui';

/** Full plant guide: 3D model with measurements, farming facts, companions and field advice. */
export default function PlantScreen() {
  const { t, pick, lang } = useI18n();
  const { plantId, stateId } = useLocalSearchParams<{ plantId: string; stateId?: string }>();
  const { plant, sowMonths, companions, avoid } = usePlantDetail(plantId, stateId);
  const names = plantNames(plant, lang);
  const category = CATEGORY_TEXT[plant.category];

  // Companion taps replace this screen instead of stacking 10 plant screens deep.
  const openPlant = (id: string) =>
    router.replace({
      pathname: '/plant/[plantId]',
      params: { plantId: id, ...(stateId ? { stateId } : {}) },
    });

  return (
    <>
      <Stack.Screen options={{ title: names.primary }} />
      <Screen scroll className="gap-5 pb-12">
        <View className="gap-1">
          <Text className="text-xs font-semibold uppercase text-primary-700">
            {/* English readers see one category name; others also get the English one. */}
            {lang === 'en' ? category.en : `${pick(category)} • ${category.en}`}
          </Text>
          <Text className="text-3xl font-bold text-ink">{names.primary}</Text>
          <Text className="text-base text-ink-muted">
            {names.secondary} • <Text className="italic">{plant.scientific}</Text>
          </Text>
        </View>

        <Plant3DCard plant={plant} />

        <PlantFacts plant={plant} sowMonths={sowMonths} />

        <CompanionList
          title={t('plant.companions')}
          tone="good"
          links={companions}
          onOpen={openPlant}
        />
        <CompanionList title={t('plant.avoid')} tone="bad" links={avoid} onOpen={openPlant} />

        <ExpertTip tip={plant.tip} />
      </Screen>
    </>
  );
}
