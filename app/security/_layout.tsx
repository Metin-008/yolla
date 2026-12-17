import { Stack } from 'expo-router';

export default function SecurityLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right', contentStyle: { backgroundColor: '#fff' } }}>
      <Stack.Screen name="relation" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
      <Stack.Screen name="language" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
    </Stack>
  );
}
