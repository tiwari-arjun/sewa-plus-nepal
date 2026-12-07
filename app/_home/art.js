// Brand artwork for the homepage (static SVG strings, authored in-house; no user input).
// BRAND_MARK: refined vector presentation of the existing Sewa Plus Nepal logo.
// POKHARA: Annapurna range / Machhapuchhre skyline, coloured through CSS variables (--m-*).
// SCENES: one illustration per service, in the order of `serviceSlugs` in app/page.js.

export const BRAND_MARK = `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="bmDisc" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#EEF5EF"/></radialGradient>
      <linearGradient id="bmTower" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2A55D0"/><stop offset=".55" stop-color="#2149C1"/><stop offset=".56" stop-color="#1B3EA6"/><stop offset="1" stop-color="#1B3EA6"/></linearGradient>
      <linearGradient id="bmGreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4CC232"/><stop offset="1" stop-color="#3AAA22"/></linearGradient>
    </defs>
    <circle cx="120" cy="120" r="120" fill="url(#bmDisc)"/>
    <circle cx="120" cy="120" r="112" fill="none" stroke="#2149C1" stroke-width="3"/>
    <circle cx="120" cy="120" r="105.5" fill="none" stroke="#2149C1" stroke-opacity=".28" stroke-width="1"/>
    <!-- cleaning tools -->
    <g stroke-linecap="round">
      <path d="M100 128 72 90" stroke="#1B3EA6" stroke-width="4"/>
      <rect x="58" y="80" width="26" height="10" rx="3" transform="rotate(-54 71 85)" fill="#2149C1"/>
      <path d="M140 128 168 90" stroke="#2F7356" stroke-width="4"/>
      <rect x="156" y="80" width="26" height="10" rx="3" transform="rotate(54 169 85)" fill="#3AAA22"/>
      <path d="M158 76.5 169 92M164 72 175 87.5" stroke="#fff" stroke-width="1.4" opacity=".6"/>
    </g>
    <!-- towers -->
    <rect x="86" y="74" width="23" height="64" rx="2" fill="url(#bmGreen)"/>
    <path d="M93 80v52M100 80v52" stroke="#fff" stroke-width="2" opacity=".55"/>
    <rect x="107" y="44" width="31" height="94" rx="2.5" fill="url(#bmTower)"/>
    <g fill="#fff" opacity=".92">
      <rect x="112" y="52" width="5" height="7" rx="1"/><rect x="120" y="52" width="5" height="7" rx="1"/><rect x="128" y="52" width="5" height="7" rx="1"/>
      <rect x="112" y="64" width="5" height="7" rx="1"/><rect x="120" y="64" width="5" height="7" rx="1"/><rect x="128" y="64" width="5" height="7" rx="1"/>
      <rect x="112" y="76" width="5" height="7" rx="1"/><rect x="120" y="76" width="5" height="7" rx="1"/><rect x="128" y="76" width="5" height="7" rx="1"/>
      <rect x="112" y="88" width="5" height="7" rx="1"/><rect x="120" y="88" width="5" height="7" rx="1"/><rect x="128" y="88" width="5" height="7" rx="1"/>
    </g>
    <rect x="137" y="84" width="19" height="54" rx="2" fill="#3A63D8"/>
    <g fill="#fff" opacity=".85"><rect x="141" y="90" width="4" height="6" rx="1"/><rect x="148" y="90" width="4" height="6" rx="1"/><rect x="141" y="100" width="4" height="6" rx="1"/><rect x="148" y="100" width="4" height="6" rx="1"/></g>
    <!-- sparkles + bubbles -->
    <path d="M84 56c.6 3.4 1.6 4.4 5 5-3.4.6-4.4 1.6-5 5-.6-3.4-1.6-4.4-5-5 3.4-.6 4.4-1.6 5-5z" fill="#3AAA22"/>
    <path d="M160 52c.5 2.8 1.3 3.6 4.1 4.1-2.8.5-3.6 1.3-4.1 4.1-.5-2.8-1.3-3.6-4.1-4.1 2.8-.5 3.6-1.3 4.1-4.1z" fill="#2149C1"/>
    <path d="M122 30c.4 2.2 1 2.8 3.2 3.2-2.2.4-2.8 1-3.2 3.2-.4-2.2-1-2.8-3.2-3.2 2.2-.4 2.8-1 3.2-3.2z" fill="#3AAA22"/>
    <circle cx="98" cy="46" r="3" fill="none" stroke="#2149C1" stroke-width="1.6"/><circle cx="150" cy="40" r="2.4" fill="#2149C1"/><circle cx="170" cy="68" r="3.2" fill="none" stroke="#3AAA22" stroke-width="1.6"/>
    <!-- homes -->
    <path d="M70 146V138l50-28 50 28v8z" fill="#fff"/>
    <path d="M150 146v-6l15-9 15 9v6z" fill="#fff"/>
    <path d="M60 146 120 111 180 146" fill="none" stroke="url(#bmGreen)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M146 146 165 134 184 146" fill="none" stroke="#2F7356" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M56 146 74 135.5 92 146" fill="none" stroke="#2F7356" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <g fill="#2149C1"><rect x="113" y="125" width="6" height="6" rx="1"/><rect x="121" y="125" width="6" height="6" rx="1"/><rect x="113" y="133" width="6" height="6" rx="1"/><rect x="121" y="133" width="6" height="6" rx="1"/></g>
    <!-- base + brooms -->
    <path d="M52 151h136" stroke="#3AAA22" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M54 151 38 143.5v15z" fill="#2149C1"/><path d="M42 145.4v11.2M46 147.3v7.4" stroke="#fff" stroke-width="1" opacity=".6"/>
    <path d="M186 151 202 143.5v15z" fill="#2149C1"/><path d="M198 145.4v11.2M194 147.3v7.4" stroke="#fff" stroke-width="1" opacity=".6"/>
    <!-- wordmark -->
    <text x="120" y="178" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="800" font-size="20.5" letter-spacing="-.4" fill="#22861A">Sewa Plus Nepal</text>
    <text x="120" y="194" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="700" font-size="7.4" letter-spacing="3.2" fill="#2149C1">PVT. LTD. · POKHARA</text>
  </svg>`;

