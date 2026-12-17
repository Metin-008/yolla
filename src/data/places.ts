export const nearby = [
  { id: 'n1', title: 'Azərbaycan', sub: '', dist: '<1 km' },
  { id: 'n2', title: 'Nümunə prospekti 69', sub: 'Naxçıvan', dist: '1,3 km' },
  { id: 'n3', title: 'Nümunə küçəsi 16, mənzil 2', sub: '', dist: '<1 km' },
  { id: 'n4', title: 'Əliabad', sub: 'Azərbaycan', dist: '1,3 km' },
  { id: 'n5', title: 'Şəhər Texniki Kolleci', sub: 'Nümunə küçəsi 7, ev 4', dist: '1,8 km' },
  { id: 'n6', title: 'Mərkəz Market', sub: 'Naxçıvan, Mərkəz prospekti 19', dist: '1,4 km' },
  { id: 'n7', title: 'Park AVM', sub: 'mağaza 6, Naxçıvan', dist: '2 km' },
];

/** Ad seçimi üçün 30 ikon (MaterialCommunityIcons). */
export const placeIcons = [
  'star-outline', 'home-outline', 'briefcase-outline', 'map-marker-outline', 'heart-outline', 'silverware-fork-knife',
  'leaf', 'hospital-box-outline', 'paw-outline', 'dumbbell', 'flower-outline', 'cake-variant-outline',
  'tent', 'sign-direction', 'tree-outline', 'glass-cocktail', 'shopping-outline', 'airplane',
  'parking', 'bank-outline', 'office-building-outline', 'ferry', 'bus-stop', 'train',
  'bus', 'car-outline', 'basket-outline', 'storefront-outline', 'map-outline', 'camera-outline',
] as const;

export type PoolItem = { id: string; title: string; sub: string; dist: string; kind: 'recent' | 'place' };

/** Axtarış lövhəsi üçün sınaq nəticələri. */
export const searchPool: PoolItem[] = [
  { id: 'r1', title: 'Azərbaycan', sub: '', dist: '', kind: 'recent' },
  { id: 'r2', title: 'Əliabad', sub: 'Azərbaycan', dist: '2 km', kind: 'recent' },
  { id: 'r3', title: 'Harmoniya Lounge', sub: 'Naxçıvan, Azərbaycan', dist: '1,7 km', kind: 'recent' },
  { id: 'r4', title: 'Naxçıvan', sub: 'Azərbaycan', dist: '3,2 km', kind: 'recent' },
  { id: 'p1', title: 'Azərbaycan Universiteti', sub: 'Nümunə küçəsi, Bakı, Azərbaycan', dist: '399,6 km', kind: 'place' },
  { id: 'p2', title: 'Culfa', sub: 'Şərqi Azərbaycan əyaləti, İran', dist: '36,2 km', kind: 'place' },
  { id: 'p3', title: 'Azərbaycan Tibb Universiteti', sub: 'Nümunə küçəsi, Bakı, Azərbaycan', dist: '398,7 km', kind: 'place' },
  { id: 'p4', title: 'Azərbaycan Dillər Universiteti', sub: 'Nümunə küçəsi 4, Bakı, Azərbaycan', dist: '399,1 km', kind: 'place' },
  { id: 'p5', title: 'Park AVM', sub: 'mağaza 6, Naxçıvan', dist: '2 km', kind: 'place' },
  { id: 'p6', title: 'Mərkəz Market', sub: 'Naxçıvan, Mərkəz prospekti 19', dist: '1,4 km', kind: 'place' },
  { id: 'p7', title: 'Şəhər Texniki Kolleci', sub: 'Nümunə küçəsi 7, ev 4', dist: '1,8 km', kind: 'place' },
];
