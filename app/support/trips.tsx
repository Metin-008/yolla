import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { INK } from '../../src/components/ui/ui';
import { SupportHeader, TripRow } from '../../src/components/ui/SupportUI';
import { supportMonths } from '../../src/data/support';
import { px } from '../../src/theme';

export default function Trips() {
  const router = useRouter();
  let n = 0;
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <SupportHeader exit />
      <ScrollView contentContainerStyle={{ paddingHorizontal: px(40), paddingBottom: px(120) }} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Səyahət seçin</Text>
        {supportMonths.map((m) => (
          <View key={m.month}>
            <Text style={styles.month}>{m.month}</Text>
            {m.trips.map((t, i) => (
              <TripRow
                key={t.id}
                index={n++}
                title={t.title}
                sub={`${t.date}, ${t.time}`}
                price={t.price}
                last={i === m.trips.length - 1}
                onPress={() => router.push({ pathname: '/support/issues', params: { id: t.id } })}
              />
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: px(42), lineHeight: px(52), fontWeight: '600', color: INK, marginTop: px(40), marginBottom: px(30), marginLeft: px(1) },
  month: { fontSize: px(28), fontWeight: '600', color: INK, marginTop: px(14), marginBottom: px(6) },
});
