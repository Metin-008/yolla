import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { FormScreen, GRAY, GREEN, INK, TILE } from '../src/components/ui/ui';
import { useAuth } from '../src/auth';
import { countryByCode } from '../src/data/countries';
import { useProfile } from '../src/store';
import { px } from '../src/theme';

const LEN = 4;
const WAIT = 30;
/** Test kodu: real göndərmə yoxdur, bu kodu yazanda daxil olunur. */
const TEST_CODE = '1234';

/** 3-cü ekran: təsdiq kodunun daxil edilməsi. */
export default function LoginCode() {
  const { phone, signIn } = useAuth();
  const { draftCountry } = useProfile();
  const country = countryByCode(draftCountry);
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const [ok, setOk] = useState(false);
  const shake = useSharedValue(0);
  const pop = useSharedValue(1);
  const rowStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shake.value }, { scale: pop.value }] }));
  const [left, setLeft] = useState(WAIT);
  const input = useRef<React.ComponentRef<typeof TextInput>>(null);

  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  // kod tam yığılanda daxil ol
  useEffect(() => {
    if (code.length !== LEN) return;
    if (code !== TEST_CODE) {
      setError(true);
        shake.value = withSequence(
        withTiming(-14, { duration: 50 }),
        withTiming(14, { duration: 80 }),
        withTiming(-10, { duration: 80 }),
        withTiming(10, { duration: 80 }),
        withTiming(0, { duration: 60 }),
      );
      const t = setTimeout(() => setCode(''), 650);
      return () => clearTimeout(t);
    }
    // düzgün kod: xanalar yaşıllaşıb yaylanır, sonra sosial düymələrdəki kimi yüklənib keçid olur
    setOk(true);
    pop.value = withSequence(withTiming(1.06, { duration: 140 }), withSpring(1, { damping: 8 }));
    const t = setTimeout(signIn, 900);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  return (
    <FormScreen title="Kodu daxil edin">
      <Text style={styles.sub}>
        <Text style={styles.num}>+{country.dial} {phone}</Text> nömrəsinə kod göndərildi
      </Text>

      <Animated.View style={rowStyle}>
      <Pressable onPress={() => input.current?.focus()} style={styles.row}>
        {Array.from({ length: LEN }).map((_, i) => {
          const active = i === Math.min(code.length, LEN - 1);
          return (
            <View key={i} style={[styles.box, active && styles.boxActive, error && styles.boxError, ok && styles.boxOk]}>
              <Text style={styles.digit}>{code[i] ?? ''}</Text>
            </View>
          );
        })}
        <TextInput
          ref={input}
          value={code}
          editable={!ok}
          onChangeText={(t) => {
            setError(false);
            setCode(t.replace(/\D/g, '').slice(0, LEN));
          }}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="sms-otp"
          maxLength={LEN}
          autoFocus
          caretHidden
          style={styles.hidden}
        />
      </Pressable>
      </Animated.View>

      {error && <Text style={styles.err}>Kod yanlışdır, yenidən cəhd edin</Text>}

      {ok && (
        <Animated.View entering={FadeIn.duration(200)} style={styles.loading}>
          <ActivityIndicator color={GREEN} />
        </Animated.View>
      )}

      {!ok && (left > 0 ? (
        <Text style={styles.resend}>{left} saniyədən sonra kodu yenidən göndər</Text>
      ) : (
        <Pressable onPress={() => { setCode(''); setLeft(WAIT); }} hitSlop={10}>
          <Text style={[styles.resend, { color: GREEN, fontWeight: '600' }]}>Kodu yenidən göndər</Text>
        </Pressable>
      ))}
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  sub: { fontSize: px(24), lineHeight: px(38), color: GRAY, marginBottom: px(26) },
  num: { fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'space-between', height: px(93) },
  box: { width: px(144), height: px(93), borderRadius: px(14), backgroundColor: TILE, borderWidth: 3, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center' },
  boxActive: { borderColor: GREEN, backgroundColor: '#fff' },
  boxError: { borderColor: '#E5484D', backgroundColor: '#fff' },
  boxOk: { borderColor: GREEN, backgroundColor: '#E3F4EA' },
  digit: { fontSize: px(40), fontWeight: '500', color: INK },
  hidden: { position: 'absolute', width: '100%', height: '100%', opacity: 0.01, color: 'transparent' },
  loading: { alignItems: 'center', marginTop: px(40) },
  err: { fontSize: px(23), color: '#E5484D', marginTop: px(24) },
  resend: { fontSize: px(25), color: GRAY, marginTop: px(34) },
});
