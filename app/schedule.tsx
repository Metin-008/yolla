import { useMemo, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { popIn, popOut } from '../src/components/ui/popAnim';
import { LoopWheel } from '../src/components/schedule/ScheduleWheel';
import { MONTHS, ScheduleCalendar, Ymd } from '../src/components/schedule/ScheduleCalendar';
import { Plain as Tap } from '../src/components/ui/Plain';
import { px } from '../src/theme';

const INK = '#1B1B1B';
const GREEN = '#2B865A';
const TILE = '#EEF0EF';

const same = (a: Ymd, b: Ymd) => a.y === b.y && a.m === b.m && a.d === b.d;
const toYmd = (d: Date): Ymd => ({ y: d.getFullYear(), m: d.getMonth(), d: d.getDate() });
const pad = (n: number) => String(n).padStart(2, '0');
const MIN = Array.from({ length: 12 }, (_, i) => pad(i * 5));
const HRS = Array.from({ length: 24 }, (_, i) => pad(i));

export default function Schedule() {
  const router = useRouter();
  const { today, tomorrow, start } = useMemo(() => {
    const now = new Date();
    const t = toYmd(now);
    const tm = toYmd(new Date(t.y, t.m, t.d + 1));
    const s = new Date(now.getTime() + 30 * 60000);
    const total = Math.ceil((s.getHours() * 60 + s.getMinutes()) / 5) * 5;
    const next = total >= 1440 || s.getDate() !== now.getDate();
    return { today: t, tomorrow: tm, start: { h: Math.floor(total / 60) % 24, mi: total % 60, next } };
  }, []);
  const [date, setDate] = useState<Ymd>(start.next ? tomorrow : today);
  const [h, setH] = useState(start.h);
  const [mi, setMi] = useState(start.mi);
  const [pop, setPop] = useState<null | 'date' | 'time'>(null);

  const arrive = (h * 60 + mi + 4) % 1440;
  const dateStr = `${date.d} ${MONTHS[date.m].slice(0, 3)} ${date.y}`;
  const isToday = same(date, today);
  const isTomorrow = same(date, tomorrow);

  const chip = (label: string, on: boolean, v: Ymd) => (
    <Tap onPress={() => setDate(v)} style={[styles.chip, on ? styles.chipOn : { backgroundColor: TILE }]}>
      <Text style={styles.chipT}>{label}</Text>
    </Tap>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <Tap onPress={() => router.back()} hitSlop={16} style={styles.close}>
        <Ionicons name="close" size={px(46)} color={INK} />
      </Tap>
      <Text style={styles.title}>Götürülmə vaxtını seçin</Text>
      <Text style={styles.sub}>30 dəqiqədən 90 günədək əvvəlcədən</Text>

      <View style={styles.content}>
        <View style={[styles.block, { zIndex: 3 }]}>
          <View style={styles.rowTop}>
            <Text style={styles.label}>Tarix</Text>
            <Tap onPress={() => setPop(pop === 'date' ? null : 'date')} style={styles.pill}>
              <Text style={[styles.pillT, pop === 'date' && { color: GREEN }]}>{dateStr}</Text>
            </Tap>
          </View>
          <View style={styles.chips}>
            {chip('Bu gün', isToday, today)}
            {chip('Sabah', isTomorrow, tomorrow)}
          </View>
          {pop === 'date' && (
            <Animated.View style={styles.popAnchor} entering={popIn(px(531), px(561))} exiting={popOut(px(531), px(561))}>
              <ScheduleCalendar
                value={date}
                today={today}
                onSelect={(v) => {
                  setDate(v);
                  setPop(null);
                }}
              />
            </Animated.View>
          )}
        </View>

        <View style={[styles.block, { zIndex: 2, marginTop: px(30) }]}>
          <View style={styles.rowTop}>
            <Text style={styles.label}>Götürülmə vaxtı</Text>
            <Tap onPress={() => setPop(pop === 'time' ? null : 'time')} style={styles.pill}>
              <Text style={[styles.pillT, pop === 'time' && { color: GREEN }]}>
                {pad(h)}:{pad(mi)}
              </Text>
            </Tap>
          </View>
          {pop === 'time' && (
            <Animated.View style={[styles.popAnchor, styles.timePop]} entering={popIn(px(384), px(338))} exiting={popOut(px(384), px(338))}>
              <View style={styles.hl} pointerEvents="none" />
              <View style={{ position: 'absolute', left: px(60), top: px(39) }}>
                <LoopWheel data={HRS} index={h} width={120} height={260} onChange={setH} />
              </View>
              <View style={{ position: 'absolute', left: px(188), top: px(39) }}>
                <LoopWheel data={MIN} index={mi / 5} width={120} height={260} onChange={(i) => setMi(i * 5)} />
              </View>
            </Animated.View>
          )}
        </View>

        <View style={styles.divider} />

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={styles.eta}>
            {pad(Math.floor(arrive / 60))}:{pad(arrive % 60)}
          </Text>
          <View style={styles.info}>
            <Text style={styles.infoT}>i</Text>
          </View>
        </View>
        <Text style={styles.etaSub}>Təxmini çatma saatı</Text>
        <Text style={styles.link}>Planlaşdırılmış səyahət şərtləri</Text>
      </View>

      {pop && <Pressable style={[StyleSheet.absoluteFill, { zIndex: 1 }]} onPress={() => setPop(null)} />}

      <Tap onPress={() => router.back()} style={styles.btn}>
        <Text style={styles.btnT}>Davam et</Text>
      </Tap>
    </View>
  );
}

const styles = StyleSheet.create({
  close: { position: 'absolute', left: px(37), top: px(127), width: px(46), height: px(46), alignItems: 'center', justifyContent: 'center' },
  title: { position: 'absolute', left: px(40), top: px(198), fontSize: px(46), lineHeight: px(66), fontWeight: '600', color: INK },
  sub: { position: 'absolute', left: px(40), top: px(286), fontSize: px(28), lineHeight: px(36), color: '#6B6B6B' },
  content: { position: 'absolute', left: px(40), right: px(41), top: px(350) },
  block: { position: 'relative' },
  rowTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: px(72) },
  label: { fontSize: px(28), color: INK },
  pill: { minWidth: px(150), minHeight: px(62), borderRadius: px(31), backgroundColor: TILE, alignItems: 'center', justifyContent: 'center', paddingHorizontal: px(24), paddingVertical: px(8) },
  pillT: { fontSize: px(30), fontWeight: '600', color: INK },
  chips: { flexDirection: 'row', justifyContent: 'flex-end', gap: px(14), marginTop: px(14) },
  chip: { minHeight: px(60), borderRadius: px(14), paddingHorizontal: px(22), paddingVertical: px(8), alignItems: 'center', justifyContent: 'center' },
  chipOn: { backgroundColor: '#fff', borderWidth: 3, borderColor: GREEN },
  chipT: { fontSize: px(26), color: INK },
  popAnchor: { position: 'absolute', right: 0, top: '100%', marginTop: px(8), zIndex: 10, elevation: 20 },
  divider: { height: 2, backgroundColor: '#EBEBEB', marginTop: px(40), marginBottom: px(30) },
  eta: { fontSize: px(30), fontWeight: '600', color: INK },
  info: { marginLeft: px(16), width: px(30), height: px(30), borderRadius: px(15), backgroundColor: '#BDBDBD', alignItems: 'center', justifyContent: 'center' },
  infoT: { fontSize: px(20), fontWeight: '800', color: '#fff' },
  etaSub: { marginTop: px(6), fontSize: px(28), color: '#6B6B6B' },
  link: { marginTop: px(40), fontSize: px(28), color: '#1F7A55', fontWeight: '500' },
  btn: { position: 'absolute', left: px(40), right: px(41), bottom: px(60), minHeight: px(92), borderRadius: px(46), backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  btnT: { fontSize: px(30), fontWeight: '600', color: '#fff' },
  timePop: { width: px(384), height: px(338), borderRadius: px(48), backgroundColor: '#F2F2F2', shadowColor: '#000', shadowOpacity: 0.16, shadowRadius: 22, shadowOffset: { width: 0, height: 6 } },
  hl: { position: 'absolute', left: px(25), right: px(25), top: px(140), height: px(56), borderRadius: px(28), backgroundColor: '#DADADA' },
});
