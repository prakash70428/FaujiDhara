import Ionicons from '@expo/vector-icons/Ionicons';
import { Text, View } from 'react-native';

import { useI18n } from '@/core/i18n';
import { useThemeColors } from '@/shared/theme/ThemeProvider';

/** Field advice card + an honest note that numbers are typical, not exact. */
export function ExpertTip({ tip }: { tip: string }) {
  const colors = useThemeColors();
  const { t } = useI18n();
  return (
    <View className="gap-3">
      <View className="gap-2 rounded-2xl border border-wheat-400 bg-wheat-100 p-4">
        <View className="flex-row items-center gap-2">
          <Ionicons name="ribbon" size={18} color={colors.earth[700]} />
          <Text className="text-base font-bold text-earth-700">{t('tip.title')}</Text>
        </View>
        <Text className="text-base leading-6 text-ink">{tip}</Text>
      </View>
      <Text className="text-xs leading-5 text-ink-muted">{t('tip.disclaimer')}</Text>
    </View>
  );
}
