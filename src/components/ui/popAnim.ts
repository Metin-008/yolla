import { withSpring, withTiming } from 'react-native-reanimated';

const SPR = { damping: 18, stiffness: 520, mass: 0.6 };

/** iOS popover kimi: küncdən yaylanaraq açılır. dir: 1 = sağ-yuxarı, -1 = sol-yuxarı küncdən. */
export const popIn = (w: number, h: number, dir: 1 | -1 = 1) => () => {
  'worklet';
  return {
    initialValues: { opacity: 0, transform: [{ translateX: dir * w * 0.09 }, { translateY: -h * 0.09 }, { scale: 0.82 }] },
    animations: {
      opacity: withTiming(1, { duration: 90 }),
      transform: [{ translateX: withSpring(0, SPR) }, { translateY: withSpring(0, SPR) }, { scale: withSpring(1, SPR) }],
    },
  };
};

export const popOut = (w: number, h: number, dir: 1 | -1 = 1) => () => {
  'worklet';
  return {
    initialValues: { opacity: 1, transform: [{ translateX: 0 }, { translateY: 0 }, { scale: 1 }] },
    animations: {
      opacity: withTiming(0, { duration: 80 }),
      transform: [{ translateX: withTiming(dir * w * 0.04, { duration: 90 }) }, { translateY: withTiming(-h * 0.04, { duration: 90 }) }, { scale: withTiming(0.92, { duration: 90 }) }],
    },
  };
};
