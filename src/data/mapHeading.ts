// Xəritənin fırlanma bucağı (heading): Apple xəritəsində işarələr xəritə ilə dönmür,
// ona görə maşının ekrandakı bucağı = yolun istiqaməti − xəritənin bucağı.
import { useEffect, useState } from 'react';

let heading = 0;
const subs = new Set<(h: number) => void>();

export function trackHeading(ref: { current: any }) {
  ref.current
    ?.getCamera?.()
    ?.then?.((c: { heading?: number }) => {
      const q = Math.round((c?.heading ?? 0) / 3) * 3;
      if (q !== heading) {
        heading = q;
        subs.forEach((f) => f(q));
      }
    })
    ?.catch?.(() => {});
}

export function useHeading() {
  const [h, setH] = useState(heading);
  useEffect(() => {
    subs.add(setH);
    setH(heading);
    return () => {
      subs.delete(setH);
    };
  }, []);
  return h;
}
