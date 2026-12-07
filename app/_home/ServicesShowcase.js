'use client';

// Pinned services showcase: the stage sticks while the page scrolls through the seven
// services (clip-path reveal + copy crossfade). On tablets/phones, or with reduced motion,
// it becomes a horizontal swipe list. Links point to the existing service pages only.

import { useEffect, useRef, useState } from 'react';
import { SCENES } from './art';

const STEP = 0.85;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);

export default function ServicesShowcase({ services, slugs, lang, goodFor, labels }) {
  const trackRef = useRef(null);
  const slideRefs = useRef([]);
  const barRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const [isStatic, setIsStatic] = useState(false);
  const N = services.length;
  const pad = (n) => String(n).padStart(2, '0');

  useEffect(() => {
    const track = trackRef.current;
    const mq = window.matchMedia('(max-width: 900px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let stat = false;
    let ticking = false;
    let cur = -1;

    const update = () => {
      ticking = false;
      if (stat || !track) return;
      const r = track.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = clamp(-r.top / total, 0, 1);
      const f = p * (N - 1);
      slideRefs.current.forEach((s, i) => {
        if (!s) return;
        const d = i - f;
        const a = clamp(1 - (Math.abs(d) - 0.15) / 0.3, 0, 1);
        const copy = s.querySelector('.spSCopy');
        const vis = s.querySelector('.spSVis');
        const art = s.querySelector('.spSArt');
        copy.style.opacity = smooth(a);
        copy.style.transform = `translate3d(0,${clamp(d, -1, 1) * 40}px,0)`;
        const e = smooth(clamp((0.85 - d) / 0.7, 0, 1));
        vis.style.clipPath = i === 0 ? 'inset(0 0 0 0 round 28px)' : `inset(${(1 - e) * 100}% 0 0 0 round 28px)`;
        art.style.transform = `scale(${1.16 - 0.16 * e}) translate3d(0,${(1 - e) * 6}%,0)`;
        s.style.zIndex = i;
        const active = Math.abs(d) < 0.5;
        s.inert = !active;
        s.setAttribute('aria-hidden', String(!active));
      });
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      const idx = clamp(Math.round(f), 0, N - 1);
      if (idx !== cur) { cur = idx; setCurrent(idx); }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    const layout = () => {
      stat = mq.matches || reduce.matches;
      setIsStatic(stat);
      if (track) track.style.height = stat ? '' : `${(N - 1) * STEP * 100 + 100}vh`;
      if (stat) {
        slideRefs.current.forEach((s) => {
          if (!s) return;
          s.inert = false;
          s.removeAttribute('aria-hidden');
          s.style.zIndex = '';
          ['.spSCopy', '.spSVis', '.spSArt'].forEach((q) => {
            const el = s.querySelector(q);
            el.style.opacity = ''; el.style.transform = ''; el.style.clipPath = '';
          });
        });
      }
      update();
    };
    layout();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', layout);
    mq.addEventListener('change', layout);
    reduce.addEventListener('change', layout);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', layout);
      mq.removeEventListener('change', layout);
      reduce.removeEventListener('change', layout);
    };
  }, [N]);

  const goTo = (i) => {
    const track = trackRef.current;
    if (!track) return;
    const r = track.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: window.scrollY + r.top + total * (i / (N - 1)) + 2, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div className={`spSvcTrack ${isStatic ? 'isStatic' : ''}`} ref={trackRef}>
      <div className="spSvcStage">
        <div className="spWrap">
          <div className="spSlides">
            {services.map((s, i) => (
              <article
                className="spSlide"
                key={s.en[0]}
                ref={(el) => { slideRefs.current[i] = el; }}
                aria-label={`${pad(i + 1)} / ${pad(N)}: ${s[lang][0]}`}
              >
                <div className="spSCopy">
                  <div className="spSTop">
                    <span className="spSNo">{pad(i + 1)} / {pad(N)}</span>
                    <span className="spSTag">{s[lang][1]}</span>
                  </div>
                  <h3>{s[lang][0]}</h3>
                  <p className="spSDesc">{s[lang][2]}</p>
                  {goodFor && goodFor[i] && goodFor[i].length > 0 && (
                    <ul className="spGoodFor">
                      {goodFor[i].map((g) => (
                        <li key={g}><i className="fa-regular fa-circle-check" />{g}</li>
                      ))}
                    </ul>
                  )}
                  <div className="spSLinks">
                    <a className="spBtn spBtnLeaf" href={`/${slugs[i]}-pokhara`}>
                      <span>{labels.explore}</span>
                      <span className="spArr"><i className="fa-solid fa-arrow-right" /></span>
                    </a>
                    <span className="spSCity">
                      {labels.or} <a className="spTLink" href={`/${slugs[i]}-kathmandu`}>{labels.kathmandu}</a>
                    </span>
                  </div>
                </div>
                <figure className="spSVis">
                  <div className="spSArt" dangerouslySetInnerHTML={{ __html: SCENES[i] }} />
                  <figcaption className="spSCap"><i className={`fa-solid ${s.icon}`} />{s[lang][0]}</figcaption>
                </figure>
              </article>
            ))}
          </div>
          <div className="spProg">
            <span className="spCount">{pad(current + 1)} / {pad(N)}</span>
            <span className="spBar"><i ref={barRef} /></span>
            <ol>
              {services.map((s, i) => (
                <li key={s.en[0]}>
                  <button type="button" aria-current={i === current} aria-label={s[lang][0]} onClick={() => goTo(i)}>{pad(i + 1)}</button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
