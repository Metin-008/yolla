import { useEffect, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { Alert, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import MapView, { PROVIDER_DEFAULT, Region } from 'react-native-maps';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GRAY, GREEN, INK, PrimaryButton, Tap } from '../../src/components/ui/ui';
import { PlaceSearchSheet } from '../../src/components/map/PlaceSearchSheet';
import { Toggle } from '../../src/components/ui/Toggle';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

const FALLBACK: Region = { latitude: 39.2089, longitude: 45.4122, latitudeDelta: 0.003, longitudeDelta: 0.003 };

export default function Confirm() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { profile, update, placeDraft, setPlaceDraft } = useProfile();
  const [always, setAlways] = useState(false);
  const [searching, setSearching] = useState(false);
  const [region, setRegion] = useState<Region>(FALLBACK);
  const [map, setMap] = useState<MapView | null>(null);

  useEffect(() => {
    (async () => {
      const p = await Location.getForegroundPermissionsAsync();
      if (!p.granted) return;
      const l = await Location.getLastKnownPositionAsync();
      if (!l) return;
      setRegion({ ...FALLBACK, latitude: l.coords.latitude, longitude: l.coords.longitude });
      if (!placeDraft.address) {
        try {
          const [a] = await Location.reverseGeocodeAsync({ latitude: l.coords.latitude, longitude: l.coords.longitude });
          const line = [a?.street, a?.streetNumber].filter(Boolean).join(' ') || a?.name || a?.district || a?.city;
          setPlaceDraft({ address: line || 'Hazırkı məkan' });
        } catch {
          setPlaceDraft({ address: 'Hazırkı məkan' });
        }
      }
    })();
  }, []);

  const locate = async () => {
    const perm = await Location.requestForegroundPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('İcazə lazımdır', 'Hazırkı məkanı tapmaq üçün məkan icazəsi verin.');
      return null;
    }
    let l = await Location.getLastKnownPositionAsync();
    try {
      l = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    } catch {}
    if (!l) {
      Alert.alert('Məkan tapılmadı', 'Bir az sonra yenidən yoxlayın.');
      return null;
    }
    const next = { ...FALLBACK, latitude: l.coords.latitude, longitude: l.coords.longitude };
    setRegion(next);
    map?.animateToRegion(next, 500);
    return l;
  };

  const confirm = () => {
    const address = placeDraft.address.trim();
    if (placeDraft.editId) {
      update({ places: profile.places.map((p) => (p.id === placeDraft.editId ? { ...p, address } : p)) });
      return router.dismissTo('/places');
    }
    if (placeDraft.kind === 'other') return router.push('/places/name');
    const kind = placeDraft.kind;
    const rest = profile.places.filter((p) => p.kind !== kind);
    update({ places: [...rest, { id: kind, kind, name: kind === 'home' ? 'Ev' : 'İş', icon: kind === 'home' ? 'home-outline' : 'briefcase-outline', address }] });
    router.dismissTo('/places');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F4F4F4' }}>
      <MapView
        ref={setMap}
        style={StyleSheet.absoluteFill}
        provider={PROVIDER_DEFAULT}
        region={region}
        onRegionChangeComplete={setRegion}
        showsCompass={false}
        toolbarEnabled={false}
      />
      {/* mərkəzi sancaq */}
      <View pointerEvents="none" style={styles.pinWrap}>
        <View style={styles.pinHead}>
          <View style={styles.pinDot} />
        </View>
        <View style={styles.pinStem} />
      </View>

      <Pressable onPress={() => router.back()} style={[styles.backBtn, { top: insets.top + px(14) }]}>
        <Ionicons name="arrow-back" size={px(44)} color={INK} />
      </Pressable>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.bottom} pointerEvents="box-none">
        <Pressable onPress={locate} style={styles.locate}>
          <Ionicons name="navigate-outline" size={px(40)} color={INK} />
        </Pressable>
        <View style={styles.always}>
          <Text style={styles.alwaysText}>Bu məkanda olanda məni həmişə buradan götür</Text>
          <Toggle value={always} onChange={setAlways} />
        </View>
        <Animated.View entering={FadeInUp.duration(300)} style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, px(30)) + px(10) }]}>
          <Text style={styles.h}>Məkanı təsdiqləyin</Text>
          <Text style={styles.sub}>Məkanı təyin etmək üçün xəritəni sürüşdürün və ya ünvanı redaktə edin</Text>
          <View style={styles.field}>
            <Tap onPress={() => setSearching(true)} scale={0.99} wrap={{ flex: 1 }} style={styles.fieldTap}>
              <Ionicons name="search" size={px(40)} color={INK} />
              <Text numberOfLines={1} style={[styles.input, !placeDraft.address && { color: GRAY }]}>
                {placeDraft.address || 'Ünvan'}
              </Text>
            </Tap>
          </View>
          <View style={{ marginTop: px(24) }}>
            <PrimaryButton label="Təsdiqlə" onPress={confirm} disabled={!placeDraft.address.trim()} />
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
      {searching && (
        <PlaceSearchSheet
          initial={placeDraft.address}
          onClose={() => setSearching(false)}
          onPick={(t) => {
            setPlaceDraft({ address: t });
            setSearching(false);
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  pinWrap: { position: 'absolute', left: 0, right: 0, top: '30%', alignItems: 'center' },
  pinHead: { width: px(80), height: px(80), borderRadius: px(40), backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  pinDot: { width: px(26), height: px(26), borderRadius: px(13), backgroundColor: '#fff' },
  pinStem: { width: px(8), height: px(34), backgroundColor: GREEN },
  backBtn: { position: 'absolute', left: px(22), width: px(80), height: px(80), borderRadius: px(40), backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 4 },
  bottom: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  locate: { alignSelf: 'flex-end', marginRight: px(22), marginBottom: px(14), width: px(80), height: px(80), borderRadius: px(40), backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 4 },
  always: { marginHorizontal: px(14), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: px(20), backgroundColor: '#fff', borderRadius: px(26), paddingVertical: px(22), paddingLeft: px(26), paddingRight: px(26), marginBottom: px(14) },
  alwaysText: { flex: 1, fontSize: px(25), lineHeight: px(38), color: INK },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: px(36), borderTopRightRadius: px(36), paddingHorizontal: px(40), paddingTop: px(40) },
  h: { fontSize: px(40), lineHeight: px(52), fontWeight: '600', color: INK },
  sub: { fontSize: px(25), lineHeight: px(38), color: '#666', marginTop: px(14) },
  field: { flexDirection: 'row', alignItems: 'center', height: px(93), borderRadius: px(14), backgroundColor: '#EEEFEF', marginTop: px(28) },
  fieldTap: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: px(24), height: px(93), paddingHorizontal: px(28) },
  arrow: { width: px(90), height: px(93), alignItems: 'center', justifyContent: 'center' },
  input: { flex: 1, fontSize: px(25), color: INK, padding: 0 },
});
