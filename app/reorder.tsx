import { ComponentRef, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { Alert, Animated, Dimensions, Easing, Image, PanResponder, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Plain as Tap } from '../src/components/ui/Plain';
import { YollaRideMap } from '../src/components/map/YollaRideMap';
import { getRoute } from '../src/data/routeState';
import { YOLLA_ORDER, YollaFilter, YollaRide, ridesFor } from '../src/data/yollaRides';
import { useRoutePlan } from '../src/data/routing';
import { useProfile } from '../src/store';
import { px } from '../src/theme';

const INK = '#1B1B1B';
const GREEN = '#2B865A';
const INDIGO = '#5966F2';
const MUTED = '#6B706F';
const TILE = '#EEF0EF';

const H = Dimensions.get('window').height;
const EXP_TOP = px(198); // göstərici panelin (bannerin) yuxarı kənarı, açıq vəziyyət
const MID_TOP = px(525); // orta vəziyyət (standart)
const COL_TOP = H - px(557); // yığılmış vəziyyət
const OFF_MID = MID_TOP - EXP_TOP;
const OFF_COL = COL_TOP - EXP_TOP;
const POINTS = [0, OFF_MID, OFF_COL];
const BAR_H = px(245);
const LIST_H = H - BAR_H - px(374);
const COLLAPSE_SHIFT = px(82);

const pad2 = (n: number) => (n < 10 ? `0${n}` : `${n}`);

const Seats = ({ n }: { n: number }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: px(16) }}>
    <Ionicons name="person-outline" size={px(28)} color={MUTED} />
    <Text style={[styles.sub, { marginLeft: px(3) }]}>{n}</Text>
  </View>
);

function Chip({ label, icon, on, onPress }: { label: string; icon?: 'clock' | 'cash'; on: boolean; onPress: () => void }) {
  const ic = on ? INK : '#5D6160';
  return (
    <Tap onPress={onPress} style={[styles.chip, on && styles.chipOn]} wrap={{ marginRight: px(13) }}>
      {icon === 'clock' && <MaterialCommunityIcons name="clock" size={px(30)} color={ic} style={{ marginRight: px(10) }} />}
      {icon === 'cash' && <View style={{ width: px(26), height: px(26), borderRadius: px(13), borderWidth: px(2.5), borderColor: ic, alignItems: 'center', justifyContent: 'center', marginRight: px(12), marginLeft: px(2) }}>
          <MaterialCommunityIcons name="currency-usd" size={px(18)} color={ic} />
        </View>}
      <Text style={styles.chipT}>{label}</Text>
    </Tap>
  );
}

function RideRow({ r, on, nextOn, compact, onPress }: { r: YollaRide; on: boolean; nextOn: boolean; compact: boolean; onPress: () => void }) {
  return (
    <Tap onPress={onPress} style={[styles.row, on ? styles.rowOn : styles.rowOff]}>
      <View style={[styles.carBox, { bottom: on ? 0 : px(2) }]} pointerEvents="none">
        <Image source={r.car} style={{ width: px(160), height: px(90), marginLeft: px(4), marginRight: 'auto' }} />
      </View>
      <Text style={styles.name}>{r.name}</Text>
      <View style={styles.meta}>
        <Text style={styles.sub}>{r.min} dəq</Text>
        {r.seats ? <Seats n={r.seats} /> : null}
      </View>
      {(on || !compact) && <Text style={styles.sub}>{r.desc}</Text>}
      {r.tag && (
        <View style={[styles.tag, r.tag === 'main' ? styles.tagMain : styles.tagSoft]}>
          <Text style={[styles.tagT, r.tag === 'soft' && { color: '#1C7351' }]}>{r.tagText}</Text>
        </View>
      )}
      <View style={[styles.priceCol, { top: on ? px(27) : px(26) }]} pointerEvents="none">
        <Text style={styles.price}>₼{r.price}</Text>
        <Text style={styles.old}>₼{r.old}</Text>
      </View>
      {on && <View style={styles.selBorder} pointerEvents="none" />}
      {!on && !nextOn && <View style={styles.sep} />}
    </Tap>
  );
}

