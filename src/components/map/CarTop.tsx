import { View } from 'react-native';
import { px } from '../../theme';

/** Xəritədə yuxarıdan görünən sadə avtomobil işarəsi. */
export function CarTop({ size = 1 }: { size?: number }) {
  const w = px(30) * size;
  const h = px(60) * size;
  return (
    <View style={{ width: w, height: h, borderRadius: w / 2.4, backgroundColor: '#3A3D3D', borderWidth: 1, borderColor: '#fff' }}>
      <View style={{ position: 'absolute', top: h * 0.2, left: w * 0.12, right: w * 0.12, height: h * 0.2, borderRadius: 4, backgroundColor: '#15191A' }} />
      <View style={{ position: 'absolute', bottom: 0, left: w * 0.15, right: w * 0.15, height: h * 0.06, borderRadius: 2, backgroundColor: '#E5484D' }} />
    </View>
  );
}
