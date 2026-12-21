import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { RouteSearch } from '../src/components/map/RouteSearch';
import { getRoute } from '../src/data/routeState';

export default function RouteScreen() {
  const router = useRouter();
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  // reorder-dən gələndə cari marşrut saxlanır: "add" yeni boş dayanacaq açır, "edit" olanı redaktə edir
  const init = useMemo(() => {
    if (mode !== 'add' && mode !== 'edit') return null;
    const r = getRoute();
    if (mode === 'edit') return { stops: r, focus: null as number | null };
    return { stops: [...r.slice(0, -1), '', r[r.length - 1]], focus: r.length - 1 };
  }, [mode]);
  // reorder-dən açılanda: ekran aşağıdan yumşaq qalxır və görünür (ana səhifədəki kimi birdən yox)
  const a = useRef(new Animated.Value(init ? 0 : 1)).current;
  useEffect(() => {
    if (init) Animated.timing(a, { toValue: 1, duration: 380, easing: Easing.bezier(0.22, 1, 0.36, 1), useNativeDriver: true }).start();
  }, [a, init]);
  return (
    <Animated.View style={{ flex: 1, opacity: a, transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [70, 0] }) }] }}>
    <RouteSearch
      onClose={() => router.back()}
      initial={init?.stops}
      focusIndex={init ? init.focus : 1}
      onDone={init ? () => router.back() : undefined}
    />
    </Animated.View>
  );
}
