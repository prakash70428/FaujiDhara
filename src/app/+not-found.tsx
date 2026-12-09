import { Link, Stack } from 'expo-router';
import { Text } from 'react-native';

import { useI18n } from '@/core/i18n';
import { EmptyState, Screen } from '@/shared/ui';

// Shown when a link/deep link points to a route that doesn't exist.
export default function NotFoundScreen() {
  const { t } = useI18n();
  return (
    <>
      <Stack.Screen options={{ headerShown: true, title: t('notFound.header') }} />
      <Screen className="items-center justify-center">
        <EmptyState icon="compass-outline" title={t('notFound.title')} />
        <Link href="/" className="mb-8">
          <Text className="text-base font-semibold text-primary-700">{t('notFound.home')}</Text>
        </Link>
      </Screen>
    </>
  );
}
