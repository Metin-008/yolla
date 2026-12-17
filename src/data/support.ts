export type SupportTrip = { id: string; title: string; date: string; time: string; weekday?: string; price: string };

export const supportMonths: { month: string; trips: SupportTrip[] }[] = [
  {
    month: 'Dekabr 2026',
    trips: [
      { id: 's1', title: 'Nümunə küçəsi 16, mənzil 2', date: '9 Dekabr', weekday: 'Çərşənbə', time: '13:42', price: '1,50' },
      { id: 's2', title: 'Nümunə küçəsi 16, mənzil 2', date: '8 Dekabr', time: '12:04', price: '1,50' },
      { id: 's3', title: 'Nümunə küçəsi 16, mənzil 2', date: '3 Dekabr', time: '18:20', price: '1,90' },
      { id: 's4', title: 'Azərbaycan', date: '1 Dekabr', time: '16:51', price: '1,60' },
    ],
  },
  {
    month: 'Noyabr 2026',
    trips: [
      { id: 's5', title: 'Nümunə küçəsi 16, mənzil 2', date: '26 Noyabr', time: '12:17', price: '1,50' },
      { id: 's6', title: 'Şəhər Texniki Kolleci, Nümunə küçəsi 7, ev 4', date: '23 Noyabr', time: '10:16', price: '1,90' },
      { id: 's7', title: 'Azərbaycan', date: '16 Noyabr', time: '19:35', price: '2,00' },
      { id: 's8', title: 'Şəhər Texniki Kolleci, Nümunə küçəsi 7, ev 4', date: '16 Noyabr', time: '10:14', price: '2,20' },
    ],
  },
  {
    month: 'Oktyabr 2026',
    trips: [
      { id: 's9', title: 'Şəhər Texniki Kolleci, Nümunə küçəsi 7, ev 4', date: '30 Oktyabr', time: '09:12', price: '2,50' },
      { id: 's10', title: 'Azərbaycan', date: '21 Oktyabr', time: '20:03', price: '1,70' },
    ],
  },
];

export const allSupportTrips = supportMonths.flatMap((m) => m.trips);

export const issues = [
  'Gözləniyəndən çox ödəniş tutuldu',
  'Məndən iki dəfə ödəniş tutuldu',
  'Bir əşyamı itirdim',
  'Səyahət mənsiz baş tutdu',
  'Sürücü gözləntiləri doğrultmadı',
  'Məndən səhvən gözləmə haqqı tutuldu',
  'Bəxşişlə bağlı sualım var',
];
