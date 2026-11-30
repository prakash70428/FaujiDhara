import { router } from 'expo-router';

import { FEATURES } from '@/core/config/features';
import { useI18n } from '@/core/i18n';
import { ComingSoon, EmptyState, Screen } from '@/shared/ui';

/** Community feed (Phase 4). Until it ships, explains what is coming. */
export default function FeedScreen() {
  const { t } = useI18n();
  if (!FEATURES.feed) {
    return (
      <ComingSoon
        icon="people-outline"
        badge={t('soon.badge')}
        title={t('feed.soonTitle')}
        message={t('feed.soonMessage')}
        features={[t('feed.soon1'), t('feed.soon2'), t('feed.soon3'), t('feed.soon4')]}
        action={{ title: t('soon.toFasal'), onPress: () => router.navigate('/') }}
      />
    );
  }

  return (
    <Screen>
      <EmptyState
        icon="chatbubbles-outline"
        title="Abhi koi post nahi"
        message="Faujiyon aur kisanon ki posts yahan dikhengi."
      />
    </Screen>
  );
}
