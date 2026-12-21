import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import { RectFlag } from '../../src/components/ui/Flag';
import { FormScreen, GRAY, INK, LINE, PrimaryButton, Tap } from '../../src/components/ui/ui';
import { countryByCode } from '../../src/data/countries';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

export default function IdCountry() {
  const router = useRouter();
  const { profile } = useProfile();
  const c = countryByCode(profile.idCountry);
  return (
    <FormScreen title="Kimliyiniz hansı ölkədə verilib?" footer={<PrimaryButton label="Davam et" onPress={() => router.push('/verify/type')} />}>
      <Tap onPress={() => router.push('/verify/country-select')} scale={0.99} style={styles.row}>
        <RectFlag code={c.code} w={px(41)} h={px(27)} />
        <Text style={styles.name}>{c.name}</Text>
        <Text style={styles.change}>Dəyiş</Text>
        <Ionicons name="chevron-forward" size={px(34)} color="#707070" />
      </Tap>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: px(27), height: px(94), borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE, marginTop: px(6) },
  name: { flex: 1, fontSize: px(25), color: INK },
  change: { fontSize: px(23), color: GRAY, marginRight: -px(14) },
});
