import { useEffect, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT, Region } from 'react-native-maps';
import { BottomSheet } from '../../src/components/BottomSheet';
import { CarTop } from '../../src/components/CarTop';
import { ServiceCard } from '../../src/components/ServiceCard';
import { recentPlaces, services } from '../../src/data/mock';
import { colors, px } from '../../src/theme';

const FALLBACK: Region = { latitude: 39.2089, longitude: 45.4122, latitudeDelta: 0.008, longitudeDelta: 0.008 };

const cars = [
  { id: 'c1', dx: 0.0026, dy: 0.0021, rot: 40 },
  { id: 'c2', dx: -0.0021, dy: -0.0002, rot: 270 },
  { id: 'c3', dx: -0.0042, dy: -0.0043, rot: 300 },
  { id: 'c4', dx: -0.0032, dy: -0.0036, rot: 330 },
  { id: 'c5', dx: -0.0008, dy: 0.0036, rot: 200 },
  { id: 'c6', dx: -0.0046, dy: 0.0014, rot: 90 },
];

const promos = [
  { id: 'p1', title: '5 sürüşdə %22 endirim', sub: 'Detallara bax', icon: 'pricetag' as const },
  { id: 'p2', title: 'Dostunu dəvət et', sub: 'Hər ikinizə bonus', icon: 'gift' as const },
];

function SearchBar() {
  return (
    <Pressable style={styles.search}>
      <Ionicons name="search" size={px(34)} color={colors.ink} />
      <Text style={styles.searchText}>Hara?</Text>
      <View style={styles.later}>
        <Ionicons name="calendar-outline" size={px(30)} color={colors.ink} />
        <Text style={styles.laterText}>Sonra</Text>
      </View>
    </Pressable>
  );
}

export default function Home() {
  const [region, setRegion] = useState<Region>(FALLBACK);
  const [hidden, setHidden] = useState<string[]>([]);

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

  return (
    <View style={styles.root}>
      <MapView
        style={StyleSheet.absoluteFill}
        provider={PROVIDER_DEFAULT}
        region={region}
        showsUserLocation
        showsCompass={false}
        toolbarEnabled={false}
        showsMyLocationButton={false}
      >
        {cars.map((c) => (
          <Marker
            key={c.id}
            coordinate={{ latitude: region.latitude + c.dy, longitude: region.longitude + c.dx }}
            rotation={c.rot}
            anchor={{ x: 0.5, y: 0.5 }}
            tracksViewChanges={false}
            flat
          >
            <CarTop />
          </Marker>
        ))}
      </MapView>

      <BottomSheet peek={px(304)}>
        {(expanded) =>
          expanded ? (
            <View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                snapToInterval={px(694)}
                decelerationRate="fast"
                contentContainerStyle={{ paddingHorizontal: px(28), gap: px(14) }}
                style={{ marginTop: px(20) }}
              >
                {promos
                  .filter((p) => !hidden.includes(p.id))
                  .map((p) => (
                    <View key={p.id} style={styles.promo}>
                      <View style={styles.promoIcon}>
                        <Ionicons name={p.icon} size={px(38)} color="#fff" />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.promoTitle}>{p.title}</Text>
                        <Text style={styles.promoSub}>{p.sub}</Text>
                      </View>
                      <Pressable onPress={() => setHidden((h) => [...h, p.id])} hitSlop={14} style={styles.promoClose}>
                        <Ionicons name="close" size={px(36)} color={colors.muted} />
                      </Pressable>
                    </View>
                  ))}
              </ScrollView>

              <Text style={styles.h1}>Gəl səni yola salaq.</Text>

              <View style={styles.grid}>
                <ServiceCard {...services[0]} />
                <ServiceCard {...services[1]} />
              </View>
              <View style={[styles.grid, { marginTop: px(14) }]}>
                <ServiceCard {...services[2]} />
                <ServiceCard {...services[3]} />
              </View>

              <View style={{ paddingHorizontal: px(28), marginTop: px(27) }}>
                <SearchBar />
                {recentPlaces.map((p) => (
                  <Pressable key={p.id} style={styles.place}>
                    <View style={styles.placeIcon}>
                      <Ionicons name={p.icon} size={px(38)} color={colors.muted} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.placeTitle}>{p.title}</Text>
                      {!!p.sub && <Text style={styles.placeSub}>{p.sub}</Text>}
                    </View>
                  </Pressable>
                ))}
              </View>
            </View>
          ) : (
            <View style={{ paddingHorizontal: px(28), marginTop: px(4) }}>
              <SearchBar />
            </View>
          )
        }
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.tile,
    borderRadius: px(20),
    paddingHorizontal: px(26),
    height: px(92),
  },
  searchText: { flex: 1, fontSize: px(30), fontWeight: '600', color: colors.ink, marginLeft: px(20) },
  later: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: px(10),
    backgroundColor: '#fff',
    paddingHorizontal: px(18),
    height: px(53),
    borderRadius: px(14),
    marginRight: -px(10),
  },
  laterText: { fontSize: px(23), color: colors.ink },
  promo: {
    width: px(680),
    height: px(157),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accentSoft,
    borderRadius: px(28),
    paddingHorizontal: px(20),
    gap: px(22),
  },
  promoIcon: {
    width: px(80),
    height: px(80),
    borderRadius: px(40),
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  promoTitle: { fontSize: px(25), fontWeight: '600', color: colors.ink },
  promoSub: { fontSize: px(23), color: colors.muted, marginTop: px(8) },
  promoClose: { position: 'absolute', top: px(22), right: px(26) },
  h1: { fontSize: px(37), fontWeight: '600', color: colors.ink, paddingHorizontal: px(28), marginTop: px(38), marginBottom: px(24) },
  grid: { flexDirection: 'row', gap: px(14), paddingHorizontal: px(28) },
  place: { flexDirection: 'row', alignItems: 'center', gap: px(20), height: px(107) },
  placeIcon: {
    width: px(80),
    height: px(80),
    borderRadius: px(16),
    backgroundColor: colors.tile,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeTitle: { fontSize: px(25), color: colors.ink },
  placeSub: { fontSize: px(23), color: colors.muted, marginTop: px(4) },
});
