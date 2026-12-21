import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { FormScreen, INK, LINE } from '../../src/components/ui/ui';
import { Toggle } from '../../src/components/ui/Toggle';
import { channelLabel, topics } from '../../src/data/settings';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

export default function Topic() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { profile, update } = useProfile();
  const topic = topics.find((t) => t.id === id) ?? topics[0];
  const pref = profile.prefs[topic.id];
  const set = (ch: 'email' | 'push' | 'sms', v: boolean) => update({ prefs: { ...profile.prefs, [topic.id]: { ...pref, [ch]: v } } });

  return (
    <FormScreen title={topic.title} titleSize={40}>
      <Text style={styles.text}>{topic.text}</Text>
      {topic.channels.map((ch, i) => (
        <Animated.View key={ch} entering={FadeInDown.delay(60 + i * 50).duration(280)} style={[styles.row, i < topic.channels.length - 1 && styles.border]}>
          <Text style={styles.label}>{channelLabel[ch]}</Text>
          <View style={{ marginRight: -px(18) }}>
            <Toggle value={pref[ch]} onChange={(v) => set(ch, v)} />
          </View>
        </Animated.View>
      ))}
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  text: { fontSize: px(26), lineHeight: px(44), color: '#666', marginTop: px(8), marginBottom: px(16), marginLeft: px(1) },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: px(94) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  label: { fontSize: px(27), color: INK },
});
