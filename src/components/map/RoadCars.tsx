import { ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import { Marker } from 'react-native-maps';
import { useHeading } from '../../data/mapHeading';
import { bearing, getGraph, pickStartNodes } from '../../data/roads';

/** Yol şəbəkəsi üzərində davamlı sürən maşın: qovşaqda yol seçir, istiqaməti yolla dəyişir. */
function Car({ icon, start, seed }: { icon: ReactNode; start: number; seed: number }) {
  const g = getGraph();
  const ref = useRef<any>(null);
  const [rot, setRot] = useState(0);
  const heading = useHeading();
  const [track, setTrack] = useState(true);
  useEffect(() => {
    setTrack(true);
    const t = setTimeout(() => setTrack(false), 160);
    return () => clearTimeout(t);
  }, [rot, heading]);
  useEffect(() => {
    let alive = true;
    let timer: ReturnType<typeof setTimeout>;
    let prev = -1;
    let cur = start;
    const speed = 6 + ((seed * 37) % 5);
    const step = () => {
      if (!alive) return;
      const all = g.adj[cur];
      if (!all.length) return;
      const fwd = all.filter((e) => e.to !== prev);
      const opts = fwd.length ? fwd : all;
      const e = opts[Math.floor(Math.random() * opts.length)];
      const a = g.pts[cur];
      const dir = bearing(a, g.pts[e.to]);
      // düz gedən qısa yol hissələri birləşdirilir
      let total = e.w;
      let from = cur;
      let to = e.to;
      while (total < 0.00045) {
        const next = g.adj[to].filter((x) => x.to !== from);
        if (next.length !== 1) break;
        const d = Math.abs(((bearing(g.pts[to], g.pts[next[0].to]) - dir + 540) % 360) - 180);
        if (d > 18) break;
        total += next[0].w;
        from = to;
        to = next[0].to;
      }
      setRot(dir);
      const dur = Math.max(900, ((total * 111000) / speed) * 1000);
      ref.current?.animateMarkerToCoordinate?.(g.pts[to], dur);
      prev = from;
      cur = to;
      timer = setTimeout(step, dur);
    };
    timer = setTimeout(step, 100 + seed * 90);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, []);
  return (
    <Marker ref={ref} coordinate={g.pts[start]} anchor={{ x: 0.5, y: 0.5 }} tracksViewChanges={track}>
      <View style={{ transform: [{ rotate: `${rot - heading}deg` }] }}>{icon}</View>
    </Marker>
  );
}

type Win = { lat: number; lon: number; dLat: number; dLon: number };

export function RoadCars({ seed, win, count, icon }: { seed: string; win: Win; count: number; icon: ReactNode }) {
  const key = `${win.lat.toFixed(4)},${win.lon.toFixed(4)}`;
  const starts = useMemo(() => pickStartNodes(seed, win, count), [seed, key, count]);
  return (
    <>
      {starts.map((n, i) => (
        <Car key={`${seed}-${key}-${i}`} icon={icon} start={n} seed={i} />
      ))}
    </>
  );
}
