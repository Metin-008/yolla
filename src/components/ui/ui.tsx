import { ReactNode, useEffect, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, PressableProps, StyleProp, StyleSheet, Text, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withSpring, withTiming, ZoomIn, ZoomOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';
import { useProfile } from '../../store';
import { px } from '../../theme';

export const INK = '#1B1B1B';
export const GRAY = '#5E5E5E';
export const GREEN = '#1F7A55';
export const TILE = '#EEEFEF';
export const LINE = '#E6E6E6';

/** Basanda yüngülcə kiçilən Pressable. */
export function Tap({ children, style, wrap, scale = 0.97, ...rest }: PressableProps & { style?: StyleProp<ViewStyle>; wrap?: StyleProp<ViewStyle>; scale?: number; children?: ReactNode }) {
  const s = useSharedValue(1);
  const a = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }));
  return (
    <Pressable
      {...rest}
      style={wrap}
      onPressIn={(e) => {
        s.value = withSpring(scale, { damping: 18, stiffness: 420 });
        rest.onPressIn?.(e);
      }}
      onPressOut={(e) => {
        s.value = withSpring(1, { damping: 14, stiffness: 300 });
        rest.onPressOut?.(e);
      }}
    >
      <Animated.View style={[style, a]}>{children}</Animated.View>
    </Pressable>
  );
}

export function useKeyboardOpen() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const a = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow', () => setOpen(true));
    const b = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide', () => setOpen(false));
    return () => {
      a.remove();
      b.remove();
    };
  }, []);
  return open;
}

type ScreenProps = { title: string; children: ReactNode; footer?: ReactNode; titleSize?: number };

/** Geri oxu + böyük başlıq + altda düymə yeri. */
export function FormScreen({ title, children, footer, titleSize }: ScreenProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const kb = useKeyboardOpen();
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ paddingTop: insets.top }}>
        <Pressable onPress={() => router.back()} hitSlop={16} style={styles.back}>
          <Ionicons name="arrow-back" size={px(46)} color={INK} />
        </Pressable>
        <Text style={[styles.title, titleSize ? { fontSize: px(titleSize), lineHeight: px(titleSize + 12) } : null]}>{title}</Text>
      </View>
      <Animated.View entering={FadeInDown.duration(320)} style={{ flex: 1, paddingHorizontal: px(40) }}>
        {children}
      </Animated.View>
      {footer && (
        <View style={{ paddingHorizontal: px(40), paddingBottom: kb ? px(40) : Math.max(insets.bottom, px(40)) + px(20) }}>{footer}</View>
      )}
    </KeyboardAvoidingView>
  );
}

export function PrimaryButton({ label, onPress, disabled }: { label: string; onPress?: () => void; disabled?: boolean }) {
  const bg = useAnimatedStyle(() => ({ backgroundColor: withTiming(disabled ? TILE : GREEN, { duration: 220 }) }));
  return (
    <Tap onPress={onPress} disabled={disabled} scale={0.98} style={[styles.btn, bg as any]}>
      <Text style={[styles.btnText, disabled && { color: '#8E9291' }]}>{label}</Text>
    </Tap>
  );
}

/** Radio düymə: seçiləndə nöqtə yaylanma ilə böyüyür. */
export function Radio({ on, animated = true }: { on: boolean; animated?: boolean }) {
  return (
    <View style={[styles.radio, on && { backgroundColor: GREEN, borderColor: GREEN }]}>
      {on && (animated ? <Animated.View entering={ZoomIn.springify().damping(12)} exiting={ZoomOut.duration(120)} style={styles.dot} /> : <View style={styles.dot} />)}
    </View>
  );
}

/** Üzən etiketli boz sahə (Ad / Soyad). */
export function LabeledInput({ label, ...rest }: { label: string } & TextInputProps) {
  return (
    <View style={styles.labeled}>
      <Text style={styles.labeledLabel}>{label}</Text>
      <TextInput {...rest} style={styles.labeledInput} placeholderTextColor={GRAY} />
    </View>
  );
}

const styles = StyleSheet.create({
  radio: { width: px(38), height: px(38), borderRadius: px(19), borderWidth: 2, borderColor: '#8A8F8E', alignItems: 'center', justifyContent: 'center' },
  dot: { width: px(14), height: px(14), borderRadius: px(7), backgroundColor: '#fff' },
  back: { height: px(92), justifyContent: 'center', paddingHorizontal: px(40), alignSelf: 'flex-start' },
  title: { fontSize: px(40), lineHeight: px(52), fontWeight: '600', color: INK, paddingHorizontal: px(41), marginTop: px(13), marginBottom: px(24) },
  btn: { height: px(92), borderRadius: px(46), alignItems: 'center', justifyContent: 'center' },
  btnText: { fontSize: px(28), fontWeight: '600', color: '#fff' },
  labeled: { backgroundColor: TILE, borderRadius: px(14), height: px(101), paddingHorizontal: px(27), justifyContent: 'center' },
  labeledLabel: { fontSize: px(22), color: GRAY },
  labeledInput: { fontSize: px(25), color: INK, padding: 0, marginTop: px(4), height: px(40) },
});

/** Kamera ikonu + küncündə plus nişanı. `cut` plusun ətrafındakı fon rəngidir. */
export function CameraPlus({ size, cut }: { size: number; cut: string }) {
  return (
    <View style={{ width: size * 1.12, height: size * 1.02 }}>
      <Ionicons name="camera" size={size} color={INK} />
      <View
        style={{
          position: 'absolute',
          right: 0,
          bottom: 0,
          width: size * 0.5,
          height: size * 0.5,
          borderRadius: size * 0.25,
          backgroundColor: cut,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Ionicons name="add" size={size * 0.5} color={INK} />
      </View>
    </View>
  );
}

/** Profil şəklini kameradan və ya qalereyadan seçdirir. */
export function usePickPhoto() {
  const { update } = useProfile();
  return () =>
    Alert.alert('Profil şəkli', undefined, [
      {
        text: 'Kameradan çək',
        onPress: async () => {
          const perm = await ImagePicker.requestCameraPermissionsAsync();
          if (!perm.granted) return Alert.alert('İcazə lazımdır', 'Şəkil çəkmək üçün kameraya icazə verin.');
          const r = await ImagePicker.launchCameraAsync({ allowsEditing: true, aspect: [1, 1], quality: 0.8 });
          if (!r.canceled) update({ photo: r.assets[0].uri });
        },
      },
      {
        text: 'Qalereyadan seç',
        onPress: async () => {
          const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.8 });
          if (!r.canceled) update({ photo: r.assets[0].uri });
        },
      },
      { text: 'Ləğv et', style: 'cancel' },
    ]);
}
