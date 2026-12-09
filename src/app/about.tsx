import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Stack } from 'expo-router';
import { Linking, Pressable, Text, View } from 'react-native';

import { APP_INFO } from '@/core/config/app';
import { useI18n } from '@/core/i18n';
import { useThemeColors } from '@/shared/theme/ThemeProvider';
import { Card, Screen } from '@/shared/ui';

/** Version, what the app does with data, and the privacy policy link. */
export default function AboutScreen() {
  const { t } = useI18n();
  return (
    <Screen scroll className="w-full max-w-[640px] self-center pb-12">
      <Stack.Screen options={{ title: t('about.title') }} />
      <Card className="items-center gap-2 py-6">
        <View className="h-16 w-16 items-center justify-center rounded-2xl bg-primary-600">
          <Ionicons name="leaf" size={32} color="#fff" />
        </View>
        <Text className="text-xl font-bold text-ink">{APP_INFO.name}</Text>
        <Text className="text-sm text-ink-muted">
          {t('profile.version', { version: APP_INFO.version })}
        </Text>
        <Text className="text-center text-base text-ink-muted">{t('about.tagline')}</Text>
      </Card>

      <Card className="gap-3">
        <Fact icon="cloud-offline-outline" text={t('about.offline')} />
        <Fact icon="shield-checkmark-outline" text={t('about.noData')} />
        <Fact icon="information-circle-outline" text={t('about.advice')} />
      </Card>

      <Card className="gap-1 p-2">
        <LinkRow
          icon="document-text-outline"
          label={t('profile.privacy')}
          url={APP_INFO.privacyPolicyUrl}
        />
        <LinkRow icon="logo-github" label={t('about.source')} url={APP_INFO.sourceUrl} />
      </Card>
    </Screen>
  );
}

type IconName = ComponentProps<typeof Ionicons>['name'];

function Fact({ icon, text }: { icon: IconName; text: string }) {
  const colors = useThemeColors();
  return (
    <View className="flex-row items-start gap-3">
      <Ionicons name={icon} size={20} color={colors.primary[600]} />
      <Text className="flex-1 text-sm text-ink">{text}</Text>
    </View>
  );
}

function LinkRow({ icon, label, url }: { icon: IconName; label: string; url: string }) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="link"
      onPress={() => void Linking.openURL(url)}
      className="h-12 flex-row items-center gap-3 rounded-xl px-3 active:bg-primary-50"
    >
      <Ionicons name={icon} size={20} color={colors.primary[600]} />
      <Text className="flex-1 text-base text-ink">{label}</Text>
      <Ionicons name="open-outline" size={18} color={colors.ink.muted} />
    </Pressable>
  );
}
