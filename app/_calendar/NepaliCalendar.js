'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import '../calendar.css';
import { MIN_YEAR, MAX_YEAR } from './bsData';
import {
  adToBs, bsToAd, bsToday, monthLength, weekdayOf,
  toNepaliDigits, NP_MONTHS, NP_WEEKDAYS,
} from './bsDate';
import { HOLIDAYS } from './holidays';

const TEXT = {
  en: { title: 'Nepali Calendar', close: 'Close calendar', prev: 'Previous month', next: 'Next month', today: 'Today', region: 'Holidays for', hill: 'Hills', terai: 'Terai', holidays: 'Holidays this month', none: 'No public holidays listed this month.', saturday: 'Every Saturday is a holiday.' },
  np: { title: 'नेपाली पात्रो', close: 'पात्रो बन्द गर्नुहोस्', prev: 'अघिल्लो महिना', next: 'अर्को महिना', today: 'आज', region: 'बिदा क्षेत्र', hill: 'पहाड', terai: 'तराई', holidays: 'यस महिनाका बिदा', none: 'यस महिना सार्वजनिक बिदा सूचीमा छैन।', saturday: 'प्रत्येक शनिबार बिदा हुन्छ।' },
};

const AD_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function clampToRange(y, m) {
  if (y < MIN_YEAR) return { y: MIN_YEAR, m: 1 };
  if (y > MAX_YEAR) return { y: MAX_YEAR, m: 12 };
  return { y, m };
}

export default function NepaliCalendar({ open, onClose, lang = 'en', initial = null }) {
  const t = TEXT[lang === 'np' ? 'np' : 'en'];
  const [view, setView] = useState(initial);
  const [today, setToday] = useState(null);
  const [region, setRegion] = useState('hill');
  const touch = useRef(null);

  // Opening the calendar always starts on the current Nepali month.
  useEffect(() => {
    if (!open) {
      setView(null);
      return;
    }
    const td = bsToday();
    setToday(td);
    if (td) setView({ y: td.year, m: td.month });
    else setView({ y: MAX_YEAR, m: 12 });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const holidayMap = useMemo(() => {
    const map = {};
    for (const h of HOLIDAYS) {
      const ok = h.regions === 'all' || (Array.isArray(h.regions) && h.regions.includes(region));
      if (ok) (map[h.bs] = map[h.bs] || []).push(h);
    }
    return map;
  }, [region]);

  if (!open || !view) return null;

  const { y, m } = view;
  const len = monthLength(y, m);
  const lead = weekdayOf(y, m, 1);
  const pad2 = (n) => String(n).padStart(2, '0');

  const canPrev = !(y === MIN_YEAR && m === 1);
  const canNext = !(y === MAX_YEAR && m === 12);
  const go = (delta) => {
    let ny = y;
    let nm = m + delta;
    if (nm < 1) { nm = 12; ny -= 1; }
    if (nm > 12) { nm = 1; ny += 1; }
    if (ny < MIN_YEAR || ny > MAX_YEAR) return;
    setView(clampToRange(ny, nm));
  };

  const first = bsToAd(y, m, 1);
  const last = bsToAd(y, m, len);
  const adRange = first.year === last.year
    ? `${AD_MONTHS[first.month - 1]} ${first.day} – ${AD_MONTHS[last.month - 1]} ${last.day}, ${first.year}`
    : `${AD_MONTHS[first.month - 1]} ${first.day}, ${first.year} – ${AD_MONTHS[last.month - 1]} ${last.day}, ${last.year}`;

  const cells = [];
  for (let i = 0; i < lead; i++) cells.push(<div className="bsCalDay empty" key={`e${i}`} aria-hidden="true" />);
  const monthHolidays = [];
  for (let d = 1; d <= len; d++) {
    const key = `${y}-${pad2(m)}-${pad2(d)}`;
    const wd = (lead + d - 1) % 7;
    const hols = holidayMap[key];
    // Saturday and public holiday share ONE style (applied once).
    const off = wd === 6 || !!hols;
    if (hols) monthHolidays.push({ d, hols });
    const isToday = today && today.year === y && today.month === m && today.day === d;
    cells.push(
      <div
        key={d}
        className={`bsCalDay${off ? ' off' : ''}${isToday ? ' today' : ''}`}
        aria-current={isToday ? 'date' : undefined}
        aria-label={`${toNepaliDigits(d)} ${NP_MONTHS[m - 1]}${hols ? ', ' + hols.map((h) => (lang === 'np' ? h.nameNp : h.name)).join(', ') : ''}${wd === 6 ? ', ' + NP_WEEKDAYS[6] : ''}`}
      >
        <span className="bsCalNum">{toNepaliDigits(d)}</span>
      </div>
    );
  }

  const onTouchStart = (e) => {
    const p = e.touches[0];
    touch.current = { x: p.clientX, y: p.clientY };
  };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const p = e.changedTouches[0];
    const dx = p.clientX - touch.current.x;
    const dy = p.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0 && canNext) go(1); // swipe left -> next month
      if (dx > 0 && canPrev) go(-1); // swipe right -> previous month
    }
  };

  return (
    <div className="bsCalOverlay" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="bsCalPanel" role="dialog" aria-modal="true" aria-label={t.title}>
        <div className="bsCalTop">
          <b>{t.title}</b>
          <button type="button" className="bsCalClose" onClick={onClose} aria-label={t.close}>
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div className="bsCalNav">
          <button type="button" onClick={() => go(-1)} disabled={!canPrev} aria-label={t.prev}>
            <i className="fa-solid fa-chevron-left" />
          </button>
          <div className="bsCalTitle">
            <strong>{NP_MONTHS[m - 1]} {toNepaliDigits(y)}</strong>
            <small>{adRange}</small>
          </div>
          <button type="button" onClick={() => go(1)} disabled={!canNext} aria-label={t.next}>
            <i className="fa-solid fa-chevron-right" />
          </button>
        </div>

        <div className="bsCalRegion">
          <span>{t.region}</span>
          <button type="button" className={region === 'hill' ? 'active' : ''} onClick={() => setRegion('hill')}>{t.hill}</button>
          <button type="button" className={region === 'terai' ? 'active' : ''} onClick={() => setRegion('terai')}>{t.terai}</button>
          {today && (today.year !== y || today.month !== m) && (
            <button type="button" className="bsCalToday" onClick={() => setView({ y: today.year, m: today.month })}>{t.today}</button>
          )}
        </div>

        <div className="bsCalWeek" aria-hidden="true">
          {NP_WEEKDAYS.map((w, i) => (
            <div key={w} className={i === 6 ? 'off' : ''}>{w}</div>
          ))}
        </div>

        <div className="bsCalGrid" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {cells}
        </div>

        <div className="bsCalHolidays">
          <b>{t.holidays}</b>
          {monthHolidays.length ? (
            <ul>
              {monthHolidays.map(({ d, hols }) => (
                <li key={d}>
                  <span>{toNepaliDigits(d)} {NP_MONTHS[m - 1]}</span>
                  {hols.map((h) => (lang === 'np' ? h.nameNp : h.name)).join(', ')}
                </li>
              ))}
            </ul>
          ) : (
            <p>{t.none}</p>
          )}
          <p className="bsCalNote">{t.saturday}</p>
        </div>
      </div>
    </div>
  );
}
