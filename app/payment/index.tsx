import { ReactNode } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeOut, LinearTransition, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GRAY, GREEN, INK, LINE, Radio, Tap } from '../../src/components/ui/ui';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

const MINT = '#E8F4EC';
const TILE = '#EEEFEF';
const PAGE = '#F1F2F2';

function PayBadge() {
  return (
    <View style={styles.payBadge}>
      <Text style={styles.payBadgeText}>Pay</Text>
    </View>
  );
}

function CashIcon() {
  return (
    <View style={styles.cash}>
      <View style={styles.cashDot} />
    </View>
  );
}

function LinkRow({ icon, label, onPress, last }: { icon: keyof typeof Ionicons.glyphMap; label: string; onPress: () => void; last?: boolean }) {
  return (
    <Tap onPress={onPress} scale={0.99} style={[styles.row, !last && styles.border]}>
      <Ionicons name={icon} size={px(40)} color="#555" />
      <Text style={styles.rowText}>{label}</Text>
      <Ionicons name="chevron-forward" size={px(36)} color="#444" />
    </Tap>
  );
}

function MethodRow({ icon, label, on, onPress, last }: { icon: ReactNode; label: string; on: boolean; onPress: () => void; last?: boolean }) {
  return (
    <Tap onPress={onPress} scale={0.99} style={[styles.row, !last && styles.border]}>
      <View style={styles.iconBox}>{icon}</View>
      <Text style={styles.rowText}>{label}</Text>
      <Radio on={on} />
    </Tap>
  );
}

export default function Payment() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { profile, update } = useProfile();
  const isCash = profile.payMethod === 'cash';

  const bg = useAnimatedStyle(() => ({ backgroundColor: withTiming(isCash ? TILE : MINT, { duration: 260 }) }));

  return (
    <View style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: px(120) }}>
        <View style={[styles.top, { paddingTop: insets.top }]}>
          <Pressable onPress={() => router.back()} hitSlop={16} style={styles.back}>
            <Ionicons name="arrow-back" size={px(46)} color={INK} />
          </Pressable>
          <Text style={styles.title}>Ödəniş</Text>

          <Animated.View layout={LinearTransition.duration(260)} style={[styles.balance, bg]}>
            <Text style={[styles.balLabel, isCash && { color: GRAY }]}>Yolla balansı</Text>
            <Text style={[styles.balAmount, isCash && { color: '#8A8E8D' }]}>₼{profile.balance}</Text>
            {isCash && (
              <Animated.View entering={FadeIn.duration(220)} exiting={FadeOut.duration(120)}>
                <View style={styles.divider} />
                <Text style={styles.balNote}>Balans bu ödəniş üsulu ilə istifadə olunmur</Text>
              </Animated.View>
            )}
          </Animated.View>

          <Animated.View layout={LinearTransition.duration(260)} style={{ marginTop: px(6), paddingBottom: px(10) }}>
            <LinkRow icon="help-circle-outline" label="Balans nədir?" onPress={() => router.push('/payment/balance-info')} />
            <LinkRow icon="time-outline" label="Balans əməliyyatlarına bax" onPress={() => router.push('/payment/transactions')} last />
          </Animated.View>
        </View>

        <Animated.View layout={LinearTransition.duration(260)} style={styles.methods}>
          <Text style={styles.h2}>Ödəniş üsulları</Text>
          <Animated.View entering={FadeInDown.delay(60).duration(280)}>
            <MethodRow icon={<PayBadge />} label="Mobil ödəniş" on={profile.payMethod === 'wallet'} onPress={() => update({ payMethod: 'wallet' })} />
          </Animated.View>
          <Animated.View entering={FadeInDown.delay(110).duration(280)}>
            <MethodRow icon={<CashIcon />} label="Nağd" on={isCash} onPress={() => update({ payMethod: 'cash' })} />
          </Animated.View>
          {profile.cards.map((c) => (
            <Animated.View key={c.id} entering={FadeInDown.duration(280)}>
              <MethodRow
                icon={<Ionicons name="card" size={px(40)} color="#555" />}
                label={`${c.brand} •••• ${c.last4}`}
                on={profile.payMethod === c.id}
                onPress={() => update({ payMethod: c.id })}
              />
            </Animated.View>
          ))}
          <Tap onPress={() => router.push('/add-card')} scale={0.99} style={styles.row}>
            <View style={styles.iconBox}>
              <Ionicons name="add" size={px(48)} color={INK} style={{ marginLeft: px(-2) }} />
            </View>
            <Text style={styles.rowText}>Bank/kredi kartı əlavə et</Text>
            <Ionicons name="chevron-forward" size={px(36)} color="#B5B8B8" />
          </Tap>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: PAGE },
  top: { backgroundColor: '#fff', borderBottomLeftRadius: px(28), borderBottomRightRadius: px(28), paddingHorizontal: px(40) },
  back: { height: px(92), justifyContent: 'center', alignSelf: 'flex-start' },
  title: { fontSize: px(40), lineHeight: px(52), fontWeight: '600', color: INK, marginTop: px(13), marginHorizontal: px(1) },
  balance: { marginTop: px(22), borderRadius: px(14), paddingHorizontal: px(27), paddingTop: px(22), paddingBottom: px(26) },
  balLabel: { fontSize: px(24), lineHeight: px(31), color: INK },
  balAmount: { fontSize: px(40), lineHeight: px(52), fontWeight: '700', color: INK, marginTop: px(4) },
  divider: { height: StyleSheet.hairlineWidth * 2, backgroundColor: '#D6D8D8', marginTop: px(22) },
  balNote: { fontSize: px(23), color: INK, marginTop: px(24) },
  row: { flexDirection: 'row', alignItems: 'center', gap: px(28), height: px(94) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  rowText: { flex: 1, fontSize: px(25), color: INK },
  methods: { backgroundColor: '#fff', borderRadius: px(28), marginTop: px(15), paddingHorizontal: px(40), paddingTop: px(34), paddingBottom: px(14) },
  h2: { fontSize: px(31), fontWeight: '600', color: INK, marginBottom: px(10) },
  iconBox: { width: px(40), alignItems: 'center', justifyContent: 'center' },
  payBadge: { width: px(41), height: px(27), borderRadius: px(5), borderWidth: 1.5, borderColor: INK, alignItems: 'center', justifyContent: 'center' },
  payBadgeText: { fontSize: px(12), fontWeight: '700', color: INK },
  cash: { width: px(41), height: px(27), borderRadius: px(4), backgroundColor: '#35B873', alignItems: 'center', justifyContent: 'center' },
  cashDot: { width: px(13), height: px(13), borderRadius: px(7), backgroundColor: GREEN, borderWidth: 3, borderColor: '#0E3F2B' },
});
