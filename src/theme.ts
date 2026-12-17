import { Dimensions } from 'react-native';

/** Screenshot-lar 736px enindədir; bütün ölçüləri ekran enə görə miqyaslayırıq. */
export const px = (n: number) => (n * Dimensions.get('window').width) / 736;

export const colors = {
  primary: '#0F766E',
  primarySoft: '#E3F4F1',
  accent: '#4F46E5',
  accentSoft: '#E9EDFD',
  ink: '#1D2523',
  muted: '#5E6664',
  surface: '#FFFFFF',
  tile: '#EFF0F0',
  line: '#E6E8E8',
  bg: '#F3F4F4',
};

export const font = { regular: '400' as const, medium: '500' as const, semi: '600' as const, bold: '700' as const };
