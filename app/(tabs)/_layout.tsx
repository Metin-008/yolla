import { Tabs, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useMemo, useRef } from 'react';
import { PanResponder, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { colors, px } from '../../src/theme';

const items: Record<string, { label: string; icon: keyof typeof Ionicons.glyphMap; active: keyof typeof Ionicons.glyphMap }> = {
  index: { label: 'Ana səhifə', icon: 'home-outline', active: 'home' },
  activity: { label: 'Fəaliyyət', icon: 'receipt-outline', active: 'receipt' },
  account: { label: 'Hesab', icon: 'person-circle-outline', active: 'person-circle' },
};

const SPRING = { damping: 16, stiffness: 190, mass: 0.8 };
const FOLLOW = { damping: 20, stiffness: 420, mass: 0.5 };

function FloatingTabBar({ state, descriptors }: any) {
  const router = useRouter();
  const routes = (state.routes as { key: string; name: string }[]).filter((r) => items[r.name]);
  const count = routes.length;
  const itemW = px(144);
  const step = px(150);
  const pad = px(6);
  const focusedName = state.routes[state.index].name;
  const focusedIdx = Math.max(0, routes.findIndex((r) => r.name === focusedName));

  const x = useSharedValue(pad + focusedIdx * step);
  const tx = useSharedValue(pad + focusedIdx * step);
  const scale = useSharedValue(1);
  const dragging = useRef(false);
  const latest = useRef({ routes, router, step, pad, itemW, count });
  latest.current = { routes, router, step, pad, itemW, count };

  useEffect(() => {
    if (dragging.current) return;
    tx.value = pad + focusedIdx * step;
    x.value = withSpring(tx.value, SPRING);
  }, [focusedIdx, pad, step, x, tx]);

  const go = (i: number) => {
    const { routes: rs, router: r } = latest.current;
    const name = rs[i]?.name;
    if (name) r.navigate((name === 'index' ? '/' : `/${name}`) as any);
  };

  const pan = useMemo(() => {
    const clampX = (touchX: number) => {
      const c = latest.current;
      const min = c.pad;
      const max = c.pad + (c.count - 1) * c.step;
      return Math.min(max, Math.max(min, touchX - c.itemW / 2));
    };
    const nearest = (px0: number) => {
      const c = latest.current;
      return Math.round((px0 - c.pad) / c.step);
    };
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => {
        dragging.current = true;
        scale.value = withSpring(1.08, SPRING);
        tx.value = clampX(e.nativeEvent.locationX);
        x.value = withSpring(tx.value, FOLLOW);
      },
      onPanResponderMove: (e) => {
        tx.value = clampX(e.nativeEvent.locationX);
        x.value = withSpring(tx.value, FOLLOW);
      },
      onPanResponderRelease: (e) => {
        dragging.current = false;
        const c = latest.current;
        const i = Math.min(c.count - 1, Math.max(0, nearest(clampX(e.nativeEvent.locationX))));
        tx.value = c.pad + i * c.step;
        x.value = withSpring(tx.value, SPRING);
        scale.value = withSpring(1, SPRING);
        go(i);
      },
      onPanResponderTerminate: () => {
        dragging.current = false;
        const c = latest.current;
        tx.value = c.pad + focusedIdx * c.step;
        x.value = withSpring(tx.value, SPRING);
        scale.value = withSpring(1, SPRING);
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pillStyle = useAnimatedStyle(() => {
    const d = Math.min(Math.abs(tx.value - x.value) / step, 1.2);
    return {
      transform: [
        { translateX: x.value },
        { scaleX: scale.value * (1 + d * 0.28) },
        { scaleY: scale.value * (1 - d * 0.06) },
      ],
    };
  });

  const opts = descriptors?.[state.routes[state.index].key]?.options;
  if (opts?.tabBarStyle?.display === 'none') return null;
  return (
    <View pointerEvents="box-none" style={styles.wrap}>
      <View style={styles.bar}>
        <Animated.View pointerEvents="none" style={[styles.pill, pillStyle]} />
        {routes.map((route, i) => {
          const cfg = items[route.name];
          const focused = focusedIdx === i;
          return (
            <View key={route.key} pointerEvents="none" style={styles.item}>
              <Ionicons name={focused ? cfg.active : cfg.icon} size={px(40)} color={colors.ink} />
              <Text style={[styles.label, focused && { fontWeight: '500' }]}>{cfg.label}</Text>
            </View>
          );
        })}
        <View style={StyleSheet.absoluteFill} {...pan.panHandlers} />
      </View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs tabBar={(p: any) => <FloatingTabBar {...p} />} screenOptions={{ headerShown: false, animation: 'fade' } as any}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="activity" />
      <Tabs.Screen name="account" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, bottom: px(35), alignItems: 'center' },
  bar: {
    flexDirection: 'row',
    height: px(102),
    width: px(456),
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: px(6),
    backgroundColor: 'rgba(255,255,255,0.97)',
    borderRadius: px(51),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  item: { width: px(144), height: px(88), borderRadius: px(44), alignItems: 'center', justifyContent: 'center', gap: px(4) },
  pill: { position: 'absolute', top: px(7), left: 0, width: px(144), height: px(88), borderRadius: px(44), backgroundColor: '#E9EAEA', borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(0,0,0,0.06)' },
  label: { fontSize: px(17), color: colors.ink },
});
