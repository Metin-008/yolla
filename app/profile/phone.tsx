import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { RoundFlag } from '../../src/components/ui/Flag';
import { countryByCode } from '../../src/data/countries';
import { FormScreen, GRAY, GREEN, INK, LINE, PrimaryButton, Radio, TILE, Tap } from '../../src/components/ui/ui';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

export default function EditPhone() {
  const router = useRouter();
  const { profile, update, draftCountry, setDraftCountry } = useProfile();
  const [phone, setPhone] = useState(profile.phone);
  useEffect(() => setDraftCountry(profile.country), []);
  const country = countryByCode(draftCountry);
  const max = country.dial === '994' ? 9 : 12;
  const [via, setVia] = useState<'sms' | 'whatsapp'>('sms');

  return (
    <FormScreen
      title="Telefon nömrəsini yenilə"
      footer={
        <PrimaryButton
          label="Davam et"
          disabled={phone.length < (max === 9 ? 9 : 7)}
          onPress={() => {
            update({ phone: phone.slice(0, max), country: country.code });
            router.back();
          }}
        />
      }
    >
      <Text style={styles.sub}>Təsdiq üçün sizə kod göndərəcəyik</Text>

      <View style={styles.phoneRow}>
        <Tap onPress={() => router.push('/profile/country-code')} style={styles.country}>
          <RoundFlag code={country.code} size={px(32)} />
          <Text style={styles.code} numberOfLines={1}>+{country.dial}</Text>
          <Ionicons name="chevron-down" size={px(26)} color={GRAY} />
        </Tap>
        <View style={styles.inputBox}>
          <TextInput
            value={phone}
            onChangeText={(t) => setPhone(t.replace(/\D/g, '').slice(0, max))}
            keyboardType="phone-pad"
            maxLength={max}
            autoFocus
            selectionColor={GREEN}
            style={styles.input}
          />
          {phone.length > 0 && (
            <Pressable onPress={() => setPhone('')} hitSlop={12}>
              <Ionicons name="close-circle" size={px(40)} color="#8A8F8E" />
            </Pressable>
          )}
        </View>
      </View>

      <Pressable style={[styles.opt, styles.border]} onPress={() => setVia('sms')}>
        <Ionicons name="chatbox-ellipses-outline" size={px(38)} color={GRAY} />
        <Text style={styles.optText}>SMS istifadə et</Text>
        <Radio on={via === 'sms'} />
      </Pressable>
      <Pressable style={styles.opt} onPress={() => setVia('whatsapp')}>
        <Ionicons name="logo-whatsapp" size={px(42)} color="#25D366" />
        <Text style={styles.optText}>WhatsApp istifadə et</Text>
        <Radio on={via === 'whatsapp'} />
      </Pressable>

      <Text style={styles.note}>Yolla razılığınız olmadan heç nə göndərməyəcək.</Text>

    </FormScreen>
  );
}

const styles = StyleSheet.create({
  sub: { fontSize: px(24), lineHeight: px(38), color: GRAY, marginBottom: px(26) },
  phoneRow: { flexDirection: 'row', gap: px(15), height: px(93) },
  country: { width: px(240), height: px(93), borderRadius: px(14), backgroundColor: TILE, flexDirection: 'row', alignItems: 'center', paddingHorizontal: px(20), gap: px(12) },
  code: { fontSize: px(24), color: INK, flex: 1, flexShrink: 0, minWidth: px(84) },
  inputBox: { flex: 1, height: px(93), borderRadius: px(14), borderWidth: 3, borderColor: GREEN, flexDirection: 'row', alignItems: 'center', paddingHorizontal: px(18) },
  input: { flex: 1, fontSize: px(25), color: INK, padding: 0 },
  opt: { flexDirection: 'row', alignItems: 'center', gap: px(30), height: px(94) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  optText: { flex: 1, fontSize: px(25), color: INK },
  note: { fontSize: px(22), lineHeight: px(31), color: GRAY, marginTop: px(40) },
});
