import { memo, useEffect, useMemo, useRef } from 'react';
import { NativeScrollEvent, NativeSyntheticEvent, Platform, StyleSheet, Text, View } from 'react-native';
import Animated, { SharedValue, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { px } from '../../theme';

export const WHEEL_ITEM = 52.5;
const LOOP_REP = 5; // sonsuz təkər effekti üçün siyahı təkrarlanır

const Row = memo(function Row({ label, i, item, y }: { label: string; i: number; item: number; y: SharedValue<number> }) {
  const st = useAnimatedStyle(() => {
    const d = (i * item - y.value) / item; // 0 = ortada
    const a = Math.min(Math.abs(d), 3);
    return {
      opacity: 1 - a * 0.28,
      transform: [{ perspective: 600 }, { rotateX: `${Math.max(-75, Math.min(75, -d * 26))}deg` }, { scale: 1 - Math.min(a, 2) * 0.05 }],
    };
  });
  return (
    <Animated.View style={[styles.row, { height: item }, st]}>
      <Text style={styles.t}>{label}</Text>
    </Animated.View>
  );
});

/** Şaquli təkər: barmaqla sürüşür, ətalətlə dayanır, ortadakı seçilir (dövri). */
export function LoopWheel({ data, index, onChange, width, height, loop = true }: { data: string[]; index: number; onChange: (i: number) => void; width: number; height: number; loop?: boolean }) {
  const n = data.length;
  const REP = loop ? LOOP_REP : 1;
  const item = px(WHEEL_ITEM);
  const h = px(height);
  const pad = (h - item) / 2;
  const mid = Math.floor(REP / 2);
  const ref = useRef<any>(null);
  const start = (mid * n + index) * item;
  const y = useSharedValue(start);
  const onScrollH = useAnimatedScrollHandler((e) => {
    y.value = e.contentOffset.y;
  });
  const val = useRef(index);
  const list = useMemo(() => Array.from({ length: n * REP }, (_, i) => i % n), [n]);

  const jump = (i: number, animated = false) => ref.current?.scrollTo({ y: i * item, animated });

  useEffect(() => {
    jump(mid * n + index);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (index !== val.current) {
      val.current = index;
      jump(mid * n + index);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const settle = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.max(0, Math.min(n * REP - 1, Math.round(e.nativeEvent.contentOffset.y / item)));
    const v = i % n;
    if (loop && (i < n || i >= n * (REP - 1))) {
      const c = mid * n + v;
      jump(c);
    }
    if (v !== val.current) {
      val.current = v;
      onChange(v);
    }
  };

  return (
    <View style={{ width: px(width), height: h, overflow: 'hidden' }}>
      <Animated.ScrollView
        ref={ref}
        nestedScrollEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={item}
        snapToAlignment="start"
        decelerationRate={Platform.OS === 'ios' ? 0.992 : 'normal'}
        bounces={!loop}
        removeClippedSubviews
        scrollEventThrottle={16}
        onScroll={onScrollH}
        onMomentumScrollEnd={settle}
        onScrollEndDrag={(e) => {
          // sürətsiz buraxılanda momentum olmur
          if (Platform.OS === 'ios' && Math.abs(e.nativeEvent.velocity?.y ?? 0) < 0.05) settle(e);
        }}
        contentOffset={{ x: 0, y: start }}
        contentContainerStyle={{ paddingVertical: pad }}
      >
        {list.map((v, i) => {
          return <Row key={i} label={data[v]} i={i} item={item} y={y} />;
        })}
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: 'center', justifyContent: 'center' },
  t: { fontSize: px(36), fontWeight: '600', color: '#1B1B1B' },
});
