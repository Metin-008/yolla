export type RoutePlace = { id: string; title: string; sub: string; dist: string; icon?: 'bag'; lat?: number; lon?: number };

export const START_ADDRESS = 'Əziz Əliyev Döngə 16 2';

export const routeRecents: RoutePlace[] = [
  { id: 'a1', title: 'Azərbaycan', sub: '', dist: '' },
  { id: 'a3', title: 'Əziz Əliyev Döngə 1 30', sub: '', dist: '<1 km' },
  { id: 'a2', title: 'Park AVM', sub: 'mag 6, Naxçıvan', dist: '2 km' },
  { id: 'a5', title: 'Sizin Market', sub: 'Naxçıvan, Heydər Əliyev prospekti 19', dist: '1,4 km' },
  { id: 'a7', title: 'Dilqəm Pişəvari 69', sub: 'Naxçıvan', dist: '1,3 km' },
  { id: 'a6', title: 'Qədim Dünya', sub: 'Naxçıvan', dist: '1,9 km' },
  { id: 'a4', title: 'Əliabad', sub: 'Azərbaycan', dist: '1,3 km' },
  { id: 'a8', title: 'Şah İsmayıl Xətai Döngə 2 29', sub: '', dist: '1,9 km' },
  { id: 'a9', title: 'Harmony Lounge', sub: 'Naxçıvan, Azərbaycan', dist: '1,3 km' },
  { id: 'a10', title: 'Araz Market', sub: 'Heydər Əliyev Prospekti 19, Naxçıvan 7...', dist: '1,5 km', icon: 'bag' },
];

export const routeStartSuggestions: RoutePlace[] = [
  { id: 's1', title: 'Ev', sub: 'Əziz Əliyev Döngə 16 2', dist: '<1 km' },
  { id: 's2', title: 'Əziz Əliyev Döngə 10 20', sub: '', dist: '<1 km' },
];
