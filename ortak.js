/* Üç taslağın ortak çizimleri: Termo (Uraz'ın oyunundaki çizim) ve ikonlar.
   Kullanım: <span data-termo="mutlu"></span>, <span data-ikon="lab"></span> */

const RENK = {
  yaprak: '#2FB36F', yaprakAcik: '#DDF5E7', gok: '#4FB6E8', gokAcik: '#DDF3FF', su: '#8FDBFF',
  gunes: '#FFC93C', gunesAcik: '#FFF1B8', ates: '#FF6B3D', toprak: '#C99A55', kum: '#F8E7B0',
  murekkep: '#23264A', soluk: '#565D80',
};

/* ---------- Termo ---------- */
// Oyundaki "ateş" durumları: serin (mavi, parıltılı), mutlu (yeşil), sicak (turuncu, terli)
const TERMO_DURUM = {
  serin: { govde: 'hsl(192 68% 54%)', kita: 'hsl(192 72% 39%)', agiz: ['M44 72 Q60 94 76 72 Z', '#23264A'], kas: '', ter: false, parilti: true, gozRy: 7.5 },
  mutlu: { govde: 'hsl(145 55% 48%)', kita: 'hsl(145 59% 33%)', agiz: ['M46 74 Q60 88 74 74', 'none'], kas: '', ter: false, parilti: false, gozRy: 7.5 },
  sicak: { govde: 'hsl(28 93% 57%)', kita: 'hsl(28 97% 42%)', agiz: ['M46 80 q3.5 -4 7 0 q3.5 4 7 0 q3.5 -4 7 0', 'none'], kas: 'M40 50 Q46 48 52 45 M68 45 Q74 48 80 50', ter: true, parilti: false, gozRy: 5.5 },
};
let termoNo = 0;
function termoSVG(durum = 'mutlu') {
  const d = TERMO_DURUM[durum] || TERMO_DURUM.mutlu;
  const n = ++termoNo;
  return `<svg class="termo-svg" viewBox="0 0 120 124" aria-hidden="true">
    <ellipse cx="60" cy="116" rx="34" ry="5.5" fill="rgba(35,38,74,.16)"/>
    <g class="govde">
      <clipPath id="tk${n}"><circle cx="60" cy="64" r="46"/></clipPath>
      <circle cx="60" cy="64" r="46" fill="${d.govde}"/>
      <g clip-path="url(#tk${n})" fill="${d.kita}">
        <path d="M18 44c8-12 22-14 30-8 6 5 2 13-6 15-8 2-9 9-15 12-7-3-12-11-9-19z"/><path d="M70 22c10-2 22 4 26 12 2 6-6 8-12 6-5-2-9 3-14 1-6-3-7-17 0-19z"/>
        <path d="M78 74c8-4 18-2 24 4-2 10-10 18-20 20-6-4-10-10-8-16 1-4 1-6 4-8z"/><path d="M30 88c6-2 12 2 14 8-2 6-8 8-14 6-4-4-5-10 0-14z"/>
      </g>
      <circle cx="60" cy="64" r="46" fill="none" stroke="#23264A" stroke-width="4"/>
      <ellipse cx="40" cy="38" rx="12" ry="6.5" fill="#fff" opacity=".5" transform="rotate(-28 40 38)"/>
      ${d.kas ? `<path d="${d.kas}" stroke="#23264A" stroke-width="3.5" stroke-linecap="round" fill="none"/>` : ''}
      <ellipse cx="46" cy="60" rx="5.5" ry="${d.gozRy}" fill="#23264A"/><ellipse cx="74" cy="60" rx="5.5" ry="${d.gozRy}" fill="#23264A"/>
      <circle cx="47.8" cy="57" r="2" fill="#fff"/><circle cx="75.8" cy="57" r="2" fill="#fff"/>
      <ellipse cx="35" cy="72" rx="6.5" ry="3.6" fill="#FF7E9A" opacity=".75"/><ellipse cx="85" cy="72" rx="6.5" ry="3.6" fill="#FF7E9A" opacity=".75"/>
      <path d="${d.agiz[0]}" fill="${d.agiz[1]}" stroke="#23264A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      ${d.ter ? '<path d="M95 30c5 7 6 11 2 14-5 2-8-2-6-6 1-3 2-5 4-8z" fill="#8FDBFF" stroke="#23264A" stroke-width="2.5"/>' : ''}
      ${d.parilti ? '<g fill="#FFF7B0" stroke="#23264A" stroke-width="2" stroke-linejoin="round"><path d="M12 24l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M106 90l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g>' : ''}
    </g></svg>`;
}

