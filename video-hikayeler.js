/* =====================================================================
   ETKİLEŞİMLİ VİDEOLAR · hikâyeler ve sahneler
   ---------------------------------------------------------------------
   - Konular Uraz'ın (28 Aralık 2026): Hava durumu ile iklim arasındaki fark,
     Sera gazı, Denizler yükseldiğinde, Elektrikli araçlar.
   - Kararlar, metinler, sahne çizimleri ve kod: Claude Code (Uraz kararları
     Claude'dan istedi; raporda beyan edilecek). Sayılar kaynaklı, kaynaklar
     her videonun sonunda ve Kaynaklar sayfasında.
   - Adım türleri:
       { s: 'sahne', p: {...}, y: 'altyazı' }            sahne + altyazı
       { soru: '...', k: 'anahtar', sec: [{ y, d, dogru }] }  karar noktası
       { ... , ko: (S) => bool }                          yalnızca koşul doğruysa
     y bir fonksiyon da olabilir: (S) => '...' (S = seçimler)
   ===================================================================== */
(() => {
  /* ---------- Ortak çizim parçaları ---------- */
  const F = "font-family:'Baloo 2',Nunito,sans-serif";
  const termo = (durum, x, y, s) => termoSVG(durum).replace('<svg class="termo-svg" viewBox="0 0 120 124"', `<svg x="${x}" y="${y}" width="${s}" height="${(s * 124) / 120}" viewBox="0 0 120 124"`);
  const etiket = (x, y, yazi, o = {}) => {
    const w = o.w || yazi.length * (o.boy || 20) * 0.52 + 28;
    return `<g transform="translate(${x} ${y})"><rect x="0" y="-${(o.boy || 20) * 0.95}" width="${w}" height="${(o.boy || 20) * 1.7}" rx="${(o.boy || 20) * 0.85}" fill="${o.zemin || '#fff'}" stroke="#23264A" stroke-width="3"/><text x="${w / 2}" y="${(o.boy || 20) * 0.38}" text-anchor="middle" style="${F};font-weight:800;font-size:${o.boy || 20}px" fill="#23264A">${yazi}</text></g>`;
  };
  const rnd = (n) => { let x = Math.sin(n * 99.13) * 43758.5453; return x - Math.floor(x); };
  const bulut = (x, y, s = 1, renk = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})"><g class="v-bulut" fill="${renk}"><circle cx="0" cy="0" r="26"/><circle cx="30" cy="-12" r="32"/><circle cx="64" cy="0" r="24"/><rect x="-4" y="0" width="70" height="22" rx="11"/></g></g>`;
  const ev = (x, y, renk = '#FF9F68', cati = '#C0392B', kar = false) => `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="110" height="90" fill="${renk}" stroke="#23264A" stroke-width="4"/><path d="M-10 4 L55 -46 L120 4Z" fill="${cati}" stroke="#23264A" stroke-width="4" stroke-linejoin="round"/>${kar ? '<path d="M-10 4 L55 -46 L120 4 L104 4 Q88 -6 72 4 Q55 -8 38 4 Q22 -6 6 4Z" fill="#fff" stroke="#23264A" stroke-width="3" stroke-linejoin="round"/>' : ''}<rect x="16" y="22" width="28" height="26" fill="#FFE066" stroke="#23264A" stroke-width="3"/><rect x="66" y="40" width="28" height="50" fill="#8A5A34" stroke="#23264A" stroke-width="3"/></g>`;
  const termometre = (x, y, oran, yazi) => {
    const h = 200, d = Math.max(0.05, Math.min(1, oran)) * (h - 30);
    const renk = oran > 0.66 ? '#FF6B3D' : oran > 0.4 ? '#FFB23C' : '#4FB6E8';
    return `<g transform="translate(${x} ${y})"><rect x="-16" y="0" width="32" height="${h}" rx="16" fill="#fff" stroke="#23264A" stroke-width="4"/><rect class="v-civa" x="-8" y="${h - 8 - d}" width="16" height="${d}" rx="8" fill="${renk}"/><circle cx="0" cy="${h + 14}" r="24" fill="${renk}" stroke="#23264A" stroke-width="4"/>${yazi ? `<text x="0" y="${h + 64}" text-anchor="middle" style="${F};font-weight:800;font-size:22px" fill="#23264A">${yazi}</text>` : ''}</g>`;
  };
  const insan = (renk = '#4F7CFF') => `<g><circle cx="0" cy="-58" r="13" fill="#F2C29B" stroke="#23264A" stroke-width="3"/><rect x="-12" y="-44" width="24" height="34" rx="8" fill="${renk}" stroke="#23264A" stroke-width="3"/><path d="M-6 -10 L-10 14 M6 -10 L10 14" stroke="#23264A" stroke-width="6" stroke-linecap="round"/></g>`;
  const araba = (renk, egzoz) => `<g><path d="M-70 0 L-70 -28 Q-66 -40 -50 -40 L-34 -40 L-18 -62 L36 -62 L56 -40 L66 -38 Q74 -36 74 -24 L74 0Z" fill="${renk}" stroke="#23264A" stroke-width="4" stroke-linejoin="round"/><path d="M-12 -56 L32 -56 L46 -40 L-24 -40Z" fill="#CDEEFF" stroke="#23264A" stroke-width="3"/><circle cx="-40" cy="2" r="15" fill="#23264A"/><circle cx="44" cy="2" r="15" fill="#23264A"/><circle cx="-40" cy="2" r="6" fill="#ccc"/><circle cx="44" cy="2" r="6" fill="#ccc"/>${egzoz ? '<g class="v-duman"><circle cx="-86" cy="-8" r="9" fill="#8A8FA8" opacity=".7"/><circle cx="-104" cy="-16" r="12" fill="#8A8FA8" opacity=".5"/><circle cx="-126" cy="-26" r="15" fill="#8A8FA8" opacity=".3"/></g>' : ''}</g>`;
  const bisiklet = () => `<g><circle cx="-30" cy="0" r="20" fill="none" stroke="#23264A" stroke-width="5"/><circle cx="30" cy="0" r="20" fill="none" stroke="#23264A" stroke-width="5"/><path d="M-30 0 L-6 -30 L22 -30 L30 0 M-6 -30 L0 0 L22 -30 M-10 -38 L2 -38" stroke="#1E8A52" stroke-width="5" fill="none" stroke-linecap="round"/><g transform="translate(-2 -36)">${insan('#FF6B3D')}</g></g>`;

  /* ================= 1) HAVA DURUMU MU, İKLİM Mİ? ================= */
  const TY = { ilk: 1940, d: [-0.82,-0.94,-0.81,-0.6,-0.66,-1.54,-0.72,0.24,-1.59,-1.63,-0.44,0.28,0.62,-0.92,0.35,0.96,-1.35,0.11,0.03,-1,0.42,-0.32,0.93,0.45,-0.52,-0.13,1.67,-0.76,0.15,0.19,0.73,0.08,-0.73,-0.38,-0.21,-0.24,-0.84,-0.1,0.14,0.54,-0.14,0.47,-0.8,-0.66,-0.27,-0.28,0.19,-0.41,-0.37,0.2,0,-0.13,-1.6,-0.69,0.77,0.12,0.49,-0.45,1.09,1.34,0.36,1.54,0.52,0.5,0.35,0.57,0.64,0.85,0.7,0.8,2.45,-0.12,0.9,0.83,1.74,1.19,1.32,1.13,2.54,1.73,1.88,1.71,1.36,2.01,2.38,1.98] };
  const S_hava = {
    karli: () => {
      let kar = '';
      for (let i = 0; i < 55; i++) kar += `<circle class="v-kar" cx="${(rnd(i) * 980).toFixed(0)}" cy="-20" r="${(3 + rnd(i + 7) * 5).toFixed(1)}" fill="#fff" style="animation-duration:${(5 + rnd(i + 3) * 5).toFixed(1)}s;animation-delay:-${(rnd(i + 9) * 10).toFixed(1)}s"/>`;
      return `<defs><linearGradient id="vg-kar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FB0C8"/><stop offset="1" stop-color="#E4EAF2"/></linearGradient></defs>
        <rect width="960" height="540" fill="url(#vg-kar)"/>${bulut(80, 70, 1.4, '#D5DCE6')}${bulut(560, 50, 1.7, '#D5DCE6')}
        ${ev(90, 300, '#FFB98A', '#9E4A3A', true)}${ev(260, 320, '#B9D7FF', '#4A5D9E', true)}
        <rect x="0" y="410" width="960" height="130" fill="#fff"/><path d="M0 410 Q240 395 480 412 T960 405" fill="none" stroke="#C9D3E2" stroke-width="4"/>
        <g transform="translate(480 330)"><path d="M0 80 L0 -10" stroke="#6E4626" stroke-width="12"/><path d="M-50 20 L0 -70 L50 20Z M-40 -10 L0 -90 L40 -10Z" fill="#2E8B57" stroke="#23264A" stroke-width="4" stroke-linejoin="round"/><path d="M-42 18 L0 -50 L42 18Z" fill="#fff" opacity=".85"/></g>
        ${termo('serin', 640, 250, 170)}<path d="M672 400 Q728 418 786 398 L782 416 Q728 434 676 418Z" fill="#E5243B" stroke="#23264A" stroke-width="3"/>
        ${etiket(40, 490, '❄ Ankara · bugün', { boy: 22 })}${kar}`;
    },
    kopek: () => `<rect width="960" height="540" fill="#CDEEFF"/>${bulut(430, 150, 0.9)}${bulut(640, 60, 1.2)}
      <path d="M0 540 L0 470 L960 230 L960 540Z" fill="#8BE0AE" stroke="#23264A" stroke-width="4"/>
      <path d="M40 470 L920 250" stroke="#fff" stroke-width="10" stroke-dasharray="2 22" stroke-linecap="round"/>
      <g class="v-yuruyus"><g transform="translate(0 -6)">${insan('#4F7CFF')}</g><g class="v-kopek"><g transform="translate(50 0)"><ellipse cx="0" cy="-12" rx="20" ry="11" fill="#C98B4F" stroke="#23264A" stroke-width="3"/><circle cx="20" cy="-24" r="10" fill="#C98B4F" stroke="#23264A" stroke-width="3"/><path d="M-18 -14 L-30 -24" stroke="#23264A" stroke-width="4" stroke-linecap="round"/><path d="M-10 -2 L-12 8 M10 -2 L12 8" stroke="#23264A" stroke-width="4" stroke-linecap="round"/></g></g><path d="M8 -40 Q30 -30 46 -16" fill="none" stroke="#E5243B" stroke-width="2.5"/></g>
      ${etiket(30, 52, '🐕 Hava durumu: bir oraya, bir buraya', { boy: 21 })}${etiket(30, 104, '🚶 İklim: yavaş ama hep aynı yöne', { boy: 21 })}`,
    grafik: () => {
      const x0 = 90, w = 820 / TY.d.length, y0 = 300, k = 70;
      let c = '';
      TY.d.forEach((v, i) => {
        const r = v >= 0 ? `rgb(${230},${Math.round(150 - v * 45)},${Math.round(120 - v * 40)})` : `rgb(${Math.round(120 + v * 40)},${Math.round(170 + v * 25)},230)`;
        const h = Math.abs(v) * k;
        c += `<rect class="v-cubuk" style="animation-delay:${(i * 0.025).toFixed(2)}s" x="${(x0 + i * w).toFixed(1)}" y="${(v >= 0 ? y0 - h : y0).toFixed(1)}" width="${(w - 1.5).toFixed(1)}" height="${h.toFixed(1)}" fill="${r}"/>`;
      });
      return `<rect width="960" height="540" fill="#F4F6FA"/>
        <text x="480" y="50" text-anchor="middle" style="${F};font-weight:800;font-size:26px" fill="#23264A">Türkiye'nin her yılki ortalama sıcaklığı</text>
        <text x="480" y="80" text-anchor="middle" style="font-weight:700;font-size:17px" fill="#565D80">1951–1980 ortalamasından fark (°C) · mavi: daha serin, kırmızı: daha sıcak</text>
        <line x1="${x0}" y1="${y0}" x2="${x0 + 820}" y2="${y0}" stroke="#23264A" stroke-width="2"/>${c}
        <text x="${x0}" y="${y0 + 150}" style="font-weight:800;font-size:18px" fill="#23264A">1940</text><text x="${x0 + 820}" y="${y0 + 150}" text-anchor="end" style="font-weight:800;font-size:18px" fill="#23264A">2025</text>
        <text x="${x0 - 10}" y="${y0 - 2 * k + 6}" text-anchor="end" style="font-weight:700;font-size:15px" fill="#565D80">+2</text><text x="${x0 - 10}" y="${y0 + 6}" text-anchor="end" style="font-weight:700;font-size:15px" fill="#565D80">0</text><text x="${x0 - 10}" y="${y0 + k + 6}" text-anchor="end" style="font-weight:700;font-size:15px" fill="#565D80">–1</text>
        <text x="480" y="520" text-anchor="middle" style="font-weight:700;font-size:14px" fill="#565D80">Veri: ERA5 (Copernicus), bu sitenin Zaman Makinesi sayfasından</text>`;
    },
    bavul: () => `<rect width="960" height="540" fill="#FFF1D6"/><rect x="0" y="420" width="960" height="120" fill="#E8C59A"/>
      <g transform="translate(110 70)"><rect width="200" height="220" rx="14" fill="#fff" stroke="#23264A" stroke-width="4"/><rect width="200" height="56" rx="14" fill="#E5243B" stroke="#23264A" stroke-width="4"/><text x="100" y="40" text-anchor="middle" style="${F};font-weight:800;font-size:30px" fill="#fff">TEMMUZ</text><text x="100" y="160" text-anchor="middle" style="${F};font-weight:800;font-size:88px" fill="#23264A">15</text><text x="100" y="205" text-anchor="middle" style="font-weight:800;font-size:18px" fill="#565D80">Antalya tatili ☀</text></g>
      <g transform="translate(420 250)"><rect x="0" y="0" width="300" height="190" rx="22" fill="#2E86DE" stroke="#23264A" stroke-width="5"/><rect x="110" y="-34" width="80" height="40" rx="14" fill="none" stroke="#23264A" stroke-width="8"/><path d="M0 60 H300 M0 130 H300" stroke="#23264A" stroke-width="3" opacity=".4"/><text x="150" y="112" text-anchor="middle" style="${F};font-weight:800;font-size:64px" fill="#fff">?</text></g>
      ${termo('mutlu', 760, 230, 150)}`,
    antalya: () => `<rect width="960" height="540" fill="#7FD3FF"/><g transform="translate(820 100)"><circle r="105" fill="#FFF3B0" opacity=".7"/><circle r="70" fill="#FFC93C" stroke="#23264A" stroke-width="4"/></g>
      <path d="M0 330 Q240 310 480 330 T960 325 V540 H0Z" fill="#2E86DE"/><path d="M0 420 Q300 395 560 410 T960 400 V540 H0Z" fill="#FFE2A8" stroke="#23264A" stroke-width="3"/>
      <g transform="translate(250 330)"><path d="M0 90 L0 -40" stroke="#23264A" stroke-width="6"/><path d="M-90 -30 Q0 -110 90 -30Z" fill="#FF6B3D" stroke="#23264A" stroke-width="4"/><path d="M-30 -30 Q0 -100 30 -30" fill="#fff" stroke="#23264A" stroke-width="3"/></g>
      ${termo('sicak', 380, 300, 140)}${termometre(620, 150, 0.85, '34 °C')}
      <g transform="translate(40 40)"><rect width="430" height="170" rx="18" fill="#fff" stroke="#23264A" stroke-width="4"/><text x="20" y="38" style="${F};font-weight:800;font-size:24px" fill="#23264A">Antalya, Temmuz iklimi</text><text x="20" y="70" style="font-weight:700;font-size:16px" fill="#565D80">1930–2025 ölçümlerinin ortalaması (MGM)</text><text x="20" y="104" style="font-weight:800;font-size:20px" fill="#23264A">🌡 Ortalama: 28,6 °C</text><text x="20" y="132" style="font-weight:800;font-size:20px" fill="#23264A">☀ Gündüz ortalama en yüksek: 34,2 °C</text><text x="20" y="160" style="font-weight:800;font-size:20px" fill="#23264A">🌧 Yağışlı gün: ayda yarım gün</text></g>`,
    tahmin: () => `<rect width="960" height="540" fill="#9FD8F5"/><path d="M0 360 Q240 340 480 360 T960 355 V540 H0Z" fill="#1F6FB2"/><path d="M0 365 q40 -30 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" fill="none" stroke="#fff" stroke-width="5" class="v-dalga"/>
      <g transform="translate(330 50)"><rect width="300" height="440" rx="36" fill="#23264A"/><rect x="16" y="40" width="268" height="360" rx="18" fill="#fff"/><text x="150" y="88" text-anchor="middle" style="${F};font-weight:800;font-size:24px" fill="#23264A">Bugün · Antalya</text><text x="150" y="170" text-anchor="middle" style="font-size:70px">🌬️</text><text x="150" y="232" text-anchor="middle" style="${F};font-weight:800;font-size:22px" fill="#E5243B">⚠ Kuvvetli rüzgâr</text><text x="150" y="264" text-anchor="middle" style="${F};font-weight:800;font-size:22px" fill="#E5243B">ve yüksek dalga</text><text x="150" y="320" text-anchor="middle" style="font-weight:700;font-size:16px" fill="#565D80">Kıyıda dikkatli olun</text><text x="150" y="350" text-anchor="middle" style="font-weight:700;font-size:13px" fill="#9AA0B8">(örnek hava tahmini)</text></g>
      ${termo('serin', 700, 300, 140)}`,
  };
  const HAVA = {
    id: 'hava', ad: 'Hava durumu mu, iklim mi?', kisa: 'Bugün kar yağdı diye Dünya ısınmıyor mu?', renk: '#DDF3FF', ikon: 'gunes', sahneler: S_hava,
    adimlar: [
      { s: 'karli', y: "Brr! Bugün Ankara'da kar yağıyor." },
      { s: 'karli', y: "Haberlerde hep \"Dünya ısınıyor\" diyorlar. Ama bak, her yer bembeyaz!" },
      { soru: 'Bugün kar yağdıysa, Dünya ısınmıyor mu?', k: 'k1', sec: [{ y: 'Evet, demek ki Dünya ısınmıyor', d: 'a' }, { y: 'Bir günün havasına bakarak karar veremeyiz', d: 'b', dogru: true }] },
      { s: 'karli', ko: (S) => S.k1 === 'a', y: 'Hımm, acele etme! Tek bir gün buna karar vermeye yetmez.' },
      { s: 'karli', ko: (S) => S.k1 === 'b', y: 'Çok doğru! Bir günün havası, bize Dünya hakkında pek bir şey söylemez.' },
      { s: 'kopek', y: 'Hava durumu, dışarının bugün ve birkaç gün içinde nasıl olduğudur: kar, yağmur, rüzgâr ya da güneş.' },
      { s: 'kopek', y: 'İklim ise bir yerin havasının uzun yıllar boyunca, genellikle 30 yıl boyunca ortalamasıdır.' },
      { s: 'kopek', y: 'Bak: Köpek bir oraya bir buraya koşuyor; o hava durumu. Sahibi ise yavaş yavaş hep yukarı yürüyor; o da iklim.' },
      { s: 'grafik', y: "Bu çubukların her biri, Türkiye'nin bir yılının ortalama sıcaklığı. Mavi serin, kırmızı sıcak yıllar." },
      { s: 'grafik', y: 'Bazı yıllar serin geçse de çubuklar zamanla kızarıyor. Tek bir karlı gün bu gidişi değiştirmez.' },
      { s: 'bavul', y: "Şimdi başka bir soru. Temmuz'da Antalya'ya tatile gideceksin ve bavulunu şimdiden hazırlıyorsun." },
      { soru: 'Bavula ne koyacağına karar vermek için neye bakarsın?', k: 'k2', sec: [{ y: 'Yarının hava tahminine', d: 'a' }, { y: "Antalya'nın Temmuz iklimine", d: 'b', dogru: true }] },
      { s: 'bavul', ko: (S) => S.k2 === 'a', y: "Yarının tahmini Temmuz'u anlatmaz. Hava tahminleri o kadar ileriyi bilemez." },
      { s: 'bavul', ko: (S) => S.k2 === 'b', y: 'Süper! Aylar sonrası için iklime bakarız.' },
      { s: 'antalya', y: "Antalya'da Temmuz ayının ortalaması 28,6 °C. Gündüzleri ortalama 34 °C'yi buluyor ve neredeyse hiç yağmur yağmıyor." },
      { s: 'antalya', y: 'Yani bavula şapka, güneş kremi ve ince kıyafetler! Kalın mont gerekmez.' },
      { s: 'tahmin', y: 'Tatildesin. Sabah uyandın ve plaja gitmek istiyorsun.' },
      { soru: 'Bugün plaja gidip gitmeyeceğine karar vermek için neye bakarsın?', k: 'k3', sec: [{ y: 'Bugünün hava tahminine', d: 'a', dogru: true }, { y: "Antalya'nın Temmuz iklimine", d: 'b' }] },
      { s: 'tahmin', ko: (S) => S.k3 === 'a', y: 'Evet! Bugün için hava tahminine bakılır. Bak, kuvvetli rüzgâr ve yüksek dalga uyarısı var. Plaj yerine müzeye gidelim!' },
      { s: 'tahmin', ko: (S) => S.k3 === 'b', y: "İklim \"Temmuz genelde güneşli\" der ama bugünü söylemez. Bugünün tahmininde rüzgâr ve dalga uyarısı var. Plaj yerine müzeye!" },
    ],
    ogrendik: [
      'Hava durumu bugünü ve önümüzdeki birkaç günü anlatır. İklim, bir yerin havasının uzun yılların (genellikle 30 yıl) ortalamasıdır.',
      "Tek bir soğuk gün ya da karlı bir kış, Dünya'nın ısındığını yalanlamaz. Uzun yıllara bakmak gerekir.",
      'Aylar sonrası için iklime, bugünün planı için hava tahminine bakarız.',
    ],
    kaynaklar: [
      ['NASA Climate Kids. (t.y.). What is the difference between weather and climate?', 'https://climatekids.nasa.gov/weather-climate/'],
      ['Meteoroloji Genel Müdürlüğü. (2026). Resmî istatistikler: Antalya (1930–2025).', 'https://www.mgm.gov.tr/veridegerlendirme/il-ve-ilceler-istatistik.aspx?k=A&m=ANTALYA'],
      ['Hersbach, H. ve diğ. (2020). The ERA5 global reanalysis. Quarterly Journal of the Royal Meteorological Society, 146(730), 1999–2049. (Türkiye yıllık sıcaklıkları, bu sitenin Zaman Makinesi verisi)', 'https://doi.org/10.1002/qj.3803'],
    ],
  };

  /* ---------- Karşılaştırma sahnesi: "Diğerini seçseydin ne olurdu?" ----------
     satirlar: [{ d, ikon, ad, sonuc, deger, ton: 'iyi' | 'orta' | 'kotu' }]; p.sec = çocuğun seçimi */
  const sar = (yazi, n) => { const out = []; let sat = ''; yazi.split(' ').forEach((k) => { if ((sat + ' ' + k).trim().length > n) { out.push(sat); sat = k; } else sat = (sat + ' ' + k).trim(); }); if (sat) out.push(sat); return out; };
  const karsilastir = (soru, satirlar) => Object.assign((p) => {
    const n = satirlar.length, ara = 14, ust = 112, h = (414 - ara * (n - 1)) / n;
    const TON = { iyi: '#C9F0D6', orta: '#FFF1B8', kotu: '#FFE1D6' };
    const kartlar = satirlar.map((r, k) => {
      const y = ust + k * (h + ara), sen = p.sec === r.d, satir = sar(r.sonuc, 52), ortaY = y + h / 2;
      return `<g><rect x="40" y="${y}" width="880" height="${h}" rx="18" fill="${sen ? '#FFF8D6' : '#fff'}" stroke="${sen ? '#E5A400' : '#23264A'}" stroke-width="${sen ? 6 : 3}"/>
        <text x="92" y="${ortaY + 16}" text-anchor="middle" style="font-size:44px">${r.ikon}</text>
        <text x="144" y="${y + 36}" style="${F};font-weight:800;font-size:22px" fill="#23264A">${r.ad}</text>
        ${satir.map((t, j) => `<text x="144" y="${y + 64 + j * 23}" style="font-weight:700;font-size:17.5px" fill="#3A3F63">${t}</text>`).join('')}
        ${sen ? `<rect x="724" y="${y + 10}" width="180" height="26" rx="13" fill="#FFC93C" stroke="#23264A" stroke-width="2"/><text x="814" y="${y + 28}" text-anchor="middle" style="font-weight:800;font-size:14px" fill="#23264A">👉 SENİN SEÇİMİN</text>` : ''}
        <rect x="724" y="${ortaY - (sen ? 6 : 22)}" width="180" height="46" rx="12" fill="${TON[r.ton]}" stroke="#23264A" stroke-width="3"/><text x="814" y="${ortaY + (sen ? 24 : 8)}" text-anchor="middle" style="${F};font-weight:800;font-size:${r.deger.length > 12 ? 18 : 23}px" fill="#23264A">${r.deger}</text></g>`;
    }).join('');
    return `<rect width="960" height="540" fill="#F4F6FA"/><text x="480" y="52" text-anchor="middle" style="${F};font-weight:800;font-size:30px" fill="#23264A">${n > 2 ? 'Diğerlerini' : 'Diğerini'} seçseydin ne olurdu?</text>
      <text x="480" y="84" text-anchor="middle" style="font-weight:700;font-size:18px" fill="#565D80">${soru}</text>${kartlar}`;
  }, { kars: { soru, satirlar } });   // .kars: dar ekranlarda oynatıcı bunu yazı olarak gösterir

  /* ================= 2) SERA GAZI ================= */
  const S_sera = {
    dunya: (p) => {
      const kal = p.kal ?? 1, yildiz = Array.from({ length: 40 }, (_, i) => `<circle cx="${(rnd(i + 20) * 960).toFixed(0)}" cy="${(rnd(i + 50) * 540).toFixed(0)}" r="${(1 + rnd(i) * 2).toFixed(1)}" fill="#fff" opacity=".7"/>`).join('');
      const geri = Math.round(kal * 2);
      let isik = '';
      for (let i = 0; i < 5; i++) isik += `<circle class="v-isik" r="8" fill="#FFE066" stroke="#23264A" stroke-width="2" style="animation-delay:-${(i * 0.8).toFixed(1)}s"/>`;
      let isi = '';
      for (let i = 0; i < 5; i++) isi += `<circle class="${i < geri ? 'v-isi-geri' : 'v-isi'}" r="8" fill="#FF6B3D" stroke="#23264A" stroke-width="2" style="animation-delay:-${(i * 0.8).toFixed(1)}s;--a:${-20 + i * 22}deg"/>`;
      const durum = p.termo || (kal >= 2.5 ? 'sicak' : kal <= 0.5 ? 'serin' : 'mutlu');
      return `<rect width="960" height="540" fill="#1B1F45"/>${yildiz}
        <g transform="translate(110 90)"><path d="M0 -92 V-74 M0 74 V92 M-92 0 H-74 M74 0 H92 M-65 -65 L-52 -52 M52 52 L65 65 M-65 65 L-52 52 M52 -52 L65 -65" stroke="#FFE066" stroke-width="6" stroke-linecap="round"/><circle r="62" fill="#FFC93C" stroke="#23264A" stroke-width="4"/></g><text x="60" y="200" style="${F};font-weight:800;font-size:20px" fill="#FFE066">Güneş</text>
        <g transform="translate(520 300)"><circle r="${150 + kal * 12}" fill="rgba(255,140,60,${0.08 + kal * 0.1})" stroke="rgba(255,180,120,.8)" stroke-width="${2 + kal * 5}" stroke-dasharray="${kal > 0 ? '0' : '6 8'}"/>
          <g class="v-isik-yol">${isik}</g><g>${isi}</g></g>
        ${termo(durum, 440, 216, 160)}
        <text x="940" y="118" text-anchor="end" style="${F};font-weight:800;font-size:20px" fill="#FFB98A">Sera gazları (CO₂ ve diğerleri)</text>
        ${p.yazi ? etiket(330, 510, p.yazi, { boy: 22, zemin: '#FFF1B8' }) : ''}
        ${termometre(880, 140, 0.25 + kal * 0.22, '')}`;
    },
    evim: (p) => {
      const kombi = p.sec === 'a', pompa = p.sec === 'b';
      return `<rect width="960" height="540" fill="#CFE3F7"/>${bulut(90, 70, 1)}${bulut(700, 60, 1.1)}<rect x="0" y="430" width="960" height="110" fill="#fff"/>
        <g transform="translate(300 200)"><rect x="0" y="0" width="360" height="230" fill="#FFB98A" stroke="#23264A" stroke-width="5"/>${pompa ? '<rect x="-14" y="-8" width="388" height="246" fill="none" stroke="#FFD34D" stroke-width="14" stroke-dasharray="10 6"/>' : ''}
          <path d="M-20 4 L180 -110 L380 4Z" fill="#9E4A3A" stroke="#23264A" stroke-width="5" stroke-linejoin="round"/><rect x="250" y="-90" width="34" height="70" fill="#8A5A34" stroke="#23264A" stroke-width="4"/>
          ${kombi ? '<g class="v-duman"><circle cx="267" cy="-108" r="14" fill="#8A8FA8" opacity=".7"/><circle cx="286" cy="-130" r="18" fill="#8A8FA8" opacity=".5"/><circle cx="305" cy="-155" r="22" fill="#8A8FA8" opacity=".3"/></g><text x="336" y="-128" style="font-weight:800;font-size:20px" fill="#23264A">CO₂</text>' : ''}
          <rect x="40" y="60" width="100" height="80" fill="${kombi || pompa ? '#FFE066' : '#CDEEFF'}" stroke="#23264A" stroke-width="4"/>${kombi ? '<path d="M140 60 L170 40 L170 120 L140 140Z" fill="#CDEEFF" stroke="#23264A" stroke-width="3"/><g class="v-kacak"><path d="M180 70 q10 -8 20 0 t20 0" stroke="#FF6B3D" stroke-width="4" fill="none"/><path d="M180 100 q10 -8 20 0 t20 0" stroke="#FF6B3D" stroke-width="4" fill="none"/></g>' : ''}
          <rect x="220" y="130" width="70" height="100" fill="#8A5A34" stroke="#23264A" stroke-width="4"/></g>
        ${pompa ? `<g transform="translate(690 340)"><rect width="110" height="90" rx="8" fill="#EEF0F6" stroke="#23264A" stroke-width="4"/><circle cx="55" cy="45" r="32" fill="#fff" stroke="#23264A" stroke-width="3"/><g class="v-pervane" style="transform-origin:55px 45px"><path d="M55 45 L55 17 M55 45 L79 59 M55 45 L31 59" stroke="#23264A" stroke-width="6" stroke-linecap="round"/></g><text x="55" y="120" text-anchor="middle" style="font-weight:800;font-size:17px" fill="#23264A">Isı pompası</text></g>` : ''}
        ${termo(kombi || pompa ? 'mutlu' : 'serin', 90, 300, 140)}
        ${pompa ? etiket(320, 500, 'Yalıtım: ısı içeride kalır', { boy: 20, zemin: '#FFF1B8' }) : kombi ? etiket(320, 500, 'Aralık pencereden ısı kaçıyor', { boy: 20, zemin: '#FFE1D6' }) : etiket(330, 500, 'Kış geldi, ev soğuk!', { boy: 22 })}`;
    },
    pompa: (p) => {
      if (p.mod === 'dolap') return `<rect width="960" height="540" fill="#F4F6FA"/><rect x="0" y="440" width="960" height="100" fill="#E3E7EF"/>
        <g transform="translate(360 110)"><rect width="200" height="330" rx="14" fill="#fff" stroke="#23264A" stroke-width="5"/><path d="M0 110 H200" stroke="#23264A" stroke-width="4"/><rect x="168" y="40" width="10" height="44" rx="5" fill="#A5ABBF"/><rect x="168" y="140" width="10" height="70" rx="5" fill="#A5ABBF"/>
          <rect x="22" y="130" width="140" height="180" rx="8" fill="#DDF3FF" stroke="#4FB6E8" stroke-width="3"/><text x="92" y="200" text-anchor="middle" style="${F};font-weight:800;font-size:26px" fill="#1F6FB2">İçi soğuk</text><text x="92" y="236" text-anchor="middle" style="${F};font-weight:800;font-size:24px" fill="#1F6FB2">4 °C</text></g>
        <g fill="#FF6B3D" stroke="#23264A" stroke-width="2"><circle class="v-isi" cx="600" cy="200" r="9"/><circle cx="640" cy="250" r="9"/><circle cx="610" cy="300" r="9"/></g>
        <path d="M570 250 H700" stroke="#FF6B3D" stroke-width="6" stroke-linecap="round"/><path d="M686 236 L706 250 L686 264" fill="none" stroke="#FF6B3D" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        ${etiket(600, 340, 'Isıyı dışarı atar', { boy: 20, zemin: '#FFE1D6' })}${termo('mutlu', 110, 250, 150)}${etiket(300, 60, 'Buzdolabı nasıl soğutur?', { boy: 24 })}`;
      return `<rect width="960" height="540" fill="#CFE3F7"/>${bulut(60, 70, 0.9)}<rect x="0" y="430" width="960" height="110" fill="#fff"/>
        ${[[60, 160], [150, 250], [250, 140], [90, 330], [300, 300], [200, 400]].map(([x, y]) => `<text x="${x}" y="${y}" style="font-size:22px" fill="#fff">❄</text>`).join('')}
        ${etiket(40, 60 + 30, 'Dışarısı: 5 °C', { boy: 20, zemin: '#DDF3FF' })}
        <g transform="translate(560 170)"><rect width="360" height="260" fill="#FFE1A8" stroke="#23264A" stroke-width="5"/><path d="M-16 4 L180 -90 L376 4Z" fill="#9E4A3A" stroke="#23264A" stroke-width="5" stroke-linejoin="round"/>
          <g transform="translate(200 170)"><rect width="120" height="60" rx="6" fill="#fff" stroke="#23264A" stroke-width="3"/><path d="M20 6 V54 M40 6 V54 M60 6 V54 M80 6 V54 M100 6 V54" stroke="#FF9F68" stroke-width="6"/></g>
          <text x="180" y="44" text-anchor="middle" style="${F};font-weight:800;font-size:22px" fill="#23264A">İçerisi: 21 °C</text></g>
        ${termo('mutlu', 600, 250, 120)}
        <path d="M150 380 Q260 330 380 375" fill="none" stroke="#FF6B3D" stroke-width="6" stroke-dasharray="4 12" stroke-linecap="round"/><path d="M368 362 L386 377 L366 388" fill="none" stroke="#FF6B3D" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        ${etiket(130, 300, 'Havadaki ısı toplanır', { boy: 18, zemin: '#FFE1D6' })}
        <g transform="translate(392 330)"><rect width="110" height="90" rx="8" fill="#EEF0F6" stroke="#23264A" stroke-width="4"/><circle cx="55" cy="45" r="32" fill="#fff" stroke="#23264A" stroke-width="3"/><g class="v-pervane" style="transform-origin:55px 45px"><path d="M55 45 L55 17 M55 45 L79 59 M55 45 L31 59" stroke="#23264A" stroke-width="6" stroke-linecap="round"/></g><text x="55" y="118" text-anchor="middle" style="font-weight:800;font-size:17px" fill="#23264A">Isı pompası</text></g>
        <path d="M502 370 H760 V400" fill="none" stroke="#FF6B3D" stroke-width="8"/>
        ${p.elektrik ? `<path d="M447 330 V300 H520" fill="none" stroke="#23264A" stroke-width="4"/><rect x="520" y="284" width="30" height="32" rx="5" fill="#23264A"/><text x="535" y="307" text-anchor="middle" style="font-size:18px">⚡</text>${etiket(300, 500, 'Elektrikle çalışır · yakıt yakmaz · bacası yok', { boy: 20, zemin: '#FFF1B8' })}` : etiket(360, 500, 'Isıyı dışarıdan içeri taşır', { boy: 20, zemin: '#FFF1B8' })}`;
    },
    kars2: karsilastir('Evi nasıl ısıtalım?', [
      { d: 'a', ikon: '🔥', ad: 'Doğal gaz kombisi, pencereler aralık', sonuc: 'Gaz yandıkça bacadan CO₂ çıkar. Aralık pencereden ısı kaçar, kombi daha çok çalışır.', deger: 'Daha çok CO₂', ton: 'kotu' },
      { d: 'b', ikon: '♨️', ad: 'Isı pompası ve iyi yalıtım', sonuc: 'Yakıt yakmaz. Doğal gaz kazanına göre en az %20 daha az sera gazı; yalıtım ısıyı içeride tutar.', deger: 'En az %20 az', ton: 'iyi' },
    ]),
    kars3: karsilastir('Okula nasıl gidelim? (gidiş-dönüş 4 km)', [
      { d: 'a', ikon: '🚗', ad: 'Arabayla', sonuc: 'Benzinli araba, içinde tek kişiyle her kilometrede yaklaşık 170 g sera gazı salar.', deger: '≈ 680 g', ton: 'kotu' },
      { d: 'b', ikon: '🚲', ad: 'Yürüyerek ya da bisikletle', sonuc: 'Hiç yakıt yakmaz. Üstelik sağlığına da iyi gelir.', deger: '0 g', ton: 'iyi' },
    ]),
    yol: (p) => {
      const sec = p.sec;
      return `<rect width="960" height="540" fill="#CDEEFF"/>${bulut(380, 70, 1)}<rect x="0" y="380" width="960" height="160" fill="#8BE0AE"/><rect x="0" y="400" width="960" height="70" fill="#5B6178"/><path d="M0 435 H960" stroke="#fff" stroke-width="5" stroke-dasharray="30 24"/>
        ${ev(40, 290, '#FFB98A', '#9E4A3A')}
        <g transform="translate(780 230)"><rect width="150" height="150" fill="#FFE1A8" stroke="#23264A" stroke-width="4"/><path d="M-10 0 L75 -50 L160 0Z" fill="#E5243B" stroke="#23264A" stroke-width="4" stroke-linejoin="round"/><text x="75" y="60" text-anchor="middle" style="${F};font-weight:800;font-size:28px" fill="#23264A">OKUL</text><rect x="55" y="90" width="40" height="60" fill="#8A5A34" stroke="#23264A" stroke-width="3"/></g>
        ${etiket(390, 520, '2 km', { boy: 22 })}
        ${sec === 'a' ? `<g class="v-gidis"><g transform="translate(0 425)">${araba('#E5243B', true)}</g></g>` : sec === 'b' ? `<g class="v-gidis yavas"><g transform="translate(0 418)">${bisiklet()}</g></g>` : termo('mutlu', 180, 300, 100)}
        ${p.yazi ? etiket(330, 60, p.yazi, { boy: 22, zemin: '#FFF1B8' }) : ''}`;
    },
  };
  const iyiSayisi = (S) => (S.k2 === 'b' ? 1 : 0) + (S.k3 === 'b' ? 1 : 0);
  const SERA = {
    id: 'sera', ad: "Sera gazı: Dünya'nın battaniyesi", kisa: 'Battaniye kalınlaşırsa ne olur? Evini ve yolunu sen seç.', renk: '#FFE1D6', ikon: 'molekul', sahneler: S_sera,
    adimlar: [
      { s: 'dunya', p: { kal: 1 }, y: "Güneş'in ışığı Dünya'yı ısıtır." },
      { s: 'dunya', p: { kal: 1 }, y: 'Isınan Dünya da bu ısının bir kısmını uzaya geri gönderir.' },
      { s: 'dunya', p: { kal: 1 }, y: "Ama havadaki bazı gazlar, mesela karbondioksit (CO₂), bu ısının bir kısmını tutar. Bunlara sera gazı diyoruz. Dünya'nın battaniyesi gibi!" },
      { soru: 'Bu battaniye hiç olmasaydı ne olurdu?', k: 'k1', sec: [{ y: 'Dünya buz gibi olurdu', d: 'a', dogru: true }, { y: 'Hiçbir şey değişmezdi', d: 'b' }] },
      { s: 'dunya', p: { kal: 0, termo: 'serin', yazi: 'Battaniyesiz Dünya: yaklaşık –19 °C' }, y: (S) => `${S.k1 === 'a' ? 'Evet!' : 'Aslında çok şey değişirdi!'} Sera etkisi olmasaydı Dünya'nın ortalama sıcaklığı yaklaşık –19 °C olurdu. Bugün ise yaklaşık 15 °C. Battaniye yaşam için gerekli.` },
      { s: 'dunya', p: { kal: 2.6, yazi: 'Battaniye kalınlaşıyor' }, y: 'Sorun şu: Kömür, petrol ve doğal gaz yaktıkça battaniye kalınlaşıyor ve Dünya ısınıyor.' },
      { s: 'dunya', p: { kal: 2.6, yazi: 'CO₂: 1959 → bugün' }, y: () => { const c = window.VERILER && window.VERILER.co2; return c ? `1959'da havada ${c.degerler[0].toLocaleString('tr-TR', { maximumFractionDigits: 0 })} ppm CO₂ vardı; ${c.son_ay} ölçümünde ${c.son.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} ppm. Daha kalın battaniye, daha çok tutulan ısı demek.` : "1959'da havada yaklaşık 316 ppm CO₂ vardı; bugün 420 ppm'in üzerinde. Daha kalın battaniye, daha çok tutulan ısı demek."; } },
      { s: 'evim', p: {}, y: 'Evlerimiz de bu battaniyeye bir şeyler ekliyor. Kış geldi ve ev ısınmalı.' },
      { s: 'pompa', p: { mod: 'dolap' }, y: 'Önce bir şey öğrenelim: Isı pompası nedir? Buzdolabını düşün. Buzdolabı içindeki ısıyı alıp dışarı atar; bu yüzden içi soğuk kalır.' },
      { s: 'pompa', p: { mod: 'pompa' }, y: 'Isı pompası da ısıyı bir yerden alıp başka yere taşır: Dışarıdaki havadan ısıyı toplar ve evin içine verir. Soğuk havada bile biraz ısı vardır.' },
      { s: 'pompa', p: { mod: 'pompa', elektrik: true }, y: 'Bu taşıma işini elektrikle yapar, hiçbir yakıt yakmaz. Bu yüzden bacası da yoktur.' },
      { soru: 'Evi nasıl ısıtalım?', k: 'k2', sec: [{ y: 'Doğal gaz kombisiyle, pencereler aralık', d: 'a' }, { y: 'Isı pompasıyla, evi de iyice yalıtarak', d: 'b', dogru: true }] },
      { s: 'evim', p: (S) => ({ sec: S.k2 }), ko: (S) => S.k2 === 'a', y: 'Doğal gaz yanınca bacadan CO₂ çıkar. Aralık pencereden de ısı kaçar; kombi daha çok çalışır.' },
      { s: 'evim', p: (S) => ({ sec: S.k2 }), ko: (S) => S.k2 === 'b', y: 'Güzel seçim! Isı pompası, elektriği tamamen temiz olmasa bile doğal gaz kazanına göre en az %20 daha az sera gazı yayar. Yalıtım da ısının kaçmasını önler.' },
      { s: 'kars2', p: (S) => ({ sec: S.k2 }), y: 'Diğer seçeneği seçseydin ne olurdu? İşte ikisi yan yana.' },
      { s: 'yol', p: {}, y: 'Sabah oldu, okula gitme zamanı. Okul 2 km uzakta.' },
      { soru: 'Okula nasıl gidelim?', k: 'k3', sec: [{ y: 'Arabayla', d: 'a' }, { y: 'Yürüyerek ya da bisikletle', d: 'b', dogru: true }] },
      { s: 'yol', p: (S) => ({ sec: S.k3, yazi: S.k3 === 'a' ? 'Gidiş-dönüş ≈ 680 g sera gazı' : 'Gidiş-dönüş: 0 g sera gazı' }), ko: (S) => S.k3 === 'a', y: 'Benzinli bir araba, içinde tek kişiyle her kilometrede yaklaşık 170 g sera gazı salar. Gidiş-dönüş 4 km, yaklaşık 680 g eder.' },
      { s: 'yol', p: (S) => ({ sec: S.k3, yazi: 'Gidiş-dönüş: 0 g sera gazı' }), ko: (S) => S.k3 === 'b', y: 'Yürümek ve bisiklet hiç yakıt yakmaz: 0 g! Üstelik sağlığına da iyi gelir.' },
      { s: 'kars3', p: (S) => ({ sec: S.k3 }), y: 'Diğer seçeneği seçseydin ne olurdu? İşte ikisi yan yana.' },
      { s: 'dunya', p: (S) => ({ kal: [2.8, 2.2, 1.6][iyiSayisi(S)] }), y: 'Senin seçimlerin battaniyeye ne yaptı, bakalım.' },
      { s: 'dunya', p: (S) => ({ kal: [2.8, 2.2, 1.6][iyiSayisi(S)] }), y: (S) => [
        'Bu sefer battaniye kalınlaştı. Yeniden izleyip başka seçimler yapmayı dene!',
        'Fena değil! Bir seçiminle battaniyeye daha az gaz ekledin.',
        'Harika! İki seçiminle de battaniyeye daha az gaz ekledin.',
      ][iyiSayisi(S)] + ' Tek bir ev Dünya\'yı değiştirmez; ama milyonlarca ev aynı seçimi yaparsa fark büyür.' },
    ],
    ogrendik: [
      "Sera gazları Dünya'nın battaniyesidir. Hiç olmasaydı Dünya yaklaşık –19 °C olurdu.",
      'Kömür, petrol ve doğal gaz yaktıkça battaniye kalınlaşır ve Dünya ısınır.',
      'Isı pompası, buzdolabı gibi ısıyı bir yerden alıp başka yere taşır; yakıt yakmaz.',
      'Evi ısıtma ve yolculuk seçimlerimiz battaniyeye ne kadar gaz eklediğimizi değiştirir.',
    ],
    kaynaklar: [
      ['NASA Ulusal Uzay Bilimi Veri Merkezi (NSSDCA). (t.y.). Earth fact sheet.', 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html'],
      ['NOAA Küresel İzleme Laboratuvarı ve Scripps Oşinografi Enstitüsü. (2026). Trends in atmospheric carbon dioxide: Mauna Loa Observatory.', 'https://gml.noaa.gov/ccgg/trends/'],
      ['Uluslararası Enerji Ajansı (IEA). (2022). The future of heat pumps.', 'https://www.iea.org/reports/the-future-of-heat-pumps'],
      ['Penn State Extension. (2025). Heat pump basics.', 'https://extension.psu.edu/heat-pump-basics'],
      ['Our World in Data. (2023). Carbon footprint of travel per kilometer.', 'https://ourworldindata.org/travel-carbon-footprint'],
    ],
  };

  /* ================= 3) DENİZLER YÜKSELDİĞİNDE ================= */
  // Kesit çizimi: kıyı çizgisi (380,352) → (620,300) → (960,230). Deniz 1 cm = 0,9 piksel (görülsün diye büyütüldü).
  const karaY = (x) => (x <= 380 ? 352 + (380 - x) * 0.3 : x <= 620 ? 352 - (x - 380) * (52 / 240) : 300 - (x - 620) * (70 / 340));
  const S_deniz = {
    koy: (p) => {
      const cm = p.cm || 0, yw = 340 - cm * 0.9 - (p.firtina ? 18 : 0);
      const engel = p.duvar ? 560 : p.kumtepe ? 600 : null;
      let xKenar = 380;
      while (xKenar < 960 && karaY(xKenar) > yw) xKenar += 2;
      const duvarTutar = p.duvar && xKenar > 560 && yw > 240;
      const tepeTutar = !p.duvar && p.kumtepe && xKenar > 600 && yw > 268;
      if (duvarTutar) xKenar = 560; else if (tepeTutar) xKenar = 600;
      const kara = `M0 540 L0 ${karaY(0)} L380 352 L620 300 L960 230 L960 540Z`;
      const posi = (p.posi ?? true) ? Array.from({ length: 14 }, (_, i) => { const x = 40 + i * 24, y = karaY(x); return `<path class="v-posi" style="animation-delay:-${(i * 0.3).toFixed(1)}s" d="M${x} ${y} q-6 -30 2 -${44 + (i % 3) * 8}" stroke="#2E8B57" stroke-width="6" fill="none" stroke-linecap="round"/>`; }).join('') : '';
      const evler = [[650, '#FF9F68'], [720, '#B9D7FF']].map(([x, r]) => `<g transform="translate(${x} ${karaY(x + 25) - 60}) scale(.55)">${ev(0, 0, r, '#9E4A3A')}</g>`).join('');
      const yeni = p.geri ? `<g transform="translate(830 ${karaY(860) - 68}) scale(.62)">${ev(0, 0, '#C9F0D6', '#1E8A52')}</g>` : p.otel ? `<g transform="translate(520 ${karaY(545) - 86})"><rect width="56" height="86" fill="#EEF0F6" stroke="#23264A" stroke-width="3"/><path d="M10 14 h12 M34 14 h12 M10 34 h12 M34 34 h12 M10 54 h12 M34 54 h12" stroke="#4FB6E8" stroke-width="8"/></g>` : '';
      const islak = xKenar > 650 && !duvarTutar && !tepeTutar;
      return `<rect width="960" height="540" fill="${p.firtina ? '#8FA3BF' : '#BFE6F5'}"/>${p.firtina ? bulut(120, 70, 1.6, '#6B7894') + bulut(560, 60, 1.8, '#6B7894') : bulut(140, 70, 1) + bulut(640, 50, 1.2)}
        <path d="${kara}" fill="#FFE2A8" stroke="#23264A" stroke-width="4"/><path d="M620 300 L960 230 L960 540 L620 540Z" fill="#8BE0AE"/><path d="M620 300 L960 230" stroke="#23264A" stroke-width="4"/>
        ${p.kumtepe ? `<path d="M584 ${karaY(584) + 2} Q624 ${karaY(624) - 10} 668 ${karaY(668) + 2}Z" fill="#8FB07A" stroke="#23264A" stroke-width="3"/>${Array.from({ length: 9 }, (_, j) => { const x = 590 + j * 9, y = karaY(x), u = 40 + (j % 3) * 10; return `<path class="v-posi" style="animation-delay:-${(j * 0.25).toFixed(2)}s" d="M${x} ${y} q${j % 2 ? 4 : -4} -${u / 2} ${j % 2 ? 1 : -1} -${u}" stroke="#2E8B57" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="${x + (j % 2 ? 1 : -1)}" cy="${y - u + 2}" rx="3.5" ry="8" fill="#8A5A34"/>`; }).join('')}` : ''}
        ${p.duvar ? '<rect x="552" y="240" width="18" height="86" fill="#A5ABBF" stroke="#23264A" stroke-width="3"/>' : ''}
        ${posi}${yeni}${evler}
        <path class="v-deniz" d="M0 ${yw} L${xKenar} ${yw} L${xKenar} ${karaY(xKenar)}${[620, 380].filter((x) => x < xKenar).map((x) => ` L${x} ${karaY(x)}`).join('')} L0 ${karaY(0)}Z" fill="rgba(46,134,222,.72)"/>
        <path class="v-dalga" d="M0 ${yw}${' t40 0'.repeat(Math.max(0, Math.floor(xKenar / 40) - 1)).replace(' t40 0', ' q20 -10 40 0')}" fill="none" stroke="#fff" stroke-width="4"/>
        ${islak ? etiket(640, 210, '⚠ Evleri su bastı', { boy: 20, zemin: '#FFE1D6' }) : ''}
        ${etiket(30, 50, p.yil ? `${p.yil}` : '2026', { boy: 26, zemin: '#FFF1B8' })}${cm ? etiket(140, 50, `Deniz: +${cm} cm${p.firtina ? ' · fırtına' : ''}`, { boy: 22 }) : ''}
        <text x="950" y="530" text-anchor="end" style="font-weight:700;font-size:13px" fill="#23264A">Çizim temsilî; yükselme görülsün diye büyütüldü.</text>`;
    },
  };
  const cm2100 = (S) => (S.k1 === 'a' ? 40 : 80);
  S_deniz.kars1 = karsilastir('Bütün dünya ne yapsın? (2100 yılına kadar)', [
    { d: 'a', ikon: '🌱', ad: 'Sera gazı salımlarını hızla azaltsın', sonuc: "Deniz 2100'e kadar yaklaşık 30–55 cm daha yükselir.", deger: '30–55 cm', ton: 'orta' },
    { d: 'b', ikon: '🏭', ad: 'Her şey böyle devam etsin', sonuc: "Salımlar çok artarsa deniz 2100'e kadar yaklaşık 60 cm ile 1 metre arasında yükselebilir.", deger: '60–100 cm', ton: 'kotu' },
  ]);
  S_deniz.kars2 = karsilastir('Martı Koyu kendini nasıl korusun?', [
    { d: 'a', ikon: '🧱', ad: 'Beton duvar', sonuc: 'Evleri korur. Ama dalgalar duvara çarpıp geri döner; duvarın önündeki kumsal zamanla kaybolur.', deger: 'Kumsal gider', ton: 'orta' },
    { d: 'b', ikon: '🌿', ad: 'Doğa kalkanı: deniz çayırları, sazlıklar', sonuc: 'Dalgaları yavaşlatır, kıyıyı korur, canlılara yuva olur. Deniz çok yükselirse tek başına yetmeyebilir.', deger: 'Doğa kalır', ton: 'iyi' },
    { d: 'c', ikon: '🏡', ad: 'Yeni binaları geriye yapmak', sonuc: 'Yeni binalar güvende olur. Ama kıyıdaki eski evleri taşımak zor ve pahalıdır.', deger: 'Eskiler risk', ton: 'orta' },
  ]);
  const DENIZ = {
    id: 'deniz', ad: 'Denizler yükseldiğinde', kisa: 'Bir kıyı kasabası 2100 yılına nasıl hazırlanır?', renk: '#DDF5E7', ikon: 'damla', sahneler: S_deniz,
    adimlar: [
      { s: 'koy', p: { kumtepe: true }, y: 'Burası Martı Koyu: Akdeniz kıyısında küçük bir kasaba.' },
      { s: 'koy', p: { kumtepe: true }, y: "Kumsalı, kıyıda sazlıklı küçük bir sulak alanı ve denizin dibinde Posidonia denen deniz çayırları var." },
      { s: 'koy', p: { kumtepe: true }, y: 'Ama deniz yükseliyor. İki sebebi var: Karadaki buzullar eriyip denize su ekliyor, ısınan deniz suyu da genleşip daha çok yer kaplıyor.' },
      { s: 'koy', p: { kumtepe: true }, y: "1880'den bu yana dünyada deniz seviyesi yaklaşık 21–24 cm yükseldi." },
      { soru: 'Bütün dünya ne yapsın?', k: 'k1', sec: [{ y: 'Sera gazı salımlarını hızla azaltsın', d: 'a', dogru: true }, { y: 'Her şey böyle devam etsin', d: 'b' }] },
      { s: 'koy', p: { kumtepe: true }, ko: (S) => S.k1 === 'a', y: "Bilim insanlarına göre salımlar çok hızlı azalırsa deniz, 2100'e kadar yaklaşık 30–55 cm daha yükselir." },
      { s: 'koy', p: { kumtepe: true }, ko: (S) => S.k1 === 'b', y: "Salımlar çok artarsa deniz, 2100'e kadar yaklaşık 60 cm ile 1 metre arasında yükselebilir." },
      { s: 'kars1', p: (S) => ({ sec: S.k1 }), y: 'Diğer seçeneği seçseydin ne olurdu? İşte ikisi yan yana.' },
      { s: 'koy', p: (S) => ({ cm: cm2100(S), firtina: true, yil: 2100 }), y: 'Kasaba hiçbir şey yapmazsa ne olur? Fırtına günlerinde dalgalar artık daha yüksek bir seviyeden başlar.' },
      { soru: 'Martı Koyu kendini nasıl korusun?', k: 'k2', sec: [{ y: 'Kıyıya beton duvar örelim', d: 'a' }, { y: 'Doğayı kalkan yapalım: deniz çayırlarını ve sazlıkları koruyup çoğaltalım', d: 'b' }, { y: 'Yeni binaları kıyıdan geriye yapalım', d: 'c' }] },
      { s: 'koy', p: { duvar: true }, ko: (S) => S.k2 === 'a', y: 'Duvar evleri korur. Ama dalgalar duvara çarpıp geri döner ve duvarın önündeki kumsal zamanla kaybolur.' },
      { s: 'koy', p: { kumtepe: true }, ko: (S) => S.k2 === 'b', y: 'Buna doğa temelli çözüm denir. Deniz çayırları dalgaları yavaşlatır ve kıyıyı aşınmaktan korur; sazlıklar da dalganın gücünü emer, taşkın suyunu tutar. Ama deniz çok yükselirse tek başlarına yetmeyebilir.' },
      { s: 'koy', p: { geri: true }, ko: (S) => S.k2 === 'c', y: 'Kıyıdan uzaktaki binalar sudan güvende olur. Ama kıyıdaki eski evleri taşımak zor ve pahalıdır.' },
      { s: 'koy', p: (S) => ({ cm: cm2100(S), firtina: true, yil: 2100, duvar: S.k2 === 'a', kumtepe: S.k2 === 'b', geri: S.k2 === 'c', posi: S.k2 !== 'a' }), y: 'Haydi 2100 yılına gidelim! Fırtınalı bir gün…' },
      { s: 'koy', p: (S) => ({ cm: cm2100(S), firtina: true, yil: 2100, duvar: S.k2 === 'a', kumtepe: S.k2 === 'b', geri: S.k2 === 'c', posi: S.k2 !== 'a' }), y: (S) => {
        const d = S.k1 === 'a' ? 'Dünya salımları azalttığı için deniz daha az yükseldi.' : 'Dünya salımları azaltmadığı için deniz çok yükseldi.';
        const k = { a: 'Duvar suyu tuttu ama kumsal kayboldu.', b: S.k1 === 'a' ? 'Deniz çayırları ve sazlıklar dalgaları yavaşlattı; kumsal hâlâ yerinde.' : 'Deniz çayırları ve sazlıklar dalgaları yavaşlattı ama deniz çok yükseldiği için yetmedi.', c: 'Yeni evler yüksekte güvende; ama kıyıdaki eski evleri fırtınada su bastı.' }[S.k2];
        return `${d} ${k}`;
      } },
      { s: 'kars2', p: (S) => ({ sec: S.k2 }), y: 'Diğer seçenekleri seçseydin ne olurdu? İşte üçü yan yana.' },
      { s: 'koy', p: { kumtepe: true, yil: 2100, cm: 40 }, y: 'Bilim insanları en iyi sonucun, salımları azaltmakla kıyıyı akıllıca korumayı birlikte yapmaktan geldiğini söylüyor. Çoğu kıyıda bu yollar birlikte kullanılır.' },
    ],
    ogrendik: [
      'Deniz iki sebeple yükselir: karadaki buzulların erimesi ve ısınan suyun genleşmesi.',
      "2100'e kadar ne kadar yükseleceği, bugünden itibaren ne kadar sera gazı salacağımıza bağlı.",
      'Kıyılar duvarlarla, deniz çayırları ve sazlıklar gibi doğal kalkanlarla (doğa temelli çözümler) ya da binaları geri çekerek korunabilir. Her yolun artısı ve eksisi var.',
    ],
    kaynaklar: [
      ['NASA. (2026). Earth indicators: Sea level.', 'https://science.nasa.gov/earth/explore/earth-indicators/sea-leve/'],
      ['IPCC. (2021). Summary for policymakers. Climate Change 2021: The Physical Science Basis (B.5.3).', 'https://www.ipcc.ch/report/ar6/wg1/chapter/summary-for-policymakers/'],
      ['IPCC. (2019). Special Report on the Ocean and Cryosphere in a Changing Climate.', 'https://www.ipcc.ch/srocc/'],
      ['Coastal Wiki. (2023). Mediterranean seagrass ecosystem.', 'https://www.coastalwiki.org/wiki/Mediterranean_seagrass_ecosystem'],
      ['NOAA Fisheries. (t.y.). Understanding living shorelines.', 'https://www.fisheries.noaa.gov/insight/understanding-living-shorelines'],
    ],
  };

  /* ================= 4) ELEKTRİKLİ ARAÇLAR ================= */
  const S_araba = {
    galeri: (p) => `<rect width="960" height="540" fill="#F4F6FA"/><rect x="0" y="380" width="960" height="160" fill="#D5DCE4"/><path d="M0 380 H960" stroke="#23264A" stroke-width="4"/>
      <g transform="translate(250 380)" opacity="${p.sec === 'b' ? 0.35 : 1}">${araba('#E5243B', p.sec === 'a')}</g><g transform="translate(250 450)">${etiket(-80, 0, '⛽ Benzinli', { boy: 22, zemin: p.sec === 'a' ? '#FFC93C' : '#fff' })}</g>
      <g transform="translate(690 380)" opacity="${p.sec === 'a' ? 0.35 : 1}">${araba('#2FB36F', false)}</g><g transform="translate(690 450)">${etiket(-90, 0, '🔌 Elektrikli', { boy: 22, zemin: p.sec === 'b' ? '#FFC93C' : '#fff' })}</g>
      ${termo('mutlu', 420, 120, 120)}${etiket(330, 70, 'Yeni araba hangisi olsun?', { boy: 24 })}`,
    santral: (p) => {
      const komur = p.sec === 'a', temiz = p.sec === 'b';
      return `<rect width="960" height="540" fill="${komur ? '#B8BFCC' : '#CDEEFF'}"/><rect x="0" y="400" width="960" height="140" fill="#8BE0AE"/>
        <g opacity="${temiz ? 0.25 : 1}" transform="translate(70 230)"><rect width="150" height="170" fill="#7A6F68" stroke="#23264A" stroke-width="4"/><rect x="20" y="-80" width="34" height="90" fill="#8A817A" stroke="#23264A" stroke-width="4"/><rect x="90" y="-60" width="34" height="70" fill="#8A817A" stroke="#23264A" stroke-width="4"/>${komur ? '<g class="v-duman"><circle cx="37" cy="-100" r="22" fill="#4A4F63" opacity=".7"/><circle cx="60" cy="-140" r="30" fill="#4A4F63" opacity=".5"/><circle cx="107" cy="-90" r="20" fill="#4A4F63" opacity=".6"/></g>' : ''}<text x="75" y="120" text-anchor="middle" style="${F};font-weight:800;font-size:22px" fill="#fff">KÖMÜR</text></g>
        <g opacity="${komur ? 0.25 : 1}" transform="translate(300 300)"><g><rect x="0" y="40" width="130" height="60" fill="#2E5FA8" stroke="#23264A" stroke-width="4" transform="skewX(-20)"/><path d="M-8 60 H118 M-16 80 H110 M40 40 L24 100 M80 40 L64 100" stroke="#9FC3FF" stroke-width="2"/></g><g transform="translate(200 -10)"><path d="M0 110 L6 -20 L12 110Z" fill="#fff" stroke="#23264A" stroke-width="3"/><g class="v-pervane" style="transform-origin:6px -20px"><path d="M6 -20 L6 -90 M6 -20 L66 14 M6 -20 L-54 14" stroke="#23264A" stroke-width="7" stroke-linecap="round"/></g></g><text x="120" y="140" text-anchor="middle" style="${F};font-weight:800;font-size:22px" fill="#23264A">GÜNEŞ ve RÜZGÂR</text></g>
        <path d="${komur ? 'M220 250 Q460 120 700 180' : 'M560 330 L700 180'} L840 330" fill="none" stroke="#23264A" stroke-width="4"/><g transform="translate(700 180)"><path d="M0 70 L-16 0 L0 -10 L16 0Z" fill="none" stroke="#23264A" stroke-width="4"/></g>
        <g transform="translate(830 420)">${araba('#2FB36F', false)}</g><rect x="900" y="330" width="26" height="60" rx="6" fill="#23264A"/><text x="913" y="364" text-anchor="middle" style="font-size:20px">⚡</text>
        ${p.sec ? etiket(300, 70, komur ? 'Kömür: 1 kWh ≈ 820 g sera gazı' : 'Rüzgâr ≈ 11 g · Güneş ≈ 48 g (1 kWh)', { boy: 22, zemin: '#FFF1B8' }) : etiket(320, 70, 'Elektrik nereden gelsin?', { boy: 24 })}`;
    },
    cubuk: (p) => {
      const veri = [['⛽ Benzinli araba', 170, 'a'], ['🚌 Otobüs', 97, ''], ['🔌 Elektrikli araba', 47, 'b'], ['🚆 Tren', 35, ''], ['🚲 Bisiklet, 🚶 yürüyüş', 0, '']];
      return `<rect width="960" height="540" fill="#F4F6FA"/><text x="480" y="56" text-anchor="middle" style="${F};font-weight:800;font-size:28px" fill="#23264A">Yolcu başına 1 km'de sera gazı</text><text x="480" y="86" text-anchor="middle" style="font-weight:700;font-size:16px" fill="#565D80">(gram CO₂ eşdeğeri · Our World in Data; elektrikli araba İngiltere elektriğiyle)</text>
        ${veri.map(([ad, g, k], i) => `<g transform="translate(60 ${130 + i * 76})"><text x="0" y="30" style="font-weight:800;font-size:21px" fill="#23264A">${ad}</text><rect class="v-cubuk-yatay" x="270" y="8" width="${Math.max(6, g * 3.2)}" height="34" rx="8" fill="${g > 100 ? '#FF6B3D' : g > 40 ? '#FFB23C' : '#2FB36F'}" stroke="#23264A" stroke-width="3" style="animation-delay:${i * 0.15}s"/><text x="${270 + Math.max(6, g * 3.2) + 12}" y="34" style="${F};font-weight:800;font-size:24px" fill="#23264A">${g} g</text>${p.sec && p.sec === k ? '<text x="-34" y="34" style="font-size:26px">👉</text>' : ''}</g>`).join('')}`;
    },
    kisaYol: (p) => S_sera.yol(p),
    yasam: (p) => {
      const adim = [['🏭', 'Malzeme ve', 'parça yapımı', 'çelik, cam, silikon'], ['🚚', 'Taşıma', '', 'gemi, kamyon'], ['🏗️', 'Kurulum ve', 'bakım', 'vinç, beton'], ['🌬️☀️', 'Çalışırken', '', 'yakıt yakmaz']];
      return `<rect width="960" height="540" fill="#CDEEFF"/><rect x="0" y="440" width="960" height="100" fill="#8BE0AE"/>
        <text x="480" y="62" text-anchor="middle" style="${F};font-weight:800;font-size:30px" fill="#23264A">Rüzgâr ve güneş neden 0 g değil?</text>
        ${adim.map(([ikon, a1, a2, alt], k) => { const x = 40 + k * 228, yanik = p.adim === 2 ? k < 3 : k === 3; return `<g transform="translate(${x} 120)" opacity="${p.adim ? (yanik ? 1 : 0.35) : 1}"><rect width="196" height="250" rx="18" fill="${k === 3 ? '#C9F0D6' : '#FFE1D6'}" stroke="#23264A" stroke-width="${yanik && p.adim ? 6 : 3}"/><text x="98" y="86" text-anchor="middle" style="font-size:54px">${ikon}</text><text x="98" y="140" text-anchor="middle" style="${F};font-weight:800;font-size:22px" fill="#23264A">${a1}</text><text x="98" y="166" text-anchor="middle" style="${F};font-weight:800;font-size:22px" fill="#23264A">${a2}</text><text x="98" y="210" text-anchor="middle" style="font-weight:700;font-size:16px" fill="#3A3F63">${alt}</text></g>${k < 3 ? `<path d="M${x + 200} 245 h22" stroke="#23264A" stroke-width="4"/><path d="M${x + 216} 237 l8 8 l-8 8" fill="none" stroke="#23264A" stroke-width="4"/>` : ''}`; }).join('')}
        ${p.adim === 2 ? etiket(170, 420, 'Sera gazının çoğu yapımdan gelir · 1 kWh: rüzgâr ≈ 11 g, güneş ≈ 48 g', { boy: 19, zemin: '#FFF1B8' }) : etiket(300, 420, 'Türbin ve panel çalışırken yakıt yakmaz', { boy: 20, zemin: '#C9F0D6' })}`;
    },
    kars1: karsilastir('Hangi araba? (yolcu başına 1 km)', [
      { d: 'a', ikon: '⛽', ad: 'Benzinli araba', sonuc: 'Yakıtını motorunda yakar, egzozundan CO₂ çıkar.', deger: '≈ 170 g', ton: 'kotu' },
      { d: 'b', ikon: '🔌', ad: 'Elektrikli araba', sonuc: 'Egzozu yok; ne kadar temiz olduğu elektriğin nereden geldiğine bağlı (İngiltere elektriğiyle).', deger: '≈ 47 g', ton: 'orta' },
    ]),
    kars2: karsilastir('Elektrik nereden gelsin? (1 kWh elektrik)', [
      { d: 'a', ikon: '🏭', ad: 'Kömür santrali', sonuc: 'Kömür yanınca bacadan çok CO₂ çıkar. Elektrik kirliyse elektrikli araba da o kadar temiz olmaz.', deger: '≈ 820 g', ton: 'kotu' },
      { d: 'b', ikon: '🌬️', ad: 'Güneş ve rüzgâr', sonuc: 'Çalışırken yakıt yakmaz. Sera gazının çoğu türbin ve panellerin yapımından, taşınmasından ve kurulumundan gelir.', deger: '≈ 11–48 g', ton: 'iyi' },
    ]),
    kars3: karsilastir('Markete nasıl gidelim? (gidiş-dönüş 2 km)', [
      { d: 'a', ikon: '🚗', ad: 'Yeni arabamızla', sonuc: 'Kısa yolda en temiz araba bile yürümekten kirlidir. Elektrikliyle ≈ 94 g, benzinliyle ≈ 340 g.', deger: '94–340 g', ton: 'kotu' },
      { d: 'b', ikon: '🚶', ad: 'Yürüyerek ya da bisikletle', sonuc: 'Hiç yakıt yakmaz. En temiz yolculuk budur.', deger: '0 g', ton: 'iyi' },
    ]),
  };
  const ARABA = {
    id: 'araba', ad: 'Elektrikli araçlar', kisa: 'Egzozu olmayan araba gerçekten temiz mi?', renk: '#FFF1B8', ikon: 'ruzgar', sahneler: S_araba,
    adimlar: [
      { s: 'galeri', p: {}, y: 'Ailemizin arabası çok eskidi; yeni bir araba alınacak.' },
      { soru: 'Hangisini seçelim?', k: 'k1', sec: [{ y: 'Benzinli araba', d: 'a' }, { y: 'Elektrikli araba', d: 'b' }] },
      { s: 'galeri', p: (S) => ({ sec: S.k1 }), ko: (S) => S.k1 === 'a', y: 'Benzinli araba yakıtını motorunda yakar ve egzozundan CO₂ çıkar.' },
      { s: 'galeri', p: (S) => ({ sec: S.k1 }), ko: (S) => S.k1 === 'b', y: 'Elektrikli arabanın egzozu yok! Ama dur, bir soru: Elektriği nereden geliyor?' },
      { s: 'santral', p: {}, y: (S) => (S.k1 === 'a' ? 'Peki elektrikli arabayı seçseydik? O da elektriğini bir santralden alırdı.' : 'Elektrikli araba prizden aldığı elektrikle gider. O elektrik de bir santralde üretilir.') },
      { soru: 'Elektrik nereden gelsin?', k: 'k2', sec: [{ y: 'Kömür santralinden', d: 'a' }, { y: 'Güneşten ve rüzgârdan', d: 'b', dogru: true }] },
      { s: 'santral', p: (S) => ({ sec: S.k2 }), ko: (S) => S.k2 === 'a', y: 'Kömürden 1 kWh elektrik üretmek yaklaşık 820 g sera gazı yayar. Elektrik kirliyse elektrikli araba da o kadar temiz olmaz.' },
      { s: 'santral', p: (S) => ({ sec: S.k2 }), ko: (S) => S.k2 === 'b', y: 'Rüzgârdan 1 kWh elektrik yaklaşık 11 g, güneşten yaklaşık 48 g sera gazı demek. Temiz elektrikle elektrikli araba çok daha temiz gider.' },
      { s: 'kars2', p: (S) => ({ sec: S.k2 }), y: 'Diğer seçeneği seçseydin ne olurdu? İşte ikisi yan yana.' },
      { s: 'yasam', p: { adim: 1 }, y: 'Peki rüzgâr ve güneş neden 0 g değil? Rüzgâr türbini ve güneş paneli çalışırken hiç yakıt yakmaz.' },
      { s: 'yasam', p: { adim: 2 }, y: 'Ama onları yapmak için çelik, cam ve silikon üretilir; parçalar taşınır, kurulur ve bakım yapılır. Bu işler sera gazı yayar. En büyük pay malzeme ve parça yapımından gelir.' },
      { s: 'santral', p: { sec: 'b' }, y: "Türkiye'de 2025'te üretilen elektriğin yaklaşık %43'ü yenilenebilir kaynaklardan geldi. Bu pay arttıkça elektrikli araçlar da temizlenir." },
      { s: 'cubuk', p: (S) => ({ sec: S.k1 }), y: 'Bir yolcunun 1 km gitmesi ne kadar sera gazı demek? Benzinli araba 170 g, elektrikli araba 47 g, otobüs 97 g, tren 35 g, bisiklet ve yürüyüş 0 g.' },
      { s: 'kars1', p: (S) => ({ sec: S.k1 }), y: (S) => `Diğer arabayı seçseydin ne olurdu? ${S.k1 === 'b' ? 'Benzinli' : 'Elektrikli'} araba yolcu başına her kilometrede ${S.k1 === 'b' ? 'yaklaşık 170 g' : 'yaklaşık 47 g'} sera gazı demek.` },
      { s: 'kisaYol', p: {}, y: 'Son bir soru. Market sadece 1 km uzakta.' },
      { soru: 'Markete nasıl gidelim?', k: 'k3', sec: [{ y: 'Yeni arabamızla', d: 'a' }, { y: 'Yürüyerek ya da bisikletle', d: 'b', dogru: true }] },
      { s: 'kisaYol', p: (S) => ({ sec: S.k3, yazi: S.k3 === 'a' ? (S.k1 === 'b' ? 'Gidiş-dönüş ≈ 94 g' : 'Gidiş-dönüş ≈ 340 g') : 'Gidiş-dönüş: 0 g' }), ko: (S) => S.k3 === 'a', y: (S) => `Kısa yollarda en temiz araba bile yürümekten kirlidir. Gidiş-dönüş 2 km, ${S.k1 === 'b' ? 'elektrikli arabayla yaklaşık 94 g' : 'benzinli arabayla yaklaşık 340 g'} eder.` },
      { s: 'kisaYol', p: (S) => ({ sec: S.k3, yazi: 'Gidiş-dönüş: 0 g' }), ko: (S) => S.k3 === 'b', y: 'En temiz yolculuk, hiç yakıt yakmayan yolculuktur! Araba gerektiğinde de elektrikli araba ve temiz elektrik iyi bir ikili.' },
      { s: 'kars3', p: (S) => ({ sec: S.k3 }), y: 'Diğer seçeneği seçseydin ne olurdu? İşte ikisi yan yana.' },
    ],
    ogrendik: [
      'Elektrikli arabaların egzozu yoktur; ama ne kadar temiz oldukları elektriğin nereden geldiğine bağlıdır.',
      'Kömürden üretilen elektrik çok, güneşten ve rüzgârdan üretilen elektrik çok az sera gazı yayar. Onlarınki de yapım, taşıma ve kurulumdan gelir.',
      'Kısa yollarda yürümek ve bisiklet her arabadan temizdir.',
    ],
    kaynaklar: [
      ['Our World in Data. (2023). Carbon footprint of travel per kilometer.', 'https://ourworldindata.org/travel-carbon-footprint'],
      ['Schlömer, S. ve diğ. (2014). Annex III: Technology-specific cost and performance parameters. IPCC, Climate Change 2014: Mitigation of Climate Change (Tablo A.III.2, yaşam döngüsü medyan değerleri).', 'https://www.ipcc.ch/site/assets/uploads/2018/02/ipcc_wg3_ar5_annex-iii.pdf'],
      ['Ember ve Energy Institute. (2026). Share of electricity generated by renewables. Our World in Data.', 'https://ourworldindata.org/grapher/share-electricity-renewables'],
      ['Nugent, D. ve Sovacool, B. K. (2014). Assessing the lifecycle greenhouse gas emissions from solar PV and wind energy: A critical meta-survey. Energy Policy, 65, 229–244. (Özet: Journalist\'s Resource)', 'https://journalistsresource.org/studies/environment/energy/lifecycle-greenhouse-gas-emissions-solar-wind-energy/'],
    ],
  };

  window.VIDEOLAR = [HAVA, SERA, DENIZ, ARABA];
})();
