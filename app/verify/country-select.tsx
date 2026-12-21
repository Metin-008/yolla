import { useMemo, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, SectionList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RectFlag } from '../../src/components/ui/Flag';
import { GRAY, GREEN, INK, LINE, TILE } from '../../src/components/ui/ui';
import { countries, groupByLetter } from '../../src/data/countries';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

export default function CountrySelect() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { profile, update } = useProfile();
  const [q, setQ] = useState('');
  const sections = useMemo(
    () => groupByLetter(countries.filter((c) => c.name.toLocaleLowerCase('az').includes(q.trim().toLocaleLowerCase('az')))),
    [q],
  );

  return (
    <View style={styles.root}>
      <View style={styles.head}>
        <Pressable onPress={() => router.back()} hitSlop={12} style={styles.cancel}>
          <Text style={styles.cancelText}>Ləğv et</Text>
        </Pressable>
        <Text pointerEvents="none" style={styles.title}>Ölkəni dəyiş</Text>
      </View>
      <View style={styles.search}>
        <Ionicons name="search" size={px(36)} color={GRAY} />
        <TextInput value={q} onChangeText={setQ} style={styles.input} autoCorrect={false} selectionColor={GREEN} />
      </View>
      <SectionList
        sections={sections}
        keyExtractor={(c) => c.code}
        stickySectionHeadersEnabled={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingHorizontal: px(40), paddingBottom: insets.bottom + px(40) }}
        renderSectionHeader={({ section }) => <Text style={styles.letter}>{section.title}</Text>}
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() => {
              update({ idCountry: item.code });
              router.back();
            }}
          >
            <RectFlag code={item.code} w={px(41)} h={px(27)} />
            <Text style={styles.name}>{item.name}</Text>
            {item.code === profile.idCountry && <Ionicons name="checkmark" size={px(36)} color={GREEN} />}
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  head: { height: px(100), justifyContent: 'center', paddingTop: px(10) },
  cancel: { position: 'absolute', left: 0, top: px(30), zIndex: 2, paddingHorizontal: px(40), paddingVertical: px(14) },
  cancelText: { fontSize: px(24), color: GREEN },
  title: { textAlign: 'center', fontSize: px(30), fontWeight: '600', color: INK, marginTop: px(8) },
  search: { flexDirection: 'row', alignItems: 'center', gap: px(18), height: px(93), borderRadius: px(14), backgroundColor: TILE, marginHorizontal: px(40), marginTop: px(24), paddingHorizontal: px(30) },
  input: { flex: 1, fontSize: px(25), color: INK, padding: 0 },
  letter: { fontSize: px(23), color: GRAY, marginTop: px(22), marginBottom: px(6) },
  row: { flexDirection: 'row', alignItems: 'center', gap: px(27), height: px(94), borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  name: { flex: 1, fontSize: px(25), color: INK },
});
