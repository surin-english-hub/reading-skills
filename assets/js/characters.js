/* Course characters (Ploy, Fon, Tew, Detective Ploy) and a flat elephant.
   Ported from the textbook build (claude/characters-svg.js). Original artwork for this course. */
(function () {
  const SKIN = '#E9BC93', HAIR = '#2B211C', INK = '#1F2A44';
  const C = { navy: '#1F2A44', navy2: '#2C3A5C', cream: '#F7F3EA', gold: '#D99A3D', orange: '#9C4A12', green: '#2F6B55' };

  const face = (mood = 'smile') => `
  <ellipse cx="-7" cy="4" rx="2.1" ry="2.6" fill="${INK}"/>
  <ellipse cx="7" cy="4" rx="2.1" ry="2.6" fill="${INK}"/>
  <circle cx="-11.5" cy="10" r="3" fill="#E58F7B" opacity=".35"/>
  <circle cx="11.5" cy="10" r="3" fill="#E58F7B" opacity=".35"/>
  ${mood === 'talk' ? `<ellipse cx="0" cy="12" rx="3.2" ry="2.4" fill="#8A3B2A"/>`
      : mood === 'think' ? `<path d="M-3 12 h6" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`
        : `<path d="M-4.5 10.5 Q0 14.5 4.5 10.5" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`}`;

  function ploy(mood = 'smile') {
    return `<g>
    <path d="M-24 14 C-27 -8 -22 -27 0 -28 C22 -27 27 -8 24 14 Q24 19 18 19 L-18 19 Q-24 19 -24 14Z" fill="${HAIR}"/>
    <rect x="-4" y="16" width="8" height="12" fill="${SKIN}"/>
    <path d="M-30 74 Q-31 31 0 28 Q31 31 30 74Z" fill="#FFFFFF" stroke="#D6D2C8" stroke-width="1.2"/>
    <path d="M-8 29 L0 39 L8 29" fill="none" stroke="#C9C4B8" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M-7 30 L0 52 L7 30" fill="none" stroke="#9C4A12" stroke-width="2"/>
    <rect x="-6" y="50" width="12" height="15" rx="2" fill="#D99A3D"/><rect x="-3.5" y="53" width="7" height="4" rx="1" fill="#fff"/>
    <circle cx="0" cy="2" r="19" fill="${SKIN}"/>
    <path d="M-20 0 C-21 -20 -8 -26 2 -25 C16 -24 22 -14 20 -2 C15 -12 6 -15 -4 -10 C-10 -7 -15 -4 -20 0Z" fill="${HAIR}"/>
    <rect x="9" y="-16" width="10" height="4" rx="2" fill="#D99A3D" transform="rotate(-28 14 -14)"/>
    ${face(mood)}</g>`;
  }

  function fon(mood = 'smile') {
    return `<g>
    <path d="M14 -18 C34 -16 36 6 30 30 C28 38 22 40 20 34 C24 14 22 -2 12 -10Z" fill="${HAIR}"/>
    <circle cx="16" cy="-17" r="4.5" fill="#E07A3F"/>
    <rect x="-4" y="16" width="8" height="12" fill="${SKIN}"/>
    <path d="M-30 74 Q-31 31 0 28 Q31 31 30 74Z" fill="#2F6B55"/>
    <path d="M-9 29 L0 44 L9 29Z" fill="#FFFFFF"/>
    <line x1="0" y1="44" x2="0" y2="74" stroke="#24513F" stroke-width="1.5"/>
    <circle cx="-3.5" cy="52" r="1.4" fill="#F7F3EA"/><circle cx="-3.5" cy="62" r="1.4" fill="#F7F3EA"/>
    <circle cx="0" cy="2" r="19" fill="${SKIN}"/>
    <path d="M-19.5 4 C-22 -18 -8 -24 0 -24 C10 -24 22 -18 19.5 4 C17 -8 10 -13 0 -13 C-10 -13 -17 -8 -19.5 4Z" fill="${HAIR}"/>
    ${face(mood)}</g>`;
  }

  function tew(mood = 'smile') {
    return `<g>
    <rect x="-4" y="16" width="8" height="12" fill="${SKIN}"/>
    <path d="M-30 74 Q-31 31 0 28 Q31 31 30 74Z" fill="#FFFFFF" stroke="#D6D2C8" stroke-width="1.2"/>
    <path d="M-8 29 L-1 36 M8 29 L1 36" stroke="#C9C4B8" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M-3.2 33 L3.2 33 L5 39 L0 62 L-5 39Z" fill="#1F2A44"/><rect x="-3.5" y="30" width="7" height="4.5" rx="1.2" fill="#2C3A5C"/>
    <path d="M-21 33 Q-17 52 -19 74" stroke="#4A6FA5" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M21 33 Q17 52 19 74" stroke="#4A6FA5" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="-18.5" cy="5" r="4" fill="${SKIN}"/><circle cx="18.5" cy="5" r="4" fill="${SKIN}"/>
    <circle cx="0" cy="2" r="19" fill="${SKIN}"/>
    <path d="M-20 3 C-23 -19 -11 -27 0 -27 C12 -27 23 -19 20 3 C19 -5 17 -9 13 -10 C6 -12 -6 -12 -13 -10 C-17 -9 -19 -5 -20 3Z" fill="${HAIR}"/>
    <path d="M-14 -16 C-12 -30 6 -34 17 -25 C9 -26 2 -24 -3 -18 C-6 -15 -10 -14 -14 -16Z" fill="${HAIR}"/>
    ${face(mood)}
    <rect x="-13" y="-1.5" width="11.5" height="9.5" rx="3" fill="none" stroke="${INK}" stroke-width="1.6"/>
    <rect x="1.5" y="-1.5" width="11.5" height="9.5" rx="3" fill="none" stroke="${INK}" stroke-width="1.6"/>
    <path d="M-1.5 2 h3" stroke="${INK}" stroke-width="1.6"/></g>`;
  }

  function detective(mood = 'smile') {
    return `<g>${ploy(mood)}
    <path d="M-23 -9 C-24 -33 24 -33 23 -9 Q0 -15 -23 -9Z" fill="#7A5230"/>
    <path d="M-23 -9 Q0 -15 23 -9" stroke="#5C3D22" stroke-width="2.5" fill="none"/>
    <path d="M-29 -8 Q0 -1 29 -8 Q0 -12 -29 -8Z" fill="#5C3D22"/>
    <path d="M-4 -30 Q0 -36 4 -30" stroke="#5C3D22" stroke-width="2.5" fill="none"/>
    <line x1="33" y1="44" x2="44" y2="62" stroke="#5C3D22" stroke-width="5" stroke-linecap="round"/>
    <circle cx="28" cy="34" r="12" fill="#CFE3F5" fill-opacity=".75" stroke="#1F2A44" stroke-width="3.5"/>
    <path d="M22 29 Q25 26 29 27" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  }

  const place = (svg, x, bottom = 120, s = 0.82, flip = false) =>
    `<g transform="translate(${x},${bottom - 74 * s}) scale(${flip ? -s : s},${s})">${svg}</g>`;

  let n = 0;
  const avatar = (who, mood = 'smile', bg = C.cream) => {
    const id = 'av' + (++n);
    return `<svg viewBox="-40 -40 80 80" aria-hidden="true" focusable="false"><circle r="38" fill="${bg}"/><clipPath id="${id}"><circle r="38"/></clipPath><g clip-path="url(#${id})"><g transform="translate(0,-2) scale(.95)">${({ ploy, fon, tew, detective })[who](mood)}</g></g></svg>`;
  };

  // flat elephant, generic and original; origin = bottom centre, facing left
  const elephant = (x, y, s = 1, cloth = true) => `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M88 -86 Q104 -70 98 -52" stroke="#6E7484" stroke-width="5" fill="none" stroke-linecap="round"/>
  <rect x="-34" y="-48" width="24" height="48" rx="6" fill="#7C8293"/><rect x="48" y="-48" width="24" height="48" rx="6" fill="#7C8293"/>
  <ellipse cx="25" cy="-78" rx="70" ry="48" fill="#8E94A3"/>
  <rect x="-12" y="-46" width="24" height="46" rx="6" fill="#8E94A3"/><rect x="66" y="-46" width="24" height="46" rx="6" fill="#8E94A3"/>
  ${cloth ? `<path d="M-6 -122 Q25 -130 62 -120 L68 -70 Q30 -62 -10 -70Z" fill="${C.gold}"/><path d="M-10 -70 Q30 -62 68 -70" stroke="${C.orange}" stroke-width="6" fill="none"/>
  <g fill="${C.orange}">${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${-6 + i * 11.5}" cy="${-62 + (i === 0 || i === 6 ? -4 : 0)}" r="3"/>`).join('')}</g>
  <path d="M10 -112 L22 -100 L34 -112 L46 -100 L58 -112" stroke="${C.cream}" stroke-width="3" fill="none"/>` : ''}
  <circle cx="-48" cy="-96" r="38" fill="#8E94A3"/>
  <path d="M-30 -128 C2 -132 8 -86 -8 -64 C-22 -58 -34 -74 -32 -96Z" fill="#7C8293"/>
  <path d="M-80 -82 C-92 -60 -92 -34 -98 -16 C-100 -8 -110 -8 -108 -18" stroke="#8E94A3" stroke-width="17" fill="none" stroke-linecap="round"/>
  <path d="M-74 -70 Q-84 -60 -90 -62" stroke="#FFFDF7" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="-62" cy="-104" r="3.6" fill="${C.navy}"/>
  ${cloth ? `<path d="M-72 -128 L-52 -136 L-34 -128 L-52 -118Z" fill="${C.gold}" stroke="${C.orange}" stroke-width="2"/>` : ''}
</g>`;

  window.Chars = { ploy, fon, tew, detective, place, avatar, elephant, C };
})();
