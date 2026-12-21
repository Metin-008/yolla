import { useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Dimensions, Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { DatePopover, fmt, POP_W, Ymd } from '../../src/components/schedule/DatePopover';
import { Plain as Tap } from '../../src/components/ui/Plain';
import { services_filter, trips, Trip } from '../../src/data/mock';
import { px } from '../../src/theme';

const INK = '#1B1B1B';
const MUTED = '#666B6A';
const TILE = '#EEF0EF';
const LINE = '#E6E8E7';
const GREEN = '#2B865A';

function CarThumb() {
  return (
    <View style={styles.thumb}>
      <Image source={require('../../assets/rides/trip-car.png')} style={{ width: px(95), height: px(95) }} />
    </View>
  );
}

function TripText({ t, children }: { t: Trip; children?: React.ReactNode }) {
  return (
    <View style={{ flex: 1, paddingTop: px(7) }}>
      <Text style={styles.rowTitle}>{t.title}</Text>
      <Text style={styles.rowDate}>{t.date}</Text>
      {children}
    </View>
  );
}

function FeaturedTrip({ t }: { t: Trip }) {
  const router = useRouter();
  return (
    <Animated.View entering={FadeInDown.duration(320)} style={styles.featured}>
      <View style={styles.mapWrap}>
        <Image source={require('../../assets/map/activity-map.png')} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
        <View style={styles.chip}>
          <Text style={styles.chipText}>2 km • 10 dəqiqə</Text>
        </View>
      </View>
      <View style={styles.featRow}>
        <CarThumb />
        <TripText t={t}>
          <Tap onPress={() => router.push('/reorder')} scale={0.96} wrap={{ alignSelf: 'flex-start', marginTop: px(24) }} style={styles.again}>
            <Text style={styles.againText}>Təkrar sifariş</Text>
          </Tap>
        </TripText>
        <Text style={styles.price}>₼{t.price}</Text>
      </View>
    </Animated.View>
  );
}

type Field = 'from' | 'to';

function FilterSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<string[]>([]);
  const [dates, setDates] = useState<{ from: Ymd | null; to: Ymd | null }>({ from: null, to: null });
  const [active, setActive] = useState<Field | null>(null);
  const [anchor, setAnchor] = useState({ x: 0, w: 0, y: 0 });
  const refs = { from: useRef<any>(null), to: useRef<any>(null) };
  const win = Dimensions.get('window');
  const toggle = (s: string) => setSelected((c) => (c.includes(s) ? c.filter((x) => x !== s) : [...c, s]));

  const open = (f: Field) => {
    if (active === f) return setActive(null);
    refs[f].current?.measureInWindow((x: number, y: number, w: number) => {
      setAnchor({ x, w, y });
      setActive(f);
    });
  };
  const clear = () => {
    setSelected([]);
    setDates({ from: null, to: null });
    setActive(null);
  };
  const close = () => {
    setActive(null);
    onClose();
  };

  const popW = px(POP_W);
  const cx = anchor.x + anchor.w / 2;
  const left = Math.max(px(17), Math.min(cx - popW / 2, win.width - px(17) - popW));

  const input = (f: Field, placeholder: string) => {
    const v = dates[f];
    const on = active === f;
    return (
      <Pressable ref={refs[f] as any} onPress={() => open(f)} style={[styles.input, on && styles.inputOn]}>
        {v ? (
          <>
            <View style={{ flex: 1 }}>
              <Text style={styles.inLabel}>{placeholder}</Text>
              <Text style={styles.inValue}>{fmt(v)}</Text>
            </View>
            <Pressable
              hitSlop={12}
              onPress={() => {
                setDates((d) => ({ ...d, [f]: null }));
              }}
              style={styles.clearDot}
            >
              <Ionicons name="close" size={px(26)} color="#fff" />
            </Pressable>
          </>
        ) : (
          <Text style={styles.inPlaceholder}>{placeholder}</Text>
        )}
      </Pressable>
    );
  };

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={close} statusBarTranslucent>
      <View style={{ flex: 1 }}>
        <Animated.View entering={FadeIn.duration(220)} exiting={FadeOut.duration(180)} style={styles.backdrop}>
          <Pressable style={{ flex: 1 }} onPress={() => (active ? setActive(null) : close())} />
        </Animated.View>
        <Animated.View entering={SlideInDown.duration(300)} exiting={SlideOutDown.duration(220)} style={styles.sheet}>
          <Pressable onPress={() => setActive(null)} style={{ paddingHorizontal: px(40), paddingTop: px(36), paddingBottom: px(40) }}>
            <View style={styles.sheetHead}>
              <Text style={styles.sheetTitle}>Filtrlər</Text>
            </View>
            <Text style={[styles.sectionH, { marginTop: px(50) }]}>Xidmətlər</Text>
            <View style={styles.chips}>
              {services_filter.map((s) => {
                const on = selected.includes(s);
                return (
                  <Tap key={s} onPress={() => toggle(s)} scale={0.96} style={[styles.filterChip, on && styles.filterChipOn]}>
                    <Text style={[styles.filterChipText, on && { color: '#fff' }]}>{s}</Text>
                  </Tap>
                );
              })}
            </View>
            <Text style={[styles.sectionH, { marginTop: px(35) }]}>Xüsusi tarixlər</Text>
            <View style={{ flexDirection: 'row', gap: px(20) }}>
              {input('from', 'Başlanğıc tarixi')}
              {input('to', 'Bitmə tarixi')}
            </View>
          </Pressable>
          <View style={[styles.footer, { paddingBottom: insets.bottom + px(21) }]}>
            <Tap onPress={clear} scale={0.97} wrap={{ flex: 1 }} style={[styles.btn, { backgroundColor: TILE }]}>
              <Text style={styles.btnText}>Hamısını təmizlə</Text>
            </Tap>
            <Tap onPress={close} scale={0.97} wrap={{ flex: 1 }} style={[styles.btn, { backgroundColor: GREEN }]}>
              <Text style={[styles.btnText, { color: '#fff' }]}>Tətbiq et</Text>
            </Tap>
          </View>
          <Pressable onPress={close} hitSlop={10} style={styles.close}>
            <Ionicons name="close" size={px(30)} color="#3a3a3a" />
          </Pressable>
        </Animated.View>

        {active && (
          <DatePopover
            key={active}
            value={dates[active]}
            onSelect={(v) => setDates((d) => ({ ...d, [active]: v }))}
            left={left}
            bottom={win.height - anchor.y + px(0)}
            tailX={cx}
          />
        )}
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
          <Tap onPress={() => setFilters(true)} scale={0.92} style={styles.filterBtn}>
            <Ionicons name="options-outline" size={px(36)} color={INK} />
          </Tap>
        </View>
        <Text style={styles.h1}>Fəaliyyət</Text>
        {trips.map((g, gi) => (
          <View key={gi}>
            {g.section && <Text style={styles.section}>{g.section}</Text>}
            {g.items.map((t, i) =>
              t.featured ? (
                <FeaturedTrip key={t.id} t={t} />
              ) : (
                <Animated.View key={t.id} entering={FadeInDown.delay(60 + i * 50).duration(280)} style={styles.rowWrap}>
                  <View style={styles.row}>
                    <CarThumb />
                    <TripText t={t} />
                    <Text style={styles.price}>₼{t.price}</Text>
                  </View>
                  {i < g.items.length - 1 && <View style={styles.sep} />}
                </Animated.View>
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
  top: { alignItems: 'flex-end', paddingHorizontal: px(40), paddingTop: px(7) },
  filterBtn: { width: px(60), height: px(60), borderRadius: px(30), backgroundColor: '#EAECEB', alignItems: 'center', justifyContent: 'center' },
  h1: { fontSize: px(40), lineHeight: px(54), fontWeight: '600', color: INK, paddingHorizontal: px(41), marginTop: px(33), marginBottom: px(58) },
  section: { fontSize: px(36), lineHeight: px(48), fontWeight: '600', color: INK, paddingHorizontal: px(41), marginTop: px(16), marginBottom: px(11) },
  featured: {
    marginHorizontal: px(21),
    marginBottom: px(13),
    borderRadius: px(28),
    borderWidth: 1.5,
    borderColor: LINE,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  mapWrap: { height: px(235), backgroundColor: '#EDEEEE' },
  chip: { position: 'absolute', top: px(19), left: px(18), height: px(40), borderRadius: px(20), backgroundColor: '#fff', paddingHorizontal: px(13), alignItems: 'center', justifyContent: 'center' },
  chipText: { fontSize: px(21), fontWeight: '600', color: INK },
  featRow: { flexDirection: 'row', gap: px(20), paddingHorizontal: px(22), paddingTop: px(21), paddingBottom: px(21) },
  rowWrap: { paddingHorizontal: px(40) },
  row: { flexDirection: 'row', gap: px(20), paddingTop: px(28), paddingBottom: px(26) },
  thumb: { width: px(107), height: px(107), borderRadius: px(14), backgroundColor: TILE, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  rowTitle: { fontSize: px(25), lineHeight: px(30), color: INK },
  rowDate: { fontSize: px(23), lineHeight: px(28), color: MUTED, marginTop: px(11) },
  price: { fontSize: px(26), lineHeight: px(30), color: MUTED, marginTop: px(7), marginRight: px(1) },
  sep: { height: px(1.5), backgroundColor: LINE },
  again: { backgroundColor: TILE, borderRadius: px(30), paddingHorizontal: px(22), height: px(60), justifyContent: 'center' },
  againText: { fontSize: px(21), fontWeight: '600', color: INK },

  backdrop: { ...StyleSheet.absoluteFill as object, backgroundColor: 'rgba(0,0,0,0.28)' },
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#fff', borderTopLeftRadius: px(28), borderTopRightRadius: px(28) },
  sheetHead: { height: px(48), justifyContent: 'center' },
  sheetTitle: { fontSize: px(37), lineHeight: px(48), fontWeight: '600', color: INK },
  close: { position: 'absolute', right: px(23), top: px(23), width: px(48), height: px(48), borderRadius: px(24), backgroundColor: '#E6E8E7', alignItems: 'center', justifyContent: 'center' },
  sectionH: { fontSize: px(34), lineHeight: px(48), fontWeight: '600', color: INK, marginBottom: px(12) },
  chips: { flexDirection: 'row', flexWrap: 'wrap', columnGap: px(14), rowGap: px(14) },
  filterChip: { backgroundColor: TILE, borderRadius: px(12), paddingHorizontal: px(17), height: px(56), justifyContent: 'center' },
  filterChipOn: { backgroundColor: GREEN },
  filterChipText: { fontSize: px(24), color: INK },
  input: { flex: 1, backgroundColor: TILE, borderRadius: px(14), paddingHorizontal: px(27), height: px(93), flexDirection: 'row', alignItems: 'center', borderWidth: 3, borderColor: 'transparent' },
  inputOn: { borderColor: '#1F7A55', backgroundColor: '#F7F8F8' },
  inPlaceholder: { fontSize: px(25), color: '#737877', marginLeft: px(0) },
  inLabel: { fontSize: px(22), color: '#5E6362' },
  inValue: { fontSize: px(26), color: INK, marginTop: px(3) },
  clearDot: { width: px(40), height: px(40), borderRadius: px(20), backgroundColor: '#5E6362', alignItems: 'center', justifyContent: 'center' },
  footer: { flexDirection: 'row', gap: px(26), paddingHorizontal: px(40), paddingTop: px(27), borderTopWidth: 1, borderTopColor: '#F0F0F0' },
  btn: { height: px(80), borderRadius: px(40), alignItems: 'center', justifyContent: 'center' },
  btnText: { fontSize: px(26), fontWeight: '600', color: INK },
});
