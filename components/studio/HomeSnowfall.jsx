'use client';

import { useEffect, useRef } from 'react';
import './HomeSnowfall.css';

// Low-density, layered WebGL snowfall for the English and Spanish homepages.
export default function HomeSnowfall() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || navigator.connection?.saveData) return undefined;

    let cancelled = false;
    let stage = null;
    let resizeObserver;
    let loadHandler;
    let idleId;
    let timeoutId;

    const start = async () => {
      try {
        const { createHomeSnowfall } = await import('./homeSnowfallEngine');
        if (cancelled) return;
        stage = createHomeSnowfall(canvas, { reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches });
        if (!stage || cancelled) {
          stage?.destroy();
          return;
        }
        resizeObserver = new ResizeObserver(() => stage?.resize());
        resizeObserver.observe(canvas);
      } catch {
        // The frosted heading treatment remains if WebGL is unavailable.
      }
    };

    const later = () => {
      if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(start, { timeout: 1800 });
      else timeoutId = window.setTimeout(start, 400);
    };
    if (document.readyState === 'complete') later();
    else {
      loadHandler = later;
      window.addEventListener('load', loadHandler, { once: true });
    }

    return () => {
      cancelled = true;
      if (loadHandler) window.removeEventListener('load', loadHandler);
      if (idleId && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
      resizeObserver?.disconnect();
      stage?.destroy();
    };
  }, []);

  return <canvas className="home-snowfall" ref={canvasRef} aria-hidden="true" />;
}
