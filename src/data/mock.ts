export const user = { name: 'Mətin Səfərli', rating: '5,00' };

export const recentPlaces = [
  { id: '1', icon: 'business-outline', title: 'Naxçıvan Dövlət Universiteti', sub: 'Əliabad 7012' },
  { id: '2', icon: 'time-outline', title: 'Azərbaycan', sub: '' },
  { id: '3', icon: 'time-outline', title: 'Park AVM', sub: 'mag 6, Naxçıvan' },
] as const;

export const services = [
  { id: 'ride', title: 'Səyahətlər', sub: 'Yola çıxaq', icon: 'car-sport', tint: '#E3F4F1', color: '#0F766E', badge: true },
  { id: 'plan', title: 'Planla', sub: 'Öncədən rezerv et', icon: 'calendar', tint: '#E8EAFE', color: '#4F46E5' },
  { id: 'food', title: 'Yemək', sub: 'Sürətli çatdırılma', icon: 'fast-food', tint: '#FFF1E0', color: '#D97706' },
  { id: 'send', title: 'Göndər', sub: 'Göndər və ya qəbul et', icon: 'cube', tint: '#FCE8E4', color: '#C2410C' },
] as const;

export type Trip = { id: string; title: string; date: string; price: string; featured?: boolean };

export const trips: { section?: string; items: Trip[] }[] = [
  {
    items: [
      { id: 't1', title: 'Əziz Əliyev Döngə 16 2', date: '9 Dek, 13:42', price: '1,5', featured: true },
      { id: 't2', title: 'Əziz Əliyev Döngə 16 2', date: '8 Dek, 12:04', price: '1,5' },
      { id: 't3', title: 'Əziz Əliyev Döngə 16 2', date: '3 Dek, 18:20', price: '1,9' },
      { id: 't4', title: 'Azərbaycan', date: '1 Dek, 16:51', price: '1,6' },
    ],
  },
  {
    section: 'Noyabr',
    items: [{ id: 't5', title: 'Əziz Əliyev Döngə 16 2', date: '26 Noy, 12:17', price: '1,5' }],
  },
];

export const accountMain = [
  { id: 'profile', icon: 'person-circle-outline', title: 'Profil' },
  { id: 'payment', icon: 'card-outline', title: 'Ödəniş' },
  { id: 'support', icon: 'help-circle-outline', title: 'Dəstək' },
  { id: 'safety', icon: 'shield-checkmark-outline', title: 'Təhlükəsizlik' },
  { id: 'places', icon: 'location-outline', title: 'Yadda saxlanan yerlər' },
  { id: 'settings', icon: 'settings-outline', title: 'Tənzimləmələr' },
] as const;

export const accountExtra = [
  { id: 'plus', icon: 'add-circle', title: 'Yolla Plus', sub: 'Xüsusi üstünlüklərin kilidini aç', green: true },
  { id: 'food', icon: 'restaurant-outline', title: 'Yemək', sub: 'Sevdiyin yeməklər sürətlə gəlsin' },
  { id: 'promo', icon: 'pricetag-outline', title: 'Promosiyalar', sub: 'Promokodlar, təkliflər və qənaət' },
  { id: 'family', icon: 'home-outline', title: 'Ailə profili', sub: 'Ailənin səyahətlərini idarə et və ödə' },
  { id: 'business', icon: 'briefcase-outline', title: 'Biznes profil', sub: 'Səyahət xərcləriniz' },
  { id: 'earn', icon: 'cash-outline', title: 'Yolla ilə qazan', sub: 'Sürücü və ya kuryer ol' },
] as const;

export const services_filter = ['Avtomobil çağırma', '2 təkərli', 'Sürüş', 'Göndərmə'];
