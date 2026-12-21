import { useState } from 'react';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SheetHeader } from '../../src/components/sheets/sheet';
import { GRAY, GREEN, INK, PrimaryButton } from '../../src/components/ui/ui';
import { placeIcons } from '../../src/data/places';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

export default function Name() {
  const router = useRouter();
  const { profile, update, placeDraft } = useProfile();
  const [name, setName] = useState('');
  const [icon, setIcon] = useState<string>(placeIcons[0]);

  const save = () => {
    update({ places: [...profile.places, { id: `p-${Date.now()}`, kind: 'other', name: name.trim(), icon, address: placeDraft.address.trim() }] });
    router.dismissTo('/places');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <SheetHeader title="" onClose={() => router.back()} plainClose />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: px(40), paddingBottom: px(60) }}>
        <Text style={styles.title}>Bu yerə ad verin</Text>
        <View style={styles.field}>
          <TextInput value={name} onChangeText={setName} autoFocus placeholder="Yerin adını daxil edin" placeholderTextColor={GRAY} style={styles.input} selectionColor={GREEN} />
          {!!name && (
            <Pressable onPress={() => setName('')} hitSlop={12} style={styles.clear}>
              <Ionicons name="close" size={px(26)} color="#fff" />
            </Pressable>
          )}
        </View>
        <View style={styles.grid}>
          {placeIcons.map((n) => (
            <Pressable key={n} onPress={() => setIcon(n)} style={styles.cell}>
              <View style={[styles.circle, icon === n && styles.circleOn]}>
                <MaterialCommunityIcons name={n as any} size={px(44)} color={icon === n ? GREEN : '#555'} />
              </View>
            </Pressable>
          ))}
        </View>
        {!!name.trim() && (
          <Animated.View entering={FadeInDown.duration(220)} style={{ marginTop: px(22) }}>
            <PrimaryButton label="Yadda saxla" onPress={save} />
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: px(40), lineHeight: px(52), fontWeight: '600', color: INK, marginTop: px(20), marginLeft: px(1) },
  field: { flexDirection: 'row', alignItems: 'center', height: px(93), borderRadius: px(14), borderWidth: 3, borderColor: GREEN, marginTop: px(28), paddingHorizontal: px(24) },
  input: { flex: 1, fontSize: px(25), color: INK, padding: 0 },
  clear: { width: px(40), height: px(40), borderRadius: px(20), backgroundColor: '#8E9090', alignItems: 'center', justifyContent: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: px(28) },
  cell: { width: '16.666%', alignItems: 'center', height: px(97) },
  circle: { width: px(92), height: px(92), borderRadius: px(46), alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: 'transparent' },
  circleOn: { backgroundColor: '#E8F4EE', borderColor: GREEN },
});
