import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { countryByCode } from '../../data/countries';

function AzStripes({ w, h, rounded }: { w: number; h: number; rounded: number }) {
  const band = h / 3;
  const moon = band * 0.9;
  return (
    <View style={{ width: w, height: h, borderRadius: rounded, overflow: 'hidden' }}>
      <View style={{ flex: 1, backgroundColor: '#00B5E2' }} />
      <View style={{ flex: 1, backgroundColor: '#EF3340', alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', height: band }}>
          <View style={{ width: moon, height: moon }}>
            <View style={{ position: 'absolute', width: moon, height: moon, borderRadius: moon / 2, backgroundColor: '#fff' }} />
            <View style={{ position: 'absolute', left: moon * 0.2, top: moon * 0.1, width: moon * 0.8, height: moon * 0.8, borderRadius: moon * 0.4, backgroundColor: '#EF3340' }} />
          </View>
          <Ionicons name="star" size={band * 0.6} color="#fff" style={{ marginLeft: -moon * 0.05 }} />
        </View>
      </View>
      <View style={{ flex: 1, backgroundColor: '#509E2F' }} />
    </View>
  );
}

/** Dairəvi bayraq (siyahı və seçimlər üçün). */
export function RoundFlag({ code, size }: { code: string; size: number }) {
  if (code === 'AZ') return <AzStripes w={size} h={size} rounded={size / 2} />;
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', backgroundColor: '#E9EBEB', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: size * 1.02, lineHeight: size * 1.2, includeFontPadding: false }}>{countryByCode(code).emoji}</Text>
    </View>
  );
}

/** Düzbucaqlı bayraq (kimlik ölkəsi siyahısı üçün). */
export function RectFlag({ code, w, h }: { code: string; w: number; h: number }) {
  if (code === 'AZ') return <AzStripes w={w} h={h} rounded={3} />;
  return (
    <View style={{ width: w, height: h, borderRadius: 3, overflow: 'hidden', backgroundColor: '#E9EBEB', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: h * 1.25, lineHeight: h * 1.45, includeFontPadding: false }}>{countryByCode(code).emoji}</Text>
    </View>
  );
}
