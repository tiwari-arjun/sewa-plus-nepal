'use client';

// Hero centrepiece: the brand mark stays fixed in the centre while the seven service chips
// travel slowly on two orbit paths. Radii and order were solved so that no two chips ever
// touch (>= 18px clearance over a full turn). Purely visual: no data or business logic.

import { useEffect, useRef } from 'react';
import { BRAND_MARK } from './art';

// Orbit order (index into the homepage `services` array) chosen for collision-free spacing.
const ORDER = [0, 5, 1, 6, 4, 2, 3]; // housekeeping, security, baby, driver, nursing, maternity, elderly
const PERIOD = 96000; // one revolution every 96 s

export default function HeroOrbit({ services, lang, caption }) {
  const orbRef = useRef(null);
  const chipRefs = useRef([]);

  useEffect(() => {
    const orb = orbRef.current;
    if (!orb) return undefined;
    const chips = chipRefs.current.filter(Boolean);
    const compactMQ = window.matchMedia('(max-width: 560px)');
    const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cfg = { size: 660, r: [212, 240] };

    const layout = () => {
      const compact = compactMQ.matches;
      orb.classList.toggle('isCompact', compact);
      cfg = compact ? { size: 400, r: [140, 164] } : { size: 660, r: [212, 240] };
      orb.style.setProperty('--s', (orb.clientWidth / cfg.size).toFixed(4));
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(orb);
    compactMQ.addEventListener('change', layout);

    let phase = -90;
    let rate = 1;
    let target = 1;
    let last = performance.now();
    let focusIdx = -1;
    let raf = 0;

    const place = (dt) => {
      rate += (target - rate) * Math.min(1, dt / 400);
      phase += (dt * rate * 360) / PERIOD;
      let best = 1e9;
      let bi = 0;
      chips.forEach((c, i) => {
        const deg = phase + i * (360 / 7);
        const a = (deg * Math.PI) / 180;
        const r = cfg.r[i % 2];
        const x = r * Math.cos(a);
        const y = r * Math.sin(a);
        const depth = (Math.sin(a) + 1) / 2;
        c.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) translate(-50%,-50%) scale(${(0.93 + depth * 0.07).toFixed(3)})`;
        c.style.opacity = (0.82 + depth * 0.18).toFixed(3);
        const off = Math.abs(((((deg - 90) % 360) + 540) % 360) - 180);
        if (off < best) {
          best = off;
          bi = i;
        }
      });
      if (bi !== focusIdx) {
        focusIdx = bi;
        chips.forEach((c, i) => c.classList.toggle('isFocus', i === bi));
      }
    };

    const tick = (now) => {
      const dt = Math.min(64, now - last);
      last = now;
      place(dt);
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (reduceMQ.matches) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    place(0);
    start();
    reduceMQ.addEventListener('change', start);

    const slow = (e) => { if (e.pointerType === 'mouse') target = 0.25; };
    const resume = () => { target = 1; };
    orb.addEventListener('pointerenter', slow);
    orb.addEventListener('pointerleave', resume);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      compactMQ.removeEventListener('change', layout);
      reduceMQ.removeEventListener('change', start);
      orb.removeEventListener('pointerenter', slow);
      orb.removeEventListener('pointerleave', resume);
    };
  }, []);

  const label = services.map((s) => s[lang][0]).join(', ');

  return (
    <div className="spOrb" ref={orbRef} role="img" aria-label={`Sewa Plus Nepal — ${label}`}>
      <div className="spStage" aria-hidden="true">
        <div className="spHalo" />
        <svg className="spOrbits" viewBox="0 0 660 660">
          <defs>
            <radialGradient id="spDotGlow"><stop offset="0" stopColor="#8BD46F" /><stop offset="1" stopColor="#8BD46F" stopOpacity="0" /></radialGradient>
            <radialGradient id="spDotGlowB"><stop offset="0" stopColor="#A9BCF5" /><stop offset="1" stopColor="#A9BCF5" stopOpacity="0" /></radialGradient>
          </defs>
          <circle cx="330" cy="330" r="306" className="g0" />
          <g className="spSpin slow"><circle cx="330" cy="330" r="306" className="gDots" strokeDasharray="1 15.02" /></g>
          <circle cx="330" cy="330" r="240" className="g1" />
          <circle cx="330" cy="330" r="212" className="g2" strokeDasharray="2 6" />
          <circle cx="330" cy="330" r="160" className="g3" />
          <g className="spSpin"><circle cx="570" cy="330" r="14" fill="url(#spDotGlow)" /><circle cx="570" cy="330" r="3.2" fill="#8BD46F" /></g>
          <g className="spSpin rev"><circle cx="330" cy="118" r="14" fill="url(#spDotGlowB)" /><circle cx="330" cy="118" r="2.8" fill="#7E97E6" /></g>
          <g className="spSpin rev fast"><circle cx="330" cy="490" r="10" fill="url(#spDotGlow)" /><circle cx="330" cy="490" r="2.4" fill="#8BD46F" /></g>
        </svg>
        <svg className="spOrbitsM" viewBox="0 0 400 400">
          <circle cx="200" cy="200" r="190" className="gDots" strokeDasharray="1 10" />
          <circle cx="200" cy="200" r="164" className="g1" />
          <circle cx="200" cy="200" r="140" className="g2" strokeDasharray="2 6" />
          <circle cx="200" cy="200" r="104" className="g3" />
        </svg>
        <div className="spMark" dangerouslySetInnerHTML={{ __html: BRAND_MARK }} />
        {ORDER.map((idx, i) => {
          const s = services[idx];
          return (
            <div className="spChip" key={s.en[0]} ref={(el) => { chipRefs.current[i] = el; }}>
              <i className={`fa-solid ${s.icon}`} />
              <span>{s[lang][0]}</span>
            </div>
          );
        })}
      </div>
      <p className="spOrbNote" aria-hidden="true">{caption}</p>
    </div>
  );
}
