/// <reference types="vite/client" />
import { useEffect, useRef } from 'react';
import still from './static.svg?inline';
import { rotation } from './rotation.js';

function ActivityStars({ running }: { running: boolean }) {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const image = ref.current!;
    if (!running) return;
    let disposed = false;
    let timer: ReturnType<typeof setTimeout>;
    // Keep all animated assets out of the initial and reduced-motion render.
    void import('./stars.js')
      .then(({ stars }) => {
        const next = rotation(stars.length);
        let sequence = 0;
        async function advance() {
          if (disposed) return;
          const { index, cycles } = next();
          const { src, duration } = stars[index]!;
          const preload = new Image();
          preload.src = src + '#cycle-' + ++sequence;
          try {
            await preload.decode();
            if (!disposed) image.src = preload.src;
          } catch {
            if (!disposed) image.src = still;
          }
          if (!disposed) timer = setTimeout(() => void advance(), duration * cycles);
        }
        void advance();
      })
      .catch(() => {
        if (!disposed) image.src = still;
      });
    return () => {
      disposed = true;
      clearTimeout(timer);
      image.src = still;
    };
  }, [running]);
  return <img alt="" className="chayns-activity__stars" src={still} ref={ref} />;
}
ActivityStars.displayName = 'ActivityStars';
export default ActivityStars;
