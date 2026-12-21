import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GREEN, INK, LINE } from '../src/components/ui/ui';
import { px } from '../src/theme';

const BG = '#F7F8F8';
const MUTED = '#5F6665';

const tips = [
  'Hörmətli və düşüncəli olun. Hər kəsin təhlükəsiz hiss etməsi və bir-birinə hörmət etməsi vacibdir. Başqasının avtomobilində olarkən səs tonunuza diqqət edin və sizinlə necə rəftar olunmasını istəyirsinizsə, sürücüyə də elə yanaşın.',
  'Avtomobili olduğu vəziyyətdə tərk edin. Düşəndə zibilinizi və şəxsi əşyalarınızı özünüzlə götürün. Sürücülər yaratdığınız dağınıqlığı təmizləməyə görə məsuliyyət daşımır.',
  'Qapıları yavaşca bağlayın. Minərkən və ya düşərkən qapını çırpmayın. Avtomobilə necə davranılmasını istəyirsinizsə, başqalarının avtomobilinə də elə münasibət göstərin.',
  'Təhlükəsizlik kəmərinizi taxın. Kəmərin taxılması qanunla tələb olunur və həm sizi, həm də sürücünü ciddi xəsarət riskindən qoruyur.',
];

/** Reytinq mövzusunda öz çəkdiyim sadə personaj. */
function Illustration() {
  return (
    <View style={styles.illu}>
      <View style={styles.stars}>
        {[0, 1, 2, 3, 4].map((i) => (
          <Ionicons key={i} name="star" size={px(40)} color="#F6C142" />
        ))}
      </View>
      <View style={styles.avatar}>
        <Ionicons name="person" size={px(44)} color="#B5703F" />
      </View>
      <View style={styles.head} />
      <View style={styles.torso} />
      <View style={[styles.leg, { left: px(120), transform: [{ rotate: '8deg' }] }]} />
      <View style={[styles.leg, { left: px(190), transform: [{ rotate: '-4deg' }] }]} />
      <View style={[styles.boot, { left: px(60) }]} />
      <View style={[styles.boot, { left: px(172) }]} />
      <View style={styles.shadow} />
    </View>
  );
}

export default function Rating() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <View style={[styles.head0, { paddingTop: insets.top }]}>
        <Pressable onPress={() => router.back()} hitSlop={16} style={styles.back}>
          <Ionicons name="arrow-back" size={px(46)} color={INK} />
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={{ paddingHorizontal: px(40), paddingBottom: px(160) }}>
        <Illustration />
        <Animated.View entering={FadeInDown.delay(120).duration(320)}>
          <Text style={[styles.h, { marginTop: px(34) }]}>Reytinqiniz necə hesablanır?</Text>
          <Text style={styles.p}>Sürücülər hər səyahətdən sonra sizə 1-5 ulduz arasında qiymət verir. Reytinqiniz son 50 qiymətinizin ortalamasını göstərir.</Text>

          <Text style={[styles.h, { marginTop: px(40) }]}>Reytinqim niyə vacibdir?</Text>
          <Text style={styles.p}>Sürücülər sifarişi qəbul etməzdən əvvəl sərnişinin reytinqini görür. Reytinq aşağıdırsa, sürücü sifarişi rədd etməyi seçə bilər. Yüksək reytinq sifarişinizin qəbul olunma şansını artırır.</Text>

          <Text style={[styles.h, { marginTop: px(40) }]}>Sərnişin davranışı ilə bağlı ipuçları</Text>
          <Text style={styles.p}>Yüksək reytinqi qorumaq üçün bəzi əsas məsləhətlər:</Text>
        </Animated.View>

        <View style={styles.list}>
          {tips.map((t, i) => (
            <Animated.View key={i} entering={FadeInDown.delay(200 + i * 70).duration(320)} style={styles.tip}>
              <View style={styles.check}>
                <Ionicons name="checkmark" size={px(34)} color="#fff" />
              </View>
              <Text style={styles.tipText}>{t}</Text>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },
  head0: { backgroundColor: '#fff' },
  back: { height: px(103), justifyContent: 'center', paddingHorizontal: px(40), alignSelf: 'flex-start', paddingTop: px(6) },
  h: { fontSize: px(35), lineHeight: px(45), fontWeight: '600', color: INK },
  p: { fontSize: px(25), lineHeight: px(35), color: MUTED, marginTop: px(14) },
  list: { marginTop: px(26), borderTopWidth: StyleSheet.hairlineWidth * 2, borderTopColor: LINE },
  tip: { flexDirection: 'row', gap: px(20), paddingVertical: px(21), borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  check: { width: px(54), height: px(54), borderRadius: px(10), backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  tipText: { flex: 1, fontSize: px(25), lineHeight: px(35), fontWeight: '600', color: INK },
  illu: { width: px(300), height: px(500), alignSelf: 'center', marginTop: px(53) },
  stars: { position: 'absolute', left: px(50), top: px(40), flexDirection: 'row', gap: px(4), backgroundColor: '#2DA566', paddingHorizontal: px(12), paddingVertical: px(12), borderRadius: px(10) },
  avatar: { position: 'absolute', left: px(170), top: px(90), width: px(64), height: px(64), borderRadius: px(32), backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  head: { position: 'absolute', left: px(112), top: px(80), width: px(56), height: px(66), borderRadius: px(28), backgroundColor: '#B06A3F' },
  torso: { position: 'absolute', left: px(96), top: px(144), width: px(100), height: px(130), borderRadius: px(36), backgroundColor: '#2DBE6C' },
  leg: { position: 'absolute', top: px(262), width: px(44), height: px(170), borderRadius: px(18), backgroundColor: '#17191A' },
  boot: { position: 'absolute', top: px(424), width: px(70), height: px(44), borderTopRightRadius: px(8), borderBottomLeftRadius: px(8), borderBottomRightRadius: px(24), borderTopLeftRadius: px(26), backgroundColor: '#E9E9EE' },
  shadow: { position: 'absolute', left: px(30), bottom: px(10), width: px(240), height: px(20), borderRadius: px(120), backgroundColor: 'rgba(0,0,0,0.06)' },
});
