import { StyleSheet, Text, View } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { FormScreen, GRAY, INK, LINE, Tap } from '../../src/components/ui/ui';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

export default function Places() {
  const router = useRouter();
  const { profile, setPlaceDraft } = useProfile();
  const home = profile.places.find((p) => p.kind === 'home');
  const work = profile.places.find((p) => p.kind === 'work');
  const others = profile.places.filter((p) => p.kind === 'other');

  const go = (kind: 'home' | 'work' | 'other') => {
    setPlaceDraft({ kind, address: '', editId: undefined });
    router.push('/places/search');
  };
  const open = (id: string) => router.push({ pathname: '/places/actions', params: { id } });

  const rows = [
    { key: 'home', icon: 'home-outline', title: home ? home.name : 'Ev ünvanı əlavə edin', sub: home?.address, onPress: () => (home ? open(home.id) : go('home')) },
    { key: 'work', icon: 'briefcase-outline', title: work ? work.name : 'İş ünvanı əlavə edin', sub: work?.address, onPress: () => (work ? open(work.id) : go('work')) },
    ...others.map((o) => ({ key: o.id, icon: o.icon, title: o.name, sub: o.address, onPress: () => open(o.id) })),
    { key: 'add', icon: 'plus', title: 'Yer əlavə edin', sub: undefined, onPress: () => go('other') },
  ];

  return (
    <FormScreen title="Yadda saxlanan yerlər">
      {rows.map((r, i) => (
        <Animated.View key={r.key} entering={FadeInDown.delay(40 + i * 50).duration(280)}>
          <Tap onPress={r.onPress} scale={0.99} style={[styles.row, i < rows.length - 1 && styles.border]}>
            <MaterialCommunityIcons name={r.icon as any} size={px(42)} color="#555" style={{ width: px(46) }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.t}>{r.title}</Text>
              {!!r.sub && <Text style={styles.s}>{r.sub}</Text>}
            </View>
            <Ionicons name="chevron-forward" size={px(36)} color="#777" />
          </Tap>
        </Animated.View>
      ))}
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: px(24), minHeight: px(94), paddingVertical: px(14) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  t: { fontSize: px(27), color: INK },
  s: { fontSize: px(23), color: GRAY, marginTop: px(3) },
});
