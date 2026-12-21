import { ReactNode } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GRAY, GREEN, INK, LINE, Tap } from './ui';
import { px } from '../../theme';

export const TILE = '#EEEFEF';

/** Geri oxu (solda) və istəyə görə "Çıxış" (sağda). */
export function SupportHeader({ exit, children }: { exit?: boolean; children?: ReactNode }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ paddingTop: insets.top }}>
      <View style={styles.bar}>
        <Pressable onPress={() => router.back()} hitSlop={16} style={styles.back}>
          <Ionicons name="arrow-back" size={px(46)} color={INK} />
        </Pressable>
        {exit && (
          <Pressable onPress={() => router.dismissTo('/account' as any)} hitSlop={16} style={styles.exit}>
            <Text style={styles.exitText}>Çıxış</Text>
          </Pressable>
        )}
      </View>
      {children}
    </View>
  );
}

export function CarBadge({ size = 66 }: { size?: number }) {
  return (
    <View style={{ width: px(size), height: px(size), borderRadius: px(size / 2), backgroundColor: '#EEEFEF', alignItems: 'center', justifyContent: 'center' }}>
      <Ionicons name="car-outline" size={px(size * 0.58)} color="#3B4140" />
    </View>
  );
}

/** Səyahət sətri: dairəvi maşın ikonu, ünvan, tarix, sağda qiymət. */
export function TripRow({ title, sub, price, onPress, last, index = 0 }: { title: string; sub: string; price: string; onPress: () => void; last?: boolean; index?: number }) {
  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 40).duration(280)}>
      <Tap onPress={onPress} scale={0.99} style={[styles.tripRow, !last && styles.border]}>
        <CarBadge />
        <View style={{ flex: 1 }}>
          <Text style={styles.tripTitle}>{title}</Text>
          <Text style={styles.tripSub}>{sub}</Text>
        </View>
        <Text style={styles.price}>₼{price}</Text>
      </Tap>
    </Animated.View>
  );
}

export function ListRow({ icon, label, onPress, last, green }: { icon?: keyof typeof Ionicons.glyphMap; label: string; onPress: () => void; last?: boolean; green?: boolean }) {
  return (
    <Tap onPress={onPress} scale={0.99} style={[styles.listRow, !last && styles.border]}>
      {icon && <Ionicons name={icon} size={px(40)} color="#555" />}
      <Text style={[styles.listText, green && { color: GREEN }]}>{label}</Text>
      <Ionicons name="chevron-forward" size={px(36)} color="#777" />
    </Tap>
  );
}

const styles = StyleSheet.create({
  bar: { height: px(92), justifyContent: 'center' },
  back: { alignSelf: 'flex-start', height: px(92), justifyContent: 'center', paddingHorizontal: px(40) },
  exit: { position: 'absolute', right: px(40), top: 0, height: px(92), justifyContent: 'center' },
  exitText: { fontSize: px(24), fontWeight: '600', color: GREEN },
  tripRow: { flexDirection: 'row', alignItems: 'center', gap: px(16), paddingVertical: px(24) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  tripTitle: { fontSize: px(27), lineHeight: px(41), color: INK },
  tripSub: { fontSize: px(22), color: GRAY, marginTop: px(2) },
  price: { fontSize: px(27), fontWeight: '600', color: INK, alignSelf: 'center' },
  listRow: { flexDirection: 'row', alignItems: 'center', gap: px(22), minHeight: px(102), paddingVertical: px(16) },
  listText: { flex: 1, fontSize: px(25), lineHeight: px(40), color: INK },
});
