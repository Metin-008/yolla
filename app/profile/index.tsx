import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { CameraPlus, FormScreen, GRAY, GREEN, INK, LINE, Tap, usePickPhoto } from '../../src/components/ui/ui';
import { countryByCode } from '../../src/data/countries';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

export default function Profile() {
  const router = useRouter();
  const { profile: p } = useProfile();
  const pickPhoto = usePickPhoto();

  const rows = [
    { key: 'name', label: 'Ad', value: `${p.firstName} ${p.lastName}`, href: '/profile/name' },
    { key: 'phone', label: 'Telefon nömrəsi', value: `+${countryByCode(p.country).dial}${p.phone}`, href: '/profile/phone' },
    { key: 'email', label: 'E-poçt', value: p.email, note: p.emailVerified ? 'Təsdiqləndi' : undefined, href: '/profile/email' },
  ] as const;

  return (
    <FormScreen title="Profil">
      <View style={styles.avatarWrap}>
        <Tap onPress={pickPhoto} style={styles.avatar}>
          {p.photo ? <Image source={{ uri: p.photo }} style={styles.photo} /> : <CameraPlus size={px(64)} cut="#EDEEEE" />}
        </Tap>
        <Tap onPress={pickPhoto} wrap={styles.pencilWrap} style={styles.pencil}>
          <Ionicons name="pencil" size={px(18)} color="#fff" />
        </Tap>
      </View>
      <Text style={styles.caption}>Sürücülər fotonuzu yalnız götürülmə zamanı görə bilər</Text>

      {rows.map((r, i) => (
        <Animated.View key={r.key} entering={FadeInDown.delay(80 + i * 60).duration(300)}>
          <Tap onPress={() => router.push(r.href as any)} scale={0.99} style={[styles.row, styles.border]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>{r.label}</Text>
              <Text style={styles.value}>{r.value}</Text>
              {'note' in r && r.note ? <Text style={styles.label}>{r.note}</Text> : null}
            </View>
            <Ionicons name="chevron-forward" size={px(34)} color="#707070" />
          </Tap>
        </Animated.View>
      ))}

      <Animated.View entering={FadeInDown.delay(260).duration(300)} style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Kimlik</Text>
          <Text style={styles.value}>{p.idVerified ? 'Təsdiqləndi' : 'Təsdiqlənməyib'}</Text>
        </View>
        {!p.idVerified && (
          <Tap onPress={() => router.push('/verify')} style={styles.verifyBtn}>
            <Text style={styles.verifyText}>Təsdiqlə</Text>
          </Tap>
        )}
      </Animated.View>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  avatarWrap: { alignItems: 'center', marginTop: px(10) },
  avatar: { width: px(147), height: px(147), borderRadius: px(74), backgroundColor: '#EDEEEE', alignItems: 'center', justifyContent: 'center' },
  photo: { width: px(147), height: px(147), borderRadius: px(74) },
  pencilWrap: { position: 'absolute', top: px(4), left: '50%', marginLeft: px(36) },
  pencil: { width: px(34), height: px(34), borderRadius: px(17), backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  caption: { textAlign: 'center', fontSize: px(22), color: GRAY, marginTop: px(16), marginBottom: px(30) },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: px(22) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  label: { fontSize: px(23), lineHeight: px(31), color: GRAY },
  value: { fontSize: px(25), lineHeight: px(38), color: INK },
  verifyBtn: { height: px(59), paddingHorizontal: px(24), borderRadius: px(30), backgroundColor: GREEN, justifyContent: 'center' },
  verifyText: { fontSize: px(22), fontWeight: '600', color: '#fff' },
});
