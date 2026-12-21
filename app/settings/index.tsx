import { useState } from 'react';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Linking, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GRAY, INK, LINE, Tap } from '../../src/components/ui/ui';
import { useAuth } from '../../src/auth';
import { initialProfile, useProfile } from '../../src/store';
import { px } from '../../src/theme';

const rows = [
  { key: 'comm', icon: 'volume-medium', title: 'Əlaqə', sub: undefined, href: '/settings/communication' },
  { key: 'cal', icon: 'calendar-blank-outline', title: 'Təqvim', sub: 'Ağıllı səyahət təklifləri alın', href: '/settings/calendars' },
  { key: 'lang', icon: 'translate', title: 'Dil', sub: 'Azərbaycanca', href: undefined },
  { key: 'priv', icon: 'account-circle-outline', title: 'Məxfilik', sub: 'Məlumat və icazələrinizi idarə edin', href: '/settings/personal-data' },
  { key: 'sec', icon: 'lock-outline', title: 'Giriş və təhlükəsizlik', sub: 'Giriş açarları və doğrulama', href: '/settings/login-security' },
  { key: 'legal', icon: 'bank-outline', title: 'Hüquqi', sub: undefined, href: '/settings/legal' },
] as const;

export default function Settings() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [langInfo, setLangInfo] = useState(false);
  const [logoutAsk, setLogoutAsk] = useState(false);
  const { update } = useProfile();
  const { signOut } = useAuth();
  return (
    <View style={{ flex: 1, backgroundColor: '#F1F2F2' }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: px(80) }}>
        <View style={[styles.top, { paddingTop: insets.top }]}>
          <Pressable onPress={() => router.back()} hitSlop={16} style={styles.back}>
            <Ionicons name="arrow-back" size={px(46)} color={INK} />
          </Pressable>
          <Text style={styles.title}>Tənzimləmələr</Text>
          <View style={{ paddingHorizontal: px(40), marginTop: px(6) }}>
            {rows.map((r, i) => (
              <Animated.View key={r.key} entering={FadeInDown.delay(40 + i * 45).duration(280)}>
                <Tap onPress={r.key === 'lang' ? () => setLangInfo(true) : r.href ? () => router.push(r.href as any) : undefined} scale={0.99} style={[styles.row, !r.sub && styles.rowSingle, i < rows.length - 1 && styles.border]}>
                  <MaterialCommunityIcons name={r.icon as any} size={px(38)} color="#555" style={{ width: px(46) }} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.t}>{r.title}</Text>
                    {!!r.sub && <Text style={styles.s}>{r.sub}</Text>}
                  </View>
                  <Ionicons name="chevron-forward" size={px(32)} color="#777" />
                </Tap>
              </Animated.View>
            ))}
          </View>
        </View>

        <Animated.View entering={FadeInDown.delay(360).duration(280)} style={styles.bottom}>
          <Tap onPress={() => setLogoutAsk(true)} scale={0.99} style={styles.logout}>
            <MaterialCommunityIcons name="logout" size={px(38)} color="#555" style={{ width: px(46) }} />
            <Text style={styles.t}>Hesabdan çıx</Text>
          </Tap>
        </Animated.View>
      </ScrollView>

      <Modal visible={langInfo} transparent animationType="fade" onRequestClose={() => setLangInfo(false)}>
        <View style={styles.dim}>
          <View style={styles.dialog}>
            <Text style={styles.dTitle}>Dili dəyiş</Text>
            <Text style={styles.dText}>Dili dəyişmək üçün cihazınızdakı Yolla tənzimləmələrinə keçin və "Üstünlük verilən dil" seçimini tapın</Text>
            <Tap
              onPress={() => {
                setLangInfo(false);
                Linking.openSettings();
              }}
              style={styles.dGreen}
            >
              <Text style={styles.dGreenText}>Tənzimləmələrə keç</Text>
            </Tap>
            <Tap onPress={() => setLangInfo(false)} style={styles.dGray}>
              <Text style={styles.dGrayText}>Bağla</Text>
            </Tap>
          </View>
        </View>
      </Modal>

      <Modal visible={logoutAsk} transparent animationType="fade" onRequestClose={() => setLogoutAsk(false)}>
        <View style={styles.dim}>
          <View style={styles.dialog}>
            <Text style={styles.dTitle}>Hesabdan çıxırsınız?</Text>
            <Text style={styles.dText}>Yenidən daxil olana qədər səyahət sifariş edə və yadda saxlanmış yerlərinizə baxa bilməyəcəksiniz.</Text>
            <Tap
              onPress={() => {
                setLogoutAsk(false);
                update(initialProfile);
                signOut(); // örtük gəlir, altda giriş qrupu bağlanır, qeydiyyat ekranı açılır
              }}
              style={[styles.dGreen, { backgroundColor: '#B3182D' }]}
            >
              <Text style={styles.dGreenText}>Çıx</Text>
            </Tap>
            <Tap onPress={() => setLogoutAsk(false)} style={styles.dGray}>
              <Text style={styles.dGrayText}>Ləğv et</Text>
            </Tap>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  dim: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', alignItems: 'center', justifyContent: 'center' },
  dialog: { width: px(468), backgroundColor: '#fff', borderRadius: px(40), paddingHorizontal: px(40), paddingTop: px(40), paddingBottom: px(40) },
  dTitle: { fontSize: px(36), lineHeight: px(46), fontWeight: '600', color: INK, textAlign: 'center' },
  dText: { fontSize: px(28), lineHeight: px(44), color: '#666', textAlign: 'center', marginTop: px(10) },
  dGreen: { height: px(80), borderRadius: px(40), backgroundColor: '#1F7A55', alignItems: 'center', justifyContent: 'center', marginTop: px(40) },
  dGreenText: { fontSize: px(30), fontWeight: '600', color: '#fff' },
  dGray: { height: px(80), borderRadius: px(40), backgroundColor: '#EEEFEF', alignItems: 'center', justifyContent: 'center', marginTop: px(20) },
  dGrayText: { fontSize: px(30), fontWeight: '600', color: INK },
  top: { backgroundColor: '#fff', borderBottomLeftRadius: px(28), borderBottomRightRadius: px(28), paddingBottom: px(14) },
  back: { height: px(92), justifyContent: 'center', paddingHorizontal: px(40), alignSelf: 'flex-start' },
  title: { fontSize: px(40), lineHeight: px(54), fontWeight: '600', color: INK, paddingHorizontal: px(41), marginTop: px(13), marginBottom: px(14) },
  row: { flexDirection: 'row', alignItems: 'center', gap: px(22), height: px(120) },
  rowSingle: { height: px(94) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  t: { fontSize: px(27), color: INK },
  s: { fontSize: px(24), color: GRAY, marginTop: px(3) },
  bottom: { backgroundColor: '#fff', borderRadius: px(28), marginTop: px(14), paddingHorizontal: px(40), paddingVertical: px(20) },
  logout: { flexDirection: 'row', alignItems: 'center', gap: px(22), height: px(98) },
});
