import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SheetHeader } from '../../src/components/sheets/sheet';
import { INK, LINE } from '../../src/components/ui/ui';
import { relations } from '../../src/data/languages';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

export default function Relation() {
  const router = useRouter();
  const { setDraft } = useProfile();
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <SheetHeader title="Sizinlə olan əlaqəsi" onClose={() => router.back()} plainClose />
      <View style={{ paddingHorizontal: px(40) }}>
        {relations.map((r) => (
          <Pressable
            key={r}
            style={styles.row}
            onPress={() => {
              setDraft({ relation: r });
              router.back();
            }}
          >
            <Text style={styles.t}>{r}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { height: px(94), justifyContent: 'center', borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  t: { fontSize: px(25), color: INK },
});
