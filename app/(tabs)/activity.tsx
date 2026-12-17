import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { services_filter, trips, Trip } from '../../src/data/mock';
import { colors, px } from '../../src/theme';

const route = [
  { latitude: 39.2103, longitude: 45.4048 },
  { latitude: 39.2062, longitude: 45.4051 },
  { latitude: 39.2059, longitude: 45.4101 },
  { latitude: 39.2072, longitude: 45.4132 },
];

function CarThumb() {
  return (
    <View style={styles.thumb}>
      <Ionicons name="car-sport" size={px(52)} color={colors.ink} />
    </View>
  );
}

function TripRow({ t }: { t: Trip }) {
  return (
    <View style={styles.row}>
      <CarThumb />
      <View style={{ flex: 1 }}>
        <Text style={styles.rowTitle}>{t.title}</Text>
        <Text style={styles.rowDate}>{t.date}</Text>
      </View>
      <Text style={styles.price}>₼{t.price}</Text>
    </View>
  );
}

function FeaturedTrip({ t }: { t: Trip }) {
  return (
    <View style={styles.featured}>
      <View style={styles.mapWrap}>
        <MapView
          style={StyleSheet.absoluteFill}
          scrollEnabled={false}
          zoomEnabled={false}
          rotateEnabled={false}
          pitchEnabled={false}
          toolbarEnabled={false}
          initialRegion={{ latitude: 39.2085, longitude: 45.409, latitudeDelta: 0.012, longitudeDelta: 0.014 }}
        >
          <Polyline coordinates={route} strokeColor="#0B544F" strokeWidth={4} />
          <Marker coordinate={route[0]} pinColor="green" />
          <Marker coordinate={route[route.length - 1]} pinColor="black" />
        </MapView>
        <View style={styles.chip}>
          <Text style={styles.chipText}>2 km • 10 dəqiqə</Text>
        </View>
      </View>
      <View style={[styles.row, { paddingHorizontal: px(22), alignItems: 'flex-start' }]}>
        <CarThumb />
        <View style={{ flex: 1 }}>
          <Text style={styles.rowTitle}>{t.title}</Text>
          <Text style={styles.rowDate}>{t.date}</Text>
          <Pressable style={styles.again}>
            <Text style={styles.againText}>Təkrar sifariş</Text>
          </Pressable>
        </View>
        <Text style={styles.price}>₼{t.price}</Text>
      </View>
    </View>
  );
}

function FilterSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (s: string) => setSelected((c) => (c.includes(s) ? c.filter((x) => x !== s) : [...c, s]));
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={styles.sheet}>
        <View style={styles.sheetHead}>
          <Text style={styles.sheetTitle}>Filtrlər</Text>
          <Pressable onPress={onClose} style={styles.close}>
            <Ionicons name="close" size={px(32)} color={colors.ink} />
          </Pressable>
        </View>
        <Text style={styles.sectionH}>Xidmətlər</Text>
        <View style={styles.chips}>
          {services_filter.map((s) => {
            const on = selected.includes(s);
            return (
              <Pressable key={s} onPress={() => toggle(s)} style={[styles.filterChip, on && styles.filterChipOn]}>
                <Text style={[styles.filterChipText, on && { color: '#fff' }]}>{s}</Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={[styles.sectionH, { marginTop: 28 }]}>Xüsusi tarixlər</Text>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <TextInput style={styles.input} placeholder="Başlanğıc tarixi" placeholderTextColor={colors.muted} />
          <TextInput style={styles.input} placeholder="Bitmə tarixi" placeholderTextColor={colors.muted} />
        </View>
        <View style={styles.actions}>
          <Pressable style={[styles.btn, { backgroundColor: colors.tile }]} onPress={() => setSelected([])}>
            <Text style={styles.btnText}>Hamısını təmizlə</Text>
          </Pressable>
          <Pressable style={[styles.btn, { backgroundColor: colors.primary }]} onPress={onClose}>
            <Text style={[styles.btnText, { color: '#fff' }]}>Tətbiq et</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

export default function Activity() {
  const [filters, setFilters] = useState(false);
  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: px(220) }} showsVerticalScrollIndicator={false}>
        <View style={styles.top}>
          <Pressable style={styles.filterBtn} onPress={() => setFilters(true)}>
            <Ionicons name="options-outline" size={px(34)} color={colors.ink} />
          </Pressable>
        </View>
        <Text style={styles.h1}>Fəaliyyət</Text>
        {trips.map((g, gi) => (
          <View key={gi}>
            {g.section && <Text style={styles.section}>{g.section}</Text>}
            {g.items.map((t) =>
              t.featured ? (
                <FeaturedTrip key={t.id} t={t} />
              ) : (
                <View key={t.id} style={styles.rowWrap}>
                  <TripRow t={t} />
                  <View style={styles.sep} />
                </View>
              ),
            )}
          </View>
        ))}
      </ScrollView>
      <FilterSheet visible={filters} onClose={() => setFilters(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  top: { alignItems: 'flex-end', paddingHorizontal: px(40), paddingTop: px(17) },
  filterBtn: { width: px(60), height: px(60), borderRadius: px(30), backgroundColor: colors.tile, alignItems: 'center', justifyContent: 'center' },
  h1: { fontSize: px(40), fontWeight: '600', color: colors.ink, paddingHorizontal: px(41), marginTop: px(24), marginBottom: px(46) },
  section: { fontSize: px(30), fontWeight: '600', color: colors.ink, paddingHorizontal: px(41), marginTop: px(40), marginBottom: px(14) },
  featured: {
    marginHorizontal: px(22),
    borderRadius: px(28),
    borderWidth: 1.5,
    borderColor: colors.line,
    overflow: 'hidden',
    marginBottom: px(20),
    backgroundColor: '#fff',
  },
  mapWrap: { height: px(235) },
  chip: { position: 'absolute', top: px(22), left: px(18), backgroundColor: '#fff', borderRadius: px(20), paddingHorizontal: px(14), paddingVertical: px(6) },
  chipText: { fontSize: px(20), fontWeight: '500', color: colors.ink },
  rowWrap: { paddingHorizontal: px(40) },
  row: { flexDirection: 'row', alignItems: 'center', gap: px(20), paddingVertical: px(26) },
  thumb: { width: px(107), height: px(107), borderRadius: px(14), backgroundColor: colors.tile, alignItems: 'center', justifyContent: 'center' },
  rowTitle: { fontSize: px(25), color: colors.ink },
  rowDate: { fontSize: px(23), color: colors.muted, marginTop: px(6) },
  price: { fontSize: px(24), color: colors.muted, alignSelf: 'flex-start', marginTop: px(2) },
  sep: { height: StyleSheet.hairlineWidth, backgroundColor: colors.line },
  again: { alignSelf: 'flex-start', backgroundColor: colors.tile, borderRadius: px(30), paddingHorizontal: px(22), height: px(60), justifyContent: 'center', marginTop: px(22) },
  againText: { fontSize: px(21), fontWeight: '600', color: colors.ink },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: px(28), borderTopRightRadius: px(28), padding: px(40), paddingBottom: px(60) },
  sheetHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: px(36) },
  sheetTitle: { fontSize: px(37), fontWeight: '600', color: colors.ink },
  close: { width: px(48), height: px(48), borderRadius: px(24), backgroundColor: '#E7E8E8', alignItems: 'center', justifyContent: 'center' },
  sectionH: { fontSize: px(30), fontWeight: '600', color: colors.ink, marginBottom: px(20) },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: px(14) },
  filterChip: { backgroundColor: colors.tile, borderRadius: px(10), paddingHorizontal: px(17), height: px(56), justifyContent: 'center' },
  filterChipOn: { backgroundColor: colors.primary },
  filterChipText: { fontSize: px(22), color: colors.ink },
  input: { flex: 1, backgroundColor: colors.tile, borderRadius: px(14), paddingHorizontal: px(26), height: px(93), fontSize: px(24), color: colors.ink },
  actions: { flexDirection: 'row', gap: px(26), marginTop: px(40) },
  btn: { flex: 1, height: px(80), borderRadius: px(40), alignItems: 'center', justifyContent: 'center' },
  btnText: { fontSize: px(23), fontWeight: '600', color: colors.ink },
});
