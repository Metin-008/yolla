import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GRAY, GREEN, INK, LINE, PrimaryButton, Tap } from '../../src/components/ui/ui';
import { px } from '../../src/theme';

const MINT = '#E8F5EE';

function Illustration() {
  return (
    <View style={{ width: px(340), height: px(300) }}>
      <View style={styles.shield}>
        <Ionicons name="shield" size={px(290)} color="#A5ADAB" />
      </View>
      <View style={styles.card}>
        <View style={styles.cardPhoto} />
        <View style={{ flex: 1, gap: px(10) }}>
          <View style={[styles.cardLine, { width: '100%' }]} />
          <View style={[styles.cardLine, { width: '70%' }]} />
          <View style={[styles.cardLine, { width: '85%' }]} />
        </View>
      </View>
      <View style={styles.badge}>
        <Ionicons name="checkmark" size={px(60)} color="#fff" />
      </View>
    </View>
  );
}

export default function Verify() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const items = ['Pasportunuz, şəxsiyyət vəsiqəniz, yaşayış icazəniz və ya sürücülük vəsiqəniz', 'Selfi çəkmək üçün telefonunuz'];

  return (
    <View style={styles.root}>
      <View style={styles.hero}>
        <Tap onPress={() => router.back()} style={styles.close} wrap={styles.closeWrap}>
          <Ionicons name="close" size={px(40)} color={INK} />
        </Tap>
        <Illustration />
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: px(40) }} showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        <Animated.Text entering={FadeInDown.delay(100).duration(320)} style={styles.h1}>
          Kimliyinizi təsdiqləyin
        </Animated.Text>
        <Animated.Text entering={FadeInDown.delay(160).duration(320)} style={styles.p}>
          Hesabınızı qorumaq üçün kimliyinizi yoxlamalıyıq. Bu təxminən 1-3 dəqiqə çəkir. Sizə lazım olacaq:
        </Animated.Text>
        <View style={{ marginTop: px(26) }}>
          {items.map((t, i) => (
            <Animated.View key={t} entering={FadeInDown.delay(220 + i * 70).duration(320)} style={[styles.item, i === 0 && styles.border, i === 1 && styles.border]}>
              <View style={styles.check}>
                <Ionicons name="checkmark" size={px(26)} color="#fff" />
              </View>
              <Text style={styles.itemText}>{t}</Text>
            </Animated.View>
          ))}
        </View>
        <Text style={styles.link}>Bunun əvəzinə əl ilə təsdiqlə</Text>
        <Animated.Text entering={FadeIn.delay(400)} style={styles.legal}>
          Davam etməklə Yolla-nın üz tanıma ilə selfinizin kimliyinizə uyğun olduğunu yoxlamasına icazə verirsiniz. Əksər yoxlamalar 10 saniyədən az çəkir. İcazəni istədiyiniz vaxt geri ala bilərsiniz. Ətraflı üçün <Text style={{ color: GREEN }}>Məxfilik Bildirişimizə</Text> baxın.
        </Animated.Text>
      </ScrollView>

      <View style={{ paddingHorizontal: px(40), paddingTop: px(16), paddingBottom: Math.max(insets.bottom, px(30)) + px(10) }}>
        <PrimaryButton label="Davam et" onPress={() => router.push('/verify/country')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  hero: { height: px(490), backgroundColor: MINT, alignItems: 'center', justifyContent: 'center', borderTopLeftRadius: px(28), borderTopRightRadius: px(28) },
  closeWrap: { position: 'absolute', top: px(20), left: px(27), zIndex: 2 },
  close: { width: px(80), height: px(80), borderRadius: px(40), backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 4 },
  shield: { position: 'absolute', right: px(40), top: 0 },
  card: { position: 'absolute', left: 0, top: px(96), width: px(170), height: px(125), borderRadius: px(10), backgroundColor: '#8EE6B6', padding: px(14), flexDirection: 'row', gap: px(12), alignItems: 'center' },
  cardPhoto: { width: px(52), height: px(60), borderRadius: px(6), backgroundColor: '#fff' },
  cardLine: { height: px(7), borderRadius: px(4), backgroundColor: '#2E9B63' },
  badge: { position: 'absolute', right: 0, top: px(4), width: px(104), height: px(104), borderRadius: px(52), backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  h1: { fontSize: px(47), lineHeight: px(57), fontWeight: '600', color: INK, marginTop: px(26) },
  p: { fontSize: px(24), lineHeight: px(38), color: GRAY, marginTop: px(14) },
  item: { flexDirection: 'row', alignItems: 'center', gap: px(26), paddingVertical: px(20) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  check: { width: px(40), height: px(40), borderRadius: px(20), backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  itemText: { flex: 1, fontSize: px(25), lineHeight: px(38), color: INK },
  link: { fontSize: px(21), color: GREEN, marginTop: px(26) },
  legal: { fontSize: px(20), lineHeight: px(26), color: GRAY, marginTop: px(70), marginBottom: px(20) },
});
