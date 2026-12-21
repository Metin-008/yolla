import { memo, useEffect, useMemo, useRef } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_DEFAULT } from 'react-native-maps';
import { getMapCenter } from '../../data/mapState';
import { trackHeading } from '../../data/mapHeading';
import type { Plan } from '../../data/routing';
import { RoadCars } from './RoadCars';
import { px } from '../../theme';

const LAT_DELTA = 0.0075;
const COS = 0.775;
const LAT_PER_PX = LAT_DELTA / 1600;
const LON_PER_PX = LAT_PER_PX / COS;

/** 736x1600 screenshot koordinatlarını xəritə koordinatlarına çevirir. */
const at = (x: number, y: number) => {
  const c = getMapCenter();
  return { latitude: c.latitude - (y - 800) * LAT_PER_PX, longitude: c.longitude + (x - 368) * LON_PER_PX };
};

export const GREEN = '#2B865A';
export const DARK = '#0D2D1C';

const VIA_COLORS = [DARK, GREEN, DARK];

// hər maşın növünün xəritədəki görünüşü
const LOOK: Record<string, { body: string; edge?: string; k: number }> = {
  basic: { body: '#2B2B2B', k: 1 },
  priority: { body: '#233A5C', k: 1 },
  yolla: { body: '#F2F4F3', edge: '#B7BCBA', k: 1 },
  comfort: { body: '#6A7072', k: 1.05 },
  green: { body: '#2F7A57', k: 1 },
  business: { body: '#0B0B0B', k: 1.08 },
  send: { body: '#B8803A', k: 1 },
  xl: { body: '#33383A', k: 1.25 },
};

// xəritə həmişə yaxından açılır: sizin yeriniz (ana səhifənin mərkəzi) panelin üstündəki görünən hissənin ortasında olur
const SHOW_Y = 280;
const region = (_near?: boolean) => {
  const c = at(368, 800 + (800 - SHOW_Y));
  return { latitude: c.latitude, longitude: c.longitude, latitudeDelta: LAT_DELTA, longitudeDelta: (LAT_DELTA * 736) / 1600 / COS };
};

export function Dot({ color, big }: { color: string; big?: boolean }) {
  return (
    <View style={[styles.dotOuter, big && { width: px(40), height: px(40), borderRadius: px(20) }]}>
      <View style={[styles.dotMid, { backgroundColor: color }]}>
        <View style={styles.dotCore} />
      </View>
    </View>
  );
}

export function CarIcon({ ride }: { ride: string }) {
  const l = LOOK[ride] ?? LOOK.basic;
  return (
    <View style={[styles.carHalo, { transform: [{ scale: l.k }] }]}>
      <View style={[styles.carBody, { backgroundColor: l.body }, l.edge ? { borderWidth: px(2), borderColor: l.edge } : null]} />
    </View>
  );
}

export const carWin = (() => {
  const g = region();
  return { lat: g.latitude, lon: g.longitude, dLat: g.latitudeDelta * 1.3, dLon: g.longitudeDelta * 1.3 };
})();

const H = Dimensions.get('window').height;
const dsq = (a: { latitude: number; longitude: number }, b: { latitude: number; longitude: number }) => (a.latitude - b.latitude) ** 2 + ((a.longitude - b.longitude) * COS) ** 2;

