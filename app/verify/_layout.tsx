import { Stack } from 'expo-router';

export default function VerifyLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right', contentStyle: { backgroundColor: '#fff' } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="country-select" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
    </Stack>
  );
}
