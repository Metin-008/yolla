import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, StyleSheet, Text, TextInput } from 'react-native';
import { FormScreen, GRAY, GREEN, INK, PrimaryButton, TILE } from '../../src/components/ui/ui';
import { allSupportTrips } from '../../src/data/support';
import { px } from '../../src/theme';

export default function Report() {
  const router = useRouter();
  const { id, issue } = useLocalSearchParams<{ id: string; issue: string }>();
  const t = allSupportTrips.find((x) => x.id === id);
  const [text, setText] = useState('');
  return (
    <FormScreen
      title="Təfərrüatlar"
      footer={
        <PrimaryButton
          label="Göndər"
          onPress={() => Alert.alert('Göndərildi', 'Müraciətiniz dəstək komandasına çatdırıldı.', [{ text: 'Oldu', onPress: () => router.dismissTo('/support') }])}
        />
      }
    >
      <Text style={styles.issue}>{issue}</Text>
      {t && (
        <Text style={styles.sub}>
          {t.title} · {t.date}, {t.time}
        </Text>
      )}
      <TextInput value={text} onChangeText={setText} multiline placeholder="Əlavə məlumat (istəyə görə)" placeholderTextColor={GRAY} selectionColor={GREEN} textAlignVertical="top" style={styles.input} />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  issue: { fontSize: px(28), lineHeight: px(38), fontWeight: '600', color: INK },
  sub: { fontSize: px(23), color: GRAY, marginTop: px(8), marginBottom: px(26) },
  input: { minHeight: px(300), borderRadius: px(14), backgroundColor: TILE, padding: px(27), fontSize: px(25), color: INK },
});
