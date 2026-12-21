import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RoundFlag } from '../src/components/ui/Flag';
import { GRAY, GREEN, INK, LINE, PrimaryButton, TILE, Tap } from '../src/components/ui/ui';
import { useAuth } from '../src/auth';
import { countryByCode } from '../src/data/countries';
import { useProfile } from '../src/store';
import { px } from '../src/theme';

function Social({ icon, label, onPress, loading, dim }: { icon: ReactNode; label: string; onPress: () => void; loading: boolean; dim: boolean }) {
  const fade = useAnimatedStyle(() => ({ opacity: withTiming(dim ? 0.4 : 1, { duration: 200 }) }));
  return (
    <Animated.View style={fade}>
      <Tap onPress={onPress} disabled={dim || loading} style={styles.social} scale={0.98}>
        <View style={styles.socialIcon}>{icon}</View>
        <Text style={styles.socialText}>{label}</Text>
        {loading && (
          <Animated.View entering={FadeIn.duration(150)} exiting={FadeOut.duration(100)} style={styles.spin}>
            <ActivityIndicator color={GREEN} />
          </Animated.View>
        )}
      </Tap>
    </Animated.View>
  );
}

/** 1-ci ekran: proqram açılanda görünən giriş / qeydiyyat səhifəsi. */
export default function Welcome() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { phone, signIn } = useAuth();
  const { draftCountry } = useProfile();
  const country = countryByCode(draftCountry);

  const [busy, setBusy] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const social = (id: string) => {
    setBusy(id);
    timer.current = setTimeout(signIn, 900);
  };

  const openPhone = () => router.push('/login-phone');

  return (
    <Animated.View entering={FadeIn.duration(450)} style={[styles.root, { paddingBottom: Math.max(insets.bottom, px(30)) }]}>
      <View style={{ flex: 1 }} />

      <View style={styles.pad}>
        <Social icon={<Ionicons name="logo-apple" size={px(46)} color="#000" />} label="Apple ilə davam et" onPress={() => social('apple')} loading={busy === 'apple'} dim={!!busy && busy !== 'apple'} />
        <Social icon={<Image source={require('../assets/auth/google-g.png')} style={{ width: px(38), height: px(38) }} />} label="Google ilə davam et" onPress={() => social('google')} loading={busy === 'google'} dim={!!busy && busy !== 'google'} />
        <Social icon={<Ionicons name="logo-facebook" size={px(44)} color="#1877F2" />} label="Facebook ilə davam et" onPress={() => social('facebook')} loading={busy === 'facebook'} dim={!!busy && busy !== 'facebook'} />

        <View style={styles.orRow}>
          <View style={styles.orLine} />
          <Text style={styles.or}>VƏ YA</Text>
          <View style={styles.orLine} />
        </View>

        <Text style={styles.title}>Nömrənizi daxil edin</Text>

        <View style={styles.phoneRow}>
          <Tap onPress={openPhone} wrap={{ width: px(227) }} style={styles.country}>
            <RoundFlag code={country.code} size={px(32)} />
            <Text style={styles.code} numberOfLines={1}>+{country.dial}</Text>
            <Ionicons name="chevron-down" size={px(26)} color={GRAY} />
          </Tap>
          <Tap onPress={openPhone} wrap={{ flex: 1 }} style={styles.inputBox}>
            <Text style={styles.phone} numberOfLines={1}>{phone}</Text>
          </Tap>
        </View>

        <View style={{ marginTop: px(28) }}>
          <PrimaryButton label="Qeydiyyatdan keç" onPress={() => router.push('/login-code')} />
        </View>

        <Text style={styles.legal}>
          Qeydiyyatdan keçməklə 18 yaşdan yuxarı olduğunuzu və{' '}
          <Text style={styles.link}>Şərtlər və Qaydalar</Text> ilə <Text style={styles.link}>Məxfilik Bildirişini</Text> oxuduğunuzu, başa düşdüyünüzü və qəbul etdiyinizi təsdiq edirsiniz. Həmçinin şəxsi məlumatlarınızın göstərilən məqsədlər üçün emalına və Məxfilik Bildirişində sadalanan ölkələrə transsərhəd ötürülməsinə razılıq verirsiniz. Qeydiyyatdan keçdikdən sonra xidmətlərimizlə bağlı təklif və aksiyalar almağa razılıq verirsiniz. Abunəlikdən istənilən vaxt Yolla tətbiqində ünsiyyət seçimlərini dəyişməklə çıxa bilərsiniz.
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  pad: { paddingHorizontal: px(40) },
  social: { height: px(92), borderRadius: px(46), borderWidth: 1.5, borderColor: '#D5D8D8', backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', marginBottom: px(28) },
  socialIcon: { position: 'absolute', left: px(28), width: px(46), alignItems: 'center' },
  spin: { position: 'absolute', right: px(30) },
  socialText: { fontSize: px(32), color: INK, fontWeight: '400' },
  orRow: { flexDirection: 'row', alignItems: 'center', gap: px(14), marginTop: px(2) },
  orLine: { flex: 1, height: StyleSheet.hairlineWidth * 2, backgroundColor: LINE },
  or: { fontSize: px(24), color: GRAY, letterSpacing: 0.3 },
  title: { fontSize: px(40), fontWeight: '700', color: INK, textAlign: 'center', marginTop: px(48), marginBottom: px(36) },
  phoneRow: { flexDirection: 'row', gap: px(14), height: px(93) },
  country: { height: px(93), borderRadius: px(14), backgroundColor: TILE, flexDirection: 'row', alignItems: 'center', paddingHorizontal: px(30), gap: px(18) },
  code: { fontSize: px(28), color: INK, flex: 1 },
  inputBox: { height: px(93), borderRadius: px(14), backgroundColor: TILE, justifyContent: 'center', paddingHorizontal: px(20) },
  phone: { fontSize: px(30), color: INK },
  legal: { fontSize: px(22), lineHeight: px(29.5), color: GRAY, textAlign: 'center', marginTop: px(76) },
  link: { color: GREEN, textDecorationLine: 'underline' },
});
