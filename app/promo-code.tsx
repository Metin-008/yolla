import { useState } from 'react';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { FormScreen, GRAY, GREEN, INK, PrimaryButton } from '../src/components/ui/ui';
import { useProfile } from '../src/store';
import { px } from '../src/theme';

export default function PromoCode() {
  const router = useRouter();
  const { profile, update } = useProfile();
  const [code, setCode] = useState('');
  const [err, setErr] = useState(false);

  const apply = () => {
    const c = code.trim().toUpperCase();
    if (c.length < 4 || profile.promos.some((p) => p.id === c)) return setErr(true);
    update({ promos: [...profile.promos, { id: c, title: `${c} promokodu`, max: '₼2', left: '30 gün qalıb', applied: false }] });
    router.back();
  };

  return (
    <FormScreen title="Promokod daxil edin" titleSize={40} footer={<PrimaryButton label="Tətbiq et" onPress={apply} />}>
      <View style={[styles.box, err && styles.err]}>
        <Text style={styles.label}>Promokod</Text>
        <TextInput
          value={code}
          onChangeText={(t) => {
            setErr(false);
            setCode(t);
          }}
          autoFocus
          autoCapitalize="characters"
          autoCorrect={false}
          selectionColor={GREEN}
          style={styles.input}
        />
      </View>
      <Text style={[styles.hint, err && { color: '#D93B3B' }]}>{err ? 'Bu promokod yanlışdır və ya artıq əlavə olunub.' : 'Bu promosiya növbəti səyahətinizə tətbiq olunacaq'}</Text>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  box: { height: px(99), borderRadius: px(14), borderWidth: 3, borderColor: GREEN, paddingHorizontal: px(24), justifyContent: 'center', marginTop: px(4) },
  err: { borderColor: '#D93B3B' },
  label: { fontSize: px(26), color: GRAY },
  input: { fontSize: px(29), color: INK, padding: 0, height: px(40) },
  hint: { fontSize: px(25), lineHeight: px(36), color: '#666', marginTop: px(14), marginLeft: px(1) },
});
