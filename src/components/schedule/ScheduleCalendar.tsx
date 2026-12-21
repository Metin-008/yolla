import { useMemo, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { popIn, popOut } from '../ui/popAnim';
import { Plain as Tap } from '../ui/Plain';
import { LoopWheel } from './ScheduleWheel';
import { px } from '../../theme';

const GREEN = '#2B865A';
const INK = '#1B1B1B';
export const MONTHS = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun', 'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'];
const WEEK = ['B.E', 'Ç.A', 'ÇƏR', 'C.A', 'CÜM', 'ŞƏN', 'BAZ'];

export type Ymd = { y: number; m: number; d: number };
const key = (v: Ymd) => v.y * 10000 + v.m * 100 + v.d;

export function ScheduleCalendar({ value, today, maxDays = 90, onSelect }: { value: Ymd; today: Ymd; maxDays?: number; onSelect: (v: Ymd) => void }) {
  const [view, setView] = useState({ y: value.y, m: value.m });
  const [picker, setPicker] = useState(false);
  const years = useMemo(() => Array.from({ length: 51 }, (_, i) => String(today.y - 10 + i)), [today]);
  const last = useMemo(() => {
    const d = new Date(today.y, today.m, today.d + maxDays);
    return key({ y: d.getFullYear(), m: d.getMonth(), d: d.getDate() });
  }, [today, maxDays]);
  const cells = useMemo(() => {
    const first = (new Date(view.y, view.m, 1).getDay() + 6) % 7;
    const n = new Date(view.y, view.m + 1, 0).getDate();
    return [...Array(first).fill(null), ...Array.from({ length: n }, (_, i) => i + 1)];
  }, [view]);
  const rows = Math.ceil(cells.length / 7);
  const step = (d: number) =>
    setView((v) => {
      const t = v.m + d;
      return { y: v.y + Math.floor(t / 12), m: ((t % 12) + 12) % 12 };
    });
  const canPrev = view.y * 12 + view.m > today.y * 12 + today.m;

  return (
    <View style={styles.pop}>
      <View style={styles.head}>
        <Tap onPress={() => setPicker((p) => !p)} hitSlop={12} style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={[styles.title, picker && { color: GREEN }]}>
            {MONTHS[view.m]} {view.y}
          </Text>
          <Ionicons name={picker ? 'chevron-down' : 'chevron-forward'} size={px(28)} color={GREEN} style={{ marginLeft: px(4), marginTop: px(3) }} />
        </Tap>
        {!picker && (
          <View style={{ flexDirection: 'row', gap: px(54) }}>
            <Tap onPress={() => canPrev && step(-1)} hitSlop={14}>
              <Ionicons name="chevron-back" size={px(44)} color={canPrev ? INK : '#B9B9B9'} />
            </Tap>
            <Tap onPress={() => step(1)} hitSlop={14}>
              <Ionicons name="chevron-forward" size={px(44)} color={INK} />
            </Tap>
          </View>
        )}
      </View>
      {picker && (
        <Animated.View style={styles.wheels} entering={popIn(px(531), px(370), -1)} exiting={popOut(px(531), px(370), -1)}>
          <View style={styles.hl} pointerEvents="none" />
          <View style={{ position: 'absolute', left: px(36), top: 0 }}>
            <LoopWheel data={MONTHS} index={view.m} width={230} height={370} onChange={(i) => setView((v) => ({ ...v, m: i }))} />
          </View>
          <View style={{ position: 'absolute', left: px(290), top: 0 }}>
            <LoopWheel data={years} index={Math.max(0, years.indexOf(String(view.y)))} width={200} height={370} onChange={(i) => setView((v) => ({ ...v, y: Number(years[i]) }))} loop={false} />
          </View>
        </Animated.View>
      )}
      {!picker && <Animated.View entering={FadeIn.duration(120)} exiting={FadeOut.duration(60)} style={styles.week}>
        {WEEK.map((w) => (
          <Text key={w} style={styles.weekT}>
            {w}
          </Text>
        ))}
      </Animated.View>}
      {!picker && Array.from({ length: rows }, (_, r) => (
        <Animated.View key={r} entering={FadeIn.duration(120)} exiting={FadeOut.duration(60)} style={styles.row}>
          {cells.slice(r * 7, r * 7 + 7).map((d, i) => {
            const v = d ? { y: view.y, m: view.m, d } : null;
            const k = v ? key(v) : 0;
            const past = v ? k < key(today) || k > last : false;
            const isToday = v ? k === key(today) : false;
            const sel = v ? k === key(value) : false;
            return (
              <Tap key={i} disabled={!v || past} onPress={() => v && onSelect(v)} style={styles.cell}>
                {v ? (
                  <View style={[styles.day, sel && { backgroundColor: '#D8E8DF' }]}>
                    <Text style={[styles.dayT, past && { color: '#B3B3B3' }, isToday && { color: GREEN }, sel && { color: GREEN, fontWeight: '700' }]}>{d}</Text>
                  </View>
                ) : null}
              </Tap>
            );
          })}
        </Animated.View>
      ))}
    </View>
  );
}

const CELL = 69.7;
const styles = StyleSheet.create({
  wheels: { position: 'absolute', left: 0, right: 0, top: px(110), height: px(370) },
  hl: { position: 'absolute', left: px(26), right: px(26), top: px(157), height: px(56), borderRadius: px(28), backgroundColor: '#DADADA' },
  pop: { width: px(531), height: px(561), backgroundColor: '#F2F2F2', borderRadius: px(48), shadowColor: '#000', shadowOpacity: 0.16, shadowRadius: 22, shadowOffset: { width: 0, height: 6 }, elevation: 14 },
  head: { position: 'absolute', left: px(33), right: px(25), top: px(30), height: px(56), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: px(31), fontWeight: '700', color: INK },
  week: { flexDirection: 'row', marginTop: px(112), paddingLeft: px(21), height: px(34) },
  weekT: { width: px(CELL), textAlign: 'center', fontSize: px(23), fontWeight: '700', color: '#6E6E6E' },
  row: { flexDirection: 'row', height: px(76.5), alignItems: 'center', paddingLeft: px(21) },
  cell: { width: px(CELL), height: px(76.5), alignItems: 'center', justifyContent: 'center' },
  day: { width: px(66), height: px(66), borderRadius: px(33), alignItems: 'center', justifyContent: 'center' },
  dayT: { fontSize: px(36), fontWeight: '600', color: INK },
});
