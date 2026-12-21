import { useState } from 'react';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { FormScreen, GRAY, LabeledInput, PrimaryButton } from '../../src/components/ui/ui';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

export default function EditName() {
  const router = useRouter();
  const { profile, update } = useProfile();
  const [first, setFirst] = useState(profile.firstName);
  const [last, setLast] = useState(profile.lastName);
  const ok = first.trim().length > 0 && last.trim().length > 0;

  return (
    <FormScreen
      title="Adınızı yeniləyin"
      footer={
        <PrimaryButton
          label="Yadda saxla"
          disabled={!ok}
          onPress={() => {
            update({ firstName: first.trim(), lastName: last.trim() });
            router.back();
          }}
        />
      }
    >
      <Text style={styles.sub}>Zəhmət olmasa adınızı şəxsiyyət vəsiqəsi və ya pasportunuzdakı kimi yazın.</Text>
      <LabeledInput label="Ad" value={first} onChangeText={setFirst} autoCapitalize="words" />
      <View style={{ height: px(27) }} />
      <LabeledInput label="Soyad" value={last} onChangeText={setLast} autoCapitalize="words" />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  sub: { fontSize: px(24), lineHeight: px(38), color: GRAY, marginBottom: px(28) },
});
