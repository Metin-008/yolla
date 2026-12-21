import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SheetHeader } from '../../src/components/sheets/sheet';
import { Toggle } from '../../src/components/ui/Toggle';
import { GREEN, INK, PrimaryButton } from '../../src/components/ui/ui';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

const cats = [
  { id: 'susp', t: 'Dayandırılmış əməliyyatlar tarixçəsi', d: 'Bu kateqoriya dayandırılma əməliyyatlarınız haqqında vacib təfərrüatları ehtiva edir.' },
  { id: 'bill', t: 'Hesablaşma məlumatları', d: 'Bu kateqoriya hesablaşma və ödəniş tarixçənizə çıxışla bağlı məlumatları əhatə edir.' },
  { id: 'sec', t: 'Hesab təhlükəsizliyi', d: 'Bu kateqoriya hesab təhlükəsizliyi ilə bağlı vacib məlumatları izləyir.' },
  { id: 'acc', t: 'Hesab və profil', d: 'Bu kateqoriya hesabınız və profilinizlə bağlı əsas məlumatları və Yolla-ya göndərilən sənədləri ehtiva edir.' },
  { id: 'id', t: 'Şəxsiyyət və sənəd təsdiqləri', d: 'Bu kateqoriya şəxsiyyətiniz və sənəd təsdiqi prosesiniz haqqında vacib məlumatları ehtiva edir.' },
  { id: 'cons', t: 'Razılıqlar', d: 'Bu kateqoriya məlumat emalı və bildiriş seçimləri üzrə razılıqların qeydini aparır.' },
  { id: 'ord', t: 'Sifariş tarixçəsi', d: 'Bu kateqoriya hər sifarişlə bağlı vacib təfərrüatları ehtiva edir.' },
];

export default function PersonalData() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { profile } = useProfile();
  const [on, setOn] = useState<Record<string, boolean>>({});
  const any = Object.values(on).some(Boolean);
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <SheetHeader title="Şəxsi məlumatlarınız" onClose={() => router.back()} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: px(34), paddingTop: px(20), paddingBottom: px(30) }} showsVerticalScrollIndicator={false}>
        <Text style={styles.p}>
          Sorğunuzun təsdiqi <Text style={{ color: GREEN }}>{profile.email}</Text> ünvanına göndəriləcək
        </Text>
        <Text style={[styles.p, { marginTop: px(18) }]}>
          Paketə daxil olan fayl formatları və məlumat haqqında ətraflı məlumat üçün lütfən <Text style={{ color: GREEN }}>tez-tez verilən suallar ↗</Text> səhifəmizə baxın.
        </Text>
        {cats.map((c) => (
          <View key={c.id} style={styles.card}>
            <View style={styles.cardHead}>
              <Text style={styles.cardT}>{c.t}</Text>
              <Toggle value={!!on[c.id]} onChange={(v) => setOn((s) => ({ ...s, [c.id]: v }))} />
            </View>
            <Text style={styles.cardD}>{c.d}</Text>
          </View>
        ))}
      </ScrollView>
      <View style={{ paddingHorizontal: px(40), paddingTop: px(14), paddingBottom: Math.max(insets.bottom, px(30)) + px(10) }}>
        <PrimaryButton
          label="Məlumatlarımı tələb et"
          disabled={!any}
          onPress={() => Alert.alert('Sorğu göndərildi', 'Sorğunuz qəbul edildi.', [{ text: 'Oldu', onPress: () => router.back() }])}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  p: { fontSize: px(27), lineHeight: px(40), color: '#666' },
  card: { backgroundColor: '#EEEFEF', borderRadius: px(26), paddingHorizontal: px(33), paddingVertical: px(30), marginTop: px(27) },
  cardHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: px(16) },
  cardT: { flex: 1, fontSize: px(28), fontWeight: '600', color: INK },
  cardD: { fontSize: px(26), lineHeight: px(40), color: '#666', marginTop: px(16) },
});
