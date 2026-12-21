import { useState } from 'react';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { INK, LINE, Tap } from '../../src/components/ui/ui';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

const RED = '#B3182D';

export default function Actions() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { profile, update, setPlaceDraft } = useProfile();
  const place = profile.places.find((p) => p.id === id);
  const [open, setOpen] = useState(true);

  const close = (after?: () => void) => {
    setOpen(false);
    setTimeout(() => {
      router.back();
      after?.();
    }, 220);
  };

  if (!place) return null;

  return (
    <View style={StyleSheet.absoluteFill}>
      {open && <Animated.View entering={FadeIn.duration(200)} exiting={FadeOut.duration(200)} style={styles.backdrop} />}
      <Pressable style={StyleSheet.absoluteFill} onPress={() => close()} />
      {open && (
        <Animated.View entering={SlideInDown.duration(280)} exiting={SlideOutDown.duration(220)} style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, px(30)) + px(20) }]}>
          <View style={styles.head}>
            <Text style={styles.title}>{place.name}</Text>
            <Tap onPress={() => close()} wrap={styles.xWrap} style={styles.x}>
              <Ionicons name="close" size={px(38)} color="#444" />
            </Tap>
          </View>
          <Tap
            scale={0.99}
            style={[styles.row, { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE }]}
            onPress={() =>
              close(() => {
                setPlaceDraft({ kind: place.kind, address: place.address, editId: place.id });
                router.push('/places/search');
              })
            }
          >
            <MaterialCommunityIcons name="map-marker-outline" size={px(44)} color="#555" style={{ width: px(46) }} />
            <Text style={styles.t}>Məkanı redaktə et</Text>
          </Tap>
          <Tap scale={0.99} style={styles.row} onPress={() => close(() => update({ places: profile.places.filter((p) => p.id !== place.id) }))}>
            <MaterialCommunityIcons name="trash-can-outline" size={px(44)} color={RED} style={{ width: px(46) }} />
            <Text style={[styles.t, { color: RED }]}>Bu yeri sil</Text>
          </Tap>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.3)' },
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#fff', borderTopLeftRadius: px(36), borderTopRightRadius: px(36), paddingHorizontal: px(40) },
  head: { height: px(130), justifyContent: 'center' },
  title: { fontSize: px(40), lineHeight: px(52), fontWeight: '600', color: INK, paddingTop: px(20) },
  xWrap: { position: 'absolute', right: 0, top: px(28) },
  x: { width: px(56), height: px(56), borderRadius: px(28), backgroundColor: '#EEEFEF', alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: px(24), height: px(94) },
  t: { fontSize: px(27), color: INK },
});
