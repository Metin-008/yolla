import { useState } from 'react';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { Alert, NativeScrollEvent, NativeSyntheticEvent, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CarSide } from '../src/components/map/CarSide';
import { GREEN, INK, LINE, Radio, Tap } from '../src/components/ui/ui';
import { useProfile } from '../src/store';
import { px } from '../src/theme';

const DARK = '#0F2E1F';
const BTN = '#2A8A5B';

function Logo({ size = 1 }: { size?: number }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: px(14 * size) }}>
      <Text style={{ fontSize: px(84 * size), lineHeight: px(96 * size), fontWeight: '700', color: '#fff', letterSpacing: -2 }}>Yolla</Text>
      <View style={{ width: px(66 * size), height: px(66 * size), borderRadius: px(14 * size), backgroundColor: BTN, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name="add" size={px(54 * size)} color="#fff" />
      </View>
    </View>
  );
}

function Coin({ style }: { style: any }) {
  return <View style={[{ width: px(34), height: px(34), borderRadius: px(17), backgroundColor: '#E3B23C', borderWidth: 3, borderColor: '#B98616' }, style]} />;
}
function PlusMark({ style }: { style: any }) {
  return <Ionicons name="add" size={px(46)} color="#2DA566" style={[{ position: 'absolute' }, style]} />;
}
function Burger({ style }: { style: any }) {
  return (
    <View style={[{ position: 'absolute', width: px(64) }, style]}>
      <View style={{ height: px(26), borderTopLeftRadius: px(30), borderTopRightRadius: px(30), backgroundColor: '#D68B3C' }} />
      <View style={{ height: px(8), backgroundColor: '#5BB04A', marginTop: px(2) }} />
      <View style={{ height: px(12), borderRadius: px(6), backgroundColor: '#6B3A24', marginTop: px(2) }} />
      <View style={{ height: px(8), backgroundColor: '#E2B22F', marginTop: px(2) }} />
      <View style={{ height: px(16), borderBottomLeftRadius: px(14), borderBottomRightRadius: px(14), backgroundColor: '#D68B3C', marginTop: px(2) }} />
    </View>
  );
}

const benefits = [
  { icon: 'cash-refund', t: '15%-ə qədər geri ödəniş', d: 'Premium, planlı və hava limanı səyahətlərində 15%, digər bütün səyahətlərdə 10%' },
  { icon: 'bike-fast', t: 'Pulsuz çatdırılma', d: 'Uyğun Yolla Yemək sifarişlərində' },
  { icon: 'tag', t: 'Xüsusi endirimlər', d: 'Yolla Yemək-də üzvlərə özəl təkliflər və fürsətlər' },
  { icon: 'sale', t: 'Xidmət haqqı endirimi', d: 'Uyğun Yolla Yemək sifarişlərində' },
  { icon: 'car-hatchback', t: 'Daha yaxşı səyahət əlçatanlığı', d: 'Tələbat yüksək olanda belə səyahət sorğusu daha çox sürücüyə çatır' },
  { icon: 'pause', t: 'İstədiyin vaxt dayandır', d: 'Fasilə ver və hazır olanda davam et' },
] as const;

