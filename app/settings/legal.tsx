import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { FormScreen, INK, LINE, Tap } from '../../src/components/ui/ui';
import { px } from '../../src/theme';

const rows = [
  { icon: 'human-handsup', title: 'Əlçatanlıq öhdəliyi' },
  { icon: 'bank-outline', title: 'Şərtlər və qaydalar' },
  { icon: 'text-box-outline', title: 'Məxfilik bildirişi' },
] as const;

export default function Legal() {
  return (
    <FormScreen title="Hüquqi" titleSize={40}>
      {rows.map((r, i) => (
        <Animated.View key={r.title} entering={FadeInDown.delay(40 + i * 50).duration(280)}>
          <Tap scale={0.99} style={[styles.row, i < rows.length - 1 && styles.border]}>
            <MaterialCommunityIcons name={r.icon as any} size={px(38)} color="#555" style={{ width: px(46) }} />
            <Text style={styles.t}>{r.title}</Text>
            <Ionicons name="chevron-forward" size={px(32)} color="#777" />
          </Tap>
        </Animated.View>
      ))}
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: px(22), height: px(94) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  t: { flex: 1, fontSize: px(27), color: INK },
});
