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
      labelStyle={labelStyle}>
      <NativeTabs.Trigger name="home">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'house', selected: 'house.fill' }}
          md={{ default: 'home', selected: 'home' }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="lessons">
        <NativeTabs.Trigger.Label>Lessons</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'book', selected: 'book.fill' }}
          md={{ default: 'school', selected: 'school' }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="characters">
        <NativeTabs.Trigger.Label>Characters</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'character.book.closed', selected: 'character.book.closed.fill' }} md={{ default: 'translate', selected: 'translate' }} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="practice">
        <NativeTabs.Trigger.Label>Practice</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'checkmark.circle', selected: 'checkmark.circle.fill' }} md={{ default: 'task_alt', selected: 'task_alt' }} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="sensei">
        <NativeTabs.Trigger.Label>Sensei</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'sparkles', selected: 'sparkles' }} md={{ default: 'auto_awesome', selected: 'auto_awesome' }} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'person.crop.circle', selected: 'person.crop.circle.fill' }}
          md={{ default: 'account_circle', selected: 'account_circle' }}
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