export default function Plus() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [plan, setPlan] = useState<'m' | 'y'>('m');
  const [sticky, setSticky] = useState(false);
  const [sheet, setSheet] = useState(false);
  const { profile } = useProfile();
  const [pay, setPay] = useState('wallet');

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => setSticky(e.nativeEvent.contentOffset.y > px(330));
  const join = () => {
    setSheet(false);
    Alert.alert('Xoş gəldiniz!', 'Yolla Plus üzvlüyünüz aktivləşdirildi (sınaq).', [{ text: 'Oldu', onPress: () => router.back() }]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F1F2F2' }}>
      <StatusBar style="light" />
      <ScrollView onScroll={onScroll} scrollEventThrottle={16} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: px(60) }}>
        <View style={[styles.hero, { paddingTop: insets.top }]}>
          <Pressable onPress={() => router.back()} hitSlop={16} style={styles.back}>
            <Ionicons name="arrow-back" size={px(46)} color="#fff" />
          </Pressable>
          {/* bəzək */}
          <Coin style={{ position: 'absolute', left: px(24), top: insets.top + px(170) }} />
          <PlusMark style={{ left: px(98), top: insets.top + px(160) }} />
          <Burger style={{ left: px(34), top: insets.top + px(210) }} />
          <View style={{ position: 'absolute', right: px(-10), top: insets.top + px(170) }}>
            <CarSide w={px(110)} />
          </View>
          <Coin style={{ position: 'absolute', right: px(112), top: insets.top + px(250) }} />
          <PlusMark style={{ right: px(24), top: insets.top + px(270) }} />

          <View style={{ alignItems: 'center', marginTop: px(8) }}>
            <Logo />
          </View>
          <Text style={styles.h1}>Xüsusi üstünlüklər.{'\n'}Yalnız üzvlər üçün.</Text>
          <Text style={styles.sub}>Pulsuz sına – üzvlər hər ay orta hesabla ₼9-dan çox qənaət edir</Text>

          <Tap onPress={() => setPlan('m')} scale={0.99} wrap={{ marginTop: px(34) }} style={[styles.plan, plan === 'm' && styles.planOn]}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.pT, plan !== 'm' && styles.dim]}>Aylıq</Text>
              <Text style={[styles.pS, plan !== 'm' && styles.dim]}>₼4,99 / ay</Text>
            </View>
            <View style={[styles.ring, plan === 'm' && styles.ringOn]}>{plan === 'm' && <View style={styles.dot} />}</View>
          </Tap>
          <Tap onPress={() => setPlan('y')} scale={0.99} wrap={{ marginTop: px(20) }} style={[styles.plan, plan === 'y' && styles.planOn]}>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: px(14) }}>
                <Text style={[styles.pT, plan !== 'y' && styles.dim]}>İllik</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>ƏN YAXŞI DƏYƏR</Text>
                </View>
              </View>
              <Text style={[styles.pS, plan !== 'y' && styles.dim]}>₼39 / il (₼3,25 / ay)</Text>
            </View>
            <View style={[styles.ring, plan === 'y' && styles.ringOn]}>{plan === 'y' && <View style={styles.dot} />}</View>
          </Tap>

          <Tap onPress={() => setSheet(true)} style={styles.cta}>
            <Text style={styles.ctaText}>1 ay pulsuz sınayın</Text>
          </Tap>
          <Text style={styles.note}>
            1 ay pulsuz, sonra {plan === 'm' ? 'ayda ₼4,99' : 'ildə ₼39'}
            {'\n'}Üstünlüklər yalnız burada keçərlidir: Azərbaycan
          </Text>
        </View>

        <View style={styles.white}>
          <Text style={styles.wh}>Yolla Plus üstünlükləri</Text>
          {benefits.map((b, i) => (
            <Animated.View key={b.t} entering={FadeInDown.delay(60 + i * 50).duration(280)} style={styles.benefit}>
              <MaterialCommunityIcons name={b.icon as any} size={px(42)} color={GREEN} style={{ width: px(50), marginTop: px(2) }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.bt}>{b.t}</Text>
                <Text style={styles.bd}>{b.d}</Text>
              </View>
            </Animated.View>
          ))}
          <Tap scale={0.99} style={styles.faq}>
            <Text style={styles.q}>?</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.faqT}>Sualınız var?</Text>
              <Text style={styles.faqD}>Yolla Plus-ın necə işlədiyi haqqında ətraflı məlumat alın</Text>
            </View>
            <Ionicons name="chevron-forward" size={px(34)} color="#555" />
          </Tap>
        </View>
      </ScrollView>

      {sticky && (
        <Animated.View entering={FadeIn.duration(160)} exiting={FadeOut.duration(120)} style={[styles.sticky, { paddingTop: insets.top }]}>
          <Pressable onPress={() => router.back()} hitSlop={16} style={styles.stickyBack}>
            <Ionicons name="arrow-back" size={px(46)} color="#fff" />
          </Pressable>
          <Logo size={0.5} />
        </Animated.View>
      )}

      {sheet && (
        <View style={StyleSheet.absoluteFill}>
          <Animated.View entering={FadeIn.duration(200)} exiting={FadeOut.duration(180)} style={styles.backdrop} />
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setSheet(false)} />
          <Animated.View entering={SlideInDown.duration(300)} exiting={SlideOutDown.duration(220)} style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, px(30)) + px(14) }]}>
            <View style={styles.handle} />
            <View style={styles.sheetHead}>
              <Text style={styles.sheetT}>Ödəniş üsulunu seç</Text>
              <Tap onPress={() => setSheet(false)} style={styles.x}>
                <Ionicons name="close" size={px(38)} color="#444" />
              </Tap>
            </View>
            <Tap onPress={() => setPay('wallet')} scale={0.99} style={[styles.payRow, styles.border]}>
              <View style={styles.walletBox}>
                <Ionicons name="wallet-outline" size={px(28)} color="#333" />
              </View>
              <Text style={[styles.payT, { flex: 1, marginLeft: px(4) }]}>Rəqəmsal cüzdan</Text>
              <Radio on={pay === 'wallet'} />
            </Tap>
            {profile.cards.map((c) => (
              <Tap key={c.id} onPress={() => setPay(c.id)} scale={0.99} style={[styles.payRow, styles.border]}>
                <Ionicons name="card" size={px(40)} color="#333" style={{ width: px(46) }} />
                <Text style={[styles.payT, { flex: 1 }]}>
                  {c.brand} •••• {c.last4}
                </Text>
                <Radio on={pay === c.id} />
              </Tap>
            ))}
            <Tap onPress={() => router.push('/add-card')} scale={0.99} style={styles.payRow}>
              <Ionicons name="add" size={px(46)} color="#333" style={{ width: px(46) }} />
              <Text style={[styles.payT, { flex: 1 }]}>Bank/kredi kartı əlavə et</Text>
            </Tap>
            <Tap onPress={join} style={[styles.cta, { marginTop: px(24) }]}>
              <Text style={styles.ctaText}>Yolla Plus-a qoşul</Text>
            </Tap>
            <Text style={styles.legal}>
              Abunəlik seçib yuxarıdakı düyməyə toxunduğunuzda <Text style={styles.legalLink}>Şərtlər və qaydalar</Text>ı qəbul etmiş və tətbiq olunan ödənişlərin tutulmasına razılıq vermiş olursunuz. Abunəlik ləğv edilmədikcə avtomatik yenilənir. Abunəlik haqqına tətbiq olunan vergilər daxildir, lakin ödəniş təşkilatının tətbiq etdiyi komissiyalar daxil deyil.
            </Text>
          </Animated.View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: DARK, borderBottomLeftRadius: px(40), borderBottomRightRadius: px(40), paddingHorizontal: px(40), paddingBottom: px(34) },
  back: { height: px(92), justifyContent: 'center', alignSelf: 'flex-start', marginLeft: -px(0) },
  h1: { fontSize: px(40), lineHeight: px(52), fontWeight: '500', color: '#F2F5F2', textAlign: 'center', marginTop: px(54) },
  sub: { fontSize: px(23), lineHeight: px(35), color: '#EAF0EA', textAlign: 'center', marginTop: px(18), paddingHorizontal: px(10) },
  plan: { flexDirection: 'row', alignItems: 'center', height: px(122), borderRadius: px(14), backgroundColor: '#1B3A2B', paddingHorizontal: px(22), borderWidth: 3, borderColor: 'transparent' },
  planOn: { borderColor: '#fff' },
  pT: { fontSize: px(24), fontWeight: '600', color: '#fff' },
  pS: { fontSize: px(23), color: '#fff', marginTop: px(8) },
  dim: { color: '#B4C2B8' },
  ring: { width: px(40), height: px(40), borderRadius: px(20), borderWidth: 3, borderColor: '#7B8B80', alignItems: 'center', justifyContent: 'center' },
  ringOn: { backgroundColor: '#2A8A5B', borderColor: '#2A8A5B' },
  dot: { width: px(14), height: px(14), borderRadius: px(7), backgroundColor: '#fff' },
  badge: { backgroundColor: '#F5A800', borderRadius: px(6), paddingHorizontal: px(10), paddingVertical: px(4) },
  badgeText: { fontSize: px(17), fontWeight: '700', color: '#3A2A00' },
  cta: { height: px(92), borderRadius: px(46), backgroundColor: BTN, alignItems: 'center', justifyContent: 'center', marginTop: px(34) },
  ctaText: { fontSize: px(27), fontWeight: '600', color: '#fff' },
  note: { fontSize: px(23), lineHeight: px(31), color: '#EAF0EA', textAlign: 'center', marginTop: px(20) },
  white: { backgroundColor: '#fff', borderRadius: px(28), marginTop: px(20), paddingHorizontal: px(40), paddingTop: px(46), paddingBottom: px(36) },
  wh: { fontSize: px(33), lineHeight: px(44), fontWeight: '500', color: INK },
  benefit: { flexDirection: 'row', gap: px(20), marginTop: px(40) },
  bt: { fontSize: px(24), fontWeight: '600', color: INK },
  bd: { fontSize: px(24), lineHeight: px(35), color: '#666', marginTop: px(8) },
  faq: { flexDirection: 'row', alignItems: 'center', gap: px(26), backgroundColor: '#E8F4EC', borderRadius: px(26), paddingVertical: px(26), paddingHorizontal: px(28), marginTop: px(50) },
  q: { fontSize: px(70), fontWeight: '700', color: '#1F8A55', width: px(60), textAlign: 'center' },
  faqT: { fontSize: px(26), fontWeight: '600', color: INK },
  faqD: { fontSize: px(23), lineHeight: px(31), color: '#555', marginTop: px(4) },
  sticky: { position: 'absolute', top: 0, left: 0, right: 0, height: undefined, backgroundColor: DARK, paddingBottom: px(18), alignItems: 'center', justifyContent: 'center', minHeight: px(140) },
  stickyBack: { position: 'absolute', left: px(40), bottom: px(24) },
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.45)' },
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#fff', borderTopLeftRadius: px(36), borderTopRightRadius: px(36), paddingHorizontal: px(40) },
  handle: { alignSelf: 'center', width: px(76), height: px(10), borderRadius: px(5), backgroundColor: '#E3E4E4', marginTop: px(14) },
  sheetHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: px(22), marginBottom: px(26) },
  sheetT: { fontSize: px(37), lineHeight: px(47), fontWeight: '600', color: INK },
  x: { width: px(66), height: px(66), borderRadius: px(33), backgroundColor: '#EEEFEF', alignItems: 'center', justifyContent: 'center' },
  payRow: { flexDirection: 'row', alignItems: 'center', gap: px(26), height: px(94) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  walletBox: { width: px(46), height: px(34), borderRadius: px(6), borderWidth: 1.5, borderColor: '#333', alignItems: 'center', justifyContent: 'center' },
  payT: { fontSize: px(27), color: INK },
  legal: { fontSize: px(22), lineHeight: px(30), color: '#555', marginTop: px(22) },
  legalLink: { color: GREEN, textDecorationLine: 'underline' },
});
