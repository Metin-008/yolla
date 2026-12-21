import { Ionicons } from '@expo/vector-icons';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { INK, LINE, Tap } from '../ui/ui';
import { px } from '../../theme';

/** iOS-da modal özü yuxarıda boşluq verir; Android-də status bar qədər əlavə edirik. */
export function useModalTop() {
  const insets = useSafeAreaInsets();
  return Platform.OS === 'ios' ? 0 : insets.top;
}

type Props = { title: string; onClose: () => void; scrolled?: boolean; titleOffset?: boolean; plainClose?: boolean };

/** Modal lövhənin başlığı: solda ağ bağlama düyməsi, mərkəzdə başlıq, sürüşəndə alt xətt. */
export function SheetHeader({ title, onClose, scrolled, titleOffset, plainClose }: Props) {
  const top = useModalTop();
  return (
    <View style={[styles.head, { paddingTop: top, height: (plainClose ? px(96) : px(124)) + top }, scrolled && styles.border]}>
      <Tap onPress={onClose} wrap={plainClose ? styles.plainWrap : styles.closeWrap} style={plainClose ? styles.plain : styles.close}>
        <Ionicons name="close" size={px(plainClose ? 40 : 38)} color={INK} />
      </Tap>
      <Text pointerEvents="none" numberOfLines={1} style={[styles.title, titleOffset && { paddingLeft: px(110) }]}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  head: { backgroundColor: '#fff', justifyContent: 'center', borderTopLeftRadius: px(28), borderTopRightRadius: px(28), zIndex: 3 },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  closeWrap: { position: 'absolute', left: px(34), top: px(34), zIndex: 4 },
  plainWrap: { position: 'absolute', left: px(28), top: px(26), zIndex: 4 },
  plain: { width: px(70), height: px(70), alignItems: 'center', justifyContent: 'center' },
  close: { width: px(72), height: px(72), borderRadius: px(36), backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderWidth: StyleSheet.hairlineWidth, borderColor: LINE, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 4 },
  title: { textAlign: 'center', fontSize: px(28), fontWeight: '600', color: INK, paddingHorizontal: px(110) },
});
