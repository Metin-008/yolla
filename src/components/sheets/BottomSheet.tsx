import { ReactNode, Ref, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { Animated, Easing, PanResponder, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, px } from '../../theme';

export type SheetState = 'collapsed' | 'middle' | 'full';
export type SheetHandle = { expand: () => void; restore: () => void };
type Props = { sheetRef?: Ref<SheetHandle>; peek: number; middle?: number; startFull?: boolean; collapsed: ReactNode; overlay?: ReactNode; children: ReactNode };

/**
 * İki mövqeli panel: yığılmış (peek) və tam ekran.
 * Bütün panel barmağı 1:1 izləyir; buraxanda sürətə görə ən yaxın mövqeyə oturur (ortada qalmır).
 */
export function BottomSheet({ sheetRef, peek, middle = 0.42, startFull = false, collapsed, overlay, children }: Props) {
  const hasOverlay = useRef(false);
  hasOverlay.current = !!overlay;
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const collapsedY = height - peek;
  const middleY = height * middle;
  const points = [0, middleY, collapsedY];
  const y0 = startFull ? 0 : collapsedY;
  const y = useRef(new Animated.Value(y0)).current;
  const pos = useRef(y0); // cari mövqe (barmaq və ya animasiya)
  const start = useRef(y0);
  const scrollY = useRef(0);
  const isFull = useRef(startFull);
  const isCollapsed = useRef(!startFull);
  const [state, setState] = useState<SheetState>(startFull ? 'full' : 'collapsed');

  useEffect(() => {
    const id = y.addListener(({ value }) => (pos.current = value));
    return () => y.removeListener(id);
  }, [y]);

  const snap = (to: number, vy = 0, fast = false) => {
    isFull.current = to === 0;
    isCollapsed.current = to === collapsedY;
    setState(to === 0 ? 'full' : to === middleY ? 'middle' : 'collapsed');
    if (fast) {
      // axıcı qalxma/enmə: sürətlə başlayır, sonda yumşaq oturur
      Animated.timing(y, { toValue: to, duration: 420, easing: Easing.bezier(0.22, 1, 0.36, 1), useNativeDriver: true }).start();
      return;
    }
    Animated.spring(y, {
      toValue: to,
      velocity: vy,
      useNativeDriver: true,
      stiffness: 380,
      damping: 34,
      mass: 0.9,
      overshootClamping: true,
    }).start();
  };

  // axtarış ekranı (overlay) birdən yox, panel qalxdıqca yumşaq görünür və azca yuxarı süzülür
  const ov = useRef(new Animated.Value(0)).current;
  const hasOv = !!overlay;
  useEffect(() => {
    if (hasOv) {
      ov.setValue(0);
      Animated.timing(ov, { toValue: 1, duration: 380, delay: 90, easing: Easing.bezier(0.22, 1, 0.36, 1), useNativeDriver: true }).start();
    }
  }, [hasOv]);

  const prevY = useRef(collapsedY);
  useImperativeHandle(sheetRef, () => ({
    expand: () => {
      prevY.current = points.reduce((a, p) => (Math.abs(p - pos.current) < Math.abs(a - pos.current) ? p : a), points[0]);
      snap(0, 0, true);
    },
    restore: () => snap(prevY.current, 0, true),
  }));

  const pan = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => false,
        // yığılmışda hər şaquli hərəkəti tut; açıqda yalnız yuxarıdayken aşağı çəkməni
        onMoveShouldSetPanResponderCapture: (_, g) => {
          if (hasOverlay.current) return false;
          if (Math.abs(g.dy) < 2 || Math.abs(g.dy) < Math.abs(g.dx)) return false;
          if (!isFull.current) return true;
          return scrollY.current <= 0 && g.dy > 2;
        },
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: () => {
          y.stopAnimation((v) => {
            pos.current = v;
            start.current = v;
          });
          start.current = pos.current;
        },
        onPanResponderMove: (_, g) => y.setValue(Math.min(collapsedY, Math.max(0, start.current + g.dy))),
        onPanResponderRelease: (_, g) => {
          const projected = start.current + g.dy + g.vy * 260;
          let best = points[0];
          for (const p of points) if (Math.abs(p - projected) < Math.abs(best - projected)) best = p;
          // güclü sürtmə: bir pillə qalx/en
          const from = points.reduce((a, p) => (Math.abs(p - start.current) < Math.abs(a - start.current) ? p : a), points[0]);
          if (Math.abs(g.vy) > 0.6 && best === from) {
            const i = points.indexOf(from) + (g.vy < 0 ? -1 : 1);
            best = points[Math.max(0, Math.min(points.length - 1, i))];
          }
          snap(best, g.vy);
        },
        onPanResponderTerminate: () => snap(points.reduce((a, p) => (Math.abs(p - pos.current) < Math.abs(a - pos.current) ? p : a), points[0])),
      }),
    [collapsedY, middleY],
  );

  // paneli qaldırdıqca məzmun da onunla birlikdə hamar yuxarı çıxır, tam açılanda status zolağının altına oturur
  const lift = y.interpolate({ inputRange: [0, middleY], outputRange: [insets.top - px(1), 0], extrapolate: 'clamp' });
  // qaldırarkən məzmun dərhal görünür: yığılmış görünüş solur, tam məzmun açılır (aralıq ağ ekran yoxdur)
  const fullOp = y.interpolate({ inputRange: [collapsedY - px(150), collapsedY - px(20)], outputRange: [1, 0], extrapolate: 'clamp' });
  const collOp = y.interpolate({ inputRange: [collapsedY - px(150), collapsedY - px(20)], outputRange: [0, 1], extrapolate: 'clamp' });
  const radius = y.interpolate({ inputRange: [0, 80], outputRange: [0, px(28)], extrapolate: 'clamp' });

  return (
    <Animated.View
      {...pan.panHandlers}
      style={[styles.sheet, { height, transform: [{ translateY: y }], borderTopLeftRadius: radius, borderTopRightRadius: radius }]}
    >
      <View style={styles.handleArea}>
        <Animated.View style={[styles.handle, { opacity: y.interpolate({ inputRange: [0, 80], outputRange: [0, 1], extrapolate: 'clamp' }) }]} />
      </View>
      <Animated.View style={{ flex: 1, opacity: fullOp, transform: [{ translateY: lift }] }} pointerEvents={state === 'collapsed' ? 'none' : 'auto'}>
      <ScrollView
        scrollEnabled={state === 'full'}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: px(220) }}
        keyboardShouldPersistTaps="handled"
        scrollEventThrottle={16}
        bounces={false}
        onScroll={(e) => (scrollY.current = e.nativeEvent.contentOffset.y)}
      >
        {children}
      </ScrollView>
      </Animated.View>
      <Animated.View style={[styles.collapsedLayer, { opacity: collOp }]} pointerEvents={state === 'collapsed' ? 'auto' : 'none'}>
        {collapsed}
      </Animated.View>
      {overlay ? (
        <Animated.View
          style={[StyleSheet.absoluteFill, { backgroundColor: '#fff', zIndex: 5, opacity: ov, transform: [{ translateY: ov.interpolate({ inputRange: [0, 1], outputRange: [px(60), 0] }) }] }]}
        >
          {overlay}
        </Animated.View>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    backgroundColor: colors.surface,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 12,
  },
  handleArea: { alignItems: 'center', height: px(40), paddingTop: px(12) },
  collapsedLayer: { position: 'absolute', left: 0, right: 0, top: px(40) },
  handle: { width: px(80), height: px(10), borderRadius: px(5), backgroundColor: '#D9DBDB' },
});
