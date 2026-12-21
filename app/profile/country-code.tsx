import { useMemo, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { SheetHeader } from '../../src/components/sheets/sheet';
import { useRouter } from 'expo-router';
import { Pressable, SectionList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RoundFlag } from '../../src/components/ui/Flag';
import { GRAY, GREEN, INK } from '../../src/components/ui/ui';
import { countries, groupByLetter } from '../../src/data/countries';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

export default function CountryCode() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { setDraftCountry } = useProfile();
  const [q, setQ] = useState('');
  const sections = useMemo(() => {
    const t = q.trim().toLocaleLowerCase('az').replace('+', '');
    return groupByLetter(countries.filter((c) => !t || c.name.toLocaleLowerCase('az').includes(t) || c.dial.startsWith(t)));
  }, [q]);

  return (
    <View style={styles.root}>
      <SheetHeader title="Ölkə kodu" onClose={() => router.back()} plainClose />
      <View style={styles.search}>
        <Ionicons name="search" size={px(38)} color={GRAY} />
        <TextInput value={q} onChangeText={setQ} autoCorrect={false} selectionColor={GREEN} style={styles.input} />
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
              setDraftCountry(item.code);
              router.back();
            }}
          >
            <RoundFlag code={item.code} size={px(44)} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.dial}>+{item.dial}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  head: { height: px(92), justifyContent: 'center' },
  back: { position: 'absolute', left: 0, zIndex: 2, height: px(92), paddingHorizontal: px(40), justifyContent: 'center' },
  title: { textAlign: 'center', fontSize: px(28), fontWeight: '600', color: INK },
  search: { flexDirection: 'row', alignItems: 'center', gap: px(20), height: px(91), borderRadius: px(14), borderWidth: 3, borderColor: GREEN, marginHorizontal: px(40), marginTop: px(22), paddingHorizontal: px(26) },
  input: { flex: 1, fontSize: px(25), color: INK, padding: 0 },
  letter: { fontSize: px(23), color: GRAY, marginTop: px(34), marginBottom: px(10) },
  row: { flexDirection: 'row', alignItems: 'center', gap: px(28), height: px(88) },
  name: { flex: 1, fontSize: px(25), color: INK },
  dial: { fontSize: px(25), color: '#444' },
});
