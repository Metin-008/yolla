import { useEffect, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GRAY, GREEN, INK, PrimaryButton, TILE } from '../src/components/ui/ui';
import { px } from '../src/theme';

const WORDS = ['', 'Çox pis', 'Pis', 'Normal', 'Yaxşı', 'Əla!'];
const TIPS = [0, 0.5, 1, 2, 5];
const fmt = (n: number) => (n % 1 ? n.toFixed(2).replace('.', ',') : String(n));
const TAGS = ['Təmiz maşın', 'Təhlükəsiz sürücülük', 'Xoş davranış', 'Vaxtında gəldi', 'Rahat səyahət'];

function Star({ on, i, onPress }: { on: boolean; i: number; onPress: () => void }) {
  const s = useSharedValue(1);
  useEffect(() => {
    if (on) s.value = withSequence(withTiming(1.3, { duration: 110 }), withSpring(1, { damping: 7 }));
  }, [on, s]);
  const st = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }));
  return (
    <Pressable onPress={onPress} hitSlop={6}>
      <Animated.View style={st}>
        <Ionicons name={on ? 'star' : 'star-outline'} size={px(86)} color={on ? '#F5B400' : '#B9BEBD'} />
      </Animated.View>
    </Pressable>
  );
}

/** Səyahət bitəndə avtomatik açılan qiymətləndirmə səhifəsi. */
export default function TripRating() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { price = '1,5' } = useLocalSearchParams<{ price?: string }>();
  const [stars, setStars] = useState(0);
  const [tags, setTags] = useState<string[]>([]);
  const [text, setText] = useState('');
  const [tip, setTip] = useState(0);
  const [sent, setSent] = useState(false);

  // göndərəndən sonra təşəkkür göstərilir və əsas ekrana qayıdılır
  useEffect(() => {
    if (!sent) return;
    const t = setTimeout(() => router.navigate('/'), 1600);
    return () => clearTimeout(t);
  }, [sent, router]);

  if (sent) {
    return (
      <View style={styles.thanks}>
        <Animated.View entering={ZoomIn.springify().damping(10)} style={styles.bigCheck}>
          <Ionicons name="checkmark" size={px(90)} color="#fff" />
        </Animated.View>
        <Animated.Text entering={FadeInDown.delay(200).duration(350)} style={styles.thanksT}>Təşəkkürlər!</Animated.Text>
        <Animated.Text entering={FadeInDown.delay(320).duration(350)} style={styles.thanksS}>
          {tip > 0 ? `Qiymətləndirmə və ₼${fmt(tip)} bəxşiş göndərildi` : 'Qiymətləndirməniz göndərildi'}
        </Animated.Text>
      </View>
    );
  }

  const toggle = (t: string) => setTags((c) => (c.includes(t) ? c.filter((x) => x !== t) : [...c, t]));

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: '#fff' }}>
      <Animated.ScrollView
        entering={FadeIn.duration(300)}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingTop: insets.top + px(60), paddingHorizontal: px(40), paddingBottom: px(30), alignItems: 'center' }}
      >
        <View style={styles.avatar}>
          <Ionicons name="person" size={px(70)} color="#fff" />
        </View>
        <Text style={styles.title}>Səyahətinizi qiymətləndirin</Text>
        <Text style={styles.sub}>Elçin M. · Toyota Camry · ₼{price}</Text>

        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Star key={i} i={i} on={i <= stars} onPress={() => setStars(i)} />
          ))}
        </View>
        <Text style={[styles.word, !stars && { opacity: 0 }]}>{WORDS[stars] || ' '}</Text>

        {stars > 0 && (
          <Animated.View entering={FadeInDown.duration(300)} style={{ width: '100%' }}>
            <View style={styles.tags}>
              {TAGS.map((t) => {
                const on = tags.includes(t);
                return (
                  <Pressable key={t} onPress={() => toggle(t)} style={[styles.tag, on && styles.tagOn]}>
                    <Text style={[styles.tagT, on && { color: GREEN, fontWeight: '600' }]}>{t}</Text>
                  </Pressable>
                );
              })}
            </View>
            <Text style={styles.tipH}>Sürücüyə bəxşiş verin</Text>
            <Text style={styles.tipS}>Bəxşişin 100%-i sürücüyə çatır</Text>
            <View style={styles.tipRow}>
              {TIPS.map((v) => {
                const on = tip === v;
                return (
                  <Pressable key={v} onPress={() => setTip(v)} style={[styles.tipChip, on && styles.tagOn]}>
                    <Text style={[styles.tagT, { fontSize: px(28) }, on && { color: GREEN, fontWeight: '700' }]}>{v === 0 ? 'Yox' : `₼${fmt(v)}`}</Text>
                  </Pressable>
                );
              })}
            </View>
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Şərh əlavə edin (könüllü)"
              placeholderTextColor={GRAY}
              multiline
              selectionColor={GREEN}
              style={styles.input}
            />
          </Animated.View>
        )}
      </Animated.ScrollView>

      <View style={{ paddingHorizontal: px(40), paddingBottom: Math.max(insets.bottom, px(30)) + px(10), paddingTop: px(12) }}>
        <PrimaryButton label={tip > 0 ? `Göndər · ₼${fmt(tip)} bəxşiş` : 'Göndər'} disabled={!stars} onPress={() => setSent(true)} />
        <Pressable onPress={() => router.navigate('/')} hitSlop={10} style={{ alignItems: 'center', marginTop: px(22) }}>
          <Text style={{ fontSize: px(26), color: GRAY }}>Keç</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  avatar: { width: px(150), height: px(150), borderRadius: px(75), backgroundColor: '#9AA3A0', alignItems: 'center', justifyContent: 'center' },
  title: { marginTop: px(36), fontSize: px(44), fontWeight: '700', color: INK, textAlign: 'center' },
  sub: { marginTop: px(12), fontSize: px(26), color: GRAY },
  stars: { flexDirection: 'row', gap: px(14), marginTop: px(60) },
  word: { marginTop: px(22), fontSize: px(32), fontWeight: '600', color: INK },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: px(14), marginTop: px(40), justifyContent: 'center' },
  tag: { paddingHorizontal: px(26), height: px(72), borderRadius: px(36), backgroundColor: TILE, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'transparent' },
  tagOn: { backgroundColor: '#E3F4EA', borderColor: GREEN },
  tagT: { fontSize: px(26), color: INK },
  tipH: { marginTop: px(44), fontSize: px(32), fontWeight: '700', color: INK },
  tipS: { marginTop: px(6), fontSize: px(24), color: GRAY },
  tipRow: { flexDirection: 'row', gap: px(12), marginTop: px(22) },
  tipChip: { flex: 1, height: px(84), borderRadius: px(16), backgroundColor: TILE, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'transparent' },
  input: { marginTop: px(34), minHeight: px(150), borderRadius: px(16), backgroundColor: TILE, padding: px(26), fontSize: px(27), color: INK, textAlignVertical: 'top' },
  thanks: { flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  bigCheck: { width: px(170), height: px(170), borderRadius: px(85), backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  thanksT: { marginTop: px(40), fontSize: px(46), fontWeight: '700', color: INK },
  thanksS: { marginTop: px(12), fontSize: px(28), color: GRAY },
});
