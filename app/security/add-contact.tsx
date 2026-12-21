import { useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RoundFlag } from '../../src/components/ui/Flag';
import { countryByCode } from '../../src/data/countries';
import { GRAY, GREEN, INK, LINE, PrimaryButton, TILE, Tap } from '../../src/components/ui/ui';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

export default function AddContact() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { profile, update, draft, setDraft, draftCountry, setDraftCountry } = useProfile();
  const country = countryByCode(draftCountry);
  useEffect(() => {
    if (!draft.phone) setDraftCountry('AZ');
  }, []);

  const valid = draft.first.trim() && draft.last.trim() && draft.phone.length >= 7 && draft.relation;

  const save = () => {
    update({
      trusted: [...profile.trusted, { id: `t-${Date.now()}`, first: draft.first.trim(), last: draft.last.trim(), country: country.code, phone: draft.phone, relation: draft.relation, lang: draft.lang }],
    });
    router.dismissTo('/security/contacts');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', paddingTop: insets.top }}>
      <Tap onPress={() => router.back()} wrap={styles.backWrap} style={styles.back}>
        <Ionicons name="arrow-back" size={px(46)} color={INK} />
      </Tap>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: px(80) }} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Şəxs əlavə et</Text>
        <View style={{ paddingHorizontal: px(40) }}>
          <TextInput value={draft.first} onChangeText={(t) => setDraft({ first: t })} placeholder="Ad" placeholderTextColor={GRAY} style={styles.input} autoCapitalize="words" selectionColor={GREEN} />
          <TextInput value={draft.last} onChangeText={(t) => setDraft({ last: t })} placeholder="Soyad" placeholderTextColor={GRAY} style={[styles.input, { marginTop: px(27) }]} autoCapitalize="words" selectionColor={GREEN} />
          <View style={styles.phoneRow}>
            <Tap onPress={() => router.push('/profile/country-code')} style={styles.country}>
              <RoundFlag code={country.code} size={px(36)} />
              <Text style={styles.code}>+{country.dial}</Text>
              <Ionicons name="chevron-down" size={px(34)} color={INK} />
            </Tap>
            <TextInput value={draft.phone} onChangeText={(t) => setDraft({ phone: t.replace(/\D/g, '').slice(0, 12) })} placeholder="Telefon nömrəsi" placeholderTextColor={GRAY} keyboardType="phone-pad" style={[styles.input, { flex: 1 }]} selectionColor={GREEN} />
          </View>

          <Tap onPress={() => router.push('/security/relation')} scale={0.99} style={[styles.row, styles.border]}>
            <MaterialCommunityIcons name="account-multiple-outline" size={px(44)} color="#555" />
            <View style={{ flex: 1 }}>
              <Text style={styles.rt}>Sizinlə əlaqəsi</Text>
              <Text style={styles.rs}>{draft.relation || 'Birini seçin'}</Text>
            </View>
            <Ionicons name="chevron-forward" size={px(36)} color="#777" />
          </Tap>
          <Tap onPress={() => router.push('/security/language')} scale={0.99} style={styles.row}>
            <Ionicons name="globe-outline" size={px(44)} color="#555" />
            <View style={{ flex: 1 }}>
              <Text style={styles.rt}>Üstünlük verilən dil</Text>
              <Text style={styles.rs}>{draft.lang}</Text>
            </View>
            <Ionicons name="chevron-forward" size={px(36)} color="#777" />
          </Tap>

          <Text style={styles.legal}>
            Etibarlı şəxsin məlumatlarını göndərməklə, bu məlumatları Yolla-ya təqdim etdiyinizi ona bildirdiyinizi təsdiqləyirsiniz. Yolla bu məlumatları fövqəladə vəziyyətdə sizə çatmaq mümkün olmadıqda başqa biri ilə əlaqə saxlamaq üçün qanuni maraq əsasında emal edir. Ətraflı üçün <Text style={styles.link}>məxfilik bildirişinə</Text> baxın.
          </Text>
          <View style={{ marginTop: px(34) }}>
            <PrimaryButton label="Şəxs əlavə et" disabled={!valid} onPress={save} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  backWrap: { alignSelf: 'flex-start' },
  back: { height: px(92), justifyContent: 'center', paddingHorizontal: px(40) },
  title: { fontSize: px(40), lineHeight: px(52), fontWeight: '600', color: INK, paddingHorizontal: px(41), marginTop: px(13), marginBottom: px(24) },
  input: { height: px(93), borderRadius: px(14), backgroundColor: TILE, paddingHorizontal: px(27), fontSize: px(25), color: INK },
  phoneRow: { flexDirection: 'row', gap: px(14), marginTop: px(27) },
  country: { width: px(235), height: px(93), borderRadius: px(14), backgroundColor: TILE, flexDirection: 'row', alignItems: 'center', paddingHorizontal: px(20), gap: px(14) },
  code: { flex: 1, fontSize: px(25), color: INK },
  row: { flexDirection: 'row', alignItems: 'center', gap: px(26), height: px(134) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  rt: { fontSize: px(27), color: INK },
  rs: { fontSize: px(23), color: GRAY, marginTop: px(4) },
  legal: { fontSize: px(22), lineHeight: px(32), color: '#555', marginTop: px(40) },
  link: { textDecorationLine: 'underline' },
});