function Map({ arrive, multi, near, ride, plan }: { arrive: string; multi: boolean; near: boolean; ride: string; plan: Plan | null }) {
  const ref = useRef<any>(null);
  const line = plan?.line ?? [];
  const lead = Math.max(2, Math.round(line.length * 0.12)); // Alış tərəfi açıq yaşıl
  // dayanacaqlar marşrut xəttinin ən yaxın nöqtəsində göstərilir
  const via = useMemo(() => {
    if (!plan) return [];
    return plan.points.slice(1, -1).map((p) => plan.line.reduce((best, q) => (dsq(q, p) < dsq(best, p) ? q : best), plan.line[0]));
  }, [plan]);
  // marşrutun hamısı panelin və yuxarı çubuğun arasındakı görünən hissəyə sığır
  useEffect(() => {
    if (!plan || plan.line.length < 2) return;
    const t = setTimeout(
      () =>
        ref.current?.fitToCoordinates(plan.line, {
          edgePadding: { top: px(340), bottom: H - px(525) + px(70), left: px(90), right: px(90) },
          animated: true,
        }),
      60,
    );
    return () => clearTimeout(t);
  }, [plan]);
  const bw = px(134);
  const bh = px(146);
  const ew = px(134);
  const eh = px(146);
  return (
    <MapView
      ref={ref}
      style={StyleSheet.absoluteFill}
      provider={PROVIDER_DEFAULT}
      pitchEnabled={false}
      toolbarEnabled={false}
      initialRegion={region(near)}
      onRegionChangeComplete={() => trackHeading(ref)}
      showsUserLocation
      showsCompass={false}
      showsMyLocationButton={false}
    >
      {line.length > 1 && <Polyline coordinates={line} strokeColor="#0F3D26" strokeWidth={6} lineJoin="round" lineCap="round" />}
      {line.length > 1 && <Polyline coordinates={line.slice(0, lead)} strokeColor={GREEN} strokeWidth={6} lineJoin="round" lineCap="round" />}
      <RoadCars seed={ride} win={carWin} count={9} icon={<CarIcon ride={ride} />} />
      {via.map((c, i) => (
        <Marker key={`v${i}`} coordinate={c} anchor={{ x: 0.5, y: 0.5 }} tracksViewChanges={false}>
          <Dot color={VIA_COLORS[i % VIA_COLORS.length]} />
        </Marker>
      ))}
      {line.length > 1 && (
      <Marker coordinate={line[0]} anchor={{ x: 0.5, y: px(124) / bh }} tracksViewChanges={false}>
        <View style={{ width: bw, height: bh, alignItems: 'center' }}>
          <View style={[styles.bubble, { backgroundColor: GREEN, width: bw, height: px(92) }]}>
            <Text numberOfLines={1} style={styles.bubbleS}>Alış</Text>
            <Text numberOfLines={1} style={styles.bubbleT}>2 dəq</Text>
          </View>
          <View style={[styles.tail, { borderTopColor: GREEN }]} />
          <View style={{ marginTop: px(3) }}>
            <Dot color={GREEN} />
          </View>
        </View>
      </Marker>
      )}
      {line.length > 1 && (
      <Marker coordinate={line[line.length - 1]} anchor={{ x: 0.5, y: px(124) / eh }} tracksViewChanges={false}>
        <View style={{ width: ew, height: eh, alignItems: 'center' }}>
          <View style={[styles.bubble, { backgroundColor: DARK, width: ew, height: px(92) }]}>
            <Text numberOfLines={1} style={styles.bubbleS}>Çatma</Text>
            <Text numberOfLines={1} style={styles.bubbleT}>{arrive}</Text>
          </View>
          <View style={[styles.tail, { borderTopColor: DARK }]} />
          <View style={{ marginTop: px(3) }}>
            <Dot color={DARK} />
          </View>
        </View>
      </Marker>
      )}
    </MapView>
  );
}

export const YollaRideMap = memo(Map);

/** Xəritədəki "Alış / Çatma" nişanı (balon + dayaq + nöqtə). Anchor: { x: 0.5, y: PIN_ANCHOR_Y }. */
export const PIN_H = px(146);
export const PIN_ANCHOR_Y = px(124) / PIN_H;
export function RoutePin({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <View style={{ width: px(134), height: PIN_H, alignItems: 'center' }}>
      <View style={[styles.bubble, { backgroundColor: color, width: px(134), height: px(92) }]}>
        <Text numberOfLines={1} style={styles.bubbleS}>{label}</Text>
        <Text numberOfLines={1} style={styles.bubbleT}>{value}</Text>
      </View>
      <View style={[styles.tail, { borderTopColor: color }]} />
      <View style={{ marginTop: px(3) }}>
        <Dot color={color} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: { borderRadius: px(12), paddingHorizontal: px(16), justifyContent: 'center', alignItems: 'flex-start' },
  bubbleS: { fontSize: px(24), lineHeight: px(28), color: '#fff', alignSelf: 'flex-start' },
  bubbleT: { fontSize: px(36), lineHeight: px(42), fontWeight: '700', color: '#fff', alignSelf: 'flex-start' },
  tail: { width: 0, height: 0, borderLeftWidth: px(9), borderRightWidth: px(9), borderTopWidth: px(12), borderLeftColor: 'transparent', borderRightColor: 'transparent' },
  dotOuter: { width: px(38), height: px(38), borderRadius: px(19), backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  dotMid: { width: px(28), height: px(28), borderRadius: px(14), alignItems: 'center', justifyContent: 'center' },
  dotCore: { width: px(10), height: px(10), borderRadius: px(5), backgroundColor: '#fff' },
  carHalo: { width: px(32), height: px(60), borderRadius: px(14), backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderTopWidth: px(2), borderTopColor: '#E03A3A' },
  carBody: { width: px(22), height: px(50), borderRadius: px(10) },
});