export const POKHARA = `<svg viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M0 175 L90 150 L170 165 L260 120 L330 140 L420 98 L500 128 L560 110 L640 70 L700 96 L760 52 L790 74 L812 18 L834 64 L860 84 L920 60 L990 100 L1060 84 L1140 122 L1230 96 L1320 134 L1440 112 V260 H0Z" fill="var(--m-back,#2A6158)"/>
    <path d="M760 52 L776 66 L790 74 L812 18 L826 50 L812 44 L800 70 L786 66 L772 76Z M640 70 L656 82 L672 78 L700 96 L684 92 L668 98 L652 88Z M920 60 L936 72 L950 70 L962 80 L946 82Z M420 98 L436 110 L452 108 L464 118 L446 118Z" fill="var(--m-snow,#E8F1EA)"/>
    <path d="M812 18 L834 64 L860 84 L830 92 Z" fill="var(--m-shade,#24564E)" opacity=".7"/>
    <path d="M0 210 Q120 172 250 196 T520 186 T800 200 T1080 182 T1440 196 V260 H0Z" fill="var(--m-mid,#174740)"/>
    <path d="M0 236 Q180 214 380 230 T780 226 T1160 222 T1440 228 V260 H0Z" fill="var(--m-front,#0E3833)"/>
    <g stroke="var(--m-shimmer,#62B68D)" stroke-width="2" stroke-linecap="round" opacity=".45"><path d="M300 248h60M420 252h32M690 246h80M840 251h40M1020 247h70M1180 252h36"/></g>
  </svg>`;

