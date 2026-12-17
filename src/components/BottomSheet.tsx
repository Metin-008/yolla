import { ReactNode, useMemo, useRef, useState } from 'react';
import { Animated, PanResponder, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, px } from '../theme';

type Props = { peek: number; children: (expanded: boolean) => ReactNode };

/** İki mövqeli panel: yığılmış (peek) və tam ekran. */
export function BottomSheet({ peek, children }: Props) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const collapsedY = height - peek;
  const y = useRef(new Animated.Value(collapsedY)).current;
  const current = useRef(collapsedY);
  const [expanded, setExpanded] = useState(false);

  const snap = (to: number) => {
    current.current = to;
    setExpanded(to === 0);
    Animated.spring(y, { toValue: to, useNativeDriver: true, bounciness: 3, speed: 14 }).start();
  };

  const pan = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dy) > 4,
        onPanResponderMove: (_, g) => y.setValue(Math.min(collapsedY, Math.max(0, current.current + g.dy))),
        onPanResponderRelease: (_, g) => {
          const pos = current.current + g.dy;
          const up = g.vy < -0.3 || (g.vy < 0.3 && pos < collapsedY / 2);
          if (Math.abs(g.dy) < 4 && !expanded) return snap(0);
          snap(up ? 0 : collapsedY);
        },
      }),
    [collapsedY, expanded],
  );

  const radius = y.interpolate({ inputRange: [0, 80], outputRange: [0, px(28)], extrapolate: 'clamp' });

  return (
    <Animated.View
      style={[
        styles.sheet,
        { height, transform: [{ translateY: y }], borderTopLeftRadius: radius, borderTopRightRadius: radius },
      ]}
    >
      <View {...pan.panHandlers} style={[styles.handleArea, { paddingTop: expanded ? insets.top : px(12) }]}>
        {!expanded && <View style={styles.handle} />}
      </View>
      <ScrollView
        scrollEnabled={expanded}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: px(220) }}
        keyboardShouldPersistTaps="handled"
        onScrollEndDrag={(e) => e.nativeEvent.contentOffset.y < -50 && snap(collapsedY)}
      >
        {children(expanded)}
      </ScrollView>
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
  handleArea: { alignItems: 'center', minHeight: px(40) },
  handle: { width: px(80), height: px(10), borderRadius: px(5), backgroundColor: '#D9DBDB' },
});
