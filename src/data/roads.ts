// Xəritədəki real yollar (OpenStreetMap, © OpenStreetMap contributors, ODbL): maşınlar yalnız bu xətlərin üstündə yerləşir.
// Məlumat bir dəfə yüklənib proqrama daxil edilib (internetdən asılı deyil).
import raw from './roadsNakhchivan.json';

export type LL = { latitude: number; longitude: number };
export type Road = LL[];

export const ROADS: Road[] = (raw as [number, number][][]).map((r) => r.map(([latitude, longitude]) => ({ latitude, longitude })));

// ---- yol üzərində təsadüfi (lakin sabit) maşın yerləri ----
const rng = (seed: string) => {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 3432918353) << 13 | h >>> 19;
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export type CarSpot = { at: LL; rot: number };
type Win = { lat: number; lon: number; dLat: number; dLon: number };

/** `wins` pəncərələrində, `counts[i]` ədəd maşını yolların üstünə qoyur. */
export function placeCars(roads: Road[], seed: string, wins: Win[], counts: number[], minGapDeg = 0.00022): CarSpot[] {
  const rand = rng(seed);
  const segs: { a: LL; b: LL; len: number }[] = [];
  for (const r of roads) for (let i = 0; i < r.length - 1; i++) {
    const dLa = r[i + 1].latitude - r[i].latitude;
    const dLo = r[i + 1].longitude - r[i].longitude;
    const len = Math.hypot(dLa, dLo * 0.775);
    if (len > 0) segs.push({ a: r[i], b: r[i + 1], len });
  }
  const out: CarSpot[] = [];
  wins.forEach((w, wi) => {
    const inside = segs.filter((s) => Math.abs(s.a.latitude - w.lat) < w.dLat / 2 && Math.abs(s.a.longitude - w.lon) < w.dLon / 2);
    if (!inside.length) return;
    const total = inside.reduce((n, s) => n + s.len, 0);
    let placed = 0;
    for (let tries = 0; tries < counts[wi] * 12 && placed < counts[wi]; tries++) {
      let x = rand() * total;
      const s = inside.find((q) => (x -= q.len) <= 0) ?? inside[inside.length - 1];
      const t = rand();
      const at = { latitude: s.a.latitude + (s.b.latitude - s.a.latitude) * t, longitude: s.a.longitude + (s.b.longitude - s.a.longitude) * t };
      if (out.some((c) => Math.hypot(c.at.latitude - at.latitude, (c.at.longitude - at.longitude) * 0.775) < minGapDeg)) continue;
      const bearing = (Math.atan2((s.b.longitude - s.a.longitude) * 0.775, s.b.latitude - s.a.latitude) * 180) / Math.PI;
      out.push({ at, rot: bearing + (rand() < 0.5 ? 0 : 180) });
      placed++;
    }
  });
  return out;
}

// ---- yol şəbəkəsi üzərində marşrut (A*): xətt yalnız yolların üstündən keçir ----
type Graph = { pts: LL[]; adj: { to: number; w: number }[][]; main: number[] };
let graph: Graph | null = null;
const K = 0.775;
const dist = (a: LL, b: LL) => Math.hypot(a.latitude - b.latitude, (a.longitude - b.longitude) * K);

function build(): Graph {
  const idx = new Map<string, number>();
  const pts: LL[] = [];
  const adj: { to: number; w: number }[][] = [];
  const node = (p: LL) => {
    const k = `${p.latitude.toFixed(5)},${p.longitude.toFixed(5)}`;
    let i = idx.get(k);
    if (i === undefined) {
      i = pts.length;
      idx.set(k, i);
      pts.push(p);
      adj.push([]);
    }
    return i;
  };
  for (const r of ROADS) {
    for (let i = 0; i < r.length - 1; i++) {
      const a = node(r[i]);
      const b = node(r[i + 1]);
      if (a === b) continue;
      const w = dist(pts[a], pts[b]);
      adj[a].push({ to: b, w });
      adj[b].push({ to: a, w });
    }
  }
  // ən böyük bağlı hissə (ayrılmış yol parçalarına düşməmək üçün)
  const comp = new Array(pts.length).fill(-1);
  let best: number[] = [];
  for (let s = 0; s < pts.length; s++) {
    if (comp[s] !== -1) continue;
    const q = [s];
    comp[s] = s;
    for (let h = 0; h < q.length; h++) for (const e of adj[q[h]]) if (comp[e.to] === -1) ((comp[e.to] = s), q.push(e.to));
    if (q.length > best.length) best = q;
  }
  return { pts, adj, main: best };
}

const nearest = (g: Graph, p: LL) => {
  let bi = g.main[0];
  let bd = Infinity;
  for (const i of g.main) {
    const d = dist(g.pts[i], p);
    if (d < bd) ((bd = d), (bi = i));
  }
  return bi;
};

function astar(g: Graph, s: number, t: number): number[] {
  const gs = new Map<number, number>([[s, 0]]);
  const prev = new Map<number, number>();
  const open: { n: number; f: number }[] = [{ n: s, f: dist(g.pts[s], g.pts[t]) }];
  const done = new Set<number>();
  while (open.length) {
    let mi = 0;
    for (let i = 1; i < open.length; i++) if (open[i].f < open[mi].f) mi = i;
    const { n } = open.splice(mi, 1)[0];
    if (n === t) break;
    if (done.has(n)) continue;
    done.add(n);
    for (const e of g.adj[n]) {
      const ng = gs.get(n)! + e.w;
      if (ng < (gs.get(e.to) ?? Infinity)) {
        gs.set(e.to, ng);
        prev.set(e.to, n);
        open.push({ n: e.to, f: ng + dist(g.pts[e.to], g.pts[t]) });
      }
    }
  }
  const path = [t];
  while (path[0] !== s) {
    const p = prev.get(path[0]);
    if (p === undefined) return [s, t];
    path.unshift(p);
  }
  return path;
}

/** Nöqtələri ən yaxın yola yapışdırır və aralarındakı yol marşrutunu qaytarır. */
export function routeOnRoads(stops: LL[]): { snapped: LL[]; line: LL[] } {
  if (!graph) graph = build();
  const g = graph;
  const ids = stops.map((p) => nearest(g, p));
  const line: LL[] = [];
  for (let i = 0; i < ids.length - 1; i++) {
    const path = astar(g, ids[i], ids[i + 1]);
    path.forEach((n, k) => (i > 0 && k === 0 ? null : line.push(g.pts[n])));
  }
  return { snapped: ids.map((i) => g.pts[i]), line };
}

export const getGraph = () => (graph ??= build());

/** Pəncərə daxilində, bir-birindən aralı `count` yol qovşağı seçir (maşınların başlanğıc yeri). */
export function pickStartNodes(seed: string, win: { lat: number; lon: number; dLat: number; dLon: number }, count: number, minGap = 0.0009): number[] {
  const g = getGraph();
  const rand = rng(seed);
  const cand = g.main.filter((i) => Math.abs(g.pts[i].latitude - win.lat) < win.dLat / 2 && Math.abs(g.pts[i].longitude - win.lon) < win.dLon / 2);
  for (let i = cand.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [cand[i], cand[j]] = [cand[j], cand[i]];
  }
  const out: number[] = [];
  for (const i of cand) {
    if (out.length >= count) break;
    if (out.every((o) => dist(g.pts[o], g.pts[i]) > minGap)) out.push(i);
  }
  return out;
}

export const bearing = (a: LL, b: LL) => ((Math.atan2((b.longitude - a.longitude) * K, b.latitude - a.latitude) * 180) / Math.PI + 360) % 360;
