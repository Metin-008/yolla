import { useEffect, useRef, useState } from 'react';
import { DEFAULT_ROUTE, setRoute } from '../../src/data/routeState';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation, useRouter } from 'expo-router';
import * as Location from 'expo-location';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CarIcon } from '../../src/components/map/YollaRideMap';
import { trackHeading } from '../../src/data/mapHeading';
import { RoadCars } from '../../src/components/map/RoadCars';
import { setMapCenter } from '../../src/data/mapState';
import MapView, { Marker, PROVIDER_DEFAULT, Region } from 'react-native-maps';
import { RouteSearch } from '../../src/components/map/RouteSearch';
import { BottomSheet, SheetHandle } from '../../src/components/sheets/BottomSheet';
import { Plain } from '../../src/components/ui/Plain';
import { px } from '../../src/theme';

const INK = '#1B1B1B';
const MUTED = '#5E6362';
const TILE = '#EEF0EF';
const INDIGO = '#5966F2';

const promos = [
  { id: 'p1', title: '5 sürüşdə %22 endirim', sub: 'Detallara bax' },
  { id: 'p2', title: 'Dostunu dəvət et', sub: 'Hər ikinizə bonus' },
];

const services = [
  { id: 'ride', title: 'Səyahətlər', sub: 'Yola çıxaq', img: require('../../assets/home/home-ride.png'), w: 172, h: 88, x: 83, y: 2, badge: true },
  { id: 'plan', title: 'Planla', sub: 'Öncədən rezerv et', img: require('../../assets/home/home-plan.png'), w: 156, h: 88, x: 91, y: 2 },
  { id: 'food', title: 'Yemək', sub: 'Sürətli çatdırılma', img: require('../../assets/home/home-food.png'), w: 116, h: 86, x: 109, y: 7 },
  { id: 'send', title: 'Göndər', sub: 'Göndər və ya qəbul et', img: require('../../assets/home/home-send.png'), w: 110, h: 86, x: 115, y: 7 },
];

const places = [
  { id: '1', title: 'Azərbaycan', sub: '' },
  { id: '2', title: 'Park AVM', sub: 'mağaza 6, Naxçıvan' },
  { id: '3', title: 'Əliabad', sub: 'Azərbaycan' },
];

function Tile({ s, onPress }: { s: (typeof services)[number]; onPress: () => void }) {
  return (
    <Plain onPress={onPress} style={styles.tile}>
      <Image source={s.img} style={{ position: 'absolute', left: px(s.x), top: px(s.y), width: px(s.w), height: px(s.h) }} />
      <Text style={styles.tileT}>{s.title}</Text>
      <Text style={styles.tileS}>{s.sub}</Text>
      {s.badge && (
        <View style={styles.badge}>
          <MaterialCommunityIcons name="tag" size={px(22)} color="#fff" />
        </View>
      )}
    </Plain>
  );
}

const FALLBACK: Region = { latitude: 39.2089, longitude: 45.4122, latitudeDelta: 0.0075, longitudeDelta: 0.0075 };

