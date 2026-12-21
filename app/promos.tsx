import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { INK, Tap } from '../src/components/ui/ui';
import { useProfile } from '../src/store';
import { px } from '../src/theme';

const INDIGO = '#5B65F0';

export default function Promos() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { profile } = useProfile();
  const list = profile.promos;
  return (
    <View style={{ flex: 1, backgroundColor: '#F1F2F2' }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: px(80) }}>
        <View style={[styles.top, { paddingTop: insets.top }]}>
          <Pressable onPress={() => router.back()} hitSlop={16} style={styles.back}>
            <Ionicons name="arrow-back" size={px(46)} color={INK} />
          </Pressable>
          <Text style={styles.title}>Promosiyalar</Text>
          <Tap onPress={() => router.push('/promo-code')} scale={0.99} style={styles.codeRow}>
            <Ionicons name="pricetag-outline" size={px(42)} color="#555" style={{ width: px(46) }} />
            <Text style={styles.codeText}>Promokod daxil edin</Text>
            <Ionicons name="chevron-forward" size={px(34)} color="#777" />
          </Tap>
        </View>

        <View style={styles.block}>
          <Text style={styles.h}>Promosiyalarınız</Text>
          <View style={styles.chip}>
            <Text style={styles.chipText}>Avtomobillər</Text>
            <View style={styles.count}>
              <Text style={styles.countText}>{list.length}</Text>
            </View>
          </View>
          {list.map((p, i) => (
            <Animated.View key={p.id} entering={FadeInDown.delay(60 + i * 60).duration(280)}>
              <Tap onPress={() => router.push({ pathname: '/promo-detail', params: { id: p.id } })} scale={0.985} wrap={{ marginTop: px(26) }} style={styles.card}>
                <View style={styles.cardTop}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardT}>{p.title}</Text>
                    <Text style={styles.cardS}>Maksimum promosiya {p.max}</Text>
                  </View>
                  <Ionicons name="information-circle-outline" size={px(38)} color="rgba(255,255,255,0.8)" />
                </View>
                <View style={styles.sep} />
                <View style={styles.cardBottom}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: px(12) }}>
                    {p.applied && <Ionicons name="checkmark" size={px(34)} color="rgba(255,255,255,0.8)" />}
                    <Text style={styles.cardS}>{p.applied ? 'Tətbiq edildi' : 'Növbəti səyahətə tətbiq olunacaq'}</Text>
                  </View>
                  <Text style={styles.cardS}>{p.left}</Text>
                </View>
              </Tap>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  top: { backgroundColor: '#fff', borderBottomLeftRadius: px(28), borderBottomRightRadius: px(28), paddingBottom: px(14) },
  back: { height: px(92), justifyContent: 'center', paddingHorizontal: px(40), alignSelf: 'flex-start' },
  title: { fontSize: px(40), lineHeight: px(54), fontWeight: '600', color: INK, paddingHorizontal: px(41), marginTop: px(13), marginBottom: px(18) },
  codeRow: { flexDirection: 'row', alignItems: 'center', gap: px(22), height: px(94), paddingHorizontal: px(40) },
  codeText: { flex: 1, fontSize: px(27), color: INK },
  block: { backgroundColor: '#fff', borderRadius: px(28), marginTop: px(14), paddingTop: px(46), paddingBottom: px(50), paddingHorizontal: px(20), minHeight: px(900) },
  h: { fontSize: px(36), lineHeight: px(48), fontWeight: '600', color: INK, marginLeft: px(21) },
  chip: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: px(14), height: px(54), borderRadius: px(27), backgroundColor: INDIGO, paddingLeft: px(21), paddingRight: px(8), marginTop: px(28), marginLeft: px(20) },
  chipText: { fontSize: px(26), color: '#fff' },
  count: { width: px(40), height: px(40), borderRadius: px(20), backgroundColor: '#3E45B8', alignItems: 'center', justifyContent: 'center' },
  countText: { fontSize: px(24), fontWeight: '600', color: '#fff' },
  card: { backgroundColor: INDIGO, borderRadius: px(14), paddingHorizontal: px(27), paddingTop: px(22), paddingBottom: px(20) },
  cardTop: { flexDirection: 'row', alignItems: 'flex-start' },
  cardT: { fontSize: px(33), lineHeight: px(44), fontWeight: '600', color: '#fff' },
  cardS: { fontSize: px(26), color: 'rgba(255,255,255,0.78)', marginTop: px(4) },
  sep: { height: StyleSheet.hairlineWidth * 2, backgroundColor: 'rgba(255,255,255,0.5)', marginTop: px(20), marginBottom: px(16) },
  cardBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
