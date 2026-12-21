import { useEffect, useMemo, useState } from 'react';
import { getMapCenter } from './mapState';
import { searchPlaces } from './placeSearch';
import { START_ADDRESS } from './route';
import { LL, knownPlace, rememberPlace } from './routeState';
import { routeOnRoads } from './roads';

export type Plan = { points: LL[]; line: LL[]; distKm: number; durMin: number };

const rad = (d: number) => (d * Math.PI) / 180;
const km = (a: LL, b: LL) => {
  const h = Math.sin(rad(b.latitude - a.latitude) / 2) ** 2 + Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(rad(b.longitude - a.longitude) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};
const length = (line: LL[]) => line.reduce((n, p, i) => (i ? n + km(line[i - 1], p) : 0), 0);

/** Ad → koordinat: yadda saxlanılan, "minmə ünvanı" (cari yer) və ya axtarış. */
export async function resolve(title: string, signal: AbortSignal): Promise<LL | null> {
  const k = knownPlace(title);
  if (k) return k;
  const c = getMapCenter();
  if (title.trim() === START_ADDRESS) return c;
  try {
    const r = await searchPlaces(title, { lat: c.latitude, lon: c.longitude }, signal);
    const f = r.find((p) => p.lat != null && p.lon != null);
    if (f) {
      const ll = { latitude: f.lat!, longitude: f.lon! };
      rememberPlace(title, ll);
      return ll;
    }
  } catch (e: any) {
    if (e?.name === 'AbortError') throw e;
  }
  return null;
}

/** Real yol marşrutu (OSRM, OpenStreetMap): xətt yolları izləyir. Alınmasa, proqramdakı yol şəbəkəsi ilə hesablanır. */
export async function drive(points: LL[], signal: AbortSignal): Promise<Plan> {
  try {
    const ctl = new AbortController();
    const timeout = setTimeout(() => ctl.abort(), 9000);
    signal.addEventListener('abort', () => ctl.abort());
    const q = points.map((p) => `${p.longitude.toFixed(6)},${p.latitude.toFixed(6)}`).join(';');
    const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${q}?overview=full&geometries=geojson`, { signal: ctl.signal });
    clearTimeout(timeout);
    const j = await res.json();
    const r = j?.routes?.[0];
    if (r?.geometry?.coordinates?.length > 1) {
      const line: LL[] = r.geometry.coordinates.map(([lon, lat]: [number, number]) => ({ latitude: lat, longitude: lon }));
      return { points, line, distKm: r.distance / 1000, durMin: Math.max(1, Math.round(r.duration / 60)) };
    }
  } catch (e: any) {
    if (signal.aborted) throw e;
  }
  const { line } = routeOnRoads(points);
  const d = length(line);
  return { points, line, distKm: d, durMin: Math.max(1, Math.round((d / 30) * 60)) };
}

export async function planRoute(titles: string[], signal: AbortSignal): Promise<Plan | null> {
  const pts: (LL | null)[] = [];
  for (const t of titles) pts.push(await resolve(t, signal));
  if (!pts[0]) pts[0] = getMapCenter();
  if (pts.some((p) => !p)) return null;
  return drive(pts as LL[], signal);
}

/** Seçilmiş marşrut üçün plan: yüklənənə qədər null. */
export function useRoutePlan(titles: string[]) {
  const key = titles.join('|');
  const [plan, setPlan] = useState<{ key: string; plan: Plan | null } | null>(null);
  useEffect(() => {
    const ctl = new AbortController();
    planRoute(titles, ctl.signal)
      .then((p) => setPlan({ key, plan: p }))
      .catch(() => {});
    return () => ctl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return useMemo(() => (plan && plan.key === key ? plan.plan : null), [plan, key]);
}
