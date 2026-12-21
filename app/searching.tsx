import { useEffect, useMemo, useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_DEFAULT } from 'react-native-maps';
import Animated, {
  Easing, FadeIn, FadeInDown, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withSpring, withTiming,
} from 'react-native-reanimated';
import { carWin, CarIcon, DARK, Dot, GREEN, PIN_ANCHOR_Y, RoutePin } from '../src/components/map/YollaRideMap';
import { RoadCars } from '../src/components/map/RoadCars';
import { trackHeading, useHeading } from '../src/data/mapHeading';
import { Tap } from '../src/components/ui/ui';
import { getMapCenter } from '../src/data/mapState';
import { drive, Plan, resolve } from '../src/data/routing';
import { ROADS } from '../src/data/roads';
import { getPickupPoint, getRoute, LL } from '../src/data/routeState';
import { px } from '../src/theme';

const INK = '#1B1B1B';
const LINE_DARK = '#0F3D26';
const MUTED = '#6B706F';
const H = Dimensions.get('window').height;
const SHEET_H = px(520);
const MAP_H = H - SHEET_H + px(40);
const SEARCH_MS = 4500; // maşın axtarışı (mock)

type Phase = 'search' | 'toPickup' | 'arrived' | 'trip' | 'done';

const rad = (d: number) => (d * Math.PI) / 180;
const km = (a: LL, b: LL) => {
  const h = Math.sin(rad(b.latitude - a.latitude) / 2) ** 2 + Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(rad(b.longitude - a.longitude) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};
const bearing = (a: LL, b: LL) => (Math.atan2((b.longitude - a.longitude) * 0.775, b.latitude - a.latitude) * 180) / Math.PI;

/** Xətt boyunca vaxta görə hərəkət: cari yer, istiqamət və xəttin qalan hissəsi. */
function useAlong(line: LL[] | null, seconds: number, run: boolean, onDone: () => void) {
  const [st, setSt] = useState<{ pos: LL; rot: number; rest: LL[]; k: number } | null>(null);
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    if (!run || !line || line.length < 2) return;
    const cum = [0];
    for (let i = 1; i < line.length; i++) cum.push(cum[i - 1] + km(line[i - 1], line[i]));
    const total = cum[cum.length - 1] || 1e-6;
    const t0 = Date.now();
    const tick = () => {
      const k = Math.min(1, (Date.now() - t0) / (seconds * 1000));
      const d = total * k;
      let i = 1;
      while (i < cum.length - 1 && cum[i] < d) i++;
      const seg = cum[i] - cum[i - 1] || 1e-6;
      const f = Math.min(1, Math.max(0, (d - cum[i - 1]) / seg));
      const a = line[i - 1];
      const b = line[i];
      const pos = { latitude: a.latitude + (b.latitude - a.latitude) * f, longitude: a.longitude + (b.longitude - a.longitude) * f };
      setSt({ pos, rot: bearing(a, b), rest: [pos, ...line.slice(i)], k });
      if (k >= 1) {
        clearInterval(iv);
        done.current();
      }
    };
    const iv = setInterval(tick, 120);
    tick();
    return () => clearInterval(iv);
  }, [line, seconds, run]);
  return st;
}

const nearestRoadPoint = (to: LL): LL => {
  let best = to;
  let bd = Infinity;
  for (const r of ROADS) for (const p of r) {
    const d = (p.latitude - to.latitude) ** 2 + ((p.longitude - to.longitude) * 0.775) ** 2;
    if (d < bd) {
      bd = d;
      best = p;
    }
  }
  return best;
};

/** Yolla sürən maşın: istiqaməti xəttə görə fırlanır (xəritə ilə eyni üsul). */
function DrivenCar({ pos, rot, ride }: { pos: LL; rot: number; ride: string }) {
  const heading = useHeading();
  const [track, setTrack] = useState(true);
  useEffect(() => {
    setTrack(true);
    const t = setTimeout(() => setTrack(false), 160);
    return () => clearTimeout(t);
  }, [rot, heading]);
  return (
    <Marker coordinate={pos} anchor={{ x: 0.5, y: 0.5 }} tracksViewChanges={track}>
      <View style={{ transform: [{ rotate: `${rot - heading}deg` }] }}>
        {/* sənin taksin: ətrafdakı digər taksilərdən seçilsin deyə yaşıl halqa və bir az iri */}
        <View style={styles.mine}>
          <View style={{ transform: [{ scale: 1.2 }] }}>
            <CarIcon ride={ride} />
          </View>
        </View>
      </View>
    </Marker>
  );
}

