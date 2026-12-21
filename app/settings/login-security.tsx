import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GREEN, INK, LINE, Tap } from '../../src/components/ui/ui';
import { px } from '../../src/theme';

const RED = '#B3182D';

/** Marka loqosu əvəzinə sadə hərf nişanı. */
function Badge({ letter, color }: { letter: string; color: string }) {
  return (
    <View style={[styles.badge, { backgroundColor: color }]}>
      <Text style={styles.badgeText}>{letter}</Text>
    </View>
  );
}

export default function LoginSecurity() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [twoStep, setTwoStep] = useState(false);
  const [linked, setLinked] = useState<Record<string, boolean>>({ a: false, g: true, f: false });
  const providers = [
    { id: 'a', name: 'Apple', letter: 'A', color: '#3B4140' },
    { id: 'g', name: 'Google', letter: 'G', color: '#4B7BEC' },
    { id: 'f', name: 'Facebook', letter: 'f', color: '#2F6FE4' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#F1F2F2' }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: px(80) }}>
        <View style={[styles.card, { paddingTop: insets.top, marginTop: 0, borderTopLeftRadius: 0, borderTopRightRadius: 0 }]}>
          <Pressable onPress={() => router.back()} hitSlop={16} style={styles.back}>
            <Ionicons name="arrow-back" size={px(46)} color={INK} />
          </Pressable>
          <Text style={styles.title}>Giriş və Təhlükəsizlik</Text>
          <Animated.View entering={FadeInDown.delay(40).duration(280)}>
            <Text style={styles.h}>Giriş açarları</Text>
            <Tap onPress={() => Alert.alert('Giriş açarları', 'Bu cihaz üçün giriş açarı quraşdırılması tezliklə əlçatan olacaq.')} style={styles.linkWrap}>
              <Text style={styles.link}>Giriş açarlarınızı qurun</Text>
            </Tap>
            <Text style={styles.p}>Giriş açarları yalnız bir toxunuş və ya baxışla problemsiz və son dərəcə etibarlı şəkildə daxil olmaq imkanı verir.</Text>
          </Animated.View>
        </View>

        <Animated.View entering={FadeInDown.delay(120).duration(280)} style={styles.card}>
          <Text style={styles.h2}>İki addımlı doğrulama</Text>
          <View style={styles.rowLine}>
            <Ionicons name="shield-half" size={px(42)} color="#555" style={{ width: px(46) }} />
            <Text style={[styles.rowT, { flex: 1 }]}>İki addımlı doğrulama</Text>
            <Tap onPress={() => setTwoStep((v) => !v)} hitSlop={14}>
              <Text style={[styles.action, twoStep && { color: RED }]}>{twoStep ? 'Söndür' : 'Aç'}</Text>
            </Tap>
          </View>
          <Text style={[styles.p, { marginTop: px(26) }]}>Bu, e-poçt və sosial şəbəkə hesabı doğrulaması vasitəsilə əlavə təhlükəsizlik təmin edir</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(280)} style={styles.card}>
          <Text style={styles.h2}>Digər giriş seçimləri</Text>
          {providers.map((pr, i) => (
            <View key={pr.id} style={[styles.rowLine, i < providers.length - 1 && styles.border]}>
              <Badge letter={pr.letter} color={pr.color} />
              <Text style={[styles.rowT, { flex: 1 }]}>{pr.name}</Text>
              <Tap onPress={() => setLinked((s) => ({ ...s, [pr.id]: !s[pr.id] }))} hitSlop={14}>
                <Text style={[styles.action, linked[pr.id] && { color: RED }]}>{linked[pr.id] ? 'Bağlantını sil' : 'Bağla'}</Text>
              </Tap>
            </View>
          ))}
          <Text style={[styles.p, { marginTop: px(20) }]}>Sosial hesabı bağlamaq telefon nömrəsi olmadan Yolla-ya daxil olmağa imkan verir. İcazəniz olmadan sosial hesabınızı başqa heç nə üçün istifadə etməyəcəyik.</Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: px(28), marginTop: px(14), paddingHorizontal: px(40), paddingTop: px(40), paddingBottom: px(40) },
  back: { height: px(92), justifyContent: 'center', alignSelf: 'flex-start', marginLeft: -px(0) },
  title: { fontSize: px(40), lineHeight: px(54), fontWeight: '600', color: INK, marginTop: px(13) },
  h: { fontSize: px(34), lineHeight: px(46), fontWeight: '600', color: INK, marginTop: px(40) },
  h2: { fontSize: px(34), lineHeight: px(46), fontWeight: '600', color: INK, marginBottom: px(20) },
  linkWrap: { alignSelf: 'flex-start', marginTop: px(40) },
  link: { fontSize: px(28), color: GREEN },
  p: { fontSize: px(26), lineHeight: px(37), color: '#666', marginTop: px(34) },
  rowLine: { flexDirection: 'row', alignItems: 'center', gap: px(22), height: px(94) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  rowT: { fontSize: px(28), color: INK },
  action: { fontSize: px(26), fontWeight: '600', color: GREEN },
  badge: { width: px(40), height: px(40), borderRadius: px(20), alignItems: 'center', justifyContent: 'center', marginHorizontal: px(3) },
  badgeText: { fontSize: px(24), fontWeight: '600', color: '#fff' },
});
