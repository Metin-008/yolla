import { Stack } from 'expo-router';

export default function PaymentLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right', contentStyle: { backgroundColor: '#F1F2F2' } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="balance-info" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
      <Stack.Screen name="transactions" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
    </Stack>
  );
}
