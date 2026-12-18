'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import SiteLink from '@/components/ui/SiteLink';
import T from '@/components/ui/T';
import './FooterReveal.css';

// The last section of every page, below the footer (owner, December 18 2026; replaces the QUALITY word, FooterWord.jsx, kept unused).
// A drawer reveal: the section's frame is fixed to the bottom of the screen and clipped by the section's own box (clip-path), so as the footer
// scrolls up it uncovers a picture that stays put, while the photo itself drifts a little (parallax, --p from 0 to 1 as the section opens).
// The picture is the newest project's cover photo (PROJECT_PAGES[0], passed by Footer.jsx) under a dark shade, with the full company logo drawn as
// moving electric lines by React Bits' ElectricLogo (components/ui/ElectricLogo.jsx, WebGL through ogl), one dark look in both themes (owner).
// The WebGL code loads only when the section nears the screen and is torn down when it is far away; before that, without WebGL2, with Data Saver
// and in print, the plain white logo shows. The logo is decorative; the caption links to the project page.
const ElectricLogo = dynamic(() => import('@/components/ui/ElectricLogo'), { ssr: false });

const LOGO = '/images/logo/qrs-logo-official-white-v2.webp';

function canUseWebgl2() {
  try {
    if (navigator.connection?.saveData) return false;
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

export default function FooterReveal({ project }) {
  const ref = useRef(null);
  const pinRef = useRef(null);
  const [near, setNear] = useState(false);
  const [gl, setGl] = useState(false);

  useEffect(() => setGl(canUseWebgl2()), []);

  // Near the screen: show the frame (it is hidden otherwise, so a fixed photo isn't painted under the whole page) and run the electric logo.
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: '300px 0px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // How far the drawer is open: 0 when its top edge is at the bottom of the screen, 1 when the whole section is in view.
  useEffect(() => {
    if (!near) return undefined;
    const el = ref.current;
    const pin = pinRef.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / Math.max(1, r.height)));
      pin.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, [near]);

  const live = near && gl;

  return (
    <section ref={ref} className={`ft-reveal${near ? ' is-near' : ''}${live ? ' is-live' : ''}`} aria-label="Latest project">
      <div ref={pinRef} className="ft-reveal-pin">
        {project?.image && (
          <div className="ft-reveal-photo" aria-hidden="true">
            <Image src={project.image} alt="" fill sizes="100vw" quality={60} loading="lazy" />
          </div>
        )}
        <div className="ft-reveal-logo" aria-hidden="true">
          <img className="ft-reveal-still" src={LOGO} alt="" width="581" height="164" loading="lazy" decoding="async" />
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
              className="ft-reveal-gl"
            />
          )}
        </div>
        {project?.href && (
          <p className="ft-reveal-cap">
            <span><T>Latest project</T></span>
            <SiteLink href={project.href} prefetch={false}>
              {project.label} <span className="arrow" aria-hidden="true">→</span>
            </SiteLink>
          </p>
        )}
      </div>
    </section>
  );
}
