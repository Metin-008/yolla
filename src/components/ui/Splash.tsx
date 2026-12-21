import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut, FadeInDown } from 'react-native-reanimated';
import { px } from '../../theme';

export const SPLASH_GREEN = '#2E9D64';
const WORD = 'Yolla'.split('');

/** Açılış ekranı: yaşıl fonda hərflər ardıcıl yaylanaraq çıxır, sonra ekran solur. */
export function Splash() {
  return (
    <Animated.View entering={FadeIn.duration(400)} exiting={FadeOut.duration(500)} style={styles.root}>
      <Animated.View entering={FadeIn.duration(300)} style={styles.row}>
        {WORD.map((ch, i) => (
          <Animated.Text key={i} entering={FadeInDown.delay(250 + i * 110).springify().damping(11).stiffness(140)} style={styles.letter}>
            {ch}
          </Animated.Text>
        ))}
      </Animated.View>
      <Animated.View entering={FadeIn.delay(950).duration(500)} style={styles.dot} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { ...StyleSheet.absoluteFill, backgroundColor: SPLASH_GREEN, alignItems: 'center', justifyContent: 'center', zIndex: 100 },
  row: { flexDirection: 'row' },
  letter: { fontSize: px(120), fontWeight: '900', color: '#fff', letterSpacing: -1 },
  dot: { width: px(26), height: px(26), borderRadius: px(13), backgroundColor: '#fff', marginTop: px(8) },
});
