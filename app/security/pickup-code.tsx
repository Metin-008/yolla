import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { FormScreen, GREEN, INK } from '../../src/components/ui/ui';
import { Toggle } from '../../src/components/ui/Toggle';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

const points = [
  'Sürücünüzlə unikal kodu uyğunlaşdıraraq hər səyahəti təsdiqləyin',
  'Düzgün avtomobildə, düzgün sürücü ilə olduğunuzu bilərək özünüzü daha etibarlı hiss edin',
  'Sizə göndərilən avtomobili səhvən başqasının götürməsinin qarşısını alın',
];

export default function PickupCode() {
  const { profile, update } = useProfile();
  return (
    <FormScreen title="Alış kodu">
      {points.map((t, i) => (
        <Animated.View key={t} entering={FadeInDown.delay(40 + i * 60).duration(300)} style={styles.point}>
          <Ionicons name="checkmark" size={px(38)} color={GREEN} style={{ width: px(40), marginTop: px(2) }} />
          <Text style={styles.pointText}>{t}</Text>
        </Animated.View>
      ))}

      <View style={styles.card}>
        <View style={styles.cardRow}>
          <Text style={styles.cardText}>Alış kodunu aktivləşdir</Text>
          <Toggle value={profile.pickupCode} onChange={(v) => update({ pickupCode: v, ...(v ? {} : { nightOnly: false }) })} />
        </View>
        {profile.pickupCode && (
          <Animated.View entering={FadeIn.duration(220)} >
            <View style={styles.divider} />
            <View style={styles.cardRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardText}>Yalnız gecə səyahətləri üçün</Text>
                <Text style={styles.cardSub}>20:00–06:00</Text>
              </View>
              <Toggle value={profile.nightOnly} onChange={(v) => update({ nightOnly: v })} />
            </View>
          </Animated.View>
        )}
      </View>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  point: { flexDirection: 'row', gap: px(21), marginTop: px(40) },
  pointText: { flex: 1, fontSize: px(25), lineHeight: px(38), color: '#666' },
  card: { marginTop: px(34), backgroundColor: '#EEEFEF', borderRadius: px(26), paddingHorizontal: px(41), paddingVertical: px(36) },
  cardRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardText: { fontSize: px(25), color: INK },
  cardSub: { fontSize: px(22), color: '#666', marginTop: px(6) },
  divider: { height: StyleSheet.hairlineWidth * 2, backgroundColor: '#D9DBDB', marginVertical: px(26) },
});
