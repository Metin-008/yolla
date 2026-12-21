import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { PROVIDER_DEFAULT } from 'react-native-maps';
import { Plain as Tap } from '../src/components/ui/Plain';
import { px } from '../src/theme';

const INK = '#1B1B1B';
const GREEN = '#2B865A';
const PIN = '#0B2B1E';

export default function Dropoff() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, backgroundColor: '#F6F4F4' }}>
      <MapView
        style={{ position: 'absolute', left: 0, right: 0, top: 0, height: px(1100) }}
        provider={PROVIDER_DEFAULT}
        toolbarEnabled={false}
        rotateEnabled={false}
        pitchEnabled={false}
        initialRegion={{ latitude: 39.2062, longitude: 45.4051, latitudeDelta: 0.0035, longitudeDelta: 0.0035 }}
      />

      <Tap onPress={() => router.back()} style={styles.back}>
        <Ionicons name="arrow-back" size={px(40)} color={INK} />
      </Tap>

      {/* iynə */}
      <View pointerEvents="none" style={styles.stem} />
      <View pointerEvents="none" style={styles.head}>
        <View style={styles.dot} />
      </View>

      <View style={styles.sheet}>
        <Text style={styles.title}>Çatma nöqtəsini təsdiqlə</Text>
        <Text style={styles.desc}>Çatma nöqtəsini təyin etmək üçün xəritəni sürüşdürün və ya ünvanı redaktə edin</Text>
        <View style={styles.field}>
          <Ionicons name="search-outline" size={px(40)} color={INK} />
          <Text style={styles.fieldT}>Əziz Əliyev Döngə 16 2</Text>
        </View>
        <Tap onPress={() => router.push('/reorder')} style={styles.btn}>
          <Text style={styles.btnT}>Təsdiqlə</Text>
        </Tap>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  back: { position: 'absolute', left: px(20), top: px(117), width: px(80), height: px(80), borderRadius: px(40), backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 4 },
  head: { position: 'absolute', left: px(328), top: px(509), width: px(80), height: px(80), borderRadius: px(40), backgroundColor: PIN, alignItems: 'center', justifyContent: 'center' },
  dot: { width: px(26), height: px(26), borderRadius: px(13), backgroundColor: '#fff' },
  stem: { position: 'absolute', left: px(364), top: px(560), width: px(8), height: px(62), backgroundColor: PIN, borderRadius: px(4) },
  sheet: { position: 'absolute', left: 0, right: 0, top: px(1100), bottom: 0, backgroundColor: '#fff', borderTopLeftRadius: px(40), borderTopRightRadius: px(40) },
  title: { position: 'absolute', left: px(40), top: px(46), fontSize: px(40), lineHeight: px(50), fontWeight: '700', color: INK },
  desc: { position: 'absolute', left: px(40), top: px(108), width: px(640), fontSize: px(28), lineHeight: px(44), color: '#6B6B6B' },
  field: { position: 'absolute', left: px(40), right: px(41), top: px(229), height: px(92), borderRadius: px(14), backgroundColor: '#EEF0EF', flexDirection: 'row', alignItems: 'center', paddingLeft: px(28) },
  fieldT: { marginLeft: px(24), fontSize: px(28), color: INK, fontWeight: '500' },
  btn: { position: 'absolute', left: px(40), right: px(41), top: px(350), height: px(92), borderRadius: px(46), backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  btnT: { fontSize: px(32), fontWeight: '700', color: '#fff' },
});