function Detail({ r, onClose }: { r: YollaRide; onClose: () => void }) {
  const rows: [string, string][] = [
    ['Qiymət', `₼${r.price}`],
    ['Endirim', '22%'],
    ['Oturacaq sayı', r.seats ? `${r.seats}` : '-'],
  ];
  return (
    <View style={{ flex: 1 }}>
      <View style={{ height: px(285) }}>
        {r.big ? (
          <Image source={r.big} style={{ position: 'absolute', left: px(7), top: px(7), width: px(722), height: px(240) }} />
        ) : (
          <>
            <View style={{ position: 'absolute', left: px(7), top: px(7), width: px(722), height: px(167), borderRadius: px(24), backgroundColor: TILE }} />
            <Image source={r.car} style={{ position: 'absolute', left: px(120), top: px(21), width: px(496), height: px(279) }} />
          </>
        )}
        <View style={styles.dHandle} />
        <Tap onPress={onClose} style={styles.dClose}>
          <Ionicons name="close" size={px(30)} color="#444A48" />
        </Tap>
      </View>
      <View style={styles.dTitleRow}>
        <Text style={styles.dTitle}>{r.name}</Text>
        {r.tag && (
          <View style={styles.dTag}>
            <Text style={styles.dTagT}>{r.tagText}</Text>
          </View>
        )}
      </View>
      <Text style={styles.dSub}>{r.long}</Text>
      <View style={styles.promo}>
        <View style={styles.plus}>
          <MaterialCommunityIcons name="plus-thick" size={px(26)} color="#fff" />
        </View>
        <View style={{ marginLeft: px(21) }}>
          <Text style={styles.promoT}>Yolla Plus ilə %10 pul qaytarışı qazanın</Text>
          <Text style={[styles.promoT, { fontWeight: '600' }]}>Pulsuz yoxla</Text>
        </View>
      </View>
      {r.notice && (
        <View style={styles.notice}>
          <MaterialCommunityIcons name="chevron-triple-up" size={px(38)} color="#9D9276" style={{ marginTop: px(1) }} />
          <Text style={styles.noticeT}>{r.notice}</Text>
        </View>
      )}
      <View style={{ marginTop: px(18), marginHorizontal: px(41) }}>
        {rows.map(([k, v]) => (
          <View key={k} style={styles.tRow}>
            <Text style={styles.tT}>{k}</Text>
            <View style={styles.leader} />
            <Text style={styles.tT}>{v}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.foot}>
        Faktiki avtomagistral rüsumları/əlavə ödənişlər təxmin edilənlərdən fərqli olarsa (şəhər üzrə), qiymət təxmini dəyişə bilər. Səyahət dəyişərsə, qiymət təqdim edilən tariflərə əsasən olacaq.
      </Text>
    </View>
  );
}

type Mode = 'full' | 'middle' | 'collapsed';

export default function Reorder() {
  const router = useRouter();
  const { profile } = useProfile();
  const pm = profile.payMethod;
  const card = profile.cards.find((c) => c.id === pm);
  const payLabel = pm === 'cash' ? 'Nağd' : pm === 'wallet' ? 'Mobil ödəniş' : card ? `•••• ${card.last4}` : 'Nağd';
  const payIcon: any = pm === 'cash' ? 'cash' : pm === 'wallet' ? 'wallet-outline' : 'credit-card-outline';
  const [route, setRouteState] = useState(() => getRoute());
  const multi = route.length > 2;
  const RIDES = useMemo(() => ridesFor(multi), [multi]);
  const [sel, setSel] = useState('basic');
  const [filter, setFilter] = useState<YollaFilter>('rec');
  const [mode, setMode] = useState<Mode>('middle');
  const [scrolled, setScrolled] = useState(false);
  const [detail, setDetail] = useState<string | null>(null);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const y = useRef(new Animated.Value(H)).current; // panelin yerdəyişməsi (0 tam açıq)
  const d = useRef(new Animated.Value(0)).current; // detal paneli
  const pos = useRef(OFF_MID);
  const start = useRef(OFF_MID);
  const modeRef = useRef<Mode>('middle');
  modeRef.current = mode;
  const scrollY = useRef(0);
  const cur = RIDES[sel];
  const ids = YOLLA_ORDER[filter];
  const compact = mode !== 'full';

  const seen = useRef(false);
  const skipReplay = useRef(false); // ödəniş səhifəsindən qayıdanda panel yenidən açılmasın
  useFocusEffect(
    useCallback(() => {
      setRouteState(getRoute());
      topY.setValue(0);
      // marşrutdan geri qayıdanda panel yenə aşağıdan yumşaq qalxıb yerinə oturur
      if (seen.current && !skipReplay.current) {
        y.setValue(H);
        Animated.timing(y, { toValue: OFF_MID, duration: 520, easing: Easing.bezier(0.22, 1, 0.36, 1), useNativeDriver: true }).start();
        setMode('middle');
      }
      skipReplay.current = false;
      seen.current = true;
    }, [y]),
  );

  // X: dərhal ana səhifəyə keçid
  const closing = useRef(false);
  const topY = useRef(new Animated.Value(0)).current;
  const closeOut = () => {
    if (closing.current) return;
    closing.current = true;
    // panel aşağı enir, yuxarıdakı çubuq eyni anda yuxarı qalxıb yox olur, dərhal ardınca ana səhifə
    y.stopAnimation();
    const ease = Easing.bezier(0.3, 0, 0.8, 0.5);
    Animated.parallel([
      Animated.timing(y, { toValue: H, duration: 200, easing: ease, useNativeDriver: true }),
      Animated.timing(topY, { toValue: 1, duration: 200, easing: ease, useNativeDriver: true }),
    ]).start(() => {
      router.navigate('/');
      setTimeout(() => (closing.current = false), 500);
    });
  };

  // açılış: panel aşağıdan yumşaq qalxıb öz yerinə (orta vəziyyət) oturur
  useEffect(() => {
    const t = Animated.timing(y, { toValue: OFF_MID, duration: 520, easing: Easing.bezier(0.22, 1, 0.36, 1), useNativeDriver: true });
    t.start();
    return () => t.stop();
  }, [y]);

  // panel yığılmağa yaxınlaşdıqca (barmaqla çəkərkən də) seçilən sıra ən üstə çıxır, siyahı başa qayıdır
  const [nearCol, setNearCol] = useState(false);
  const nearRef = useRef(false);
  useEffect(() => {
    const id = y.addListener(({ value }) => {
      pos.current = value;
      const nc = value > (OFF_MID + OFF_COL) / 2;
      if (nc !== nearRef.current) {
        nearRef.current = nc;
        setNearCol(nc);
      }
      if (value > 6 && scrollY.current > 0) {
        scrollRef.current?.scrollTo({ y: 0, animated: false });
        scrollY.current = 0;
      }
    });
    return () => y.removeListener(id);
  }, [y]);

  const plan = useRoutePlan(route);
  // çatma vaxtı: maşının gəlməsi (~2 dəq) + marşrutun real müddəti
  const arrive = useMemo(() => {
    const t = new Date(Date.now() + (2 + (plan ? plan.durMin : multi ? 12 : 6)) * 60000);
    return `${pad2(t.getHours())}:${pad2(t.getMinutes())}`;
  }, [multi, plan]);

  const snapTo = (to: number, vy = 0) => {
    const m: Mode = to === 0 ? 'full' : to === OFF_MID ? 'middle' : 'collapsed';
    setMode(m);
    if (m !== 'full') {
      scrollRef.current?.scrollTo({ y: 0, animated: false });
      scrollY.current = 0;
      setScrolled(false);
    }
    Animated.spring(y, { toValue: to, velocity: vy, useNativeDriver: true, stiffness: 380, damping: 34, mass: 0.9, overshootClamping: true }).start();
  };
  const nearest = (v: number) => POINTS.reduce((a, p) => (Math.abs(p - v) < Math.abs(a - v) ? p : a), POINTS[0]);

  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponderCapture: (_e, g) => {
        if (Math.abs(g.dy) < 3 || Math.abs(g.dy) < Math.abs(g.dx)) return false;
        if (modeRef.current !== 'full') return true;
        return scrollY.current <= 0 && g.dy > 3;
      },
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => {
        y.stopAnimation((v) => {
          pos.current = v;
        });
        start.current = pos.current;
      },
      onPanResponderMove: (_e, g) => y.setValue(Math.min(OFF_COL, Math.max(0, start.current + g.dy))),
      onPanResponderRelease: (_e, g) => {
        const from = nearest(start.current);
        let best = nearest(start.current + g.dy + g.vy * 260);
        // güclü sürtmə: bir pillə qalx/en
        if (Math.abs(g.vy) > 0.6 && best === from) {
          const i = POINTS.indexOf(from) + (g.vy < 0 ? -1 : 1);
          best = POINTS[Math.max(0, Math.min(POINTS.length - 1, i))];
        }
        snapTo(best, g.vy);
      },
      onPanResponderTerminate: () => snapTo(nearest(pos.current)),
    }),
  ).current;

  const openDetail = (id: string) => {
    setDetail(id);
    Animated.timing(d, { toValue: 1, duration: 320, easing: Easing.bezier(0.22, 1, 0.36, 1), useNativeDriver: true }).start();
  };
  // detal paneli: yuxarı qalxmır, yalnız aşağı çəkilib bağlanır (buraxanda yarıdan çox enibsə və ya sürətlidirsə bağlanır)
  const dragY = useRef(new Animated.Value(0)).current;
  const detailPan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponderCapture: (_e, g) => g.dy > 4 && Math.abs(g.dy) > Math.abs(g.dx),
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => dragY.stopAnimation(),
      onPanResponderMove: (_e, g) => dragY.setValue(Math.max(0, g.dy)),
      onPanResponderRelease: (_e, g) => {
        if (g.dy > px(220) || g.vy > 0.9) {
          Animated.timing(dragY, { toValue: H, duration: 200, easing: Easing.bezier(0.3, 0, 0.8, 0.5), useNativeDriver: true }).start(() => {
            d.setValue(0);
            setDetail(null);
            dragY.setValue(0);
          });
        } else {
          Animated.spring(dragY, { toValue: 0, velocity: g.vy, useNativeDriver: true, stiffness: 380, damping: 34, overshootClamping: true }).start();
        }
      },
      onPanResponderTerminate: () => Animated.spring(dragY, { toValue: 0, useNativeDriver: true }).start(),
    }),
  ).current;
  const closeDetail = () => {
    Animated.timing(d, { toValue: 0, duration: 240, easing: Easing.bezier(0.4, 0, 0.9, 0.6), useNativeDriver: true }).start(() => setDetail(null));
  };

  const pickFilter = (f: YollaFilter) => {
    setFilter(f);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
    setScrolled(false);
  };

  const dim = y.interpolate({ inputRange: [0, OFF_MID], outputRange: [0.28, 0], extrapolate: 'clamp' });
  const chipsOp = y.interpolate({ inputRange: [0, OFF_MID * 0.5], outputRange: [1, 0], extrapolate: 'clamp' });
  const shift = y.interpolate({ inputRange: [0, OFF_MID], outputRange: [0, -COLLAPSE_SHIFT], extrapolate: 'clamp' });
  // yığılmışda seçilən ən üstdədir, qalanları da həmişə çəkilir: paneli qaldıranda alt hissə boş qalmır
  const list = nearCol ? [sel, ...ids.filter((x) => x !== sel)] : ids;

  return (
    <View style={{ flex: 1, backgroundColor: '#E9ECEB' }}>
      <YollaRideMap arrive={arrive} multi={multi} near={mode === 'collapsed'} ride={sel} plan={plan} />

      {/* üst panel: minmə → çatma */}
      <Animated.View style={[styles.topBar, { opacity: topY.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }), transform: [{ translateY: topY.interpolate({ inputRange: [0, 1], outputRange: [0, -px(120)] }) }] }]}>
        <Tap onPress={closeOut} hitSlop={16} style={styles.topX}>
          <Ionicons name="close" size={px(40)} color={INK} />
        </Tap>
        <View style={styles.topMid}>
          <Text numberOfLines={1} ellipsizeMode="tail" style={[styles.addr, { color: GREEN }]}>
            {route[0]}
          </Text>
          <View style={styles.arrows}>
            <Ionicons name="arrow-forward" size={px(30)} color="#222" />
            {multi && <Ionicons name="chevron-forward" size={px(22)} color="#222" style={{ marginLeft: px(-18), marginTop: px(1) }} />}
          </View>
          <Text numberOfLines={1} ellipsizeMode="tail" style={[styles.addr, { color: '#0D2D1C' }]}>
            {route[route.length - 1]}
          </Text>
        </View>
        <Tap onPress={() => router.push({ pathname: '/route', params: { mode: multi ? 'edit' : 'add' } })} hitSlop={14} style={styles.topPlus}>
          {multi ? <MaterialCommunityIcons name="pencil" size={px(42)} color={INK} /> : <Ionicons name="add" size={px(46)} color={INK} />}
        </Tap>
      </Animated.View>

      {/* qaralma */}
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: '#000', opacity: dim }]} />

      {/* aşağı panel */}
      <Animated.View {...pan.panHandlers} style={[styles.sheet, { transform: [{ translateY: y }] }]}>
        <Tap onPress={() => router.push({ pathname: '/promo-detail', params: { id: 'p1' } })} style={styles.banner}>
          <Ionicons name="checkmark" size={px(26)} color="#fff" />
          <Text style={styles.bannerT}>%22 promosiya tətbiq edildi</Text>
          <Ionicons name="chevron-down" size={px(26)} color="#fff" />
        </Tap>
        <View style={styles.body} />
        <View style={styles.handle} />

        <Animated.View style={[styles.content, { transform: [{ translateY: shift }] }]}>
          <Animated.View
            pointerEvents={compact ? 'none' : 'auto'}
            style={[styles.chipsBar, { opacity: chipsOp, shadowOpacity: scrolled ? 0.12 : 0, elevation: scrolled ? 5 : 0 }]}
          >
            <View style={{ flexDirection: 'row', paddingLeft: px(21) }}>
              <Chip label="Tövsiyə edilən" on={filter === 'rec'} onPress={() => pickFilter('rec')} />
              <Chip label="Daha sürətli" icon="clock" on={filter === 'fast'} onPress={() => pickFilter('fast')} />
              <Chip label="Daha ucuz" icon="cash" on={filter === 'cheap'} onPress={() => pickFilter('cheap')} />
            </View>
          </Animated.View>
          <ScrollView
            ref={scrollRef}
            scrollEnabled={mode === 'full'}
            showsVerticalScrollIndicator={false}
            scrollEventThrottle={16}
            onScroll={(e) => {
              const v = e.nativeEvent.contentOffset.y;
              scrollY.current = v;
              const sc = v > 2;
              if (sc !== scrolled) setScrolled(sc);
            }}
            style={{ height: LIST_H, flexGrow: 0 }}
            contentContainerStyle={{ paddingHorizontal: px(21) }}
          >
            {list.map((id, i) => (
              <RideRow
                key={id}
                r={RIDES[id]}
                on={id === sel}
                nextOn={list[i + 1] === sel}
                compact={compact}
                onPress={() => (id === sel ? openDetail(id) : setSel(id))}
              />
            ))}
          </ScrollView>
        </Animated.View>
      </Animated.View>

      {/* sabit alt panel */}
      <View style={styles.bar}>
        <Tap onPress={() => {
          skipReplay.current = true;
          router.push('/payment');
        }} style={styles.cash}>
          <MaterialCommunityIcons name={payIcon} size={px(44)} color="#3FA96F" />
          <Text style={styles.cashT}>{payLabel}</Text>
          <Ionicons name="chevron-down" size={px(24)} color="#666" style={{ marginTop: px(3) }} />
        </Tap>
        <View style={{ flexDirection: 'row', marginTop: px(24) }}>
          <Tap
            onPress={() => router.push({ pathname: '/pickup', params: { name: cur.name, price: cur.price, min: String(cur.min) } })}
            wrap={{ flex: 1 }}
            style={styles.cta}
          >
            <Text style={styles.ctaT}>{cur.name} seç</Text>
          </Tap>
          <Tap onPress={() => router.push('/schedule')} wrap={{ marginLeft: px(26) }} style={styles.sched}>
            <MaterialCommunityIcons name="calendar-clock" size={px(46)} color="#fff" />
          </Tap>
        </View>
      </View>

      {/* detal paneli */}
      {detail && (
        <Animated.View {...detailPan.panHandlers} style={[styles.detail, { transform: [{ translateY: d.interpolate({ inputRange: [0, 1], outputRange: [H, 0] }) }, { translateY: dragY }] }]}>
          <Detail r={RIDES[detail]} onClose={closeDetail} />
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    position: 'absolute',
    left: px(21),
    right: px(21),
    top: px(117),
    height: px(80),
    borderRadius: px(26),
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  },
  topX: { position: 'absolute', left: px(19), top: px(20), width: px(40), height: px(40), alignItems: 'center', justifyContent: 'center' },
  topPlus: { position: 'absolute', right: px(19), top: px(18), width: px(44), height: px(44), alignItems: 'center', justifyContent: 'center' },
  arrows: { flexDirection: 'row', alignItems: 'center', marginHorizontal: px(10) },
  topMid: { position: 'absolute', left: px(72), right: px(66), top: 0, bottom: 0, flexDirection: 'row', alignItems: 'center' },
  addr: { flexGrow: 1, flexShrink: 1, flexBasis: 'auto', fontSize: px(24), fontWeight: '700' },
  sheet: { position: 'absolute', left: 0, right: 0, top: EXP_TOP, height: H - EXP_TOP },
  banner: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: px(120),
    backgroundColor: INDIGO,
    borderTopLeftRadius: px(30),
    borderTopRightRadius: px(30),
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: px(9),
  },
  bannerT: { fontSize: px(27), lineHeight: px(32), fontWeight: '600', color: '#fff', marginHorizontal: px(10) },
  body: { position: 'absolute', left: 0, right: 0, top: px(53), bottom: 0, backgroundColor: '#fff', borderTopLeftRadius: px(30), borderTopRightRadius: px(30) },
  handle: { position: 'absolute', top: px(69), left: px(328), width: px(80), height: px(8), borderRadius: px(4), backgroundColor: '#EFF1F0' },
  panZone: { position: 'absolute', left: 0, right: 0, top: 0, height: px(93) },
  content: { position: 'absolute', left: 0, right: 0, top: px(93), bottom: 0 },
  chipsBar: {
    height: px(83),
    backgroundColor: '#fff',
    zIndex: 2,
    shadowColor: '#000',
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  chip: {
    height: px(57),
    borderRadius: px(15),
    borderWidth: px(3),
    borderColor: 'transparent',
    backgroundColor: TILE,
    paddingHorizontal: px(13),
    flexDirection: 'row',
    alignItems: 'center',
  },
  chipOn: { backgroundColor: '#fff', borderColor: GREEN },
  chipT: { fontSize: px(26), color: INK },

  row: { paddingLeft: px(167), flexDirection: 'column' },
  rowOff: { paddingTop: px(26), paddingBottom: px(27) },
  rowOn: { paddingTop: px(27), paddingBottom: px(28) },
  carBox: { position: 'absolute', left: 0, top: 0, right: 0, justifyContent: 'center' },
  name: { fontSize: px(34), lineHeight: px(44), fontWeight: '600', color: INK },
  meta: { flexDirection: 'row', alignItems: 'center', height: px(38), marginTop: px(1) },
  sub: { fontSize: px(26), lineHeight: px(34), color: MUTED },
  tag: { alignSelf: 'flex-start', height: px(33), borderRadius: px(5), paddingHorizontal: px(10), justifyContent: 'center', marginTop: px(14) },
  tagMain: { backgroundColor: GREEN },
  tagSoft: { backgroundColor: '#EBF8EF' },
  tagT: { fontSize: px(22), fontWeight: '700', color: '#fff', letterSpacing: px(1.2) },
  priceCol: { position: 'absolute', right: px(27), alignItems: 'flex-end' },
  price: { fontSize: px(34), lineHeight: px(44), fontWeight: '600', color: INK },
  old: { fontSize: px(26), lineHeight: px(38), marginTop: px(1), color: MUTED, textDecorationLine: 'line-through' },
  selBorder: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, borderWidth: px(3), borderColor: GREEN, borderRadius: px(14) },
  sep: { position: 'absolute', left: px(167), right: 0, bottom: 0, height: px(2), backgroundColor: '#F1F1F1' },

  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: BAR_H,
    backgroundColor: '#fff',
    paddingTop: px(26),
    paddingHorizontal: px(40),
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: -3 },
    elevation: 12,
  },
  cash: { flexDirection: 'row', alignItems: 'center', height: px(44) },
  cashT: { fontSize: px(28), color: INK, marginLeft: px(24), marginRight: px(12) },
  cta: { height: px(94), borderRadius: px(47), backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  ctaT: { fontSize: px(31), fontWeight: '600', color: '#fff' },
  sched: { width: px(94), height: px(94), borderRadius: px(47), backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },

  detail: { position: 'absolute', left: 0, right: 0, bottom: 0, top: EXP_TOP, backgroundColor: '#fff', borderTopLeftRadius: px(30), borderTopRightRadius: px(30), overflow: 'hidden' },
  dHandle: { position: 'absolute', top: px(10), left: px(328), width: px(80), height: px(8), borderRadius: px(4), backgroundColor: '#DDE3E1' },
  dClose: { position: 'absolute', top: px(19), left: px(668), width: px(48), height: px(48), borderRadius: px(24), backgroundColor: '#C7CDCB', alignItems: 'center', justifyContent: 'center' },
  dTitleRow: { flexDirection: 'row', alignItems: 'center', height: px(56), paddingHorizontal: px(41) },
  dTitle: { fontSize: px(48), lineHeight: px(56), fontWeight: '600', color: INK },
  dTag: { height: px(40), borderRadius: px(6), backgroundColor: GREEN, paddingHorizontal: px(10), justifyContent: 'center', marginLeft: px(15), marginTop: px(3) },
  dTagT: { fontSize: px(22), fontWeight: '700', color: '#fff', letterSpacing: px(1.4) },
  dSub: { fontSize: px(28), lineHeight: px(44), color: MUTED, marginTop: px(18), paddingLeft: px(41), paddingRight: px(60) },
  promo: { marginTop: px(39), marginHorizontal: px(14), height: px(120), borderRadius: px(18), backgroundColor: '#0C2D1C', flexDirection: 'row', paddingLeft: px(26), paddingTop: px(18) },
  plus: { width: px(40), height: px(40), borderRadius: px(10), backgroundColor: '#2F8A5E', alignItems: 'center', justifyContent: 'center', marginTop: px(14) },
  promoT: { fontSize: px(26), lineHeight: px(43), fontWeight: '700', color: '#fff' },
  notice: { marginTop: px(14), marginHorizontal: px(14), height: px(113), borderRadius: px(18), backgroundColor: '#FEEFC4', flexDirection: 'row', alignItems: 'flex-start', paddingLeft: px(30), paddingTop: px(21), paddingRight: px(60) },
  noticeT: { flex: 1, fontSize: px(28), lineHeight: px(36), color: INK, marginLeft: px(26) },
  tRow: { height: px(56), flexDirection: 'row', alignItems: 'center' },
  tT: { fontSize: px(28), color: INK },
  leader: { flex: 1, marginHorizontal: px(8), marginTop: px(16), height: px(1), borderBottomWidth: px(1.5), borderStyle: 'dotted', borderColor: '#D5D9D8' },
  foot: { marginTop: px(16), paddingHorizontal: px(41), fontSize: px(26), lineHeight: px(37), color: MUTED },
});
