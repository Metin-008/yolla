import { useState } from 'react';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { BalanceInfoBody } from '../../src/components/ui/BalanceInfoBody';
import { SheetHeader } from '../../src/components/sheets/sheet';
import { GREEN, INK } from '../../src/components/ui/ui';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

/** Boş vəziyyət üçün sadə personaj (öz çəkimim). */
function Character() {
  return (
    <View style={styles.circle}>
      <View style={[styles.arm, { left: px(14), transform: [{ rotate: '-35deg' }] }]} />
      <View style={[styles.arm, { right: px(14), transform: [{ rotate: '35deg' }] }]} />
      <View style={styles.body} />
      <View style={styles.legs} />
      <View style={styles.head} />
    </View>
  );
}

export default function Transactions() {
  const router = useRouter();
  const { profile } = useProfile();
  const [info, setInfo] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // "Balans nədir?" eyni lövhənin içində açılır: yeni lövhə qalxmır, X bağlayanda Ödəniş səhifəsinə qayıdır.
  if (info) {
    return (
      <View style={styles.root}>
        <SheetHeader title="Balans nədir?" onClose={() => router.back()} scrolled={scrolled} />
        <Animated.View entering={FadeIn.duration(220)} style={{ flex: 1 }}>
          <BalanceInfoBody onScrolled={setScrolled} />
        </Animated.View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <SheetHeader title="Balans əməliyyatlarına bax" onClose={() => router.back()} titleOffset />
      <View style={styles.top}>
        <Text style={styles.h}>Yolla balansı</Text>
        <Text style={styles.h}>₼{profile.balance}</Text>
        <Text onPress={() => setInfo(true)} style={styles.link}>
          Balans nədir?
        </Text>
      </View>
      <View style={styles.band} />
      <Animated.View entering={FadeInDown.delay(100).duration(300)} style={styles.empty}>
        <Character />
        <Text style={styles.emptyText}>Hələ əməliyyat yoxdur</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  top: { paddingHorizontal: px(40), paddingTop: px(30), paddingBottom: px(22) },
  h: { fontSize: px(40), lineHeight: px(49), fontWeight: '600', color: INK },
  link: { fontSize: px(23), color: GREEN, marginTop: px(8) },
  band: { height: px(13), backgroundColor: '#F1F2F2' },
  empty: { flex: 1, alignItems: 'center', paddingTop: px(240) },
  emptyText: { fontSize: px(38), fontWeight: '600', color: '#5E6361', marginTop: px(-6) },
  circle: { width: px(248), height: px(248), borderRadius: px(124), backgroundColor: '#F3F4F5', alignItems: 'center', overflow: 'visible' },
  head: { position: 'absolute', top: px(22), width: px(62), height: px(72), borderRadius: px(30), backgroundColor: '#9A5B3C' },
  body: { position: 'absolute', top: px(88), width: px(104), height: px(100), borderRadius: px(34), backgroundColor: '#2DBE6C' },
  legs: { position: 'absolute', top: px(168), width: px(86), height: px(80), borderBottomLeftRadius: px(124), borderBottomRightRadius: px(124), backgroundColor: '#141414' },
  arm: { position: 'absolute', top: px(-14), width: px(40), height: px(120), borderRadius: px(20), backgroundColor: '#2DBE6C' },
});