export default function Home() {
  const router = useRouter();
  const sheet = useRef<SheetHandle>(null);
  const mapRef = useRef<any>(null);
  const openSearch = () => {
    // panel yuxarı qalxır, eyni görünüşlə axtarış ekranı davam edir (ayrı səhifə sürüşmür)
    sheet.current?.expand();
    setSearching(true);
  };
  const [searching, setSearching] = useState(false);
  const nav = useNavigation();
  useEffect(() => {
    nav.setOptions({ tabBarStyle: { display: searching ? 'none' : 'flex' } });
  }, [searching]);
  const [hidden, setHidden] = useState<string[]>([]);
  const [region, setRegion] = useState<Region>(FALLBACK);
  useEffect(() => setMapCenter(region), [region]);
  const list = promos.filter((p) => !hidden.includes(p.id));

  // maşınlar xəritədə yavaş-yavaş hərəkət edir

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') return;
        const p = await Location.getCurrentPositionAsync({});
        setRegion({ ...FALLBACK, latitude: p.coords.latitude, longitude: p.coords.longitude });
      } catch {}
    })();
  }, []);

  const search = (
    <Plain onPress={openSearch} style={styles.search}>
      <Ionicons name="search" size={px(38)} color={INK} style={{ marginLeft: px(1) }} />
      <Text style={styles.searchT}>Hara?</Text>
      <Plain onPress={() => router.push('/schedule')} style={styles.later}>
        <MaterialCommunityIcons name="calendar-clock" size={px(34)} color={INK} />
        <Text style={styles.laterT}>Sonra</Text>
      </Plain>
    </Plain>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#E9ECEB' }}>
      <MapView
        ref={mapRef}
        onRegionChangeComplete={() => trackHeading(mapRef)}
        style={StyleSheet.absoluteFill}
        provider={PROVIDER_DEFAULT}
        region={region}
        showsUserLocation
        showsCompass={false}
        toolbarEnabled={false}
        showsMyLocationButton={false}
      >
        {!searching && (
          <RoadCars
            seed="home"
            win={{ lat: region.latitude, lon: region.longitude, dLat: region.latitudeDelta * 1.3, dLon: region.longitudeDelta * 1.3 }}
            count={7}
            icon={<CarIcon ride="basic" />}
          />
        )}
      </MapView>

      <BottomSheet
        sheetRef={sheet}
        startFull
        peek={px(304)}
        middle={335 / 1600}
        collapsed={<View style={{ marginTop: -px(27) }}>{search}</View>}
        overlay={
          searching ? (
            <RouteSearch
              onClose={() => {
                setSearching(false);
                sheet.current?.restore();
              }}
            />
          ) : null
        }
      >
            <View style={{ paddingTop: px(14) }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={px(696)}
          decelerationRate="fast"
          contentContainerStyle={{ paddingHorizontal: px(27), gap: px(14) }}
        >
          {list.map((p) => (
            <Plain key={p.id} onPress={() => router.push({ pathname: '/promo-detail', params: { id: 'p1' } })} style={styles.promo}>
              <View style={styles.promoIcon}>
                <MaterialCommunityIcons name="tag" size={px(44)} color="#fff" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.promoT}>{p.title}</Text>
                <Text style={styles.promoS}>{p.sub}</Text>
              </View>
              <Pressable onPress={() => setHidden((h) => [...h, p.id])} hitSlop={14} style={styles.promoX}>
                <Ionicons name="close" size={px(36)} color="#6B7280" />
              </Pressable>
            </Plain>
          ))}
        </ScrollView>

        <Text style={styles.h1}>Səyahətiniz buradan başlayır.</Text>

        <View style={styles.grid}>
          <Tile s={services[0]} onPress={() => router.push('/route')} />
          <Tile s={services[1]} onPress={() => router.push('/schedule')} />
        </View>
        <View style={[styles.grid, { marginTop: px(14) }]}>
          <Tile s={services[2]} onPress={() => {}} />
          <Tile s={services[3]} onPress={() => {}} />
        </View>

        {search}

        <View style={{ marginTop: px(27) }}>
          {places.map((p) => (
            <Plain key={p.id} onPress={() => {
                setRoute([DEFAULT_ROUTE[0], p.title]);
                router.push('/reorder');
              }}
              style={styles.place}>
              <View style={styles.placeIcon}>
                <MaterialCommunityIcons name="clock-time-four-outline" size={px(46)} color="#4A4F4E" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.placeT}>{p.title}</Text>
                {!!p.sub && <Text style={styles.placeS}>{p.sub}</Text>}
              </View>
            </Plain>
          ))}
        </View>
            </View>
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  promo: { width: px(682), height: px(157), flexDirection: 'row', alignItems: 'center', backgroundColor: '#EBF1FD', borderRadius: px(28), paddingLeft: px(21), gap: px(21) },
  promoIcon: { width: px(80), height: px(80), borderRadius: px(40), backgroundColor: INDIGO, alignItems: 'center', justifyContent: 'center' },
  promoT: { fontSize: px(28), lineHeight: px(36), fontWeight: '600', color: INK },
  promoS: { fontSize: px(25), lineHeight: px(32), color: MUTED, marginTop: px(7) },
  promoX: { position: 'absolute', top: px(22), right: px(25) },
  h1: { fontSize: px(40), lineHeight: px(52), fontWeight: '600', color: INK, paddingHorizontal: px(27), marginTop: px(36), marginBottom: px(35) },
  grid: { flexDirection: 'row', gap: px(14), paddingHorizontal: px(27) },
  tile: { flex: 1, height: px(186), borderRadius: px(18), backgroundColor: TILE },
  tileT: { position: 'absolute', left: 0, right: 0, top: px(105), textAlign: 'center', fontSize: px(27), lineHeight: px(34), color: INK },
  tileS: { position: 'absolute', left: 0, right: 0, top: px(144), textAlign: 'center', fontSize: px(22), lineHeight: px(28), color: MUTED },
  badge: { position: 'absolute', left: -px(7), top: -px(9), width: px(34), height: px(28), borderRadius: px(8), backgroundColor: INDIGO, alignItems: 'center', justifyContent: 'center' },
  search: { flexDirection: 'row', alignItems: 'center', marginHorizontal: px(27), marginTop: px(27), height: px(94), borderRadius: px(20), backgroundColor: TILE, paddingLeft: px(29), paddingRight: px(20) },
  searchT: { flex: 1, fontSize: px(35), fontWeight: '600', color: INK, marginLeft: px(23) },
  later: { flexDirection: 'row', alignItems: 'center', gap: px(10), height: px(54), borderRadius: px(14), backgroundColor: '#fff', paddingHorizontal: px(18) },
  laterT: { fontSize: px(24), color: INK },
  place: { flexDirection: 'row', alignItems: 'center', height: px(107), paddingHorizontal: px(27) },
  placeIcon: { width: px(81), height: px(81), borderRadius: px(16), backgroundColor: TILE, alignItems: 'center', justifyContent: 'center', marginRight: px(20) },
  placeT: { fontSize: px(29), lineHeight: px(36), color: INK },
  placeS: { fontSize: px(26), lineHeight: px(32), color: MUTED, marginTop: px(5) },
});
