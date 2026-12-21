import { useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Alert, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useModalTop } from '../src/components/sheets/sheet';
import { GRAY, GREEN, INK, PrimaryButton, TILE, useKeyboardOpen } from '../src/components/ui/ui';
import { useProfile } from '../src/store';
import { px } from '../src/theme';

const brands = [
  ['#1A2B7A', '#fff', 'VISA'],
  ['#111', '#F5A524', 'MC'],
  ['#38A7DB', '#fff', 'AMEX'],
  ['#C8302F', '#fff', 'UP'],
  ['#2C5BC9', '#E5484D', 'MA'],
  ['#fff', '#F28A1E', 'DISC'],
];

const brandOf = (n: string) => (n.startsWith('4') ? 'Visa' : /^(5[1-5]|2)/.test(n) ? 'Mastercard' : /^3[47]/.test(n) ? 'Amex' : 'Kart');

export default function AddCard() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const top = useModalTop();
  const kb = useKeyboardOpen();
  const { profile, update } = useProfile();
  const [num, setNum] = useState('');
  const [exp, setExp] = useState('');
  const [cvv, setCvv] = useState('');
  const [tried, setTried] = useState(false);
  const [focus, setFocus] = useState<'num' | 'exp' | 'cvv' | null>('num');
  const expRef = useRef<any>(null);
  const cvvRef = useRef<any>(null);

  const digits = num.replace(/\s/g, '');
  const onNum = (t: string) => {
    const d = t.replace(/\D/g, '').slice(0, 19);
    setNum(d.replace(/(.{4})/g, '$1 ').trim());
    if (d.length === 16) expRef.current?.focus();
  };
  const onExp = (t: string) => {
    let d = t.replace(/\D/g, '').slice(0, 4);
    if (d.length >= 3) d = d.slice(0, 2) + '/' + d.slice(2);
    setExp(d);
    if (d.length === 5) cvvRef.current?.focus();
  };

  const scan = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return Alert.alert('İcazə lazımdır', 'Kartı skan etmək üçün kameraya icazə verin.');
    const r = await ImagePicker.launchCameraAsync({ quality: 0.8 });
    if (r.canceled) return;
    Alert.alert('Şəkil çəkildi', 'Kart nömrəsini şəkildən avtomatik oxumaq bu test versiyasında (Expo Go) mümkün deyil. Zəhmət olmasa nömrəni əl ilə daxil edin.');
  };

  const numOk = digits.length >= 15;
  const expOk = /^\d{2}\/\d{2}$/.test(exp) && +exp.slice(0, 2) >= 1 && +exp.slice(0, 2) <= 12;
  const cvvOk = cvv.length >= 3;

  const submit = () => {
    if (!numOk || !expOk || !cvvOk) {
      setTried(true);
      if (!numOk) return;
      return (expOk ? cvvRef : expRef).current?.focus();
    }
    const id = `card-${Date.now()}`;
    update({ cards: [...profile.cards, { id, last4: digits.slice(-4), brand: brandOf(digits) }], payMethod: id });
    router.back();
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={Platform.OS === 'ios' ? px(104) : 0} style={styles.root}>
      <View style={{ paddingTop: top }}>
        <Pressable onPress={() => router.back()} hitSlop={16} style={styles.close}>
          <Ionicons name="close" size={px(40)} color={INK} />
        </Pressable>
        <Text style={styles.title}>Kart əlavə et</Text>
      </View>

      <Animated.View entering={FadeInDown.duration(300)} style={{ flex: 1, paddingHorizontal: px(40) }}>
        <View style={[styles.numBox, focus === 'num' && styles.focus, tried && !numOk && styles.error]}>
          <View style={{ width: px(36), alignItems: 'center' }}>
            <Ionicons name="card" size={px(38)} color="#5A5F5E" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Kart nömrəsi</Text>
            <TextInput
              value={num}
              onChangeText={onNum}
              onFocus={() => setFocus('num')}
              keyboardType="number-pad"
              autoFocus
              selectionColor={GREEN}
              style={styles.numInput}
            />
          </View>
          <Pressable onPress={scan} hitSlop={14}>
            <Ionicons name="camera" size={px(40)} color={INK} />
          </Pressable>
        </View>

        <View style={styles.row2}>
          <TextInput
            ref={expRef}
            value={exp}
            onChangeText={onExp}
            onFocus={() => setFocus('exp')}
            placeholder="Bitmə tarixi"
            placeholderTextColor={GRAY}
            keyboardType="number-pad"
            selectionColor={GREEN}
            style={[styles.small, focus === 'exp' && styles.focus, tried && !expOk && styles.error]}
          />
          <TextInput
            ref={cvvRef}
            value={cvv}
            onChangeText={(t) => setCvv(t.replace(/\D/g, '').slice(0, 4))}
            onFocus={() => setFocus('cvv')}
            placeholder="CVV"
            placeholderTextColor={GRAY}
            keyboardType="number-pad"
            secureTextEntry
            selectionColor={GREEN}
            style={[styles.small, focus === 'cvv' && styles.focus, tried && !cvvOk && styles.error]}
          />
        </View>

        <Text style={styles.note}>
          Bu kartı təsdiqləmək üçün bankınız hesabınızda müvəqqəti kiçik məbləği blokda saxlaya bilər. <Text style={{ color: GREEN }}>Ətraflı</Text>
        </Text>

        <View style={{ flex: 1 }} />
        <View style={styles.brands}>
          {brands.map(([bg, fg, t]) => (
            <View key={t} style={[styles.brand, { backgroundColor: bg, borderWidth: bg === '#fff' ? 1 : 0, borderColor: '#E3E5E5' }]}>
              <Text style={[styles.brandText, { color: fg }]}>{t}</Text>
            </View>
          ))}
        </View>
      </Animated.View>

      <View style={{ paddingHorizontal: px(40), paddingTop: px(22), paddingBottom: kb ? px(40) : Math.max(insets.bottom, px(40)) + px(20) }}>
        <PrimaryButton label="Kart əlavə et" onPress={submit} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  close: { height: px(110), paddingTop: px(50), paddingHorizontal: px(40), alignSelf: 'flex-start' },
  title: { fontSize: px(40), lineHeight: px(54), fontWeight: '600', color: INK, paddingHorizontal: px(41), marginTop: px(15), marginBottom: px(32) },
  numBox: { flexDirection: 'row', alignItems: 'center', gap: px(22), height: px(100), borderRadius: px(14), backgroundColor: TILE, paddingLeft: px(27), paddingRight: px(26), borderWidth: 3, borderColor: 'transparent' },
  focus: { borderColor: GREEN, backgroundColor: '#fff' },
  error: { borderColor: '#D93B3B', backgroundColor: '#fff' },
  label: { fontSize: px(26), color: GRAY },
  numInput: { fontSize: px(25), color: INK, padding: 0, height: px(40) },
  row2: { flexDirection: 'row', gap: px(27), marginTop: px(27) },
  small: { flex: 1, height: px(93), borderRadius: px(14), backgroundColor: TILE, paddingHorizontal: px(24), fontSize: px(24), color: INK, borderWidth: 3, borderColor: 'transparent' },
  note: { fontSize: px(24), lineHeight: px(29), color: '#666', marginTop: px(28) },
  brands: { flexDirection: 'row', justifyContent: 'center', gap: px(13), marginBottom: px(32) },
  brand: { width: px(41), height: px(30), borderRadius: px(5), alignItems: 'center', justifyContent: 'center' },
  brandText: { fontSize: px(9), fontWeight: '800' },
});
