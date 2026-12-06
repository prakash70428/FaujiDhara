import { router } from 'expo-router';

import { FEATURES } from '@/core/config/features';
import { useI18n } from '@/core/i18n';
import { ComingSoon, EmptyState, Screen } from '@/shared/ui';

/** Khet (land) listings (Phase 5). Until it ships, explains what is coming. */
export default function KhetScreen() {
  const { t } = useI18n();
  if (!FEATURES.khet) {
    return (
      <ComingSoon
        icon="map-outline"
        badge={t('soon.badge')}
        title={t('khet.soonTitle')}
        message={t('khet.soonMessage')}
        features={[t('khet.soon1'), t('khet.soon2'), t('khet.soon3'), t('khet.soon4')]}
        action={{ title: t('soon.toFasal'), onPress: () => router.navigate('/') }}
      />
    );
  }

  return (
    <Screen>
      <EmptyState
        icon="leaf-outline"
        title="Koi khet listing nahi"
        message="Zameen bechne, theke ya batai ki listings yahan aayengi."
      />
    </Screen>
  );
}