/* ---------- İkonlar (Termo gibi kalın lacivert çizgili) ---------- */
const IKON = {
  video: `<rect x="6" y="12" width="52" height="36" rx="8" fill="#8FDBFF"/><path d="M27 21 L42 30 L27 39 Z" fill="#FFC93C"/><path d="M22 55 h20 M32 48 v7"/>`,
  ampul: `<path d="M32 7 a17 17 0 0 1 10 30 v7 h-20 v-7 a17 17 0 0 1 10 -30z" fill="#FFE36B"/><path d="M26 50 h12 M28 56 h8"/><path d="M27 24 q5 6 10 0" fill="none"/>`,
  kumsaati: `<path d="M18 7 h28 M18 57 h28"/><path d="M21 8 h22 l-11 24 z" fill="#F8E7B0"/><path d="M21 56 h22 l-11 -24 z" fill="#F8E7B0"/><path d="M25 55 h14 l-7 -9z" fill="#C99A55" stroke="none"/>`,
  megafon: `<path d="M8 26 v12 h9 l23 12 V14 L17 26 z" fill="#FF6B3D"/><path d="M17 38 l4 14 h7 l-3 -11" fill="#FFC93C"/><path d="M47 25 q5 7 0 14 M52 19 q10 13 0 26" fill="none"/>`,
  grafik: `<rect x="15" y="38" width="9" height="16" fill="#4FB6E8"/><rect x="28" y="28" width="9" height="26" fill="#FFC93C"/><rect x="41" y="15" width="9" height="39" fill="#FF6B3D"/><path d="M9 55 h47 M9 55 V8" fill="none"/>`,
  lab: `<path d="M17 44 h30 l5 8 a4 4 0 0 1 -4 6 h-32 a4 4 0 0 1 -4 -6z" fill="#2FB36F" stroke="none"/><path d="M24 7 h16 M27 7 v17 L12 52 a4 4 0 0 0 4 6 h32 a4 4 0 0 0 4 -6 L37 24 V7" fill="none"/><circle cx="28" cy="49" r="2.5" fill="#fff" stroke="none"/><circle cx="36" cy="52" r="2" fill="#fff" stroke="none"/><path d="M20 44 h24" fill="none"/>`,
  oyun: `<path d="M15 22 h34 a10 10 0 0 1 10 9 l2 13 a7 7 0 0 1 -12 5 l-6 -7 h-22 l-6 7 a7 7 0 0 1 -12 -5 l2 -13 a10 10 0 0 1 10 -9z" fill="#4FB6E8"/><path d="M21 29 v11 M15.5 34.5 h11" fill="none"/><circle cx="43" cy="31" r="3" fill="#FFC93C"/><circle cx="49" cy="37" r="3" fill="#FF6B3D"/>`,
  hedef: `<circle cx="30" cy="34" r="22" fill="#FF6B3D"/><circle cx="30" cy="34" r="14" fill="#fff"/><circle cx="30" cy="34" r="6" fill="#FF6B3D"/><path d="M30 34 L52 12 M44 9 l9 3 3 9" fill="none"/>`,
  yaprak: `<path d="M10 54 C10 26 28 10 55 9 C55 36 40 54 10 54z" fill="#2FB36F"/><path d="M10 54 L38 26 M24 40 h10 M31 33 v-9" fill="none"/>`,
  damla: `<path d="M32 6 C22 22 15 31 15 40 a17 17 0 0 0 34 0 c0 -9 -7 -18 -17 -34z" fill="#8FDBFF"/><path d="M24 40 a8 8 0 0 0 7 8" fill="none" stroke="#fff"/>`,
  buyutec: `<circle cx="26" cy="26" r="16" fill="#DDF3FF"/><path d="M18 22 a9 9 0 0 1 8 -6" stroke="#fff"/><path d="M38 38 L55 55" stroke-width="7"/><path d="M38 38 L55 55" stroke="#FFC93C" stroke-width="3"/>`,
  harita: `<path d="M6 16 L22 10 L42 16 L58 10 L58 48 L42 54 L22 48 L6 54 Z" fill="#DDF5E7"/><path d="M22 10 V48 M42 16 V54"/><path d="M32 18 c-6 0 -10 4 -10 9 c0 7 10 16 10 16 s10 -9 10 -16 c0 -5 -4 -9 -10 -9z" fill="#E5243B"/><circle cx="32" cy="27" r="3.5" fill="#fff"/>`,
  dunya: `<circle cx="32" cy="32" r="24" fill="#4FB6E8"/><path d="M14 24 c6 -6 14 -6 16 0 c2 6 -6 8 -10 12 c-3 3 -2 9 -6 8 M38 12 c8 0 14 6 15 12 c-5 2 -9 -2 -13 2 c-4 3 -8 -2 -6 -6 z M40 40 c5 -2 10 0 11 4 c-3 6 -8 9 -13 8 c-1 -5 -1 -9 2 -12z" fill="#2FB36F"/>`,
  gunes: `<circle cx="32" cy="32" r="12" fill="#FFC93C"/><path d="M32 6 v8 M32 50 v8 M6 32 h8 M50 32 h8 M13.6 13.6 l5.6 5.6 M44.8 44.8 l5.6 5.6 M13.6 50.4 l5.6 -5.6 M44.8 19.2 l5.6 -5.6" fill="none"/>`,
  ruzgar: `<path d="M32 30 v28 M26 58 h12" fill="none"/><path d="M32 30 L30 6 q2 -2 4 0 z" fill="#fff"/><path d="M32 30 L12 42 q-1 -3 1 -4 z" fill="#fff"/><path d="M32 30 L52 42 q1 -3 -1 -4 z" fill="#fff"/><circle cx="32" cy="30" r="3.5" fill="#FFC93C"/>`,
  agac: `<path d="M32 40 v18" fill="none"/><circle cx="32" cy="26" r="18" fill="#2FB36F"/><circle cx="24" cy="22" r="4" fill="#8BE0AE" stroke="none"/>`,
  buz: `<path d="M8 50 L22 24 L30 34 L40 14 L56 50 z" fill="#DDF3FF"/><path d="M8 50 h48" fill="none"/><path d="M22 24 l3 8 5 2 M40 14 l-2 10 6 4" fill="none"/>`,
  rozet: `<path d="M22 36 L16 58 l8 -4 4 7 6 -18 M42 36 L48 58 l-8 -4 -4 7 -6 -18" fill="#FF6B3D"/><circle cx="32" cy="26" r="18" fill="#FFC93C"/><path d="M32 16 l3 7 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" fill="#fff"/>`,
  // Kavram ikonları
  ayakizi: `<path d="M42 52 a6 6 0 0 1 2 -11 a8 8 0 0 1 15 2 a5 5 0 0 1 0 9z" fill="#D5DCE4"/><path d="M24 24 c8 0 12 8 11 17 c-1 10 -4 17 -11 17 c-7 0 -10 -7 -11 -17 c-1 -9 3 -17 11 -17z" fill="#6A7094"/><circle cx="13" cy="18" r="3.2" fill="#6A7094"/><circle cx="18" cy="11.5" r="3.4" fill="#6A7094"/><circle cx="25.5" cy="8.5" r="3.8" fill="#6A7094"/><circle cx="33" cy="11" r="3.4" fill="#6A7094"/><circle cx="37.5" cy="17.5" r="3" fill="#6A7094"/>`,
  dongu: `<path d="M24 42 C24 31 31 24 42 24 C42 35 35 42 24 42z" fill="#2FB36F"/><path d="M24 42 L35 31" fill="none"/><path d="M52 27 A21 21 0 1 0 53 39" fill="none" stroke-width="4.5"/><path d="M45 25 l7 2 2 -7" fill="none" stroke-width="4"/>`,
  gol: `<path d="M12 40 V16 M18 40 V22 M51 38 V19" fill="none"/><ellipse cx="12" cy="16" rx="2.8" ry="6.5" fill="#C99A55"/><ellipse cx="18" cy="22" rx="2.8" ry="6.5" fill="#C99A55"/><ellipse cx="51" cy="19" rx="2.8" ry="6.5" fill="#C99A55"/><path d="M5 41 q27 -9 54 0 v6 q-27 12 -54 0z" fill="#4FB6E8"/><path d="M24 46 q6 -5 12 0 q-6 5 -12 0z" fill="#FF6B3D"/><path d="M36 46 l5 -3.5 v7z" fill="#FF6B3D"/><ellipse cx="46" cy="40" rx="7" ry="2.6" fill="#2FB36F"/>`,
  // Başlamadan Önce
  molekul: `<path d="M17 43 L32 25 L47 43" fill="none" stroke-width="4"/><circle cx="32" cy="24" r="11" fill="#3B3F5C"/><circle cx="16" cy="44" r="10" fill="#FF6B3D"/><circle cx="48" cy="44" r="10" fill="#FF6B3D"/><circle cx="29" cy="20" r="3" fill="#fff" stroke="none"/>`,
  // Oyun ikonları
  ari: `<ellipse cx="25" cy="19" rx="8" ry="11" fill="#DDF3FF" transform="rotate(-25 25 19)"/><ellipse cx="40" cy="18" rx="8" ry="11" fill="#DDF3FF" transform="rotate(20 40 18)"/><ellipse cx="33" cy="39" rx="20" ry="14" fill="#FFC93C"/><path d="M29 26 q-4 13 0 26 M40 26 q-4 13 0 26" fill="none" stroke-width="4.5"/><path d="M53 39 h7" fill="none"/><circle cx="19" cy="36" r="2.4" fill="#23264A" stroke="none"/><path d="M17 28 q-3 -9 -10 -9 M21 26 q1 -9 -4 -13" fill="none"/>`,
  istilaci: `<path d="M10 30 h6 M10 41 h6 M10 52 h7 M36 30 h6 M36 41 h6 M35 52 h7" fill="none"/><ellipse cx="26" cy="41" rx="12" ry="15" fill="#FF6B3D"/><path d="M26 27 v29" fill="none"/><circle cx="26" cy="23" r="6" fill="#23264A"/><path d="M50 30 l9 9" fill="none" stroke-width="6"/><circle cx="42" cy="21" r="13" fill="rgba(221,243,255,.75)"/>`,
  kup3d: `<path d="M32 7 L55 20 L32 33 L9 20Z" fill="#DDF5E7"/><path d="M9 20 V45 L32 58 V33Z" fill="#8BE0AE"/><path d="M55 20 V45 L32 58 V33Z" fill="#2FB36F"/><path d="M20 15 l3 13 M44 15 l-3 13" fill="none" stroke-width="2" opacity=".5"/>`,
  buzulDedektif: `<path d="M4 52 L17 26 L25 36 L35 16 L50 52 z" fill="#DDF3FF"/><path d="M4 52 h44" fill="none"/><path d="M17 26 l3 8 5 2 M35 16 l-2 10 6 4" fill="none"/><path d="M53 45 l8 8" fill="none" stroke-width="6"/><circle cx="45" cy="37" r="11" fill="rgba(255,241,184,.8)"/>`,
  stem: `<circle cx="32" cy="32" r="21" fill="none" stroke-width="7" stroke-dasharray="5.5 5.5" stroke-linecap="butt"/><circle cx="32" cy="32" r="17" fill="#FFC93C"/><circle cx="32" cy="32" r="6" fill="#fff"/>`,
};
function ikonSVG(ad) {
  return `<svg class="ikon-svg" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="#23264A" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${IKON[ad] || ''}</svg>`;
}

/* Sayfadaki yer tutucuları doldur */
function cizimleriDoldur() {
  document.querySelectorAll('[data-termo]').forEach((el) => (el.innerHTML = termoSVG(el.dataset.termo)));
  document.querySelectorAll('[data-ikon]').forEach((el) => (el.innerHTML = ikonSVG(el.dataset.ikon)));
}
document.addEventListener('DOMContentLoaded', cizimleriDoldur);
