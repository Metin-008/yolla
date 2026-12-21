// Seçilmiş marşrut (minmə, dayanacaqlar, çatma) ekranlar arasında ötürülür
export const DEFAULT_ROUTE = ['Əziz Əliyev Döngə 16 2', 'Azərbaycan'];
let stops: string[] = DEFAULT_ROUTE;
export const setRoute = (s: string[]) => {
  const clean = s.map((x) => x.trim()).filter(Boolean);
  stops = clean.length >= 2 ? clean : DEFAULT_ROUTE;
};
export const getRoute = () => stops;

// Seçilmiş yerlərin koordinatları (ad üzrə): axtarışdan seçiləndə yadda qalır, xəritə marşrutu bunlardan qurur
export type LL = { latitude: number; longitude: number };
const known = new Map<string, LL>();
export const rememberPlace = (title: string, ll: LL) => void known.set(title.trim(), ll);
export const knownPlace = (title: string) => known.get(title.trim());

// Sərnişinin götürülmə nöqtəsi (götürülmə ekranında xəritədə təyin edilir); təyin edilməyibsə xəritənin mərkəzi
let pickupPt: LL | null = null;
export const setPickupPoint = (p: LL | null) => void (pickupPt = p);
export const getPickupPoint = () => pickupPt;
