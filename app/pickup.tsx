import { useEffect, useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Location from 'expo-location';
import { Alert, Dimensions, StyleSheet, Switch, Text, View } from 'react-native';
import MapView, { PROVIDER_DEFAULT } from 'react-native-maps';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Plain as Tap } from '../src/components/ui/Plain';
import { getMapCenter } from '../src/data/mapState';
import { getRoute, setPickupPoint } from '../src/data/routeState';
import { px } from '../src/theme';

const INK = '#1B1B1B';
const GREEN = '#2B865A';
const MUTED = '#6B706F';
const H = Dimensions.get('window').height;
const SHEET_H = px(560);
const MAP_H = H - SHEET_H + px(40);
const STEM = px(30);
const RING = px(42);
const LIFT = px(46); // animasiyanın içində px() çağırmaq olmaz, əvvəlcədən hesablanır

export default function Pickup() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { name = 'Basic', price = '1,5', min = '2' } = useLocalSearchParams<{ name?: string; price?: string; min?: string }>();
  const map = useRef<MapView>(null);
  const [always, setAlways] = useState(false);
  const [addr, setAddr] = useState(getRoute()[0]);
  const c = getMapCenter();
  useEffect(() => setPickupPoint(null), []);

  // xəritəyə toxunanda nişan yuxarı qalxır, yerdə kiçik kölgə qalır; buraxanda yaylanıb enir
  const lift = useSharedValue(0);
  const lifted = useRef(false);
  const up = () => {
    if (lifted.current) return;
    lifted.current = true;
    lift.value = withSpring(1, { damping: 14, stiffness: 320, mass: 0.6 });
  };
  const down = () => {
    lifted.current = false;
    lift.value = withSpring(0, { damping: 7, stiffness: 260, mass: 0.7 });
  };
  // yalnız balon və xətt qalxır (xətt uzanır); yerdəki yumru nöqtə öz yerində qalır
  const stemStyle = useAnimatedStyle(() => ({ height: Math.max(0, STEM + lift.value * LIFT) }));
  const bubbleStyle = useAnimatedStyle(() => ({ transform: [{ scale: 1 + lift.value * 0.07 }] }));
  const ringStyle = useAnimatedStyle(() => ({ transform: [{ scale: 1 + lift.value * 0.18 }] }));

  // xəritəni sürüşdürəndə mərkəzdəki nöqtənin ünvanı yenilənir
  const onMoved = async (r: { latitude: number; longitude: number }) => {
    try {
      const [a] = await Location.reverseGeocodeAsync(r);
      const line = [a?.street, a?.streetNumber].filter(Boolean).join(' ') || a?.name;
      if (line) setAddr(line);
    } catch {}
  };

  // cari məkan fonda izlənir: düyməyə basanda gözləmədən dərhal oraya uçulur
  const me = useRef<{ latitude: number; longitude: number } | null>(null);
  useEffect(() => {
    let sub: Location.LocationSubscription | undefined;
    let dead = false;
    (async () => {
      try {
        const perm = await Location.requestForegroundPermissionsAsync();
        if (!perm.granted || dead) return;
        const last = await Location.getLastKnownPositionAsync();
        if (last) me.current = { latitude: last.coords.latitude, longitude: last.coords.longitude };
        sub = await Location.watchPositionAsync({ accuracy: Location.Accuracy.Balanced, distanceInterval: 5 }, (p) => {
          me.current = { latitude: p.coords.latitude, longitude: p.coords.longitude };
        });
      } catch {}
    })();
    return () => {
      dead = true;
      sub?.remove();
    };
  }, []);

  const flyTo = (ll: { latitude: number; longitude: number }) =>
    map.current?.animateToRegion({ ...ll, latitudeDelta: 0.0035, longitudeDelta: 0.0035 }, 450);

  const recenter = async () => {
    if (me.current) return flyTo(me.current);
    try {
      const p = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      me.current = { latitude: p.coords.latitude, longitude: p.coords.longitude };
      flyTo(me.current);
    } catch {
      Alert.alert('Məkan tapılmadı', 'Telefonun məkan icazəsini və GPS-i yoxlayın.');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ position: 'absolute', left: 0, right: 0, top: 0, height: MAP_H }}>
        <MapView
          ref={map}
          style={StyleSheet.absoluteFill}
          provider={PROVIDER_DEFAULT}
          pitchEnabled={false}
          rotateEnabled={false}
          toolbarEnabled={false}
          showsUserLocation
          showsCompass={false}
          showsMyLocationButton={false}
          initialRegion={{ latitude: c.latitude, longitude: c.longitude, latitudeDelta: 0.0035, longitudeDelta: 0.0035 }}
          onPanDrag={up}
          onRegionChange={up}
          onRegionChangeComplete={(r) => {
            down();
            setPickupPoint({ latitude: r.latitude, longitude: r.longitude });
            onMoved(r);
          }}
        />
        {/* mərkəzdə sabit nişan: xəritə sürüşür, nişan yerində qalır */}
        <View pointerEvents="none" style={styles.pinCol}>
          <Animated.View style={[styles.bubble, bubbleStyle]}>
            <Text style={styles.bubbleN}>{min}</Text>
            <Text style={styles.bubbleU}>dəq.</Text>
          </Animated.View>
          <Animated.View style={[styles.stem, stemStyle]} />
        </View>
        <Animated.View pointerEvents="none" style={[styles.ring, ringStyle]}>
          <View style={styles.ringCore} />
        </Animated.View>
      </View>

      <Tap onPress={() => router.back()} hitSlop={12} style={[styles.round, { left: px(20), top: insets.top + px(14) }]}>
        <Ionicons name="arrow-back" size={px(44)} color={INK} />
      </Tap>
      <View pointerEvents="box-none" style={styles.floatCol}>
        <View pointerEvents="box-none" style={styles.locRow}>
          <Tap onPress={recenter} hitSlop={14} style={styles.roundStatic}>
            <Ionicons name="navigate-outline" size={px(40)} color={INK} />
          </Tap>
        </View>
      <View style={styles.always}>
        <Text style={styles.alwaysT}>Bu məkanda olanda məni həmişə buradan götür</Text>
        <View style={styles.sw}>
          <Switch value={always} onValueChange={setAlways} trackColor={{ true: GREEN, false: '#D9D9DB' }} />
        </View>
      </View>

      </View>

      <View style={styles.sheet}>
        <Text style={styles.title}>Götürülmə nöqtəsini təsdiqlə</Text>
        <Text style={styles.sub}>Götürülmə nöqtəsini təyin etmək üçün xəritəni sürüşdürün və ya ünvanı redaktə edin</Text>
        <View style={styles.rideRow}>
          <Text style={styles.rideName}>{name}</Text>
          <Text style={styles.ridePrice}>₼{price}</Text>
        </View>
        <Tap onPress={() => router.push({ pathname: '/route', params: { mode: 'edit' } })} style={styles.field}>
          <Ionicons name="search" size={px(40)} color={INK} />
          <Text numberOfLines={1} ellipsizeMode="tail" style={styles.fieldT}>
            {addr}
          </Text>
        </Tap>
        <Tap
          onPress={() => router.push({ pathname: '/searching', params: { name, price, min } })}
          style={styles.cta}
        >
          <Text style={styles.ctaT}>Sifarişi təsdiqlə</Text>
        </Tap>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pinCol: { position: 'absolute', left: 0, right: 0, bottom: MAP_H / 2 + RING / 2 - px(2), alignItems: 'center', justifyContent: 'flex-end' },
  bubble: { width: px(86), height: px(86), borderRadius: px(43), backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  bubbleN: { fontSize: px(34), lineHeight: px(36), fontWeight: '600', color: '#fff' },
  bubbleU: { fontSize: px(20), lineHeight: px(22), color: '#fff' },
  stem: { width: px(6), backgroundColor: GREEN },
  ring: { position: 'absolute', alignSelf: 'center', top: MAP_H / 2 - RING / 2, width: RING, height: RING, borderRadius: RING / 2, backgroundColor: '#fff', borderWidth: px(8), borderColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  ringCore: { width: px(8), height: px(8), borderRadius: px(4), backgroundColor: GREEN },
  round: { position: 'absolute', width: px(80), height: px(80), borderRadius: px(40), backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.16, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 5 },
  floatCol: { zIndex: 10, elevation: 10, position: 'absolute', left: px(14), right: px(14), bottom: SHEET_H + px(20) },
  locRow: { alignItems: 'flex-end', marginBottom: px(16) },
  roundStatic: { width: px(80), height: px(80), borderRadius: px(40), backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.16, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 5 },
  always: { minHeight: px(128), backgroundColor: '#fff', borderRadius: px(26), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: px(16), paddingLeft: px(26), paddingRight: px(22), gap: px(20), shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 4 },
  sw: { alignSelf: 'center', justifyContent: 'center', alignItems: 'center' },
  alwaysT: { flex: 1, fontSize: px(30), lineHeight: px(44), color: INK },
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, height: SHEET_H, backgroundColor: '#fff', borderTopLeftRadius: px(34), borderTopRightRadius: px(34), paddingHorizontal: px(40), paddingTop: px(36) },
  title: { fontSize: px(42), lineHeight: px(56), fontWeight: '700', color: INK },
  sub: { marginTop: px(14), fontSize: px(28), lineHeight: px(44), color: MUTED },
  rideRow: { flexDirection: 'row', alignItems: 'center', gap: px(22), marginTop: px(14) },
  rideName: { fontSize: px(30), color: MUTED },
  ridePrice: { fontSize: px(30), color: MUTED },
  field: { marginTop: px(24), height: px(94), borderRadius: px(16), backgroundColor: '#EEF0EF', flexDirection: 'row', alignItems: 'center', paddingHorizontal: px(28), gap: px(22) },
  fieldT: { flex: 1, fontSize: px(30), color: INK },
  cta: { marginTop: px(26), height: px(92), borderRadius: px(46), backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  ctaT: { fontSize: px(32), fontWeight: '600', color: '#fff' },
});
