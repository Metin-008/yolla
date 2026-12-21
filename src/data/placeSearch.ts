import type { RoutePlace } from './route';

// Naxçıvan mərkəzi (istifadəçinin məkanı alınmayanda axtarışın yönləndirildiyi nöqtə)
export const SEARCH_ORIGIN = { lat: 39.2089, lon: 45.4122 };

// ə→e, ı→i, ö→o, ü→u, ş→s, ç→c, ğ→g: "azerbaycan" yazanda "Azərbaycan" tapılsın
export const norm = (s: string) =>
  s
    .toLocaleLowerCase('az')
    .replace(/ə/g, 'e')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

export const matches = (p: RoutePlace, q: string) => {
  const n = norm(q);
  return norm(p.title).includes(n) || norm(p.sub).includes(n);
};

const km = (a: { lat: number; lon: number }, b: { lat: number; lon: number }) => {
  const r = (d: number) => (d * Math.PI) / 180;
  const h = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lon - a.lon) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};

export const fmtDist = (d: number) => (d < 1 ? '<1 km' : d < 10 ? `${d.toFixed(1).replace('.', ',')} km` : `${Math.round(d)} km`);

type Feature = { geometry: { coordinates: [number, number] }; properties: Record<string, string | undefined> };

// Photon (OpenStreetMap) — yazdıqca axtarış, məkana yaxın yerləri öndə göstərir
export async function searchPlaces(query: string, origin = SEARCH_ORIGIN, signal?: AbortSignal): Promise<RoutePlace[]> {
  const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&lat=${origin.lat}&lon=${origin.lon}&limit=12&location_bias_scale=0.6&bbox=44.7,38.3,50.9,42.0`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('search ' + res.status);
  const json: { features: Feature[] } = await res.json();
  const seen = new Set<string>();
  const out: RoutePlace[] = [];
  for (const f of json.features ?? []) {
    const p = f.properties;
    const street = [p.street, p.housenumber].filter(Boolean).join(' ');
    const title = p.name || street || p.city || p.state || p.country;
    if (!title) continue;
    const sub = [p.name ? street : '', p.district, p.city !== title ? p.city : '', p.state !== title && p.state !== p.city ? p.state : '', p.country]
      .filter((x, i, a) => !!x && x !== title && a.indexOf(x) === i)
      .join(', ');
    const key = title + '|' + sub;
    if (seen.has(key)) continue;
    seen.add(key);
    const [lon, lat] = f.geometry.coordinates;
    out.push({ id: `live-${out.length}-${lat.toFixed(4)}-${lon.toFixed(4)}`, title, sub, dist: fmtDist(km(origin, { lat, lon })), lat, lon });
  }
  return out;
}