const star = (x, y, s, c) => `<path d="M${x} ${y - s}C${x + s * .18} ${y - s * .18} ${x + s * .18} ${y - s * .18} ${x + s} ${y}C${x + s * .18} ${y + s * .18} ${x + s * .18} ${y + s * .18} ${x} ${y + s}C${x - s * .18} ${y + s * .18} ${x - s * .18} ${y + s * .18} ${x - s} ${y}C${x - s * .18} ${y - s * .18} ${x - s * .18} ${y - s * .18} ${x} ${y - s}Z" fill="${c}"/>`;
const win = (x, y) => `<g transform="translate(${x} ${y})"><rect width="170" height="210" rx="12" fill="#E4EAFB"/><circle cx="132" cy="44" r="16" fill="#FFF6DE"/><path d="M0 156 L36 116 L58 130 L90 58 L102 76 L112 44 L128 96 L170 74 V210 H0Z" fill="#fff"/><path d="M112 44 L128 96 L104 104 L102 76Z" fill="#DCEADE"/><path d="M0 170 Q45 150 85 166 T170 162 V210 H0Z" fill="#62B68D"/><path d="M0 190 Q60 176 110 188 T170 186 V210 H0Z" fill="#2F7356"/><rect width="170" height="210" rx="12" fill="none" stroke="#fff" stroke-width="10"/><path d="M85 0V210M0 105H170" stroke="#fff" stroke-width="6"/></g><rect x="${x - 14}" y="${y + 212}" width="198" height="10" rx="5" fill="rgba(18,57,52,.18)"/>`;
const room = (wall, floor, inner) => `<svg viewBox="0 0 600 480" preserveAspectRatio="xMidYMid slice"><rect width="600" height="480" fill="${wall}"/><circle cx="470" cy="120" r="150" fill="rgba(255,255,255,.35)"/><rect y="386" width="600" height="94" fill="${floor}"/><rect y="382" width="600" height="6" fill="rgba(18,57,52,.10)"/>${win(48, 74)}${inner}</svg>`;
export const SCENES = [
  room('#DCEADE', '#C3D9C8', `
    <ellipse cx="380" cy="392" rx="120" ry="10" fill="rgba(18,57,52,.10)"/>
    <rect x="300" y="300" width="140" height="14" rx="5" fill="#1D4B45"/><path d="M314 314 304 386M426 314 436 386" stroke="#1D4B45" stroke-width="9" stroke-linecap="round"/>
    <rect x="312" y="274" width="116" height="26" rx="9" fill="#fff"/><rect x="320" y="250" width="100" height="24" rx="9" fill="#62B68D"/><rect x="328" y="228" width="84" height="22" rx="9" fill="#F3EAD7"/>
    <path d="M326 287h88M334 262h72" stroke="rgba(18,57,52,.12)" stroke-width="3" stroke-linecap="round"/>
    <path d="M268 140 244 360" stroke="#123934" stroke-width="8" stroke-linecap="round"/><path d="M222 356h44l14 32h-72z" fill="#2149C1"/><path d="M230 362v22M244 362v24M258 362v22" stroke="#1A3A9A" stroke-width="3"/>
    <path d="M474 326h76l-9 60h-58z" fill="#123934"/><ellipse cx="496" cy="290" rx="15" ry="40" transform="rotate(-24 496 290)" fill="#3AAA22"/><ellipse cx="528" cy="286" rx="15" ry="42" transform="rotate(20 528 286)" fill="#62B68D"/><ellipse cx="512" cy="270" rx="13" ry="46" fill="#2F7356"/>
    ${star(470, 210, 14, '#3AAA22')}${star(420, 160, 9, '#2149C1')}${star(560, 200, 10, '#fff')}`),
  room('#F3EAD7', '#E4D6B8', `
    <path d="M410 0v96" stroke="#123934" stroke-width="3"/><path d="M350 98h120" stroke="#123934" stroke-width="5" stroke-linecap="round"/>
    <path d="M352 98v44M410 98v62M468 98v44" stroke="#123934" stroke-width="2"/>${star(352, 154, 13, '#3AAA22')}<circle cx="410" cy="172" r="12" fill="#2149C1"/>${star(468, 154, 13, '#62B68D')}
    <ellipse cx="410" cy="394" rx="140" ry="10" fill="rgba(18,57,52,.10)"/>
    <rect x="290" y="316" width="240" height="26" rx="8" fill="#fff"/><path d="M296 318q40-22 90-6t110 0q20-6 30 6v22H296z" fill="#62B68D"/>
    <circle cx="336" cy="300" r="20" fill="#D9B68C"/><circle cx="322" cy="284" r="8" fill="#D9B68C"/><circle cx="350" cy="284" r="8" fill="#D9B68C"/><circle cx="330" cy="298" r="2.4" fill="#123934"/><circle cx="342" cy="298" r="2.4" fill="#123934"/>
    <rect x="282" y="232" width="14" height="156" rx="6" fill="#1D4B45"/><rect x="524" y="232" width="14" height="156" rx="6" fill="#1D4B45"/>
    <rect x="282" y="232" width="256" height="12" rx="6" fill="#1D4B45"/><rect x="282" y="340" width="256" height="10" rx="5" fill="#1D4B45"/>
    <path d="M312 244v96M336 244v96M360 244v96M384 244v96M408 244v96M432 244v96M456 244v96M480 244v96M504 244v96" stroke="#1D4B45" stroke-width="5"/>`),
  room('#E3F0E6', '#CBE0D0', `
    <path d="M392 0v70" stroke="#123934" stroke-width="3"/><path d="M362 70h60l14 34h-88z" fill="#2F7356"/><circle cx="392" cy="128" r="54" fill="rgba(255,246,222,.55)"/>
    <ellipse cx="400" cy="394" rx="150" ry="10" fill="rgba(18,57,52,.10)"/>
    <path d="M288 206q0-20 20-20h64q20 0 20 20v120h-104z" fill="#1D4B45"/><rect x="278" y="300" width="124" height="34" rx="12" fill="#62B68D"/>
    <path d="M326 252c-7-10-22-5-20 6 2 9 20 18 20 18s18-9 20-18c2-11-13-16-20-6z" fill="#F3EAD7"/>
    <path d="M290 334v40M390 334v40" stroke="#1D4B45" stroke-width="8"/><path d="M268 374q72 26 144 0" fill="none" stroke="#1D4B45" stroke-width="8" stroke-linecap="round"/>
    <path d="M444 300h120q-6 52-60 52t-60-52z" fill="#fff"/><path d="M444 300q4-64 66-66v66z" fill="#2149C1"/><path d="M448 302q56 18 112-2" fill="none" stroke="#62B68D" stroke-width="10" stroke-linecap="round"/>
    <path d="M476 350l64 38M532 350l-64 38" stroke="#123934" stroke-width="6" stroke-linecap="round"/>
    ${star(540, 230, 11, '#3AAA22')}`),
  room('#F3F4ED', '#E0E3D5', `
    <rect x="300" y="86" width="86" height="66" rx="6" fill="#fff" stroke="#1D4B45" stroke-width="5"/><path d="M308 144l22-24 14 10 18-30 18 44z" fill="#62B68D"/>
    <ellipse cx="400" cy="394" rx="170" ry="12" fill="rgba(18,57,52,.10)"/>
    <rect x="296" y="196" width="146" height="136" rx="34" fill="#1D4B45"/><rect x="278" y="268" width="40" height="96" rx="18" fill="#123934"/><rect x="420" y="268" width="40" height="96" rx="18" fill="#123934"/>
    <rect x="310" y="304" width="118" height="42" rx="14" fill="#62B68D"/><path d="M420 268q30 10 34 70l-30 8z" fill="#F3EAD7"/>
    <path d="M296 364v22M442 364v22" stroke="#123934" stroke-width="8" stroke-linecap="round"/>
    <path d="M470 222q12-16 26 0l-12 166" fill="none" stroke="#7A5A3E" stroke-width="7" stroke-linecap="round"/>
    <rect x="496" y="302" width="84" height="10" rx="4" fill="#123934"/><path d="M538 312v74M516 386h44" stroke="#123934" stroke-width="6" stroke-linecap="round"/>
    <path d="M512 280h30v8q0 14-15 14t-15-14z" fill="#fff"/><path d="M542 284a7 7 0 0 1 0 12" fill="none" stroke="#fff" stroke-width="4"/>
    <path d="M520 268q-6-10 0-18M532 266q-6-10 0-18" fill="none" stroke="#3AAA22" stroke-width="3" stroke-linecap="round"/>
    <circle cx="560" cy="294" r="7" fill="none" stroke="#2149C1" stroke-width="3"/><circle cx="576" cy="294" r="7" fill="none" stroke="#2149C1" stroke-width="3"/>`),
  room('#E4EAFB', '#CFD8F1', `
    <circle cx="352" cy="112" r="28" fill="#fff" stroke="#1D4B45" stroke-width="5"/><path d="M352 96v16l10 8" stroke="#123934" stroke-width="4" stroke-linecap="round" fill="none"/>
    <ellipse cx="410" cy="394" rx="180" ry="12" fill="rgba(18,57,52,.10)"/>
    <rect x="306" y="222" width="22" height="164" rx="8" fill="#123934"/><rect x="318" y="302" width="250" height="40" rx="12" fill="#fff"/>
    <rect x="330" y="282" width="78" height="28" rx="13" fill="#DCEADE"/><rect x="394" y="292" width="174" height="52" rx="14" fill="#62B68D"/><path d="M410 312h140" stroke="rgba(255,255,255,.4)" stroke-width="4" stroke-linecap="round"/>
    <path d="M330 342v44M556 342v44" stroke="#123934" stroke-width="8" stroke-linecap="round"/>
    <rect x="236" y="300" width="58" height="86" rx="8" fill="#1D4B45"/><path d="M244 330h42" stroke="rgba(255,255,255,.25)" stroke-width="3"/>
    <rect x="240" y="258" width="50" height="40" rx="9" fill="#fff"/><path d="M265 266v24M253 278h24" stroke="#3AAA22" stroke-width="6" stroke-linecap="round"/>
    <path d="M262 258v-8a4 4 0 0 1 4-4a4 4 0 0 1 4 4v8" fill="none" stroke="#1D4B45" stroke-width="4"/>`),
  `<svg viewBox="0 0 600 480" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="nightG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#142C6E"/><stop offset="1" stop-color="#2149C1"/></linearGradient><radialGradient id="lampG"><stop offset="0" stop-color="#FFF1C4" stop-opacity=".75"/><stop offset="1" stop-color="#FFF1C4" stop-opacity="0"/></radialGradient></defs>
    <rect width="600" height="480" fill="url(#nightG)"/>
    <circle cx="498" cy="86" r="30" fill="#F3EAD7"/><circle cx="512" cy="76" r="28" fill="#152E73"/>
    <g fill="#fff" opacity=".8"><circle cx="80" cy="60" r="2"/><circle cx="170" cy="40" r="1.6"/><circle cx="260" cy="76" r="2"/><circle cx="380" cy="50" r="1.6"/><circle cx="560" cy="150" r="1.6"/><circle cx="120" cy="130" r="1.4"/></g>
    <path d="M0 300 L110 220 L170 250 L270 160 L292 186 L312 128 L344 206 L430 176 L520 230 L600 204 V480 H0Z" fill="#2F4FA8"/><path d="M270 160 L282 172 L292 186 L312 128 L322 156 L310 150 L300 176Z" fill="#E4EAFB"/>
    <rect y="380" width="600" height="100" fill="#0E3833"/>
    <path d="M106 250 L216 176 L326 250Z" fill="#3AAA22"/><rect x="122" y="248" width="188" height="136" fill="#F3EAD7"/><rect x="196" y="300" width="40" height="84" rx="4" fill="#123934"/>
    <rect x="140" y="272" width="40" height="34" rx="4" fill="#FFE7A3"/><rect x="252" y="272" width="40" height="34" rx="4" fill="#FFE7A3"/>
    <circle cx="372" cy="208" r="80" fill="url(#lampG)"/><path d="M372 220v164" stroke="#123934" stroke-width="7"/><path d="M356 206h32l-6 16h-20z" fill="#123934"/><circle cx="372" cy="226" r="6" fill="#FFF1C4"/>
    <rect x="400" y="262" width="12" height="122" fill="#123934"/><rect x="562" y="262" width="12" height="122" fill="#123934"/><rect x="400" y="268" width="174" height="8" fill="#123934"/><rect x="400" y="350" width="174" height="8" fill="#123934"/>
    <path d="M428 276v74M450 276v74M472 276v74M502 276v74M524 276v74M546 276v74" stroke="#123934" stroke-width="5"/>
    <path d="M487 290l-20 8v14c0 13 9 21 20 25 11-4 20-12 20-25v-14z" fill="#8BD46F"/><path d="m478 312 6 6 12-12" fill="none" stroke="#0A2E2A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <rect y="380" width="600" height="8" fill="#174740"/></svg>`,
  `<svg viewBox="0 0 600 480" preserveAspectRatio="xMidYMid slice"><rect width="600" height="480" fill="#DCEADE"/><circle cx="470" cy="96" r="34" fill="#FFF6DE"/>
    <path d="M0 250 L90 200 L150 220 L240 140 L262 166 L286 100 L314 176 L380 150 L470 196 L600 170 V480 H0Z" fill="#fff"/><path d="M286 100 L314 176 L290 184 L276 150Z" fill="#C8DFCE"/>
    <path d="M0 292 Q140 250 300 280 T600 268 V480 H0Z" fill="#62B68D"/><path d="M0 330 Q160 304 320 324 T600 314 V480 H0Z" fill="#2F7356"/>
    <rect y="356" width="600" height="84" fill="#123934"/><path d="M20 398h60M130 398h60M240 398h60M350 398h60M460 398h60M570 398h60" stroke="#F3F4ED" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(500 300)"><rect x="-4" y="0" width="8" height="58" fill="#174740"/><circle cx="0" cy="-8" r="26" fill="#3AAA22"/><circle cx="-14" cy="6" r="18" fill="#2F7356"/></g>
    <g transform="translate(60 286)"><rect x="-4" y="0" width="8" height="70" fill="#174740"/><circle cx="0" cy="-10" r="30" fill="#2F7356"/><circle cx="16" cy="4" r="20" fill="#3AAA22"/></g>
    <ellipse cx="300" cy="384" rx="160" ry="10" fill="rgba(0,0,0,.25)"/>
    <path d="M160 360q0-26 26-30l44-6q34-44 84-44h58q38 0 64 40l30 8q28 8 28 34v14H160z" fill="#2149C1"/>
    <path d="M248 322q26-32 64-32h24v34z" fill="#E4EAFB"/><path d="M350 290h20q26 0 44 34h-64z" fill="#E4EAFB"/><path d="M346 290v34" stroke="#2149C1" stroke-width="6"/>
    <rect x="440" y="344" width="22" height="10" rx="4" fill="#FFE7A3"/><path d="M190 354h40" stroke="rgba(255,255,255,.35)" stroke-width="4" stroke-linecap="round"/>
    <circle cx="224" cy="376" r="26" fill="#0A2E2A"/><circle cx="224" cy="376" r="10" fill="#DCEADE"/><circle cx="404" cy="376" r="26" fill="#0A2E2A"/><circle cx="404" cy="376" r="10" fill="#DCEADE"/></svg>`
];

