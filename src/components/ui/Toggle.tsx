import { Platform, Pressable, Switch, View } from 'react-native';
import Animated, { interpolate, interpolateColor, useAnimatedStyle, useDerivedValue, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { px } from '../../theme';

const GREEN = '#1F7A55';
const OFF = '#E4E4E6';

// iPhone açarının nisbətləri: 51x31, düymə 27
const W = px(104);
const H = px(63);
const PAD = px(4);
const THUMB = H - PAD * 2;
const STRETCH = px(10);
const TRAVEL = W - THUMB - PAD * 2;

/** iPhone üslubunda açar: yay animasiyası, basanda düymə uzanır, rəng yumşaq keçir. */
export function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  // iPhone-da sistemin öz UISwitch-i: ölçü, kölgə, yay animasiyası və toxunuş hissi 100% eynidir.
  if (Platform.OS === 'ios') {
    // UISwitch 51x31 ölçülüdür; ekran nisbətinə (104x63) uyğun böyüdüb tam mərkəzləşdiririk.
    return (
      <View style={{ width: W, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <Switch style={{ transform: [{ scale: (W / 51) * 0.86 }] }} value={value} onValueChange={onChange} trackColor={{ false: OFF, true: GREEN }} ios_backgroundColor={OFF} />
      </View>
    );
  }
  const press = useSharedValue(0);
  const p = useDerivedValue(() => withSpring(value ? 1 : 0, { damping: 15, stiffness: 220, mass: 0.8 }));
  const color = useDerivedValue(() => withTiming(value ? 1 : 0, { duration: 250 }));

  const track = useAnimatedStyle(() => ({ backgroundColor: interpolateColor(color.value, [0, 1], [OFF, GREEN]) }));
  const thumb = useAnimatedStyle(() => {
    const extra = press.value * STRETCH;
    return {
      width: THUMB + extra,
      transform: [{ translateX: interpolate(p.value, [0, 1], [0, TRAVEL]) - (p.value > 0.5 ? extra : 0) }],
    };
  });

  return (
    <Pressable
      hitSlop={10}
      onPressIn={() => (press.value = withTiming(1, { duration: 120 }))}
      onPressOut={() => (press.value = withTiming(0, { duration: 160 }))}
      onPress={() => onChange(!value)}
    >
      <Animated.View style={[{ width: W, height: H, borderRadius: H / 2, padding: PAD, justifyContent: 'center' }, track]}>
        <Animated.View
          style={[
            { height: THUMB, borderRadius: THUMB / 2, backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 3, shadowOffset: { width: 0, height: 2 }, elevation: 3 },
            thumb,
          ]}
        />
      </Animated.View>
    </Pressable>
  );
}
