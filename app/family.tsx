import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FamilyHero } from '../src/components/ui/Illustrations';
import { GREEN, INK, LINE, PrimaryButton } from '../src/components/ui/ui';
import { px } from '../src/theme';

const points = [
  { icon: 'shield-check', t: 'Ailənizin səyahətlərini izləmək və təhlükəsizliyini təmin etmək üçün real vaxt yenilikləri alın' },
  { icon: 'credit-card', t: 'Bütün ailəniz üçün ödənişləri paylaşılan bir ödəniş üsulu ilə idarə edin' },
  { icon: 'account-multiple', t: 'Ən çoxu 9 ailə üzvü üçün səyahət tarixçəsini və xərcləri izləyin' },
] as const;

export default function Family() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.hero}>
          <FamilyHero />
        </View>
        <View style={{ paddingHorizontal: px(40) }}>
          <Text style={styles.h}>Ailə profili ilə ailənizi təhlükəsiz və əlaqədə saxlayın</Text>
          <View style={{ marginTop: px(34) }}>
            {points.map((pt, i) => (
              <Animated.View key={pt.t} entering={FadeInDown.delay(60 + i * 60).duration(280)} style={[styles.row, i < points.length - 1 && styles.border]}>
                <MaterialCommunityIcons name={pt.icon as any} size={px(40)} color={GREEN} style={{ width: px(48) }} />
                <Text style={styles.t}>{pt.t}</Text>
              </Animated.View>
            ))}
          </View>
        </View>
      </ScrollView>
      <Pressable onPress={() => router.back()} style={styles.x}>
        <Ionicons name="close" size={px(44)} color={INK} />
      </Pressable>
      <View style={{ paddingHorizontal: px(40), paddingBottom: Math.max(insets.bottom, px(30)) + px(10) }}>
        <Text style={styles.legal}>
          Qeydiyyatdan keçməklə <Text style={{ color: GREEN }}>Ailə profili istifadə şərtlərini</Text> qəbul etmiş və <Text style={{ color: GREEN }}>Məxfilik bildirişini</Text> təsdiqləmiş olursunuz.
        </Text>
        <View style={{ marginTop: px(32) }}>
          <PrimaryButton label="Ailə profili yarat" onPress={() => Alert.alert('Ailə profili', 'Ailə profili yaradılması sınaq versiyasında hələ aktiv deyil.')} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { height: px(415), backgroundColor: '#E6F4EC', alignItems: 'center', justifyContent: 'center', borderTopLeftRadius: px(28), borderTopRightRadius: px(28), overflow: 'hidden' },
  x: { position: 'absolute', left: px(26), top: px(20), width: px(80), height: px(80), borderRadius: px(40), backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  h: { fontSize: px(40), lineHeight: px(61), fontWeight: '600', color: INK, marginTop: px(40) },
  row: { flexDirection: 'row', alignItems: 'center', gap: px(20), paddingVertical: px(24) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  t: { flex: 1, fontSize: px(25), lineHeight: px(38), color: INK },
  legal: { fontSize: px(23), lineHeight: px(32), color: '#666' },
});
