import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { FormScreen, INK, LINE, Tap } from '../../src/components/ui/ui';
import { topics } from '../../src/data/settings';
import { px } from '../../src/theme';

export default function Communication() {
  const router = useRouter();
  return (
    <FormScreen title="Bildiriş seçimləri" titleSize={40}>
      {topics.map((t, i) => (
        <Animated.View key={t.id} entering={FadeInDown.delay(40 + i * 45).duration(280)}>
          <Tap onPress={() => router.push({ pathname: '/settings/topic', params: { id: t.id } })} scale={0.99} style={[styles.row, i < topics.length - 1 && styles.border]}>
            <Text style={styles.t}>{t.title}</Text>
            <Ionicons name="chevron-forward" size={px(36)} color="#777" />
          </Tap>
        </Animated.View>
      ))}
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: px(94) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  t: { fontSize: px(27), color: INK },
});
