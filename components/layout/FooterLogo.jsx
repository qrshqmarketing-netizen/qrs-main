'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import './FooterLogo.css';

// The large company logo at the bottom of the footer, drawn as moving gold electric lines (owner, December 22 2026: moved up into the footer; the
// section below the footer, with the newest project's photo, is gone). React Bits' ElectricLogo (components/ui/ElectricLogo.jsx, WebGL through
// ogl): it charges up under the pointer and ripples on a click. The code loads only when the logo nears the screen and is torn down when it
// leaves; until then, without WebGL2, with Data Saver, for reduced motion and in print, the plain white logo shows. Decorative.
const ElectricLogo = dynamic(() => import('@/components/ui/ElectricLogo'), { ssr: false });

const LOGO = '/images/logo/qrs-logo-official-white-v2.webp';

function canAnimate() {
  try {
    if (navigator.connection?.saveData || matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

export default function FooterLogo() {
  const ref = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canAnimate()) return undefined;
    const observer = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), { rootMargin: '300px 0px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`ft-logo${live ? ' is-live' : ''}`} aria-hidden="true">
      <img src={LOGO} alt="" width="581" height="164" loading="lazy" decoding="async" />
      {live && (
        <ElectricLogo
          src={LOGO}
          color="#ba8f1d"
          glowColor="#ffffff"
          scale={0.7}
          strands={1}
          bend={0}
          crackle={0.6}
          arcs={0}
          speed={0.55}
          interactive
          intensity={1.15}
          glow={0}
          thickness={2}
          flicker={0}
          cursorIntensity={1.15}
          cursorRadius={145}
          theme="dark"
          className="ft-logo-gl"
        />
      )}
    </div>
  );
}
