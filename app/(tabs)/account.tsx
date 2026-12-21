import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { CameraPlus, Tap, usePickPhoto } from '../../src/components/ui/ui';
import { useProfile } from '../../src/store';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { accountExtra, accountMain, user } from '../../src/data/mock';
import { px } from '../../src/theme';

const INK = '#1B1B1B';
const GRAY = '#5E5E5E';
const CHEVRON = '#707070';
const LINE = '#E6E6E6';
const PAGE = '#F2F3F3';
const GREEN = '#1F7A55';
const MINT = '#E5F3EB';

function Chevron() {
  return <Ionicons name="chevron-forward" size={px(34)} color={CHEVRON} />;
}

export default function Account() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { profile } = useProfile();
  const pickPhoto = usePickPhoto();
  const fullName = `${profile.firstName} ${profile.lastName}`;
  const [stuck, setStuck] = useState(false);

  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={(e) => setStuck(e.nativeEvent.contentOffset.y > px(250))}
        contentContainerStyle={{ paddingBottom: px(230) }}
      >
        {/* Ağ yuxarı blok */}
        <View style={[styles.top, { paddingTop: insets.top + px(107) }]}>
          <Text style={styles.h1}>Hesab</Text>

          <View style={styles.profile}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{fullName}</Text>
              <View style={styles.rating}>
                <Ionicons name="star" size={px(30)} color={GREEN} />
                <Text style={styles.ratingText}>{user.rating}</Text>
                <Pressable onPress={() => router.push('/rating')} hitSlop={16}>
                  <Ionicons name="information-circle-outline" size={px(32)} color="#8A8A8A" />
                </Pressable>
              </View>
            </View>
            <Tap onPress={pickPhoto} style={styles.camera}>
              {profile.photo ? <Image source={{ uri: profile.photo }} style={styles.camera} /> : <CameraPlus size={px(46)} cut="#EEEEEE" />}
            </Tap>
          </View>

          {!profile.idVerified && (
            <View style={[styles.verify, { marginTop: px(28) }]}>
              <View style={styles.shield}>
                <Ionicons name="shield" size={px(18)} color="#fff" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.verifyTitle}>Daha rahat və təhlükəsiz sürüşlərdən zövq al</Text>
                <Text onPress={() => router.push('/verify')} suppressHighlighting style={styles.verifyLink}>
                  Kimliyini təsdiqlə
                </Text>
              </View>
            </View>
          )}

          <View style={{ marginTop: px(8), paddingHorizontal: px(40) }}>
            {accountMain.map((m, i) => (
              <Animated.View key={m.id} entering={FadeInDown.delay(60 + i * 45).duration(300)}>
                <Tap onPress={m.id === 'profile' ? () => router.push('/profile') : m.id === 'payment' ? () => router.push('/payment') : m.id === 'support' ? () => router.push('/support') : m.id === 'safety' ? () => router.push('/security') : m.id === 'places' ? () => router.push('/places') : m.id === 'settings' ? () => router.push('/settings') : undefined} scale={0.99} style={[styles.item, i < accountMain.length - 1 && styles.border]}>
                  <Ionicons name={m.icon} size={px(40)} color={INK} />
                  <Text style={styles.itemTitle}>{m.title}</Text>
                  <Chevron />
                </Tap>
              </Animated.View>
            ))}
          </View>
        </View>

        {/* İkinci kart */}
        <View style={styles.second}>
          <View style={{ paddingHorizontal: px(40) }}>
            {accountExtra.map((m, i) => (
              <Animated.View key={m.id} entering={FadeInDown.delay(300 + i * 45).duration(300)}>
              <Tap onPress={m.id === 'plus' ? () => router.push('/plus') : m.id === 'promo' ? () => router.push('/promos') : m.id === 'family' ? () => router.push('/family') : m.id === 'business' ? () => router.push('/business') : m.id === 'earn' ? () => router.push('/earn') : undefined} scale={0.99} style={[styles.item, styles.itemTall, i < accountExtra.length - 1 && styles.border]}>
                {m.id === 'plus' ? (
                  <View style={styles.plus}>
                    <Ionicons name="add" size={px(30)} color="#fff" />
                  </View>
                ) : (
                  <Ionicons name={m.icon} size={px(40)} color={INK} />
                )}
                <View style={{ flex: 1 }}>
                  <Text style={styles.itemTitle2}>{m.title}</Text>
                  <Text style={styles.itemSub}>{m.sub}</Text>
                </View>
                <Chevron />
              </Tap>
              </Animated.View>
            ))}
          </View>
        </View>

        <Text style={styles.version}>CI.262.0</Text>
      </ScrollView>

      {stuck && (
        <View style={[styles.sticky, { height: insets.top + px(101), paddingTop: insets.top }]}>
          <Text style={styles.stickyTitle}>{fullName}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: PAGE },
  top: { backgroundColor: '#fff', borderBottomLeftRadius: px(30), borderBottomRightRadius: px(30), paddingBottom: px(18) },
  h1: { fontSize: px(40), lineHeight: px(49), fontWeight: '600', color: INK, paddingHorizontal: px(41) },
  profile: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: px(41), marginTop: px(47) },
  name: { fontSize: px(33), lineHeight: px(40), fontWeight: '600', color: INK },
  rating: { flexDirection: 'row', alignItems: 'center', gap: px(10), marginTop: px(10) },
  ratingText: { fontSize: px(23), lineHeight: px(28), color: INK, marginLeft: px(2) },
  camera: { width: px(94), height: px(94), borderRadius: px(47), backgroundColor: '#EEEEEE', alignItems: 'center', justifyContent: 'center' },
  verify: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: px(20),
    height: px(151),
    backgroundColor: MINT,
    marginHorizontal: px(27),
    borderRadius: px(22),
    paddingHorizontal: px(20),
  },
  shield: { width: px(32), height: px(32), borderRadius: px(16), backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  verifyTitle: { fontSize: px(24), lineHeight: px(31), fontWeight: '600', color: INK },
  verifyLink: { fontSize: px(24), lineHeight: px(31), fontWeight: '600', color: GREEN, marginTop: px(4) },
  item: { flexDirection: 'row', alignItems: 'center', gap: px(30), height: px(94) },
  itemTall: { height: px(120) },
  border: { borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: LINE },
  itemTitle: { flex: 1, fontSize: px(25), color: INK },
  itemTitle2: { fontSize: px(25), color: INK },
  itemSub: { fontSize: px(23), color: GRAY, marginTop: px(4) },
  plus: { width: px(34), height: px(34), borderRadius: px(7), backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center', marginHorizontal: px(3) },
  second: { backgroundColor: '#fff', borderRadius: px(30), marginTop: px(15) },
  version: { textAlign: 'center', color: '#8A8A8A', fontSize: px(20), marginTop: px(48) },
  sticky: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth * 2,
    borderBottomColor: LINE,
  },
  stickyTitle: { fontSize: px(28), fontWeight: '600', color: INK },
});
