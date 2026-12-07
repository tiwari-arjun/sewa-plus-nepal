'use client';

// Compact "Our Services" dropdown: seven services, each with two plain-text location links.
// Desktop: dropdown panel under the nav item. Mobile (<= 950px): expands inline inside the mobile menu.

import { useEffect, useRef, useState } from 'react';
import { getServiceMenu } from './data';

const MENU = getServiceMenu();

export default function ServicesMenu({ lang = 'en', label, overviewHref = '/#services', onNavigate }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const np = lang === 'np';

  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const hoverCapable = () =>
    typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (min-width: 951px)').matches;

  const go = () => {
    setOpen(false);
    if (onNavigate) onNavigate();
  };

  return (
    <div
      className={`navServices ${open ? 'open' : ''}`}
      ref={ref}
      onMouseEnter={() => hoverCapable() && setOpen(true)}
      onMouseLeave={() => hoverCapable() && setOpen(false)}
    >
      <button
        type="button"
        className="navFaqBtn navServicesBtn"
        aria-expanded={open}
        aria-controls="services-menu-panel"
        onClick={() => setOpen(!open)}
      >
        {label} <i className="fa-solid fa-chevron-down" aria-hidden="true" />
      </button>

      <div className="navServicesPanel" id="services-menu-panel">
        <a className="navServicesAll" href={overviewHref} onClick={go}>
          {np ? 'सबै सेवाहरू हेर्नुहोस्' : 'View all services'}
        </a>
        <ul>
          {MENU.map((s) => (
            <li key={s.id}>
              <span className="navServicesName">{np ? s.npName : s.name}</span>
              <span className="navServicesLocs">
                <a href={s.pokhara} onClick={go}>{np ? 'पोखरा' : 'Pokhara'}</a>
                <a href={s.kathmandu} onClick={go}>{np ? 'काठमाडौं' : 'Kathmandu'}</a>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
