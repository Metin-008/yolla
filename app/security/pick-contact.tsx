import { useEffect, useMemo, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import * as Contacts from 'expo-contacts';
import { useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GRAY, GREEN, INK, LINE, TILE } from '../../src/components/ui/ui';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

type Item = { id: string; first: string; last: string; phone: string };

export default function PickContact() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { setDraft } = useProfile();
  const [items, setItems] = useState<Item[]>([]);
  const [denied, setDenied] = useState(false);
  const [q, setQ] = useState('');

  useEffect(() => {
    (async () => {
      const perm = await Contacts.requestPermissionsAsync();
      if (!perm.granted) return setDenied(true);
      const { data } = await Contacts.getContactsAsync({ fields: [Contacts.Fields.PhoneNumbers, Contacts.Fields.FirstName, Contacts.Fields.LastName] });
      setItems(
        data
          .filter((c) => c.phoneNumbers?.length)
          .map((c) => ({ id: c.id ?? String(Math.random()), first: c.firstName ?? '', last: c.lastName ?? '', phone: (c.phoneNumbers![0].number ?? '').replace(/\D/g, '') }))
          .sort((a, b) => a.first.localeCompare(b.first, 'az')),
      );
    })();
  }, []);

  const list = useMemo(() => items.filter((i) => `${i.first} ${i.last}`.toLocaleLowerCase('az').includes(q.trim().toLocaleLowerCase('az'))), [items, q]);

  const choose = (i: Item) => {
    const local = i.phone.startsWith('994') ? i.phone.slice(3) : i.phone.replace(/^0/, '');
    setDraft({ first: i.first, last: i.last, phone: local.slice(0, 12) });
    router.replace('/security/add-contact');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', paddingTop: insets.top }}>
      <Pressable onPress={() => router.back()} hitSlop={16} style={styles.back}>
        <Ionicons name="arrow-back" size={px(46)} color={INK} />
      </Pressable>
      <Text style={styles.title}>Kontaktlar</Text>
      <View style={styles.search}>
        <Ionicons name="search" size={px(38)} color={GRAY} />
        <TextInput value={q} onChangeText={setQ} placeholder="Axtar" placeholderTextColor={GRAY} style={styles.input} selectionColor={GREEN} />
      </View>
      {denied ? (
        <Text style={styles.msg}>Kontaktlara icazə verilməyib. Telefonun tənzimləmələrindən icazə verin və ya şəxsi əl ilə əlavə edin.</Text>
      ) : (
        <FlatList
          data={list}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ paddingHorizontal: px(40), paddingBottom: insets.bottom + px(40) }}
          ListEmptyComponent={<Text style={styles.msg}>Kontakt tapılmadı.</Text>}
          renderItem={({ item }) => (
            <Pressable style={styles.row} onPress={() => choose(item)}>
              <View style={styles.initial}>
                <Text style={styles.initialText}>{(item.first || '?')[0].toUpperCase()}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>
                  {item.first} {item.last}
                </Text>
                <Text style={styles.phone}>{item.phone}</Text>
              </View>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  back: { height: px(92), justifyContent: 'center', paddingHorizontal: px(40), alignSelf: 'flex-start' },
  title: { fontSize: px(40), lineHeight: px(52), fontWeight: '600', color: INK, paddingHorizontal: px(41), marginTop: px(13), marginBottom: px(20) },
  search: { flexDirection: 'row', alignItems: 'center', gap: px(22), height: px(93), borderRadius: px(14), backgroundColor: TILE, marginHorizontal: px(40), paddingHorizontal: px(28), marginBottom: px(10) },
  input: { flex: 1, fontSize: px(25), color: INK, padding: 0 },
  row: { flexDirection: 'row', alignItems: 'center', gap: px(22), height: px(104), borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  initial: { width: px(64), height: px(64), borderRadius: px(32), backgroundColor: '#E3F4EC', alignItems: 'center', justifyContent: 'center' },
  initialText: { fontSize: px(24), fontWeight: '600', color: GREEN },
  name: { fontSize: px(26), color: INK },
  phone: { fontSize: px(22), color: GRAY, marginTop: px(2) },
  msg: { fontSize: px(24), lineHeight: px(37), color: GRAY, paddingHorizontal: px(40), marginTop: px(30) },
});
