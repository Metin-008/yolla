import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';
import { ActivityIndicator, Animated, Easing, Image, Keyboard, KeyboardAvoidingView, LayoutAnimation, PanResponder, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Plain as Tap } from '../ui/Plain';
import { RoutePlace, routeRecents, routeStartSuggestions, START_ADDRESS } from '../../data/route';
import { matches, searchPlaces, SEARCH_ORIGIN } from '../../data/placeSearch';
import { rememberPlace, setRoute } from '../../data/routeState';
import { px } from '../../theme';

const INK = '#1B1B1B';
const GREEN = '#2B865A';
const DARK = '#0F2D1E';
const LINE_C = '#1D4D35';
const MUTED = '#6B706F';
const SEP = '#E9EBEA';
const ICON = '#555';
const ROW = 80;

export function RouteSearch({ onClose, initial, focusIndex = 1, onDone }: { onClose: () => void; initial?: string[]; focusIndex?: number | null; onDone?: () => void }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [stops, setStops] = useState<string[]>(initial ?? [START_ADDRESS, '']);
  const [focus, setFocus] = useState<number | null>(focusIndex);
  const [query, setQuery] = useState('');
  const n = stops.length;
  const inputs = useRef<any[]>([]);
  // klaviatura panel qalxıb bitəndən sonra açılır (qalxma zamanı donma olmasın)
  useEffect(() => {
    const t = setTimeout(() => focusIndex !== null && inputs.current[focusIndex]?.focus(), 480);
    return () => clearTimeout(t);
  }, []);
  const last = n - 1;

  const placeholder = (i: number) => (i === 0 ? 'Minmə məkanı' : i === last ? 'Çatma məkanı' : 'Dayanacaq əlavə et');

  const setStop = (i: number, v: string) => setStops((s) => s.map((x, k) => (k === i ? v : x)));
  const addStop = () => {
    if (n >= 4) return;
    LayoutAnimation.configureNext(LayoutAnimation.create(220, 'easeInEaseOut', 'opacity'));
    setStops((s) => [...s.slice(0, -1), '', s[s.length - 1]]);
    // yeni dayanacaq sahəsi dərhal fokuslanır, yazmağa hazır olur
    const idx = n - 1;
    setQuery('');
    setFocus(idx);
    setTimeout(() => inputs.current[idx]?.focus(), 80);
  };
  const removeStop = (i: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.create(200, 'easeInEaseOut', 'opacity'));
    setFocus(null);
    setStops((s) => s.filter((_, k) => k !== i));
  };
  // 6 nöqtəli tutacağı basılı tutub sürüşdürəndə dayanacaqlar yerini dəyişir
  const ROWPX = px(ROW);
  const shift = useRef([0, 1, 2, 3].map(() => new Animated.Value(0))).current;
  const dragY = useRef(new Animated.Value(0)).current;
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const over = useRef(0);
  const stopsRef = useRef(stops);
  stopsRef.current = stops;
  const finishing = useRef(false);
  const started = useRef(false);
  const lastDy = useRef(0);
  const focusRef = useRef(focus);
  focusRef.current = focus;
  const [settle, setSettle] = useState(0);
  // yeni sıra ekrana çıxandan SONRA animasiya dəyərləri sıfırlanır (buraxanda sıçrayış/donma olmasın)
  useLayoutEffect(() => {
    if (settle === 0) return;
    dragY.setValue(0);
    shift.forEach((v) => v.setValue(0));
    finishing.current = false;
  }, [settle]);
  const drag = useMemo(
    () =>
      Array.from({ length: n }, (_, i) => {
        const finish = () => {
          // sadəcə toxunuş (sürüşmə olmayıb): heç nə seçili qalmır
          if (!started.current) return;
          if (finishing.current) return;
          finishing.current = true;
          started.current = false;
          const t = over.current;
          let done = false;
          const commit = () => {
            if (done) return;
            done = true;
            if (t !== i) {
              const arr = [...stopsRef.current];
              const [m] = arr.splice(i, 1);
              arr.splice(t, 0, m);
              setStops(arr);
            }
            setDragIdx(null);
            setSettle((c) => c + 1);
          };
          if (t === i && Math.abs(lastDy.current) < 2) return commit();
          Animated.timing(dragY, { toValue: (t - i) * ROWPX, duration: 140, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start(commit);
          setTimeout(commit, 320); // animasiya bitməsə də kart seçili qalmasın
        };
        return PanResponder.create({
          onStartShouldSetPanResponder: () => true,
          onPanResponderTerminationRequest: () => false,
          onPanResponderGrant: () => {
            finishing.current = false;
            started.current = false;
            lastDy.current = 0;
            over.current = i;
            dragY.setValue(0);
          },
          onPanResponderMove: (_, g) => {
            const dy = Math.max(-i * ROWPX, Math.min((n - 1 - i) * ROWPX, g.dy));
            lastDy.current = dy;
            if (!started.current) {
              if (Math.abs(g.dy) < 4) return;
              started.current = true;
              inputs.current.forEach((x) => x?.blur?.());
              Keyboard.dismiss();
              setFocus(null);
              setQuery('');
              setDragIdx(i);
            }
            dragY.setValue(dy);
            const t = Math.max(0, Math.min(n - 1, Math.round(i + dy / ROWPX)));
            if (t === over.current) return;
            over.current = t;
            for (let k = 0; k < n; k++) {
              if (k === i) continue;
              const to = i < k && k <= t ? -ROWPX : t <= k && k < i ? ROWPX : 0;
              Animated.timing(shift[k], { toValue: to, duration: 160, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
            }
          },
          onPanResponderRelease: finish,
          onPanResponderTerminate: finish,
        });
      }),
    [n],
  );

  // yuxarı-aşağı ox: minmə və çatma məkanları yerini dəyişir (yenidən basanda geri qayıdır)
  const swap = () => {
    Keyboard.dismiss();
    setQuery('');
    setFocus(null);
    setStops((s) => [s[1], s[0]]);
  };

  // yer seçiləndə: bütün xanalar (minmə, dayanacaqlar, çatma) dolmayıbsa xəritəyə keçmir, növbəti boş xanaya keçir
  const pick = (title: string, place?: RoutePlace) => {
    if (focus === null) return;
    if (place?.lat != null && place.lon != null) rememberPlace(title, { latitude: place.lat, longitude: place.lon });
    const next = stops.map((x, k) => (k === focus ? title : x));
    setStop(focus, title);
    const empty = next.findIndex((x) => !x.trim());
    if (empty === -1) {
      setRoute(next);
      if (onDone) onDone();
      else router.push('/reorder');
      return;
    }
    setQuery('');
    setFocus(empty);
    setTimeout(() => inputs.current[empty]?.focus(), 60);
  };

  const q = focus !== null ? query.trim() : '';
  const filter = (l: RoutePlace[]) => (q ? l.filter((p) => matches(p, q)) : l);
  const showStart = focus === 0;
  const local = showStart ? filter(routeStartSuggestions) : filter(routeRecents);

  // istifadəçinin məkanı (icazə verilməyibsə Naxçıvan mərkəzi)
  const origin = useRef(SEARCH_ORIGIN);
  useEffect(() => {
    Location.getLastKnownPositionAsync()
      .then((p) => p && (origin.current = { lat: p.coords.latitude, lon: p.coords.longitude }))
      .catch(() => {});
  }, []);

  // yazdıqca bütün yerlər üzrə canlı axtarış (350 ms gözləyir, köhnə sorğunu ləğv edir)
  const [live, setLive] = useState<RoutePlace[]>([]);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (q.length < 2) {
      setLive([]);
      setBusy(false);
      return;
    }
    setBusy(true);
    const ctl = new AbortController();
    const t = setTimeout(() => {
      searchPlaces(q, origin.current, ctl.signal)
        .then((r) => {
          setLive(r);
          setBusy(false);
        })
        .catch((e) => {
          if (e?.name !== 'AbortError') setBusy(false);
        });
    }, 350);
    return () => {
      clearTimeout(t);
      ctl.abort();
    };
  }, [q]);
  const seenT = new Set(local.map((p) => p.title));
  const list = q ? [...local, ...live.filter((p) => !seenT.has(p.title))] : local;

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* başlıq */}
      <View style={{ paddingTop: insets.top }}>
        <View style={styles.header}>
          <Tap onPress={() => onClose()} hitSlop={16} style={styles.back}>
            <Ionicons name="close" size={px(46)} color={INK} />
          </Tap>
          <Text style={styles.title}>Marşrut</Text>
        </View>
      </View>

      {/* marşrut kartı */}
      <View style={{ height: px(ROW * n), marginTop: px(14) }}>
        <View style={styles.frame}>
          {/* birləşdirici xətt */}
          <View style={{ position: 'absolute', left: px(44) - px(1.5), top: px(40), height: px(ROW * (n - 1)), width: px(3), backgroundColor: LINE_C }} />
          {stops.map((v, i) => {
            const isLast = i === last;
            const focused = focus === i;
            const showPin = focused || (focus === null && v === '');
            const multi = n > 2;
            return (
              <View key={i} style={[styles.row, dragIdx === i && { zIndex: 20, elevation: 8 }]}>
                {/* nöqtələr və xətt yerində qalır, yalnız yazı sahəsi və tutacaq hərəkət edir */}
                <View style={styles.dotBox}>
                  {i === 0 ? (
                    <View style={[styles.dot, { backgroundColor: GREEN }]}>
                      <View style={styles.dotCore} />
                    </View>
                  ) : isLast ? (
                    <View style={[styles.dot, { backgroundColor: DARK }]}>
                      <View style={styles.dotCore} />
                    </View>
                  ) : (
                    <View style={styles.dotSmall} />
                  )}
                </View>
                <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ translateY: dragIdx === i ? dragY : shift[i] }, { scale: dragIdx === i ? 1.025 : 1 }] }]}>
                {dragIdx === i && <View pointerEvents="none" style={styles.dragCard} />}
                <View style={styles.fieldWrap}>
                  <View style={[styles.fieldInner, i < last && { borderBottomWidth: px(1.5), borderBottomColor: SEP }, { marginRight: multi ? (focused ? px(292) : px(73)) : px(19) }]}>
                    <TextInput
                      key={`in-${settle}`}
                      style={styles.input}
                      value={focused ? query : v}
                      onChangeText={(t) => {
                        setQuery(t);
                        // yazı tam silinəndə xana həqiqətən boşalır (başqa yerə keçsəniz köhnə yazı geri qayıtmır)
                        if (t === '') setStop(i, '');
                      }}
                      placeholder={placeholder(i)}
                      placeholderTextColor="#8A8D8C"
                      selectionColor={GREEN}
                      cursorColor={GREEN}
                      ref={(r) => {
                        inputs.current[i] = r;
                      }}
                      onFocus={() => {
                        setFocus(i);
                        // dolu xanaya basanda yazı silinmir: olduğu kimi qalır və dəyişdirilə bilər
                        setQuery(stopsRef.current[i] ?? '');
                      }}
                      onBlur={() => setFocus((f) => (f === i ? null : f))}
                    />
                  </View>
                </View>
                {multi && focused && (
                  <>
                    <Tap
                      onPress={() => {
                        setQuery('');
                        setStop(i, '');
                        inputs.current[i]?.focus();
                      }}
                      hitSlop={10}
                      style={styles.clear}
                    >
                      <Ionicons name="close-circle" size={px(40)} color="#8E9392" />
                    </Tap>
                    <Image source={i === 0 ? require('../../../assets/map/route-pin-start.png') : require('../../../assets/map/route-pin-end.png')} style={[styles.pin, { left: px(510) }]} />
                  </>
                )}
                {multi && (
                  <View style={styles.handleHit} {...drag[i].panHandlers}>
                    <View style={[styles.handle, { position: 'relative', left: 0, top: 0 }]}>
                      {[0, 1, 2].map((r) => (
                        <View key={r} style={{ flexDirection: 'row', gap: px(9) }}>
                          <View style={styles.hd} />
                          <View style={styles.hd} />
                        </View>
                      ))}
                    </View>
                  </View>
                )}
                {!multi && showPin && (
                  <Image source={i === 0 ? require('../../../assets/map/route-pin-start.png') : require('../../../assets/map/route-pin-end.png')} style={styles.pin} />
                )}
                </Animated.View>
              </View>
            );
          })}
        </View>
        <View pointerEvents="none" style={styles.border} />

        {/* sağ düymələr */}
        {n < 4 && (
          <Tap onPress={addStop} hitSlop={10} style={[styles.side, { top: px(40 - 23) }]}>
            <Ionicons name="add" size={px(46)} color={INK} />
          </Tap>
        )}
        {n === 2 && (
          <Tap onPress={swap} hitSlop={10} style={[styles.side, { top: px(120 - 23) }]}>
            <Ionicons name="swap-vertical" size={px(42)} color={INK} />
          </Tap>
        )}
        {n > 2 &&
          stops.map((_, i) =>
            i === 0 ? null : (
              <Tap key={i} onPress={() => removeStop(i)} hitSlop={10} style={[styles.side, { top: px(ROW * i + 40 - 23) }]}>
                <Ionicons name="close" size={px(46)} color={INK} />
              </Tap>
            ),
          )}
      </View>

      {/* siyahı */}
      <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: px(40), paddingTop: px(6), paddingBottom: Math.max(insets.bottom, px(40)) }}>
        {showStart && !q && (
          <Tap onPress={() => pick(START_ADDRESS)} style={styles.cur}>
            <View style={styles.iconBox}>
              <Ionicons name="navigate-outline" size={px(44)} color="#1F7A55" />
            </View>
            <Text style={styles.curT}>Cari məkanını seç</Text>
          </Tap>
        )}
        {list.map((p, i) => {
          const two = !!p.sub;
          const isHome = p.title === 'Ev';
          return (
            <Tap key={p.id} onPress={() => pick(p.title === 'Ev' ? p.sub : p.title, p)} style={[styles.item, two ? styles.itemTwo : styles.itemOne]}>
              <View style={styles.iconBox}>
                <Ionicons name={isHome ? 'home-outline' : p.icon === 'bag' ? 'bag-handle-outline' : p.id.startsWith('live') ? 'location-outline' : 'time-outline'} size={px(isHome ? 42 : p.icon === 'bag' ? 38 : 40)} color={ICON} />
              </View>
              <View style={{ flex: 1, marginLeft: px(28) }}>
                <Text numberOfLines={1} style={styles.name}>{p.title}</Text>
                {two && <Text numberOfLines={1} style={styles.sub}>{p.sub}</Text>}
              </View>
              {!!p.dist && <Text style={styles.dist}>{p.dist}</Text>}
            </Tap>
          );
        })}
        {!!q && busy && list.length === 0 && <ActivityIndicator color={GREEN} style={{ marginTop: px(50) }} />}
        {!!q && !busy && list.length === 0 && <Text style={{ marginTop: px(50), textAlign: 'center', fontSize: px(28), color: MUTED }}>Nəticə tapılmadı</Text>}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: { height: px(80), justifyContent: 'center', alignItems: 'center' },
  back: { position: 'absolute', left: px(37), top: px(17), width: px(46), height: px(46), alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: px(32), fontWeight: '700', color: INK },
  frame: { position: 'absolute', left: px(17), top: 0, width: px(638), height: '100%', borderRadius: px(28) },
  border: { position: 'absolute', left: px(17), top: 0, width: px(638), height: '100%', borderRadius: px(28), borderWidth: px(4), borderColor: '#2E7B57' },
  row: { height: px(ROW), flexDirection: 'row', alignItems: 'center' },
  dotBox: { width: px(54), alignItems: 'center', marginLeft: px(17) },
  dot: { width: px(32), height: px(32), borderRadius: px(16), alignItems: 'center', justifyContent: 'center' },
  dotCore: { width: px(12), height: px(12), borderRadius: px(6), backgroundColor: '#fff' },
  dotSmall: { width: px(14), height: px(14), borderRadius: px(7), borderWidth: px(3), borderColor: LINE_C, backgroundColor: '#fff' },
  fieldWrap: { position: 'absolute', left: px(83), top: 0, bottom: 0, right: px(0) },
  fieldInner: { height: '100%', justifyContent: 'center' },
  input: { fontSize: px(30), color: INK, padding: 0, height: px(60) },
  handle: { position: 'absolute', left: px(599) - px(14), top: px(40) - px(17), width: px(28), height: px(34), justifyContent: 'space-between', alignItems: 'center' },
  handleHit: { position: 'absolute', left: px(604) - px(38), top: 0, width: px(76), height: px(ROW), alignItems: 'center', justifyContent: 'center' },
  dragCard: { position: 'absolute', left: px(76), right: px(8), top: px(4), bottom: px(4), backgroundColor: '#fff', borderRadius: px(18), shadowColor: '#000', shadowOpacity: 0.16, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 8 },
  clear: { position: 'absolute', left: px(466) - px(22), top: px(40) - px(22), width: px(44), height: px(44), alignItems: 'center', justifyContent: 'center' },
  hd: { width: px(8), height: px(8), borderRadius: px(4), backgroundColor: '#8E9392' },
  pin: { position: 'absolute', left: px(565), top: px(14), width: px(54), height: px(54), borderRadius: px(10) },
  side: { position: 'absolute', left: px(695) - px(23), width: px(46), height: px(46), alignItems: 'center', justifyContent: 'center' },
  cur: { flexDirection: 'row', alignItems: 'center', height: px(93), marginTop: px(2), borderBottomWidth: px(1.5), borderBottomColor: SEP },
  curT: { marginLeft: px(28), fontSize: px(30), fontWeight: '700', color: '#1F7A55' },
  iconBox: { width: px(40), alignItems: 'center' },
  item: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: px(1.5), borderBottomColor: SEP },
  itemOne: { height: px(98) },
  itemTwo: { height: px(121) },
  name: { fontSize: px(30), lineHeight: px(40), color: INK },
  sub: { fontSize: px(26), lineHeight: px(40), color: MUTED },
  dist: { fontSize: px(26), color: MUTED, marginLeft: px(12), marginRight: px(2) },
});
