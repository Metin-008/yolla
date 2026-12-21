import { useMemo, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, SectionList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RoundFlag } from '../../src/components/ui/Flag';
import { SheetHeader } from '../../src/components/sheets/sheet';
import { GRAY, GREEN, INK, LINE, TILE } from '../../src/components/ui/ui';
import { groupLanguages, languages } from '../../src/data/languages';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

export default function Language() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { draft, setDraft } = useProfile();
  const [q, setQ] = useState('');
  const sections = useMemo(() => groupLanguages(languages.filter((l) => l.name.toLocaleLowerCase('az').includes(q.trim().toLocaleLowerCase('az')))), [q]);
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <SheetHeader title="Üstünlük verilən dil" onClose={() => router.back()} plainClose />
      <View style={styles.search}>
        <Ionicons name="search" size={px(38)} color={GRAY} />
        <TextInput value={q} onChangeText={setQ} placeholder="Axtar" placeholderTextColor={GRAY} style={styles.input} selectionColor={GREEN} autoCorrect={false} />
      </View>
      <SectionList
        sections={sections}
        keyExtractor={(l) => l.name}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={{ paddingHorizontal: px(40), paddingBottom: insets.bottom + px(40) }}
        renderSectionHeader={({ section }) => <Text style={styles.letter}>{section.title}</Text>}
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() => {
              setDraft({ lang: item.name });
              router.back();
            }}
          >
            <RoundFlag code={item.flag} size={px(40)} />
            <Text style={styles.name}>{item.name}</Text>
            {item.name === draft.lang && <Ionicons name="checkmark" size={px(36)} color={GREEN} />}
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  search: { flexDirection: 'row', alignItems: 'center', gap: px(22), height: px(93), borderRadius: px(14), backgroundColor: TILE, marginHorizontal: px(40), marginTop: px(8), paddingHorizontal: px(28) },
  input: { flex: 1, fontSize: px(25), color: INK, padding: 0 },
  letter: { fontSize: px(23), fontWeight: '600', color: '#666', marginTop: px(34), marginBottom: px(8) },
  row: { flexDirection: 'row', alignItems: 'center', gap: px(28), height: px(94), borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  name: { flex: 1, fontSize: px(25), color: INK },
});