/** Axtarış zamanı sonsuz sürüşən yaşıl zolaq. */
function Scan() {
  const x = useSharedValue(0);
  useEffect(() => {
    x.value = withRepeat(withTiming(1, { duration: 1400, easing: Easing.inOut(Easing.quad) }), -1, false);
  }, [x]);
  const st = useAnimatedStyle(() => ({ left: `${-35 + x.value * 135}%` as any }));
  return (
    <View style={styles.bar}>
      <Animated.View style={[styles.barFill, st]} />
    </View>
  );
}

const clock = (addMin: number) => {
  const d = new Date(Date.now() + addMin * 60000);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};

export default function Searching() {
  const router = useRouter();
  const { name = 'Basic', price = '1,5' } = useLocalSearchParams<{ name?: string; price?: string }>();
  const pickup = useMemo<LL>(() => getPickupPoint() ?? getMapCenter(), []);
  const map = useRef<MapView>(null);
  const ride = name.toString().toLowerCase();
  const [phase, setPhase] = useState<Phase>('search');
  const [toPickup, setToPickup] = useState<Plan | null>(null);
  const [trip, setTrip] = useState<Plan | null>(null);

  // axtarış zamanı fonda marşrutlar hesablanır: maşın → sən, sən → təyinat
  useEffect(() => {
    const ctl = new AbortController();
    (async () => {
      const carStart = nearestRoadPoint({ latitude: pickup.latitude + 0.0045, longitude: pickup.longitude - 0.0025 });
      const stops = getRoute();
      let dest = await resolve(stops[stops.length - 1], ctl.signal).catch(() => null);
      if (!dest || km(dest, pickup) < 0.15) dest = { latitude: pickup.latitude - 0.006, longitude: pickup.longitude + 0.008 };
      const d = dest;
      const [p2, p1] = await Promise.all([drive([pickup, d], ctl.signal), drive([carStart, pickup], ctl.signal)]);
      setTrip(p2);
      setToPickup(p1);
    })().catch(() => {});
    return () => ctl.abort();
  }, [pickup]);

  // 1) axtarış → maşın tapıldı (marşrut hazır olanda)
  const [timeUp, setTimeUp] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setTimeUp(true), SEARCH_MS);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (phase === 'search' && timeUp && toPickup) setPhase('toPickup');
  }, [phase, timeUp, toPickup]);

  // 2) maşın yaşıl xətt boyunca sənin yanına gəlir
  const pickSecs = Math.min(20, Math.max(10, (toPickup?.durMin ?? 2) * 5));
  const car1 = useAlong(toPickup?.line ?? null, pickSecs, phase === 'toPickup', () => setPhase('arrived'));
  // 3) çatdı → bir az gözlə → səfər
  useEffect(() => {
    if (phase !== 'arrived') return;
    const t = setTimeout(() => setPhase('trip'), 2200);
    return () => clearTimeout(t);
  }, [phase]);
  // 4) səfər: xətt sənin nöqtəndən təyinata düşür, maşın onunla gedir
  const tripSecs = Math.min(35, Math.max(14, (trip?.durMin ?? 4) * 4));
  const car2 = useAlong(trip?.line ?? null, tripSecs, phase === 'trip', () => setPhase('done'))
  // çatanda qısa fasilədən sonra qiymətləndirmə səhifəsi avtomatik açılır
  useEffect(() => {
    if (phase !== 'done') return;
    const t = setTimeout(() => router.replace({ pathname: '/trip-rating', params: { price } }), 1400);
    return () => clearTimeout(t);
  }, [phase, router, price]);;

  // kamera: seçim ekranındakı kimi aktiv marşrut görünən hissəyə sığır
  useEffect(() => {
    const line = phase === 'search' || phase === 'trip' || phase === 'done' ? trip?.line : toPickup?.line;
    if (!line || line.length < 2) return;
    const t = setTimeout(() => map.current?.fitToCoordinates(line, { edgePadding: { top: px(280), bottom: px(110), left: px(90), right: px(90) }, animated: true }), 80);
    return () => clearTimeout(t);
  }, [phase, toPickup, trip]);

  const pop = useSharedValue(1);
  useEffect(() => {
    if (phase !== 'search') pop.value = withSequence(withTiming(1.12, { duration: 140 }), withSpring(1, { damping: 8 }));
  }, [phase, pop]);
  const popStyle = useAnimatedStyle(() => ({ transform: [{ scale: pop.value }] }));

  const cancel = () => router.navigate('/');
  const active = phase === 'trip' || phase === 'done' ? car2 : car1;
  const carPos = phase === 'trip' || phase === 'done' ? car2?.pos : phase === 'search' ? null : car1?.pos ?? toPickup?.line[0];
  const mins1 = Math.max(1, Math.ceil((toPickup?.durMin ?? 2) * (1 - (car1?.k ?? 0))));
  const mins2 = Math.max(1, Math.ceil((trip?.durMin ?? 4) * (1 - (car2?.k ?? 0))));
  const titleBy: Record<Phase, string> = { search: 'Maşın axtarılır…', toPickup: 'Sürücü tapıldı', arrived: 'Sürücü çatdı', trip: 'Təyinat yerinə gedirsiniz', done: 'Çatdınız' };
  const subBy: Record<Phase, string> = {
    search: 'Yaxınlıqdakı sürücülərə sorğu göndərilir',
    toPickup: `Sürücü ${mins1} dəq. ərzində çatacaq`,
    arrived: 'Sürücü sizi gözləyir',
    trip: `Təyinat yerinə təxminən ${mins2} dəq. qalıb`,
    done: 'Təyinat yerinə çatdınız',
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
          showsCompass={false}
          showsUserLocation
          showsMyLocationButton={false}
          onRegionChangeComplete={() => trackHeading(map)}
          initialRegion={{ latitude: pickup.latitude, longitude: pickup.longitude, latitudeDelta: 0.0075, longitudeDelta: 0.0075 }}
        >
          {/* axtarış: seçim ekranındakı kimi tam marşrut (tünd xətt + yaşıl alış hissəsi) */}
          {phase === 'search' && trip && (
            <>
              <Polyline coordinates={trip.line} strokeColor={LINE_DARK} strokeWidth={6} lineJoin="round" lineCap="round" />
              <Polyline coordinates={trip.line.slice(0, Math.max(2, Math.round(trip.line.length * 0.12)))} strokeColor={GREEN} strokeWidth={6} lineJoin="round" lineCap="round" />
            </>
          )}
          {/* maşın → sən: yaşıl xətt (maşın getdikcə qısalır) */}
          {(phase === 'toPickup' || phase === 'arrived') && toPickup && (
            <Polyline coordinates={car1?.rest ?? toPickup.line} strokeColor={GREEN} strokeWidth={6} lineJoin="round" lineCap="round" />
          )}
          {/* sən → təyinat: tünd əsas xətt, üstündə qalan yaşıl hissə */}
          {(phase === 'trip' || phase === 'done') && trip && (
            <>
              <Polyline coordinates={trip.line} strokeColor={LINE_DARK} strokeWidth={6} lineJoin="round" lineCap="round" />
              <Polyline coordinates={car2?.rest ?? trip.line} strokeColor={GREEN} strokeWidth={6} lineJoin="round" lineCap="round" />
            </>
          )}
          {/* ətrafda gəzən digər maşınlar (seçim ekranındakı kimi) */}
          {phase !== 'done' && <RoadCars seed={ride} win={{ ...carWin, lat: pickup.latitude, lon: pickup.longitude }} count={9} icon={<CarIcon ride={ride} />} />}
          {/* alış nişanı */}
          {phase !== 'trip' && phase !== 'done' && (
            <Marker
              key={`a${phase}${phase === 'toPickup' ? mins1 : ''}`}
              coordinate={pickup}
              anchor={{ x: 0.5, y: PIN_ANCHOR_Y }}
              tracksViewChanges={false}
            >
              <RoutePin label="Alış" value={phase === 'search' ? '2 dəq' : phase === 'arrived' ? 'Çatdı' : `${mins1} dəq`} color={GREEN} />
            </Marker>
          )}
          {(phase === 'trip' || phase === 'done') && trip && (
            <Marker key={`c${mins2}${phase}`} coordinate={trip.line[trip.line.length - 1]} anchor={{ x: 0.5, y: PIN_ANCHOR_Y }} tracksViewChanges={false}>
              <RoutePin label="Çatma" value={phase === 'done' ? 'Çatdı' : clock(mins2)} color={DARK} />
            </Marker>
          )}
          {phase === 'search' && trip && (
            <Marker coordinate={trip.line[trip.line.length - 1]} anchor={{ x: 0.5, y: PIN_ANCHOR_Y }} tracksViewChanges={false}>
              <RoutePin label="Çatma" value={clock(trip.durMin + 2)} color={DARK} />
            </Marker>
          )}
          {carPos && <DrivenCar pos={carPos} rot={active?.rot ?? 0} ride={ride} />}
        </MapView>
      </View>

      <View style={styles.sheet}>
        <View style={{ flex: 1 }}>
          <View style={styles.foundRow}>
            {phase !== 'search' && (
              <Animated.View entering={FadeIn.duration(150)} style={[styles.check, popStyle]}>
                <Ionicons name="checkmark" size={px(34)} color="#fff" />
              </Animated.View>
            )}
            <Text style={styles.title}>{titleBy[phase]}</Text>
          </View>
          <Text style={styles.sub}>{subBy[phase]}</Text>
          {phase === 'search' ? (
            <>
            <Scan />
            <View style={styles.rideRow}>
              <Text style={styles.rideName}>{name}</Text>
              <Text style={styles.rideName}>₼{price}</Text>
            </View>
            </>
          ) : (
            <Animated.View entering={FadeInDown.duration(350)} style={styles.driver}>
              <View style={styles.avatar}>
                <Ionicons name="person" size={px(44)} color="#fff" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.dName}>Elçin M. · 4,9 ★</Text>
                <Text style={styles.dCar}>Toyota Camry · ağ</Text>
              </View>
              <View style={styles.plate}>
                <Text style={styles.plateT}>99-AB-123</Text>
              </View>
            </Animated.View>
          )}
        </View>
        {phase !== 'trip' && phase !== 'done' && (
          <Tap onPress={cancel} style={styles.cancel}>
            <Text style={styles.cancelT}>{phase === 'search' ? 'Ləğv et' : 'Sifarişi ləğv et'}</Text>
          </Tap>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { position: 'absolute', left: 0, right: 0, top: MAP_H / 2 - px(200), height: px(400), alignItems: 'center', justifyContent: 'center' },
  pulse: { position: 'absolute', width: px(400), height: px(400), borderRadius: px(200), backgroundColor: GREEN },
  dotOuter: { width: px(38), height: px(38), borderRadius: px(19), backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  dotMid: { width: px(28), height: px(28), borderRadius: px(14), alignItems: 'center', justifyContent: 'center' },
  dotCore: { width: px(10), height: px(10), borderRadius: px(5), backgroundColor: '#fff' },
  mine: { padding: px(10), borderRadius: px(30), borderWidth: 3, borderColor: GREEN, backgroundColor: 'rgba(43,134,90,0.18)' },
  bar: { height: px(8), borderRadius: px(4), backgroundColor: '#E3F4EA', marginTop: px(34), overflow: 'hidden' },
  barFill: { position: 'absolute', top: 0, bottom: 0, width: '35%', borderRadius: px(4), backgroundColor: GREEN },
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, height: SHEET_H, backgroundColor: '#fff', borderTopLeftRadius: px(34), borderTopRightRadius: px(34), paddingHorizontal: px(40), paddingTop: px(40), paddingBottom: px(50), shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 12, elevation: 10 },
  title: { fontSize: px(42), lineHeight: px(56), fontWeight: '700', color: INK },
  sub: { marginTop: px(12), fontSize: px(28), lineHeight: px(42), color: MUTED },
  rideRow: { flexDirection: 'row', gap: px(22), marginTop: px(30) },
  rideName: { fontSize: px(30), color: MUTED },
  foundRow: { flexDirection: 'row', alignItems: 'center', gap: px(20) },
  check: { width: px(52), height: px(52), borderRadius: px(26), backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  driver: { flexDirection: 'row', alignItems: 'center', gap: px(22), marginTop: px(34), padding: px(24), borderRadius: px(20), backgroundColor: '#F1F4F2' },
  avatar: { width: px(84), height: px(84), borderRadius: px(42), backgroundColor: '#9AA3A0', alignItems: 'center', justifyContent: 'center' },
  dName: { fontSize: px(30), fontWeight: '600', color: INK },
  dCar: { marginTop: px(4), fontSize: px(26), color: MUTED },
  plate: { borderRadius: px(10), borderWidth: 1.5, borderColor: INK, paddingHorizontal: px(16), paddingVertical: px(8), backgroundColor: '#fff' },
  plateT: { fontSize: px(26), fontWeight: '700', color: INK },
  cancel: { position: 'absolute', left: px(40), right: px(40), bottom: px(50), height: px(92), borderRadius: px(46), backgroundColor: '#EEF0EF', alignItems: 'center', justifyContent: 'center' },
  cancelT: { fontSize: px(30), fontWeight: '600', color: INK },
});
