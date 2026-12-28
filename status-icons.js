// Inline SVG lets card hover styles animate individual shapes. Each gradient needs a unique ID.
const cardIcons={
 otravlenie:gradient=>`<svg class="art" aria-hidden="true" focusable="false" width="96" height="96" viewBox="0 0 96 96" fill="none">
  <defs>
    <linearGradient id="${gradient}" x1="0%" y1="0%" x2="28%" y2="100%">
      <stop stop-color="#b575f5"/><stop offset="1" stop-color="#7342b9"/>
    </linearGradient>
  </defs>
  <g class="vial" stroke="#e1bbff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  <g transform="rotate(21 48 49)">
    <path fill="#bf8ab9" d="M40 18 38 8Q48 5 58 8L56 18Z"/>
    <path fill="#402467" d="M39 22v12a26 26 0 1 0 18 0V22Z"/>
    <rect x="34" y="15" width="28" height="8" rx="3" fill="#7645ac"/>
    <path d="M41 23h14" stroke="#fce4ff"/>
    <path d="M44 28v6" stroke-width="2"/>
    <path fill="url(#${gradient})" stroke="none" d="M26 55c13 3 30-13 43-5a22 22 0 1 1-43 5"/>
    <path d="M26 55c13 3 30-13 43-5" stroke-width="2"/>
    <path d="M30 48q2-5 7-8" stroke="#f5e0ff"/>
    <g class="bubbles" fill="#fbe3ff" stroke="none">
      <circle cx="43" cy="63" r="3.2"/><circle cx="55" cy="56" r="2.2"/><circle cx="54" cy="69" r="1.6"/>
    </g>
  </g>
  <circle class="rising" cx="53" cy="41" r="2.5" stroke-width="2"/>
  </g>
  <g fill="#e1bbff">
    <path transform="translate(22 26) scale(0.7)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
    <path transform="translate(76 62) scale(0.5)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
    <path transform="translate(13 41) scale(0.2)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
  </g>
</svg>`,
 kashel:gradient=>`<svg class="art" aria-hidden="true" focusable="false" width="96" height="96" viewBox="0 0 96 96" fill="none">
  <defs>
    <linearGradient id="${gradient}" x1="0%" y1="0%" x2="28%" y2="100%">
      <stop stop-color="#86c6fd"/><stop offset="1" stop-color="#4f84c9"/>
    </linearGradient>
  </defs>
  <g class="cat-nod" stroke="#b8e0ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  <path fill="url(#${gradient})" fill-opacity=".42" d="M14 73q11-9 9-22l-9 5 6-16q-2-14-6-26 14 4 23 14l11 2q8 3 10 12l9 4q-2 9-13 12l5 6q-3 5-14 5l-3 11"/>
  <path fill="#a3d4ff" stroke="none" d="M21 23q8 3 12 10l-8 5Z"/>
  <path d="M37 44q5 4 11-1M31 53l11 1m-10 7 10-3" stroke-width="2.6"/>
  <path d="m60 48 4-1-2 4Z" fill="#d9f4ff" stroke-width="2"/>
  <g class="breath"><path d="M65 59h11c11 0 12-15 3-15-5 0-7 4-5 7M67 66h7c9 0 10 11 3 11q-4 0-4-4" stroke="url(#${gradient})" stroke-width="3.6"/></g>
  <path d="M28 76q4-1 7-6" stroke="#89bcf9" stroke-width="2.4"/>
  </g>
  <g fill="#b8e0ff">
    <path transform="translate(65 22) scale(0.6)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
    <path transform="translate(79 31) scale(0.3)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
    <path transform="translate(50 14) scale(0.2)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
  </g>
</svg>`,
 utoplenie:gradient=>`<svg class="art" aria-hidden="true" focusable="false" width="96" height="96" viewBox="0 0 96 96" fill="none">
  <defs>
    <linearGradient id="${gradient}" x1="0%" y1="0%" x2="28%" y2="100%">
      <stop stop-color="#54d9ed"/><stop offset="1" stop-color="#157baf"/>
    </linearGradient>
  </defs>
  <g class="crest" stroke="#8ce8f4" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  <path fill="url(#${gradient})" d="M9 67c10-1 16-6 21-19 7-21 20-30 36-26 10 2 17 10 18 21-6-5-12-6-17-2-12 10-2 27 16 26-14 15-53 18-74 0Z"/>
  <path fill="#b8f8f8" stroke="none" d="M22 65c6-5 9-16 14-25 10-21 37-22 46-1-9-6-14-5-20 2 0-4-2-6-6-5q-4 2-4 8-5-3-9 3-9 16-21 18"/>
  <path d="M33 70q13-4 18-16-3 15 14 18" stroke="#124d78" stroke-width="3.3"/>
  <path d="M48 74q6 1 10 0" stroke-width="2"/>
  <path class="spray" fill="#64ddf2" d="M19 48c-7-3-7-9-6-13 6 2 10 6 6 13Zm56 7q-2-5 7-7 0 8-7 7Z" stroke-width="2.1"/>
  </g>
  <g fill="#8ce8f4">
    <path transform="translate(32 22) scale(0.6)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
    <path transform="translate(45 12) scale(0.27)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
    <path transform="translate(13 59) scale(0.2)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
  </g>
</svg>`,
 perelomi:gradient=>`<svg class="art" aria-hidden="true" focusable="false" width="96" height="96" viewBox="0 0 96 96" fill="none">
  <defs>
    <linearGradient id="${gradient}" x1="0%" y1="0%" x2="28%" y2="100%">
      <stop stop-color="#efbb78"/><stop offset="1" stop-color="#bd7644"/>
    </linearGradient>
  </defs>
  <g stroke="#ffdda6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  <g transform="rotate(42 48 48)">
    <g class="bone-top"><path fill="url(#${gradient})" fill-opacity=".56" d="M39 41V28c-9 0-13-10-7-16 4-4 12-4 16 2 4-6 12-6 16-2 6 6 2 16-7 16v14l-5-4-4 6-4-8Z"/><path d="M36 19q0-5 5-5" stroke-width="2.5"/></g>
    <g class="bone-bottom"><path fill="url(#${gradient})" fill-opacity=".56" d="M39 53v15c-9 0-13 10-7 16 4 4 12 4 16-2 4 6 12 6 16 2 6-6 2-16-7-16V54l-5-4-5 6-4-8Z"/><path d="M44 62v8M60 77q0 5-5 5" stroke-width="2.5"/></g>
  </g>
  <path class="impact" d="m28 31 5 5m-13 5 9 2m33 19 6 5m-1-13 8 2" stroke="#f4b378" stroke-width="2.8"/>
  </g>
  <g fill="#ffdda6">
    <path transform="translate(21 19) scale(0.6)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
    <path transform="translate(76 74) scale(0.5)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
    <path transform="translate(63 82) scale(0.2)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
  </g>
</svg>`,
 krovotechenie:gradient=>`<svg class="art" aria-hidden="true" focusable="false" width="96" height="96" viewBox="0 0 96 96" fill="none">
  <defs>
    <linearGradient id="${gradient}" x1="0%" y1="0%" x2="28%" y2="100%">
      <stop stop-color="#ff7a84"/><stop offset="1" stop-color="#cf3654"/>
    </linearGradient>
  </defs>
  <g stroke="#ffadb1" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  <g class="scratches" fill="url(#${gradient})" stroke-width="2.2">
    <path d="M10 62C17 41 33 24 55 14 35 31 27 43 10 62Z"/>
    <path d="M22 78C27 56 50 28 78 15 57 33 42 54 22 78Z"/>
    <path d="M42 81C47 62 66 42 86 33 70 48 57 62 42 81Z"/>
  </g>
  <g class="blood-drop"><path d="M73 55c-3 8-11 14-11 21a11 11 0 0 0 22 0c0-7-8-13-11-21Z" fill="url(#${gradient})"/>
  <path d="M67 75q0 5 5 6" stroke="#ffdad8" stroke-width="2.4"/></g>
  </g>
  <g fill="#ffadb1">
    <path transform="translate(18 24) scale(0.6)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
    <path transform="translate(32 14) scale(0.25)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
    <path transform="translate(12 76) scale(0.25)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
  </g>
</svg>`,
 blohi:gradient=>`<svg class="art" aria-hidden="true" focusable="false" width="96" height="96" viewBox="0 0 96 96" fill="none">
  <defs>
    <linearGradient id="${gradient}" x1="0%" y1="0%" x2="28%" y2="100%">
      <stop stop-color="#b3d775"/><stop offset="1" stop-color="#628949"/>
    </linearGradient>
  </defs>
  <g class="tick" stroke="#d6e9a6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  <g transform="rotate(21 48 48)">
    <g class="legs" stroke-width="3.3">
      <path d="M38 36 26 29 25 16M32 44 19 40 13 28M30 54 16 57 10 68M33 62 22 70 23 81"/>
      <path d="M58 36 70 29 71 16M64 44 77 40 83 28M66 54 80 57 86 68M63 62 74 70 73 81"/>
      <path d="M45 25 43 16m8 9 2-9"/>
    </g>
    <path d="M38 34q0-12 10-12t10 12" fill="#405d39"/>
    <path d="M48 31c-15 0-21 15-21 28 0 27 42 27 42 0 0-13-6-28-21-28Z" fill="url(#${gradient})" fill-opacity=".74"/>
    <path d="M32 41q16 19 32 0-5-10-16-10T32 41Z" fill="#344e31" stroke-width="2.6"/>
    <path d="M34 54q-2 9 4 15" stroke-width="2.6"/>
    <path d="M48 54q1 7 6 8-5 1-6 8-1-7-6-8 5-1 6-8Z" fill="#e0f4af" stroke="none"/>
  </g>
  </g>
  <g fill="#d6e9a6">
    <path transform="translate(16 29) scale(0.5)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
    <path transform="translate(76 75) scale(0.6)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
    <path transform="translate(83 61) scale(0.2)" d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12Z"/>
  </g>
</svg>`,
};
