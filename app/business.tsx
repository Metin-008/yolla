import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BusinessHero } from '../src/components/ui/Illustrations';
import { GREEN, INK, PrimaryButton, Tap } from '../src/components/ui/ui';
import { px } from '../src/theme';

const items = [
  'Biznes profilini şirkətinizin xərc təminatçısına bağlayın',
  'ƏDV qəbzlərinin iş e-poçt ünvanınıza göndərilməsini təmin edin',
  'Səyahət təfərrüatları ilə aylıq hesabatları görün',
  'Lazım olarsa ikinci ödəniş kartı əlavə edin',
];

export default function Business() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: '#fff', paddingTop: insets.top }}>
      <Pressable onPress={() => router.back()} hitSlop={16} style={styles.back}>
        <Ionicons name="arrow-back" size={px(46)} color={INK} />
      </Pressable>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingHorizontal: px(40) }}>
        <Animated.View entering={FadeInDown.duration(320)} style={{ alignItems: 'center', marginTop: px(30) }}>
          <BusinessHero />
        </Animated.View>
        <Text style={styles.h}>İş səyahətlərinizi rahat şəkildə xərcə çevirin</Text>
        <Text style={styles.sub}>Yolla Biznes Profili ilə tanış olun</Text>
        <View style={{ marginTop: px(34), paddingLeft: px(6) }}>
          {items.map((t) => (
            <View key={t} style={styles.item}>
              <Ionicons name="checkmark" size={px(36)} color={GREEN} style={{ width: px(48), marginTop: px(2) }} />
              <Text style={styles.t}>{t}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
      <View style={{ paddingHorizontal: px(40), paddingBottom: Math.max(insets.bottom, px(30)) + px(14) }}>
        <PrimaryButton label="Başlayın" onPress={() => Alert.alert('Biznes profili', 'Biznes profili qurulması sınaq versiyasında hələ aktiv deyil.')} />
        <Text style={styles.foot}>Bütün komandanız üçün nəqliyyat lazımdır?</Text>
        <Tap style={{ alignSelf: 'center' }}>
          <Text style={styles.link}>Bizneslər üçün Yolla hesabı yaradın</Text>
        </Tap>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  back: { height: px(92), justifyContent: 'center', paddingHorizontal: px(40), alignSelf: 'flex-start' },
  h: { fontSize: px(40), lineHeight: px(54), fontWeight: '600', color: INK, textAlign: 'center', marginTop: px(30), paddingHorizontal: px(20) },
  sub: { fontSize: px(28), color: '#666', textAlign: 'center', marginTop: px(22) },
  item: { flexDirection: 'row', marginBottom: px(10) },
  t: { flex: 1, fontSize: px(28), lineHeight: px(44), color: '#555' },
  foot: { fontSize: px(26), color: '#555', textAlign: 'center', marginTop: px(28) },
  link: { fontSize: px(29), color: GREEN, marginTop: px(8) },
});
