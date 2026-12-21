import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GRAY, GREEN, INK, LINE, PrimaryButton, Tap } from '../../src/components/ui/ui';
import { countryByCode } from '../../src/data/countries';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

/** Palma ağacı olan ada (öz çəkimim). */
function Island() {
  const leaf = (rot: string, l: number, t: number, w = 80) => (
    <View style={{ position: 'absolute', left: px(l), top: px(t), width: px(w), height: px(20), borderRadius: px(10), backgroundColor: '#35B47C', transform: [{ rotate: rot }] }} />
  );
  return (
    <View style={{ width: px(240), height: px(270) }}>
      {leaf('-35deg', 20, 24)}
      {leaf('-8deg', 70, 4, 90)}
      {leaf('30deg', 130, 18)}
      {leaf('60deg', 126, 52, 70)}
      {leaf('-60deg', 36, 54, 70)}
      <View style={{ position: 'absolute', left: px(120), top: px(36), width: px(16), height: px(200), borderRadius: px(8), backgroundColor: '#A38567', transform: [{ rotate: '4deg' }] }} />
      <View style={{ position: 'absolute', left: px(100), top: px(40), width: px(34), height: px(30), borderRadius: px(15), backgroundColor: '#8C5B44' }} />
      {/* ada */}
      <View style={{ position: 'absolute', left: px(4), bottom: px(4), width: px(232), height: px(34), borderRadius: px(116), backgroundColor: '#3B8FB8' }} />
      <View style={{ position: 'absolute', left: px(40), bottom: px(20), width: px(160), height: px(30), borderRadius: px(80), backgroundColor: '#C9A877' }} />
      {/* insan */}
      <View style={{ position: 'absolute', left: px(86), top: px(112), width: px(24), height: px(26), borderRadius: px(12), backgroundColor: '#8A5238' }} />
      <View style={{ position: 'absolute', left: px(78), top: px(136), width: px(40), height: px(48), borderRadius: px(14), backgroundColor: '#2DBE6C' }} />
      <View style={{ position: 'absolute', left: px(84), top: px(178), width: px(28), height: px(60), borderRadius: px(10), backgroundColor: '#17191A' }} />
      <View style={{ position: 'absolute', left: px(82), top: px(232), width: px(32), height: px(16), borderRadius: px(8), backgroundColor: '#F1F1F4' }} />
    </View>
  );
}

export default function Contacts() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { profile, setDraft } = useProfile();
  const list = profile.trusted;

  const back = (
    <Pressable onPress={() => router.back()} hitSlop={16} style={styles.back}>
      <Ionicons name="arrow-back" size={px(46)} color={INK} />
    </Pressable>
  );

  const startAdd = () => {
    setDraft({ first: '__reset' });
    router.push('/security/add-contact');
  };

  if (list.length > 0) {
    return (
      <View style={{ flex: 1, backgroundColor: '#fff', paddingTop: insets.top }}>
        {back}
        <Text style={styles.title}>Etibarlı şəxslər</Text>
        <ScrollView contentContainerStyle={{ paddingHorizontal: px(40), paddingBottom: px(160) }}>
          {list.map((c, i) => (
            <Animated.View key={c.id} entering={FadeInDown.delay(i * 50).duration(280)} style={[styles.person, i < list.length - 1 && styles.border]}>
              <View style={styles.initial}>
                <Text style={styles.initialText}>{c.first[0]?.toUpperCase()}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.pName}>
                  {c.first} {c.last}
                </Text>
                <Text style={styles.pSub}>
                  +{countryByCode(c.country).dial}
                  {c.phone} · {c.relation || 'Əlaqə seçilməyib'}
                </Text>
              </View>
            </Animated.View>
          ))}
        </ScrollView>
        <View style={{ paddingHorizontal: px(40), paddingBottom: Math.max(insets.bottom, px(40)) + px(20) }}>
          <PrimaryButton label="Şəxs əlavə et" onPress={startAdd} />
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', paddingTop: insets.top }}>
      {back}
      <Animated.View entering={FadeInDown.duration(320)} style={styles.center}>
        <Island />
        <Text style={styles.emptyTitle}>Şəxs əlavə edilməyib</Text>
        <Text style={styles.emptySub}>Təhlükəsizliyiniz üçün, fövqəladə vəziyyətdə zəng edə biləcəyimiz ən azı bir şəxs əlavə edin</Text>
      </Animated.View>
      <View style={{ paddingHorizontal: px(40), paddingBottom: Math.max(insets.bottom, px(30)) + px(20) }}>
        <PrimaryButton label="Kontaktlardan əlavə et" onPress={() => router.push('/security/pick-contact')} />
        <Tap onPress={startAdd} style={styles.manual}>
          <Text style={styles.manualText}>Əl ilə əlavə et</Text>
        </Tap>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  back: { height: px(92), justifyContent: 'center', paddingHorizontal: px(40), alignSelf: 'flex-start' },
  title: { fontSize: px(40), lineHeight: px(52), fontWeight: '600', color: INK, paddingHorizontal: px(41), marginTop: px(13), marginBottom: px(24) },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: px(100), paddingTop: px(40) },
  emptyTitle: { fontSize: px(45), lineHeight: px(56), fontWeight: '600', color: INK, marginTop: px(24), textAlign: 'center' },
  emptySub: { fontSize: px(25), lineHeight: px(38), color: '#666', textAlign: 'center', marginTop: px(14) },
  manual: { alignItems: 'center', justifyContent: 'center', height: px(100), marginTop: px(8) },
  manualText: { fontSize: px(28), fontWeight: '600', color: GREEN },
  person: { flexDirection: 'row', alignItems: 'center', gap: px(22), paddingVertical: px(24) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  initial: { width: px(66), height: px(66), borderRadius: px(33), backgroundColor: '#E3F4EC', alignItems: 'center', justifyContent: 'center' },
  initialText: { fontSize: px(26), fontWeight: '600', color: GREEN },
  pName: { fontSize: px(27), color: INK },
  pSub: { fontSize: px(23), color: GRAY, marginTop: px(4) },
});
