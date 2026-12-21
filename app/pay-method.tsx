import { useState } from 'react';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { PROVIDER_DEFAULT } from 'react-native-maps';
import { Plain as Tap } from '../src/components/ui/Plain';
import { px } from '../src/theme';

const INK = '#1B1B1B';
const GREEN = '#2B865A';
const SEP = '#EBEBEB';

const Radio = ({ on }: { on: boolean }) => (
  <View style={[styles.radio, on ? { backgroundColor: GREEN, borderColor: GREEN } : { borderColor: '#9A9A9A' }]}>{on && <View style={styles.radioDot} />}</View>
);

export default function PayMethod() {
  const router = useRouter();
  const [sel, setSel] = useState<'apple' | 'cash'>('cash');

  return (
    <View style={{ flex: 1, backgroundColor: '#EFEFEF' }}>
      <MapView style={{ position: 'absolute', left: 0, right: 0, top: 0, height: px(160) }} provider={PROVIDER_DEFAULT} scrollEnabled={false} zoomEnabled={false} toolbarEnabled={false} initialRegion={{ latitude: 39.2062, longitude: 45.4051, latitudeDelta: 0.0035, longitudeDelta: 0.0035 }} />
      <View style={{ position: 'absolute', left: 0, right: 0, top: 0, height: px(160), backgroundColor: 'rgba(60,50,40,0.5)' }} />

      <View style={styles.sheet}>
        <Tap onPress={() => router.back()} hitSlop={16} style={styles.done}>
          <Text style={styles.doneT}>Hazırdır</Text>
        </Tap>
        <Text style={styles.title}>Ödəniş</Text>

        <View style={styles.bal}>
          <Text style={styles.balL}>Yolla balansı</Text>
          <Text style={styles.balV}>₼0</Text>
          <View style={styles.balLine} />
          <Text style={styles.balN}>Yolla balansı bu ödəniş üsulu ilə istifadə oluna bilməz</Text>
        </View>

        <View style={[styles.link, { top: px(446) }]}>
          <Ionicons name="help-circle-outline" size={px(40)} color="#555" style={{ marginLeft: px(20) }} />
          <Text style={styles.linkT}>Yolla balansı nədir?</Text>
          <Ionicons name="chevron-forward" size={px(34)} color="#444" style={{ marginRight: px(4) }} />
        </View>
        <View style={styles.sep2} />
        <View style={[styles.link, { top: px(540) }]}>
          <Ionicons name="time-outline" size={px(40)} color="#555" style={{ marginLeft: px(20) }} />
          <Text style={styles.linkT}>Yolla balansı əməliyyatlarına bax</Text>
          <Ionicons name="chevron-forward" size={px(34)} color="#444" style={{ marginRight: px(4) }} />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardT}>Ödəniş üsulları</Text>

        <Tap onPress={() => setSel('apple')} style={[styles.pr, { top: px(113) }]}>
          <View style={styles.pay}>
            <Text style={styles.payT}>
              <Text style={{ fontSize: px(14) }}>{''}</Text>Pay
            </Text>
          </View>
          <Text style={styles.prT}>Apple Pay</Text>
          <Radio on={sel === 'apple'} />
        </Tap>
        <View style={[styles.sepLine, { top: px(194) }]} />
        <Tap onPress={() => setSel('cash')} style={[styles.pr, { top: px(206) }]}>
          <View style={styles.cash}>
            <MaterialCommunityIcons name="cash" size={px(26)} color="#fff" />
          </View>
          <Text style={[styles.prT, { marginLeft: px(27) }]}>Nağd</Text>
          <Radio on={sel === 'cash'} />
        </Tap>
        <View style={[styles.sepLine, { top: px(287) }]} />
        <View style={[styles.pr, { top: px(300) }]}>
          <Ionicons name="add" size={px(46)} color={INK} style={{ marginLeft: px(-3) }} />
          <Text style={[styles.prT, { marginLeft: px(22) }]}>Bank/kredi kartı əlavə et</Text>
          <Ionicons name="chevron-forward" size={px(34)} color="#B5B5B5" style={{ marginRight: px(6) }} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: { position: 'absolute', left: 0, right: 0, top: px(104), height: px(647), backgroundColor: '#fff', borderTopLeftRadius: px(40), borderTopRightRadius: px(40) },
  done: { position: 'absolute', right: px(44), top: px(50) },
  doneT: { fontSize: px(28), fontWeight: '700', color: GREEN },
  title: { position: 'absolute', left: px(40), top: px(124), fontSize: px(48), lineHeight: px(64), fontWeight: '700', color: INK },
  bal: { position: 'absolute', left: px(40), right: px(41), top: px(211), height: px(222), borderRadius: px(14), backgroundColor: '#EFEFEF' },
  balL: { position: 'absolute', left: px(28), top: px(24), fontSize: px(28), color: '#6B6B6B' },
  balV: { position: 'absolute', left: px(28), top: px(62), fontSize: px(52), lineHeight: px(70), fontWeight: '700', color: '#7A8280' },
  balLine: { position: 'absolute', left: px(28), right: px(28), top: px(148), height: 1.5, backgroundColor: '#DCDCDC' },
  balN: { position: 'absolute', left: px(28), top: px(170), fontSize: px(26), color: INK },
  link: { position: 'absolute', left: px(40), right: px(41), height: px(70), flexDirection: 'row', alignItems: 'center' },
  linkT: { flex: 1, marginLeft: px(26), fontSize: px(29), color: INK },
  sep2: { position: 'absolute', left: px(40), right: px(41), top: px(527), height: 1.5, backgroundColor: SEP },
  card: { position: 'absolute', left: 0, right: 0, top: px(765), bottom: 0, backgroundColor: '#fff', borderTopLeftRadius: px(24), borderTopRightRadius: px(24) },
  cardT: { position: 'absolute', left: px(40), top: px(46), fontSize: px(36), lineHeight: px(48), fontWeight: '700', color: INK },
  pr: { position: 'absolute', left: px(40), right: px(41), height: px(70), flexDirection: 'row', alignItems: 'center' },
  prT: { flex: 1, marginLeft: px(28), fontSize: px(29), color: INK },
  sepLine: { position: 'absolute', left: px(40), right: px(41), height: 1.5, backgroundColor: SEP },
  pay: { width: px(40), height: px(28), borderRadius: px(5), borderWidth: 1.2, borderColor: INK, alignItems: 'center', justifyContent: 'center' },
  payT: { fontSize: px(14), fontWeight: '700', color: INK },
  cash: { width: px(41), height: px(28), borderRadius: px(5), backgroundColor: '#2DB37A', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  radio: { width: px(38), height: px(38), borderRadius: px(19), borderWidth: 3, alignItems: 'center', justifyContent: 'center', marginRight: px(1) },
  radioDot: { width: px(14), height: px(14), borderRadius: px(7), backgroundColor: '#fff' },
});
