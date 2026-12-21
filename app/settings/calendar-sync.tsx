import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CarCalendar } from '../../src/components/ui/Illustrations';
import { Toggle } from '../../src/components/ui/Toggle';
import { INK, Tap } from '../../src/components/ui/ui';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

export default function CalendarSync() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { profile, update } = useProfile();
  const on = profile.calendarAccess;
  return (
    <View style={{ flex: 1, backgroundColor: '#fff', paddingTop: insets.top }}>
      <Pressable onPress={() => router.back()} hitSlop={16} style={styles.x}>
        <Ionicons name="close" size={px(46)} color={INK} />
      </Pressable>
      <ScrollView contentContainerStyle={{ paddingHorizontal: px(40), paddingBottom: px(40) }} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(320)} style={{ alignItems: 'center', marginTop: px(60), marginLeft: -px(20) }}>
          <CarCalendar />
        </Animated.View>
        <Text style={styles.h1}>Tətbiqinizlə sinxronlaşan səyahətlər</Text>
        <View style={styles.subRow}>
          <Text style={styles.h2}>Tətbiqdaxili tövsiyələr</Text>
          <View style={[styles.pill, on && { backgroundColor: '#E3F4EC' }]}>
            <Text style={[styles.pillText, on && { color: '#1F7A55' }]}>{on ? 'Aktivdir' : 'Aktiv deyil'}</Text>
          </View>
        </View>
        <Text style={styles.p}>Göstərilən ünvanları ehtiva edən təqvim tədbirlərinə görə səyahət tövsiyələri alın</Text>
        <Text style={styles.need}>Giriş tələb olunur:</Text>
        <View style={styles.card}>
          <Text style={styles.cardT}>Təqvimə girişə icazə ver</Text>
          <Toggle value={on} onChange={(v) => update({ calendarAccess: v })} />
        </View>
      </ScrollView>
      <View style={{ paddingHorizontal: px(40), paddingBottom: Math.max(insets.bottom, px(40)) + px(20) }}>
        <Tap onPress={() => router.back()} style={styles.done}>
          <Text style={styles.doneText}>Hazır</Text>
        </Tap>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  x: { height: px(92), justifyContent: 'center', paddingHorizontal: px(40), alignSelf: 'flex-start' },
  h1: { fontSize: px(46), lineHeight: px(64), fontWeight: '600', color: INK, marginTop: px(70) },
  subRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: px(32) },
  h2: { fontSize: px(36), lineHeight: px(48), fontWeight: '600', color: INK },
  pill: { backgroundColor: '#FCE8EA', borderRadius: px(10), paddingHorizontal: px(16), paddingVertical: px(10) },
  pillText: { fontSize: px(25), fontWeight: '600', color: '#B3182D' },
  p: { fontSize: px(29), lineHeight: px(44), color: '#333', marginTop: px(14) },
  need: { fontSize: px(26), color: '#666', marginTop: px(36), marginBottom: px(12) },
  card: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#EEEFEF', borderRadius: px(26), height: px(87), paddingLeft: px(34), paddingRight: px(16) },
  cardT: { fontSize: px(28), fontWeight: '600', color: INK },
  done: { height: px(92), borderRadius: px(46), backgroundColor: '#EEEFEF', alignItems: 'center', justifyContent: 'center' },
  doneText: { fontSize: px(31), fontWeight: '600', color: INK },
});
