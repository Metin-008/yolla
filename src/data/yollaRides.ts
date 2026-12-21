export type YollaRide = {
  id: string;
  name: string;
  min: number;
  seats?: number;
  price: string;
  old: string;
  desc: string;
  long: string;
  tag?: 'main' | 'soft';
  tagText?: string;
  notice?: string;
  car: number;
  big?: number;
};

export const YOLLA_RIDES: Record<string, YollaRide> = {
  basic: {
    id: 'basic', name: 'Basic', min: 2, seats: 4, price: '1,5', old: '1,9',
    desc: 'Sərfəli səyahətlər', long: 'Əsas avtomobillərdə sərfəli səyahətlər',
    tag: 'main', tagText: 'TÖVSİYƏ EDİLƏN',
    car: require('../../assets/rides/ride-basic.png'), big: require('../../assets/rides/big-basic.png'),
  },
  priority: {
    id: 'priority', name: 'Priority', min: 2, seats: 4, price: '2,1', old: '2,7',
    desc: 'Daha sürətli götürmə', long: 'Daha sürətli götürmə vaxtı ilə standart və komfort səyahətlər',
    tag: 'soft', tagText: 'DAHA SÜRƏTLİ',
    notice: 'Artan tələbat səbəbindən qiymətlər müvəqqəti olaraq yüksəkdir.',
    car: require('../../assets/rides/ride-priority.png'), big: require('../../assets/rides/big-priority.png'),
  },
  yolla: {
    id: 'yolla', name: 'Yolla', min: 2, seats: 4, price: '1,6', old: '2,1',
    desc: 'Gündəlik səyahətlər', long: 'Orta ölçülü avtomobillərdə gündəlik səyahətlər',
    car: require('../../assets/rides/ride-yolla.png'), big: require('../../assets/rides/big-yolla.png'),
  },
  comfort: {
    id: 'comfort', name: 'Comfort', min: 2, seats: 4, price: '1,9', old: '2,4',
    desc: 'Geniş avtomobillər', long: 'Geniş salonlu avtomobillərdə rahat səyahətlər',
    car: require('../../assets/rides/ride-comfort.png'),
  },
  green: {
    id: 'green', name: 'Green', min: 2, seats: 4, price: '2,0', old: '2,5',
    desc: 'Hibrid və elektrik səyahətlər', long: 'Hibrid və elektrik avtomobillərdə ekoloji səyahətlər',
    car: require('../../assets/rides/ride-green.png'),
  },
  business: {
    id: 'business', name: 'Business', min: 4, seats: 4, price: '2,6', old: '3,3',
    desc: 'İşgüzar səyahətlər', long: 'Yüksək səviyyəli avtomobillərdə işgüzar səyahətlər',
    car: require('../../assets/rides/ride-business.png'),
  },
  send: {
    id: 'send', name: 'Yolla Send', min: 2, price: '1,4', old: '1,8',
    desc: 'Əşya göndər və ya qəbul et', long: 'Əşyaları avtomobillə göndərin və ya qəbul edin',
    car: require('../../assets/rides/ride-send.png'),
  },
  xl: {
    id: 'xl', name: 'XL', min: 4, seats: 6, price: '2,3', old: '2,9',
    desc: '6 nəfərlik yer', long: 'Böyük qrup üçün 6 nəfərlik geniş avtomobillər',
    car: require('../../assets/rides/ride-xl.png'),
  },
};

export type YollaFilter = 'rec' | 'fast' | 'cheap';

export const YOLLA_ORDER: Record<YollaFilter, string[]> = {
  rec: ['basic', 'priority', 'yolla', 'comfort', 'green', 'business', 'send', 'xl'],
  fast: ['basic', 'priority', 'yolla', 'comfort', 'green', 'send', 'xl', 'business'],
  cheap: ['basic', 'yolla', 'comfort', 'green', 'priority', 'xl', 'business', 'send'],
};

// Qiymətlər marşrutdan asılıdır: dayanacaqsız (düz) və dayanacaqlı (uzun) marşrut
const PRICES = {
  direct: {
    basic: ['1,5', '1,9'], priority: ['1,8', '2,3'], yolla: ['1,6', '2,1'], comfort: ['1,9', '2,4'],
    green: ['2,0', '2,5'], business: ['3,1', '3,9'], send: ['1,8', '2,3'], xl: ['2,3', '2,9'],
  },
  via: {
    basic: ['1,9', '2,4'], priority: ['2,6', '3,3'], yolla: ['2,3', '3,0'], comfort: ['2,9', '3,7'],
    green: ['2,9', '3,7'], business: ['3,9', '4,9'], send: ['2,3', '2,9'], xl: ['2,9', '3,7'],
  },
} as const;

export const ridesFor = (multi: boolean): Record<string, YollaRide> => {
  const table: Record<string, readonly string[]> = multi ? PRICES.via : PRICES.direct;
  const out: Record<string, YollaRide> = {};
  for (const id of Object.keys(YOLLA_RIDES)) {
    const [price, old] = table[id] ?? [YOLLA_RIDES[id].price, YOLLA_RIDES[id].old];
    out[id] = { ...YOLLA_RIDES[id], price, old };
  }
  return out;
};
