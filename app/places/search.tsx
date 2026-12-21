import { useMemo, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GRAY, GREEN, INK, LINE } from '../../src/components/ui/ui';
import { nearby } from '../../src/data/places';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

function MapThumb() {
  return (
    <View style={styles.thumb}>
      <View style={{ position: 'absolute', left: px(28), top: 0, bottom: 0, width: px(7), backgroundColor: '#fff' }} />
      <View style={{ position: 'absolute', top: px(28), left: 0, right: 0, height: px(7), backgroundColor: '#fff' }} />
      <View style={{ position: 'absolute', right: px(8), top: px(2) }}>
        <Ionicons name="location-sharp" size={px(40)} color={GREEN} />
      </View>
    </View>
  );
}

export default function Search() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { setPlaceDraft, placeDraft } = useProfile();
  const [q, setQ] = useState(placeDraft.editId ? placeDraft.address : '');
  const [touched, setTouched] = useState(false);
  const list = useMemo(() => (!touched && placeDraft.editId ? nearby : nearby.filter((n) => n.title.toLocaleLowerCase('az').includes(q.trim().toLocaleLowerCase('az')))), [q, touched]);

  const pick = (address: string) => {
    setPlaceDraft({ address });
    router.push('/places/confirm');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', paddingTop: insets.top }}>
      <View style={styles.head}>
        <Pressable onPress={() => router.back()} hitSlop={16} style={styles.back}>
          <Ionicons name="arrow-back" size={px(46)} color={INK} />
        </Pressable>
        <Text pointerEvents="none" style={styles.title}>Yeni yer</Text>
      </View>
      <View style={styles.search}>
        <Ionicons name="search" size={px(42)} color={INK} />
        <TextInput
          value={q}
          onChangeText={(t) => {
            setTouched(true);
            setQ(t);
          }}
          autoFocus
          selectTextOnFocus={!!placeDraft.editId}
          placeholder="Məkan axtar"
          placeholderTextColor={GRAY}
          style={styles.input}
          selectionColor={GREEN}
          returnKeyType="search"
          onSubmitEditing={() => q.trim() && pick(q.trim())}
        />
        <Pressable onPress={() => router.push('/places/confirm')} hitSlop={10}>
          <MapThumb />
        </Pressable>
      </View>
      <FlatList
        data={list}
        keyExtractor={(i) => i.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingHorizontal: px(40), paddingTop: px(14) }}
        renderItem={({ item }) => (
          <Pressable style={[styles.row, { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE }]} onPress={() => pick(item.title)}>
            <Ionicons name="time-outline" size={px(44)} color="#555" />
            <View style={{ flex: 1 }}>
              <Text style={styles.t}>{item.title}</Text>
              {!!item.sub && <Text style={styles.s}>{item.sub}</Text>}
            </View>
            <Text style={styles.dist}>{item.dist}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  head: { height: px(104), justifyContent: 'center' },
  back: { position: 'absolute', left: 0, zIndex: 2, height: px(104), paddingHorizontal: px(40), justifyContent: 'center' },
  title: { textAlign: 'center', fontSize: px(30), fontWeight: '600', color: INK },
  search: { flexDirection: 'row', alignItems: 'center', gap: px(22), height: px(80), borderRadius: px(14), borderWidth: 3, borderColor: GREEN, marginHorizontal: px(22), paddingLeft: px(26), paddingRight: px(8), marginTop: px(6) },
  input: { flex: 1, fontSize: px(25), color: INK, padding: 0 },
  thumb: { width: px(56), height: px(56), borderRadius: px(10), backgroundColor: '#DADCDC', overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: px(26), minHeight: px(94), paddingVertical: px(14) },
  t: { fontSize: px(27), color: INK },
  s: { fontSize: px(23), color: GRAY, marginTop: px(3) },
  dist: { fontSize: px(23), color: '#666' },
});
