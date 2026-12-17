import { Stack } from 'expo-router';

export default function SettingsLayout() {
  return <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right', contentStyle: { backgroundColor: '#fff' } }}>
      <Stack.Screen name="calendar-sync" options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom' }} />
      <Stack.Screen name="personal-data" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
    </Stack>;
}
