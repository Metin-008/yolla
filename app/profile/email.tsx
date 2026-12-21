import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { FormScreen, GREEN, INK, PrimaryButton, TILE } from '../../src/components/ui/ui';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

export default function EditEmail() {
  const router = useRouter();
  const { profile, update } = useProfile();
  const [email, setEmail] = useState(profile.email);
  const [focus, setFocus] = useState(false);
  const valid = /^\S+@\S+\.\S+$/.test(email);

  return (
    <FormScreen
      title="E-poçt ünvanınız"
      footer={
        <PrimaryButton
          label="E-poçtu təsdiqlə"
          disabled={!valid}
          onPress={() => {
            update({ email: email.trim(), emailVerified: true });
            router.back();
          }}
        />
      }
    >
      <View style={[styles.box, focus && styles.boxFocus]}>
        <TextInput
          value={email}
          onChangeText={setEmail}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          selectionColor={GREEN}
          style={styles.input}
        />
        {focus && email.length > 0 && (
          <Pressable onPress={() => setEmail('')} hitSlop={12}>
            <Ionicons name="close-circle" size={px(40)} color="#8A8F8E" />
          </Pressable>
        )}
      </View>
      <Text style={styles.hint}>Ünvanınızı təsdiqləmək üçün sizə e-məktub göndərəcəyik.</Text>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  box: { height: px(93), borderRadius: px(14), backgroundColor: TILE, flexDirection: 'row', alignItems: 'center', paddingHorizontal: px(27), borderWidth: 3, borderColor: 'transparent' },
  boxFocus: { borderColor: GREEN, backgroundColor: '#fff', paddingHorizontal: px(24) },
  input: { flex: 1, fontSize: px(25), color: INK, padding: 0 },
  hint: { fontSize: px(24), lineHeight: px(38), color: INK, marginTop: px(26) },
});
