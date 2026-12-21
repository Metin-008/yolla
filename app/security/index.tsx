import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { FormScreen, GRAY, INK, Tap } from '../../src/components/ui/ui';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

export default function Security() {
  const router = useRouter();
  const { profile } = useProfile();
  const rows = [
    { key: 'pickup', icon: 'check-decagram-outline', title: 'Alış kodu', sub: profile.pickupCode ? 'Aktivdir' : 'Deaktiv edilib', href: '/security/pickup-code' },
    { key: 'trusted', icon: 'phone-in-talk-outline', title: 'Etibarlı şəxslər', sub: profile.trusted.length ? `${profile.trusted.length} şəxs əlavə olunub` : 'Heç biri əlavə olunmayıb', href: '/security/contacts' },
  ] as const;
  return (
    <FormScreen title="Təhlükəsizlik">
      {rows.map((r, i) => (
        <Animated.View key={r.key} entering={FadeInDown.delay(60 + i * 60).duration(300)}>
          <Tap onPress={() => router.push(r.href as any)} scale={0.99} style={styles.row}>
            <MaterialCommunityIcons name={r.icon} size={px(42)} color="#555" />
            <View style={{ flex: 1 }}>
              <Text style={styles.t}>{r.title}</Text>
              <Text style={styles.s}>{r.sub}</Text>
            </View>
            <Ionicons name="chevron-forward" size={px(36)} color="#777" />
          </Tap>
        </Animated.View>
      ))}
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: px(28), height: px(121) },
  t: { fontSize: px(27), color: INK },
  s: { fontSize: px(23), color: GRAY, marginTop: px(4) },
});
