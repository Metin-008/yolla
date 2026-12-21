import { LoopWheel } from './ScheduleWheel';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut, ZoomIn } from 'react-native-reanimated';
import { px } from '../../theme';

const GREEN = '#2B865A';
const INK = '#1B1B1B';

export const MONTHS = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun', 'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'];
export const MONTHS_SHORT = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'İyn', 'İyl', 'Avq', 'Sen', 'Okt', 'Noy', 'Dek'];
const WEEK = ['B.E', 'Ç.A', 'ÇƏR', 'C.A', 'CÜM', 'ŞƏN', 'BAZ'];
const YEARS = Array.from({ length: 81 }, (_, i) => 2000 + i);

export type Ymd = { y: number; m: number; d: number };
export const fmt = (v: Ymd) => `${v.d} ${MONTHS_SHORT[v.m]} ${v.y}`;

export const POP_W = 534;
export const POP_H = 600;
export const TAIL = 23;

const ITEM = 45;
const WINDOW = 315;

function Wheel({ data, index, onChange, width, loop = true }: { data: string[]; index: number; onChange: (i: number) => void; width: number; loop?: boolean }) {
  return <LoopWheel data={data} index={index} onChange={onChange} width={width} height={WINDOW} loop={loop} />;
}

type Props = {
  value: Ymd | null;
  onSelect: (v: Ymd) => void;
  /** Popover-in sol kənarı (ekran koordinatı) */
  left: number;
  /** Popover-in aşağı kənarı (quyruq daxil) — ekranın üstündən məsafə */
  bottom: number;
  /** Quyruğun x mərkəzi (ekran koordinatı) */
  tailX: number;
};

export function DatePopover({ value, onSelect, left, bottom, tailX }: Props) {
  const today = new Date();
  const init = value ?? { y: today.getFullYear(), m: today.getMonth(), d: today.getDate() };
  const [view, setView] = useState({ y: init.y, m: init.m });
  const [picker, setPicker] = useState(false);

  const cells = useMemo(() => {
    const first = (new Date(view.y, view.m, 1).getDay() + 6) % 7; // bazar ertəsi = 0
    const n = new Date(view.y, view.m + 1, 0).getDate();
    return [...Array(first).fill(null), ...Array.from({ length: n }, (_, i) => i + 1)];
  }, [view]);
  const rows = Math.ceil(cells.length / 7);

  const step = (d: number) =>
    setView((v) => {
      const t = v.m + d;
      return { y: v.y + Math.floor(t / 12), m: ((t % 12) + 12) % 12 };
    });

  return (
    <Animated.View
      entering={ZoomIn.duration(180)}
      exiting={FadeOut.duration(120)}
      style={[styles.pop, { left, bottom: bottom + px(TAIL), width: px(POP_W), height: px(POP_H) }]}
    >
      <View style={styles.head}>
        <Pressable onPress={() => setPicker((p) => !p)} hitSlop={10} style={styles.titleBtn}>
          <Text style={styles.title}>
            {MONTHS[view.m]} {view.y}
          </Text>
          <Ionicons name={picker ? 'chevron-down' : 'chevron-forward'} size={px(28)} color={GREEN} style={{ marginLeft: px(4), marginTop: px(3) }} />
        </Pressable>
        {!picker && (
          <View style={{ flexDirection: 'row', gap: px(36) }}>
            <Pressable onPress={() => step(-1)} hitSlop={14}>
              <Ionicons name="chevron-back" size={px(44)} color={GREEN} />
            </Pressable>
            <Pressable onPress={() => step(1)} hitSlop={14}>
              <Ionicons name="chevron-forward" size={px(44)} color={GREEN} />
            </Pressable>
          </View>
        )}
      </View>

      {picker ? (
        <Animated.View entering={FadeIn.duration(160)} style={styles.wheels}>
          <View style={styles.wheelPill} pointerEvents="none" />
          <Wheel data={MONTHS} index={view.m} width={205} onChange={(i) => setView((v) => ({ ...v, m: i }))} />
          <Wheel data={YEARS.map(String)} index={YEARS.indexOf(view.y) < 0 ? 6 : YEARS.indexOf(view.y)} width={205} onChange={(i) => setView((v) => ({ ...v, y: YEARS[i] }))} loop={false} />
        </Animated.View>
      ) : (
        <Animated.View entering={FadeIn.duration(160)} style={{ paddingHorizontal: px(39) }}>
          <View style={styles.week}>
            {WEEK.map((w) => (
              <Text key={w} style={styles.weekT}>
                {w}
              </Text>
            ))}
          </View>
          {Array.from({ length: rows }, (_, r) => (
            <View key={r} style={styles.weekRow}>
              {cells.slice(r * 7, r * 7 + 7).map((d, i) => {
                const sel = d && value && value.y === view.y && value.m === view.m && value.d === d;
                return (
                  <Pressable key={i} disabled={!d} onPress={() => d && onSelect({ y: view.y, m: view.m, d })} style={styles.cell}>
                    {d ? (
                      <View style={[styles.day, sel && styles.daySel]}>
                        <Text style={[styles.dayT, sel && { color: GREEN, fontWeight: '700' }]}>{d}</Text>
                      </View>
                    ) : null}
                  </Pressable>
                );
              })}
            </View>
          ))}
        </Animated.View>
      )}

      {/* quyruq */}
      <View style={[styles.tail, { left: tailX - left - px(TAIL) }]} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  pop: {
    position: 'absolute',
    backgroundColor: '#fff',
    borderRadius: px(48),
    shadowColor: '#000',
    shadowOpacity: 0.16,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 6 },
    elevation: 14,
  },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: px(60), marginTop: px(56), paddingLeft: px(48), paddingRight: px(40) },
  titleBtn: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: px(33), fontWeight: '700', color: GREEN },
  week: { flexDirection: 'row', marginTop: px(46) },
  weekT: { width: px(65), textAlign: 'center', fontSize: px(23), fontWeight: '700', color: '#8E9291' },
  weekRow: { flexDirection: 'row', height: px(67), alignItems: 'center' },
  cell: { width: px(65), height: px(67), alignItems: 'center', justifyContent: 'center' },
  day: { width: px(66), height: px(66), borderRadius: px(33), alignItems: 'center', justifyContent: 'center' },
  daySel: { backgroundColor: '#E0EDE6' },
  dayT: { fontSize: px(36), fontWeight: '600', color: INK },
  wheels: { flexDirection: 'row', justifyContent: 'center', marginTop: px(28), marginHorizontal: px(40) },
  wheelPill: { position: 'absolute', left: 0, right: 0, top: (px(315) - px(57)) / 2, height: px(57), borderRadius: px(16), backgroundColor: '#F4F4F4' },
  tail: {
    position: 'absolute',
    bottom: -px(TAIL) + 1,
    width: 0,
    height: 0,
    borderLeftWidth: px(TAIL),
    borderRightWidth: px(TAIL),
    borderTopWidth: px(TAIL),
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#fff',
  },
});
