import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { GRAY, INK } from '../../src/components/ui/ui';
import { ListRow, SupportHeader } from '../../src/components/ui/SupportUI';
import { allSupportTrips, issues } from '../../src/data/support';
import { px } from '../../src/theme';

export default function Issues() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const t = allSupportTrips.find((x) => x.id === id) ?? allSupportTrips[0];
  const open = (label: string) => router.push({ pathname: '/support/report', params: { id: t.id, issue: label } });
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <SupportHeader exit />
      <ScrollView contentContainerStyle={{ paddingHorizontal: px(40), paddingBottom: px(120) }} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(280)} style={styles.card}>
          <Ionicons name="car-outline" size={px(46)} color="#555" />
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{t.title}</Text>
            <Text style={styles.cardSub}>
              {t.date} · {t.time} · ₼{t.price}
            </Text>
          </View>
        </Animated.View>

        <Text style={styles.h}>Problem seçin</Text>
        {issues.map((s, i) => (
          <Animated.View key={s} entering={FadeInDown.delay(60 + i * 40).duration(280)}>
            <ListRow label={s} onPress={() => open(s)} />
          </Animated.View>
        ))}
        <ListRow label="Başqa bir şey" green last onPress={() => open('Başqa bir şey')} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginTop: px(20), height: px(138), borderRadius: px(14), borderWidth: 2, borderColor: '#DCDEDE', flexDirection: 'row', alignItems: 'center', gap: px(26), paddingHorizontal: px(30) },
  cardTitle: { fontSize: px(27), color: INK },
  cardSub: { fontSize: px(23), color: GRAY, marginTop: px(4) },
  h: { fontSize: px(35), lineHeight: px(45), fontWeight: '600', color: INK, marginTop: px(56), marginBottom: px(10) },
});
