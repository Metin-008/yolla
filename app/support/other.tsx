import { useRouter } from 'expo-router';
import { Text } from 'react-native';
import { useState } from 'react';
import { Alert, StyleSheet, TextInput } from 'react-native';
import { FormScreen, GRAY, GREEN, INK, PrimaryButton, TILE } from '../../src/components/ui/ui';
import { px } from '../../src/theme';

export default function Other() {
  const router = useRouter();
  const [text, setText] = useState('');
  return (
    <FormScreen
      title="Bizə yazın"
      footer={
        <PrimaryButton
          label="Göndər"
          disabled={text.trim().length < 5}
          onPress={() => Alert.alert('Göndərildi', 'Müraciətiniz dəstək komandasına çatdırıldı.', [{ text: 'Oldu', onPress: () => router.dismissTo('/support') }])}
        />
      }
    >
      <Text style={styles.sub}>Probleminizi və ya sualınızı qısaca təsvir edin.</Text>
      <TextInput value={text} onChangeText={setText} multiline placeholder="Mesajınız" placeholderTextColor={GRAY} selectionColor={GREEN} textAlignVertical="top" style={styles.input} />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  sub: { fontSize: px(24), lineHeight: px(38), color: GRAY, marginBottom: px(26) },
  input: { minHeight: px(300), borderRadius: px(14), backgroundColor: TILE, padding: px(27), fontSize: px(25), color: INK },
});
