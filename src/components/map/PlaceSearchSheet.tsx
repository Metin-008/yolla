import { useMemo, useState } from 'react';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GRAY, GREEN, INK, LINE } from '../ui/ui';
import { PoolItem, searchPool } from '../../data/places';
import { px } from '../../theme';

function Hl({ text, q, style }: { text: string; q: string; style: any }) {
  const t = q.trim();
  const i = t ? text.toLocaleLowerCase('az').indexOf(t.toLocaleLowerCase('az')) : -1;
  if (i < 0) return <Text style={style}>{text}</Text>;
  return (
    <Text style={style}>
      {text.slice(0, i)}
      <Text style={{ color: GREEN }}>{text.slice(i, i + t.length)}</Text>
      {text.slice(i + t.length)}
    </Text>
  );
}

/** Ünvan axtarış lövhəsi: xəritənin üstündən qalxır, yazılan hissə yaşıl vurğulanır. */
export function PlaceSearchSheet({ initial, onPick, onClose }: { initial: string; onPick: (title: string) => void; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const [q, setQ] = useState(initial);
  const list = useMemo(() => {
    const t = q.trim().toLocaleLowerCase('az');
    const hit = searchPool.filter((i) => !t || i.title.toLocaleLowerCase('az').includes(t) || i.sub.toLocaleLowerCase('az').includes(t));
    return hit;
  }, [q]);

  return (
    <View style={StyleSheet.absoluteFill}>
      <Animated.View entering={FadeIn.duration(200)} exiting={FadeOut.duration(180)} style={styles.backdrop} />
      <Pressable style={{ height: px(192) }} onPress={onClose} />
      <Animated.View entering={SlideInDown.duration(300)} exiting={SlideOutDown.duration(220)} style={styles.sheet}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
          <View style={styles.handle} />
          <View style={styles.search}>
            <Ionicons name="search" size={px(42)} color={INK} />
            <TextInput value={q} onChangeText={setQ} autoFocus selectTextOnFocus style={styles.input} selectionColor={GREEN} placeholder="Məkan axtar" placeholderTextColor={GRAY} returnKeyType="search" onSubmitEditing={() => q.trim() && onPick(q.trim())} />
            {!!q && (
              <Pressable onPress={() => setQ('')} hitSlop={12} style={styles.clear}>
                <Ionicons name="close" size={px(26)} color="#fff" />
              </Pressable>
            )}
          </View>
          <FlatList
            data={list}
            keyExtractor={(i) => i.id}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingHorizontal: px(40), paddingTop: px(12), paddingBottom: insets.bottom + px(30) }}
            renderItem={({ item }: { item: PoolItem }) => (
              <Pressable style={styles.row} onPress={() => onPick(item.title)}>
                {item.kind === 'recent' ? <Ionicons name="time-outline" size={px(44)} color="#555" /> : <MaterialCommunityIcons name="bank-outline" size={px(44)} color="#555" />}
                <View style={{ flex: 1 }}>
                  <Hl text={item.title} q={q} style={styles.t} />
                  {!!item.sub && <Hl text={item.sub} q={q} style={styles.s} />}
                </View>
                {!!item.dist && <Text style={styles.dist}>{item.dist}</Text>}
              </Pressable>
            )}
          />
        </KeyboardAvoidingView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.25)' },
  sheet: { flex: 1, backgroundColor: '#fff', borderTopLeftRadius: px(36), borderTopRightRadius: px(36), overflow: 'hidden' },
  handle: { alignSelf: 'center', width: px(76), height: px(10), borderRadius: px(5), backgroundColor: '#E3E4E4', marginTop: px(10), marginBottom: px(14) },
  search: { flexDirection: 'row', alignItems: 'center', gap: px(22), height: px(80), borderRadius: px(14), borderWidth: 3, borderColor: GREEN, marginHorizontal: px(22), paddingLeft: px(26), paddingRight: px(14) },
  input: { flex: 1, fontSize: px(25), color: INK, padding: 0 },
  clear: { width: px(46), height: px(46), borderRadius: px(23), backgroundColor: '#8E9090', alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: px(26), minHeight: px(94), paddingVertical: px(14), borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  t: { fontSize: px(27), color: INK },
  s: { fontSize: px(23), color: GRAY, marginTop: px(3) },
  dist: { fontSize: px(23), color: '#666' },
});
