'use client';

import { useEffect, useRef } from 'react';
import './LogoParallax.css';

// Fixed metallic SVG watermark. Three.js is loaded after page load; static SVG stays visible if WebGL is unavailable.
export default function LogoParallax() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || navigator.connection?.saveData) return undefined;

    let cancelled = false;
    let stage = null;
    let resizeObserver;
    let watch;
    let loadHandler;
    let idleId;
    let timeoutId;
    let scrollFrame = 0;
    const body = document.body;

    const updateScroll = () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        stage?.setScroll(window.scrollY / max);
      });
    };

    const start = async () => {
      try {
        const { createLogoParallax } = await import('./logoParallaxEngine');
        if (cancelled) return;
        stage = await createLogoParallax(canvas, {
          reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
          svgUrl: '/images/logo/qrs-mark-gold.svg',
        });
        if (!stage || cancelled) {
          stage?.destroy();
          return;
        }
        body.classList.add('qrs-logo-webgl');
        resizeObserver = new ResizeObserver(() => stage?.resize());
        resizeObserver.observe(document.documentElement);
        watch = new IntersectionObserver(([entry]) => stage?.setVisible(entry.isIntersecting));
        watch.observe(canvas);
        window.addEventListener('scroll', updateScroll, { passive: true });
        updateScroll();
      } catch {
        // The static SVG watermark remains as the fallback.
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
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      window.removeEventListener('scroll', updateScroll);
      resizeObserver?.disconnect();
      watch?.disconnect();
      stage?.destroy();
      body.classList.remove('qrs-logo-webgl');
    };
  }, []);

  return (
    <>
      <div className="qrs-logo-parallax-fallback" aria-hidden="true" />
      <canvas className="qrs-logo-parallax-canvas" ref={canvasRef} aria-hidden="true" />
    </>
  );
}
