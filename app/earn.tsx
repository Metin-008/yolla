import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Alert, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { FormScreen, INK, LINE, Tap } from '../src/components/ui/ui';
import { px } from '../src/theme';

const rows = ['Yolla sürücüsü ol', 'Yolla Yemək kuryeri ol'];

export default function Earn() {
  return (
    <FormScreen title="Yolla ilə qazan" titleSize={40}>
      <Text style={styles.p}>Həftəlik ödənişlərlə, öz qrafikinizə uyğun qazanın</Text>
      {rows.map((r, i) => (
        <Animated.View key={r} entering={FadeInDown.delay(50 + i * 50).duration(280)}>
          <Tap onPress={() => Alert.alert(r, 'Bu bölmə sınaq versiyasında hələ aktiv deyil.')} scale={0.99} style={[styles.row, i < rows.length - 1 && styles.border]}>
            <MaterialCommunityIcons name="cash" size={px(40)} color="#555" style={{ width: px(46) }} />
            <Text style={styles.t}>{r}</Text>
            <Ionicons name="chevron-forward" size={px(32)} color="#777" />
          </Tap>
        </Animated.View>
      ))}
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  p: { fontSize: px(29), lineHeight: px(44), color: INK, marginTop: px(20), marginBottom: px(10), marginLeft: px(1) },
  row: { flexDirection: 'row', alignItems: 'center', gap: px(22), height: px(94) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  t: { flex: 1, fontSize: px(28), color: INK },
});
