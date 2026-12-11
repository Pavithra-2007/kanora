import { NativeTabs } from 'expo-router/native-tabs';

import { useAppTheme } from '@/theme';

export default function AppTabs() {
  const theme = useAppTheme();
  const labelStyle = {
    default: { color: theme.secondaryText, fontSize: 11, fontWeight: '500' as const },
    selected: { color: theme.primaryDark, fontSize: 11, fontWeight: '700' as const },
  };

  return (
    <NativeTabs
      backgroundColor={theme.surface}
      indicatorColor={theme.primarySoft}
      iconColor={{ default: theme.secondaryText, selected: theme.primaryDark }}
    labelStyle={labelStyle}
    labelVisibilityMode="unlabeled">
      <NativeTabs.Trigger name="home" accessibilityLabel="Home">
        <NativeTabs.Trigger.Label hidden>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'house', selected: 'house.fill' }}
          md={{ default: 'home', selected: 'home' }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="lessons" accessibilityLabel="Lessons">
        <NativeTabs.Trigger.Label hidden>Lessons</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'book', selected: 'book.fill' }}
          md={{ default: 'school', selected: 'school' }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="characters" accessibilityLabel="Characters">
        <NativeTabs.Trigger.Label hidden>Characters</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'character.book.closed', selected: 'character.book.closed.fill' }} md={{ default: 'translate', selected: 'translate' }} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="practice" accessibilityLabel="Practice">
        <NativeTabs.Trigger.Label hidden>Practice</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'checkmark.circle', selected: 'checkmark.circle.fill' }} md={{ default: 'task_alt', selected: 'task_alt' }} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="more" hidden />
      <NativeTabs.Trigger name="sensei" hidden />
      <NativeTabs.Trigger name="profile" hidden />
    </NativeTabs>
  );
}
