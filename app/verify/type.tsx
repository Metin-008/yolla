import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { FormScreen, GRAY, INK, LINE, PrimaryButton, Radio } from '../../src/components/ui/ui';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

const types = [
  { id: 'id', title: 'Şəxsiyyət vəsiqəsi', tag: 'TÖVSİYƏ OLUNUR' },
  { id: 'permit', title: 'Yaşayış icazəsi' },
  { id: 'license', title: 'Sürücülük vəsiqəsi' },
  { id: 'passport', title: 'Pasport' },
];

export default function IdType() {
  const router = useRouter();
  const { update } = useProfile();
  const [sel, setSel] = useState<string | null>(null);

  const capture = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return Alert.alert('İcazə lazımdır', 'Sənədin şəklini çəkmək üçün kameraya icazə verin.');
    const r = await ImagePicker.launchCameraAsync({ quality: 0.8 });
    if (r.canceled) return;
    update({ idVerified: true });
    Alert.alert('Göndərildi', 'Sənədiniz yoxlamaya göndərildi.', [{ text: 'Oldu', onPress: () => router.dismissAll() }]);
  };

  return (
    <FormScreen title="Kimlik növünü seçin" footer={<PrimaryButton label="Şəkil çək" disabled={!sel} onPress={capture} />}>
      <Text style={styles.sub}>Seçilən sənədin şəklini çəkməyə hazır olun.</Text>
      {types.map((t, i) => (
        <Animated.View key={t.id} entering={FadeInDown.delay(80 + i * 60).duration(300)}>
          <Pressable onPress={() => setSel(t.id)} style={[styles.row, i < types.length - 1 && styles.border, t.tag ? { height: px(100) } : null]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{t.title}</Text>
              {t.tag ? <Text style={styles.tag}>{t.tag}</Text> : null}
            </View>
            <Radio on={sel === t.id} />
          </Pressable>
        </Animated.View>
      ))}
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  sub: { fontSize: px(24), lineHeight: px(38), color: INK, marginBottom: px(16) },
  row: { flexDirection: 'row', alignItems: 'center', height: px(94) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  name: { fontSize: px(25), color: INK },
  tag: { fontSize: px(22), color: GRAY, marginTop: px(4), letterSpacing: 0.3 },
});
