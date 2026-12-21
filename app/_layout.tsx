import '../src/noFontScale';
import { Image } from 'react-native';
import { YOLLA_RIDES } from '../src/data/yollaRides';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ProfileProvider } from '../src/store';
import { AuthProvider, useAuth } from '../src/auth';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Splash } from '../src/components/ui/Splash';

// maşın şəkilləri proqram açılanda əvvəlcədən yüklənir (siyahı/detal açılanda gec çıxmasın)
Object.values(YOLLA_RIDES).forEach((r) => {
  [r.car, r.big].forEach((src) => {
    if (!src) return;
    const uri = Image.resolveAssetSource(src)?.uri;
    if (uri) Image.prefetch(uri).catch(() => {});
  });
});

export const unstable_settings = { anchor: 'welcome' };

function Routes() {
  const { signedIn } = useAuth();
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right', contentStyle: { backgroundColor: '#fff' } }}>
      {/* giriş axını: welcome → login-phone → login-code */}
      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="welcome" options={{ animation: 'fade' }} />
        <Stack.Screen name="login-phone" />
        <Stack.Screen name="login-code" />
      </Stack.Protected>
      <Stack.Screen name="profile/country-code" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
      <Stack.Protected guard={signedIn} redirectTo="welcome">
        <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
        <Stack.Screen name="rating" />
        <Stack.Screen name="add-card" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="route" options={{ animation: 'none' }} />
        <Stack.Screen name="dropoff" options={{ animation: 'none' }} />
        <Stack.Screen name="schedule" options={{ presentation: 'fullScreenModal', gestureEnabled: false, animation: 'slide_from_bottom' }} />
        <Stack.Screen name="payment" options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom', contentStyle: { backgroundColor: '#F1F2F2' } }} />
        <Stack.Screen name="pay-method" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="pickup" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="searching" options={{ animation: 'fade', gestureEnabled: false }} />
        <Stack.Screen name="trip-rating" options={{ animation: 'fade', gestureEnabled: false }} />
        <Stack.Screen name="reorder" options={{ animation: 'none' }} />
        <Stack.Screen name="promo-detail" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="family" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="verify" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="business" />
        <Stack.Screen name="earn" />
        <Stack.Screen name="plus" />
        <Stack.Screen name="promo-code" />
        <Stack.Screen name="promos" />
        <Stack.Screen name="places" />
        <Stack.Screen name="security" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="support" />
        <Stack.Screen name="profile/index" />
        <Stack.Screen name="profile/name" />
        <Stack.Screen name="profile/email" />
        <Stack.Screen name="profile/phone" />
      </Stack.Protected>
    </Stack>
  );
}

function Shell() {
  const { leaving } = useAuth();
  const [splash, setSplash] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 2400);
    return () => clearTimeout(t);
  }, []);
  const cover = splash || leaving;
  return (
    <>
      <StatusBar style={cover ? 'light' : 'dark'} />
      <View style={{ flex: 1 }}>
        <Routes />
        {cover && <Splash />}
      </View>
    </>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ProfileProvider>
        <AuthProvider>
          <Shell />
        </AuthProvider>
      </ProfileProvider>
    </SafeAreaProvider>
  );
}
