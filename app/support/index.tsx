import { ReactNode } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { GRAY, GREEN, INK, Tap } from '../../src/components/ui/ui';
import { CarSide } from '../../src/components/map/CarSide';
import { SupportHeader, TILE } from '../../src/components/ui/SupportUI';
import { supportMonths } from '../../src/data/support';
import { px } from '../../src/theme';

const PAGE = '#F1F2F2';
const trip = supportMonths[0].trips[0];

function Avatars() {
  const cols = ['#E8B9A0', '#6B3F36', '#C9A89B'];
  return (
    <View style={styles.avatars}>
      {cols.map((c, i) => (
        <View key={i} style={[styles.avatar, { backgroundColor: c, marginLeft: i ? -px(12) : 0 }]}>
          <Ionicons name="person" size={px(34)} color="rgba(255,255,255,0.85)" />
        </View>
      ))}
    </View>
  );
}

function Card({ label, art, onPress, i }: { label: string; art: ReactNode; onPress: () => void; i: number }) {
  return (
    <Animated.View entering={FadeInDown.delay(120 + i * 70).duration(300)}>
      <Tap onPress={onPress} scale={0.985} style={styles.card}>
        <Text style={styles.cardText}>{label}</Text>
        {art}
      </Tap>
    </Animated.View>
  );
}

export default function Support() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, backgroundColor: PAGE }}>
      <ScrollView contentContainerStyle={{ paddingBottom: px(80) }} showsVerticalScrollIndicator={false}>
        <View style={styles.top}>
          <SupportHeader />
          <View style={styles.titleRow}>
            <Text style={styles.title}>Dəstək</Text>
            <Avatars />
          </View>
          <Text style={styles.sub}>Hansı mövzuda kömək edə bilərik?</Text>

          <View style={styles.rowHead}>
            <Text style={styles.h2}>Son səyahətlər</Text>
            <Tap onPress={() => router.push('/support/trips')} style={styles.seeAll}>
              <Text style={styles.seeAllText}>Hamısına bax</Text>
              <Ionicons name="chevron-forward" size={px(34)} color={GREEN} />
            </Tap>
          </View>

          <Animated.View entering={FadeInDown.delay(60).duration(300)}>
            <Tap onPress={() => router.push({ pathname: '/support/issues', params: { id: trip.id } })} scale={0.985} style={styles.trip}>
              <CarSide w={px(72)} />
              <View style={{ flex: 1, marginLeft: px(24) }}>
                <Text style={styles.tripTitle}>{trip.title}</Text>
                <Text style={styles.tripSub}>
                  {trip.date} {trip.weekday} · {trip.time}
                </Text>
              </View>
              <Text style={styles.tripPrice}>₼{trip.price}</Text>
            </Tap>
          </Animated.View>
        </View>

        <View style={styles.more}>
          <Text style={styles.h2}>Başqa bir şey</Text>
          <Card
            i={0}
            label="Dəstək nümayəndəsi ilə əlaqə"
            onPress={() => router.push('/support/help')}
            art={
              <View style={[styles.art, { backgroundColor: '#E1F3E8' }]}>
                <Ionicons name="headset" size={px(54)} color="#2DA566" />
              </View>
            }
          />
          <Card
            i={1}
            label="Kömək məqalələrinə bax"
            onPress={() => router.push('/support/other')}
            art={
              <View style={[styles.art, { backgroundColor: '#E1F3E8' }]}>
                <Ionicons name="book" size={px(54)} color="#2D8A5A" />
              </View>
            }
          />
          <Card
            i={2}
            label="Müraciətlər"
            onPress={() => router.push('/support/other')}
            art={
              <View style={[styles.art, { backgroundColor: '#E1F3E8' }]}>
                <Ionicons name="chatbubbles" size={px(54)} color="#2DA566" />
              </View>
            }
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  top: { backgroundColor: '#fff', borderBottomLeftRadius: px(28), borderBottomRightRadius: px(28), paddingHorizontal: 0, paddingBottom: px(40) },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: px(40), marginTop: px(50) },
  title: { fontSize: px(47), lineHeight: px(57), fontWeight: '600', color: INK },
  avatars: { flexDirection: 'row' },
  avatar: { width: px(60), height: px(60), borderRadius: px(30), borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  sub: { fontSize: px(31), lineHeight: px(40), color: '#6B706F', paddingHorizontal: px(41), marginTop: px(10) },
  rowHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: px(40), marginTop: px(46), marginBottom: px(30) },
  h2: { fontSize: px(30), fontWeight: '600', color: INK },
  seeAll: { flexDirection: 'row', alignItems: 'center', gap: px(4) },
  seeAllText: { fontSize: px(26), fontWeight: '600', color: GREEN },
  trip: { marginHorizontal: px(40), height: px(138), borderRadius: px(14), backgroundColor: TILE, flexDirection: 'row', alignItems: 'center', paddingHorizontal: px(34) },
  tripTitle: { fontSize: px(27), color: INK },
  tripSub: { fontSize: px(22), color: GRAY, marginTop: px(6) },
  tripPrice: { fontSize: px(27), fontWeight: '600', color: INK },
  more: { backgroundColor: '#fff', borderRadius: px(28), marginTop: px(14), paddingHorizontal: px(40), paddingTop: px(44), paddingBottom: px(40) },
  card: { height: px(120), borderRadius: px(14), backgroundColor: TILE, marginTop: px(20), paddingLeft: px(21), paddingRight: px(26), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardText: { fontSize: px(27), color: INK },
  art: { width: px(80), height: px(80), borderRadius: px(18), alignItems: 'center', justifyContent: 'center' },
});
