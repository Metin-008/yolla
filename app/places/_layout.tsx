import { Stack } from 'expo-router';

export default function PlacesLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right', contentStyle: { backgroundColor: '#fff' } }}>
      <Stack.Screen name="name" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
      <Stack.Screen name="actions" options={{ presentation: 'transparentModal', animation: 'fade', contentStyle: { backgroundColor: 'transparent' } }} />
    </Stack>
  );
}
