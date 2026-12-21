import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PromoHero } from '../src/components/ui/Illustrations';
import { INK, LINE, PrimaryButton } from '../src/components/ui/ui';
import { useProfile } from '../src/store';
import { px } from '../src/theme';

const INDIGO = '#5B65F0';

export default function PromoDetail() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { profile } = useProfile();
  const p = profile.promos.find((x) => x.id === id) ?? profile.promos[0];
  const rows = [
    ['Əhatə', 'Yalnız avtomobil çağırışı'],
    ['İstifadə başına maksimum promosiya', p.max],
    ['Bitmə tarixi', '23 Dek, 00:00'],
    ['Qalan istifadə', '5/5'],
    ['Kateqoriyalar', 'Bütün səyahət kateqoriyaları (planlı səyahətlər istisna)'],
    ['Etibarlı olduğu bölgə', 'Naxçıvan'],
  ];
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: px(20) }}>
        <View style={styles.hero}>
          <PromoHero />
        </View>
        <View style={{ paddingHorizontal: px(40) }}>
          <Text style={styles.title}>{p.title}</Text>
          {p.applied && (
            <View style={styles.applied}>
              <Ionicons name="checkmark-circle" size={px(44)} color={INDIGO} />
              <Text style={styles.appliedText}>Səyahətinizə tətbiq edildi</Text>
            </View>
          )}
          <View style={{ marginTop: px(40) }}>
            {rows.map(([k, v]) => (
              <View key={k} style={styles.row}>
                <Text style={styles.k}>{k}</Text>
                <Text style={styles.v}>{v}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
      <Pressable onPress={() => router.back()} style={styles.x}>
        <Ionicons name="close" size={px(44)} color={INK} />
      </Pressable>
      <View style={{ paddingHorizontal: px(40), paddingTop: px(10), paddingBottom: Math.max(insets.bottom, px(30)) + px(10) }}>
        <PrimaryButton label="Başa düşdüm!" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { height: px(400), backgroundColor: INDIGO, alignItems: 'center', justifyContent: 'center', borderTopLeftRadius: px(28), borderTopRightRadius: px(28), overflow: 'hidden' },
  x: { position: 'absolute', left: px(20), top: px(20), width: px(80), height: px(80), borderRadius: px(40), backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: px(40), lineHeight: px(52), fontWeight: '600', color: INK, marginTop: px(46) },
  applied: { flexDirection: 'row', alignItems: 'center', gap: px(16), marginTop: px(28) },
  appliedText: { fontSize: px(25), fontWeight: '600', color: '#3B24C8' },
  row: { paddingVertical: px(24), borderTopWidth: StyleSheet.hairlineWidth * 2, borderTopColor: LINE },
  k: { fontSize: px(23), color: '#666' },
  v: { fontSize: px(25), color: INK, marginTop: px(6) },
});
