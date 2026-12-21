import { ReactNode } from 'react';
import { Pressable, PressableProps, StyleProp, ViewStyle } from 'react-native';

/** Basanda heç bir animasiya olmayan düymə (Tap ilə eyni props). */
export function Plain({ children, style, wrap, scale: _s, ...rest }: PressableProps & { style?: StyleProp<ViewStyle>; wrap?: StyleProp<ViewStyle>; scale?: number; children?: ReactNode }) {
  return (
    <Pressable {...rest} style={[wrap, style]}>
      {children}
    </Pressable>
  );
}
