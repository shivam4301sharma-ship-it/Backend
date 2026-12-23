'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { World } from '@/lib/world';
import { useOffscreen } from './useOffscreen';

const toasts = {
  school: ['Reached school', '08:12'],
  home: ['Reached home', '16:08'],
  blocked: ['Social app blocked', 'Homework time'],
};

/** The hero scene. A still picture shows first; the 3D version replaces it shortly after the page has loaded. */
export default function Hero({ children }: { children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const world = useRef<World>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [toast, setToast] = useState<keyof typeof toasts>('school');
  const [section, off] = useOffscreen<HTMLElement>();

  useEffect(() => {
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let gone = false;
    const load = async () => {
      try {
        const { createWorld } = await import('@/lib/world');
        if (gone) return;
        world.current = createWorld(canvas.current!, setToast);
        setReady(true);
      } catch { /* no WebGL: the still picture stays */ }
    };
    // Wait until the page has loaded and settled, so the 3D never competes with the first view
    let timer = 0;
    const later = () => { timer = window.setTimeout(load, 1200); };
    if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true });
    return () => {
      gone = true;
      removeEventListener('load', later);
      clearTimeout(timer);
      world.current?.dispose();
      world.current = null;
    };
  }, []);

  useEffect(() => { world.current?.play(ready && !paused && !off); }, [ready, paused, off]);

  return (
    <section className="hero" ref={section} onPointerMove={(e) => world.current?.look(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5)}>
      <div className="wrap">
        <div className="copy">{children}</div>
        <div className="art" role="img" aria-label="A small island where a child walks from home to school inside a clear protective bubble, while chat, video, AI and game apps bounce off it">
          <img className={ready ? 'gone' : ''} src="/hero.webp" alt="" width="1200" height="1200" fetchPriority="high" />
          <canvas ref={canvas} className={ready ? 'on' : ''} />
          <p className="toast" key={toast} aria-hidden="true"><b>{toasts[toast][0]}</b>{toasts[toast][1]}</p>
        </div>
      </div>
      {ready && <button type="button" className="motion" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? 'Play animation' : 'Pause animation'}</button>}
    </section>
  );
}
