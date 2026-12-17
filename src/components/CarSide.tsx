import { View } from 'react-native';

/** Yandan görünən ağ sedan (öz çəkimim). Ölçü: eni `w`. */
export function CarSide({ w = 72 }: { w?: number }) {
  const s = w / 100;
  return (
    <View style={{ width: w, height: 34 * s }}>
      {/* kölgə */}
      <View style={{ position: 'absolute', left: 6 * s, right: 4 * s, bottom: 0, height: 5 * s, borderRadius: 5 * s, backgroundColor: 'rgba(0,0,0,0.10)' }} />
      {/* gövdə */}
      <View style={{ position: 'absolute', left: 0, right: 0, top: 13 * s, height: 15 * s, borderRadius: 8 * s, backgroundColor: '#F4F5F6', borderWidth: s, borderColor: '#D5D8DA' }} />
      {/* kabin (şüşə tavan) */}
      <View style={{ position: 'absolute', left: 24 * s, width: 46 * s, top: 3 * s, height: 14 * s, borderTopLeftRadius: 16 * s, borderTopRightRadius: 12 * s, backgroundColor: '#1F2A3A' }} />
      <View style={{ position: 'absolute', left: 47 * s, width: 1.5 * s, top: 4 * s, height: 13 * s, backgroundColor: '#F4F5F6' }} />
      {/* fara və arxa işıq */}
      <View style={{ position: 'absolute', right: 1 * s, top: 17 * s, width: 5 * s, height: 3 * s, borderRadius: 2 * s, backgroundColor: '#FFE9A8' }} />
      <View style={{ position: 'absolute', left: 1 * s, top: 17 * s, width: 4 * s, height: 3 * s, borderRadius: 2 * s, backgroundColor: '#E5484D' }} />
      {/* təkərlər */}
      {[20, 74].map((x) => (
        <View key={x} style={{ position: 'absolute', left: x * s - 7 * s, top: 20 * s, width: 14 * s, height: 14 * s, borderRadius: 7 * s, backgroundColor: '#1B1F21', alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ width: 6 * s, height: 6 * s, borderRadius: 3 * s, backgroundColor: '#C9CED1' }} />
        </View>
      ))}
    </View>
  );
}
