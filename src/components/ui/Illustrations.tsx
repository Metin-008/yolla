import { View } from 'react-native';
import { CarSide } from '../map/CarSide';
import { px } from '../../theme';

/** Çamadanlı xanım (öz sadə çəkimim). */
export function Traveler() {
  return (
    <View style={{ width: px(300), height: px(330) }}>
      <View style={{ position: 'absolute', left: px(20), right: px(10), bottom: 0, height: px(8), borderRadius: px(4), backgroundColor: 'rgba(0,0,0,0.07)' }} />
      {/* çamadan */}
      <View style={{ position: 'absolute', left: px(172), top: px(172), width: px(78), height: px(130), borderRadius: px(14), backgroundColor: '#2FBF71', borderWidth: 2, borderColor: '#1F9A58' }} />
      <View style={{ position: 'absolute', left: px(198), top: px(150), width: px(26), height: px(26), borderTopLeftRadius: px(8), borderTopRightRadius: px(8), borderWidth: 3, borderBottomWidth: 0, borderColor: '#44504B' }} />
      {/* çanta */}
      <View style={{ position: 'absolute', left: px(142), top: px(252), width: px(58), height: px(48), borderRadius: px(10), backgroundColor: '#E2571C' }} />
      <View style={{ position: 'absolute', left: px(154), top: px(238), width: px(34), height: px(22), borderTopLeftRadius: px(14), borderTopRightRadius: px(14), borderWidth: 3, borderBottomWidth: 0, borderColor: '#B7410F' }} />
      {/* ayaqlar */}
      <View style={{ position: 'absolute', left: px(106), top: px(190), width: px(34), height: px(130), borderRadius: px(12), backgroundColor: '#17191A' }} />
      <View style={{ position: 'absolute', left: px(140), top: px(190), width: px(34), height: px(118), borderRadius: px(12), backgroundColor: '#17191A' }} />
      <View style={{ position: 'absolute', left: px(96), top: px(288), width: px(50), height: px(28), borderRadius: px(10), backgroundColor: '#F1F1F4' }} />
      {/* gövdə */}
      <View style={{ position: 'absolute', left: px(92), top: px(92), width: px(90), height: px(110), borderRadius: px(32), backgroundColor: '#2DBE6C' }} />
      <View style={{ position: 'absolute', left: px(36), top: px(78), width: px(70), height: px(22), borderRadius: px(11), backgroundColor: '#2DBE6C', transform: [{ rotate: '-30deg' }] }} />
      <View style={{ position: 'absolute', left: px(172), top: px(78), width: px(70), height: px(22), borderRadius: px(11), backgroundColor: '#2DBE6C', transform: [{ rotate: '30deg' }] }} />
      {/* baş və saç */}
      <View style={{ position: 'absolute', left: px(116), top: px(34), width: px(46), height: px(52), borderRadius: px(23), backgroundColor: '#F2B79B' }} />
      <View style={{ position: 'absolute', left: px(112), top: px(16), width: px(54), height: px(34), borderRadius: px(27), backgroundColor: '#7A3F2F' }} />
      <View style={{ position: 'absolute', left: px(126), top: px(0), width: px(26), height: px(26), borderRadius: px(13), backgroundColor: '#7A3F2F' }} />
    </View>
  );
}

/** Avtomobil + təqvim kartı (öz sadə çəkimim). */
export function CarCalendar() {
  return (
    <View style={{ width: px(600), height: px(260) }}>
      <View style={{ position: 'absolute', left: px(110), top: px(10) }}>
        <CarSide w={px(480)} />
      </View>
      {/* təqvim */}
      <View style={{ position: 'absolute', left: px(34), top: px(110), width: px(110), height: px(130), borderRadius: px(18), backgroundColor: '#F4F5F6', borderWidth: 2, borderColor: '#D5D8DA' }}>
        {[0, 1].map((r) => (
          <View key={r} style={{ flexDirection: 'row', gap: px(10), marginLeft: px(14), marginTop: px(r ? 12 : 44) }}>
            {[0, 1, 2].map((c) => (
              <View key={c} style={{ width: px(24), height: px(24), borderRadius: px(6), backgroundColor: r === 1 && c === 2 ? '#2DBE6C' : '#E4E6E7' }} />
            ))}
          </View>
        ))}
      </View>
      {/* saat */}
      <View style={{ position: 'absolute', left: px(6), top: px(60), width: px(84), height: px(84), borderRadius: px(42), backgroundColor: '#17A55B', alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: px(58), height: px(58), borderRadius: px(29), backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ position: 'absolute', width: px(5), height: px(22), backgroundColor: '#17A55B', top: px(8) }} />
          <View style={{ position: 'absolute', width: px(18), height: px(5), backgroundColor: '#17A55B', left: px(28), top: px(29) }} />
        </View>
      </View>
      {/* iki nəfər */}
      {[{ l: 440, c: '#2DBE6C' }, { l: 500, c: '#2DBE6C' }].map((p, i) => (
        <View key={i} style={{ position: 'absolute', left: px(p.l), top: px(i ? 54 : 30) }}>
          <View style={{ width: px(34), height: px(36), borderRadius: px(17), backgroundColor: i ? '#C58B6A' : '#7A4A33' }} />
          <View style={{ width: px(52), height: px(60), marginLeft: -px(9), marginTop: px(2), borderRadius: px(16), backgroundColor: p.c }} />
        </View>
      ))}
    </View>
  );
}

function Person({ skin, hair, top, h = 1, style }: { skin: string; hair: string; top: string; h?: number; style?: any }) {
  return (
    <View style={[{ position: 'absolute', alignItems: 'center' }, style]}>
      <View style={{ width: px(46), height: px(50), borderRadius: px(23), backgroundColor: skin, borderTopWidth: px(10), borderTopColor: hair }} />
      <View style={{ width: px(78), height: px(100 * h), borderRadius: px(26), backgroundColor: top, marginTop: px(2) }} />
      <View style={{ width: px(52), height: px(130 * h), borderRadius: px(14), backgroundColor: '#17191A', marginTop: -px(10) }} />
      <View style={{ width: px(62), height: px(20), borderRadius: px(10), backgroundColor: '#F1F1F4', marginTop: -px(6) }} />
    </View>
  );
}

/** Promosiya başlığı: avtomobil və alış-veriş çantalı xanım. */
export function PromoHero() {
  return (
    <View style={{ width: px(640), height: px(330) }}>
      <View style={{ position: 'absolute', left: px(60), top: px(70) }}>
        <CarSide w={px(560)} />
      </View>
      <Person skin="#C9805A" hair="#7A3F2F" top="#2DBE6C" h={0.9} style={{ left: px(190), top: px(0) }} />
      <View style={{ position: 'absolute', left: px(124), top: px(150), width: px(80), height: px(100), backgroundColor: '#1E8F4E', borderRadius: px(6) }} />
    </View>
  );
}

/** Ailə profili: iki nəfər, it və pişik. */
export function FamilyHero() {
  return (
    <View style={{ width: px(420), height: px(380) }}>
      <Person skin="#8A5238" hair="#3A2218" top="#2DBE6C" style={{ left: px(190), top: px(10) }} />
      <Person skin="#C98058" hair="#6B3A2A" top="#2DBE6C" style={{ left: px(70), top: px(50) }} />
      {/* pişik */}
      <View style={{ position: 'absolute', left: px(60), top: px(130), width: px(70), height: px(70), borderRadius: px(30), backgroundColor: '#9CA3AF' }} />
      {/* it */}
      <View style={{ position: 'absolute', left: px(262), top: px(240), width: px(110), height: px(120), borderRadius: px(48), backgroundColor: '#9A4F2E' }} />
      <View style={{ position: 'absolute', left: px(232), top: px(200), width: px(86), height: px(80), borderRadius: px(36), backgroundColor: '#8A4426' }} />
      <View style={{ position: 'absolute', left: px(256), top: px(262), width: px(40), height: px(24), borderRadius: px(12), backgroundColor: '#3A2218' }} />
    </View>
  );
}

/** Biznes profili: portfel və avtomobil. */
export function BusinessHero() {
  return (
    <View style={{ width: px(560), height: px(300) }}>
      <View style={{ position: 'absolute', left: px(230), top: px(70) }}>
        <CarSide w={px(300)} />
      </View>
      <View style={{ position: 'absolute', left: px(100), top: px(34), width: px(250), height: px(190), borderRadius: px(16), backgroundColor: '#2B2F33' }} />
      <View style={{ position: 'absolute', left: px(100), top: px(34), width: px(250), height: px(80), borderTopLeftRadius: px(16), borderTopRightRadius: px(16), backgroundColor: '#7A7D7E' }} />
      <View style={{ position: 'absolute', left: px(190), top: px(4), width: px(70), height: px(40), borderTopLeftRadius: px(20), borderTopRightRadius: px(20), borderWidth: 6, borderBottomWidth: 0, borderColor: '#2B2F33' }} />
      {[140, 262].map((x) => (
        <View key={x} style={{ position: 'absolute', left: px(x), top: px(90), width: px(34), height: px(70), borderRadius: px(6), backgroundColor: '#1A1D20' }} />
      ))}
    </View>
  );
}
