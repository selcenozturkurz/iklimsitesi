/* İklim Dedektifi: 40 yılda neler değişti?
   Zaman Makinesi'nin 6. sekmesi. Üç adım: tahmin et → araştır → karşılaştır.
   - Çocuk sayıları makinelerden kendisi okur; site her sayıyı makinedeki veriyle kontrol eder.
   - Doğru değerler sabit yazılmaz: makinelerin kullandığı veri dosyalarından (veriler-sicaklik.js,
     veriler-co2.js, veriler-buz.js) okunur ve makinenin ekranda gösterdiği gibi yuvarlanır.
   - Tahminler ve bulunan sayılar yalnızca bu cihazda (localStorage, iklimsitesi_dedektif) tutulur.
   Etkinlik fikri ve dönemler (1981–1985, 2021–2025) öğrencinin kendi araştırma formundan alındı. */
window.DEDM = (() => {
  const $ = (id) => document.getElementById(id);
  const KAYIT = 'iklimsitesi_dedektif';
  const A_YIL = [1981, 1982, 1983, 1984, 1985], B_YIL = [2021, 2022, 2023, 2024, 2025], YILLAR = [...A_YIL, ...B_YIL];
  const AY_ADI = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const MAKINE_ADI = { sicaklik: 'Sıcaklık şeritleri', co2: 'Havadaki CO₂', buz: 'Kutup buzu' };

  /* ---------- Kayıt ---------- */
  const bos = () => ({ tahmin: null, deger: { tr: {}, dn: {}, co2: {}, buz: {} } });
  let D;
  try { D = Object.assign(bos(), JSON.parse(localStorage.getItem(KAYIT) || '{}')); } catch (e) { D = bos(); }
  D.deger = Object.assign(bos().deger, D.deger || {});
  const kaydet = () => { try { localStorage.setItem(KAYIT, JSON.stringify(D)); } catch (e) { /* gizli sekme */ } };

  /* ---------- Veriler (makinelerle aynı dosyalar) ---------- */
  const yuklenen = {};
  function yukle(src, ad) {
    if (window[ad]) return Promise.resolve();
    if (!yuklenen[src]) yuklenen[src] = new Promise((tamam, hata) => {
      const s = document.createElement('script'); s.src = src; s.onload = tamam; s.onerror = hata; document.head.appendChild(s);
    });
    return yuklenen[src];
  }
  const seri = (o, y) => { const i = o.yillar.indexOf(y); return i < 0 ? null : o.deger[i]; };
  const co2Ay = (y, a) => { const [iy, ia] = window.CO2.mbl.ilk.split('-').map(Number), m = (y - iy) * 12 + (a - ia); return m >= 0 && m < window.CO2M.ORT.length ? window.CO2M.ORT[m] : null; };

  // Makinenin ekranda gösterdiği yazı ve o yazının sayı değeri
  const sayiYaz = (x, k) => x.toLocaleString('tr-TR', { maximumFractionDigits: k, minimumFractionDigits: k });
  const isaretYaz = (v, k) => (v >= 0 ? '+' : '−') + sayiYaz(Math.abs(v), k);
  const oku = (s) => { if (s == null) return NaN; const t = String(s).trim().replace(/\s/g, '').replace(/[−–]/g, '-').replace(',', '.'); return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(t) ? parseFloat(t) : NaN; };

  const DOSYALAR = [
    { id: 'tr', ad: 'Türkiye sıcaklığı', ikon: 'harita', makine: 'sicaklik', birim: '°C', k: 2, isaretli: true, veri: ['veriler-sicaklik.js', 'SICAKLIK'],
      nerede: 'Sıcaklık şeritleri makinesinde yılı seç. Mavi <b>Türkiye</b> kutusundaki sayıyı yaz.',
      ham: (y) => seri(window.SICAKLIK.turkiye, y), anlam: 'o yıl Türkiye, 1951–1980 ortalamasından ne kadar sıcak (+) ya da serin (−)' },
    { id: 'dn', ad: 'Dünya sıcaklığı', ikon: 'dunya', makine: 'sicaklik', birim: '°C', k: 2, isaretli: true, veri: ['veriler-sicaklik.js', 'SICAKLIK'],
      nerede: 'Sıcaklık şeritleri makinesinde yılı seç. Sarı <b>Dünya</b> kutusundaki sayıyı yaz.',
      ham: (y) => seri(window.SICAKLIK.dunya, y), anlam: 'o yıl bütün Dünya, 1951–1980 ortalamasından ne kadar sıcak (+) ya da serin (−)' },
    { id: 'co2', ad: 'Havadaki CO₂', ikon: 'grafik', makine: 'co2', birim: 'ppm', k: 1, ay: 9, veri: ['veriler-co2.js', 'CO2'],
      nerede: 'Havadaki CO₂ makinesinde o yılın <b>Eylül</b> ayını seç. <b>Dünya ortalaması</b> kutusundaki sayıyı yaz.',
      ham: (y) => co2Ay(y, 9), anlam: 'o yılın Eylül ayında havanın her bir milyon parçasından kaçı CO₂' },
    { id: 'buz', ad: 'Kutup deniz buzu', ikon: 'buz', makine: 'buz', birim: 'milyon km²', k: 2, veri: ['veriler-buz.js', 'BUZ'],
      nerede: 'Kutup buzu makinesinde yılı seç. <b>Eylül\'de buz alanı</b> kutusundaki sayıyı yaz.',
      ham: (y) => seri(window.BUZ.eylul, y), anlam: 'o yılın Eylül ayında Kuzey Kutbu\'ndaki deniz buzunun kapladığı alan' }
  ];
  const DS = Object.fromEntries(DOSYALAR.map((d) => [d.id, d]));
  const ekran = (d, v) => (d.isaretli ? isaretYaz(v, d.k) : sayiYaz(v, d.k));       // makinedeki yazı
  const gercek = (d, y) => { const v = d.ham(y); return v == null ? null : oku(ekran(d, v)); }; // o yazının sayısı
  const veriHazir = (d) => !!window[d.veri[1]] && (d.id !== 'co2' || !!window.CO2M);
  const veriYukle = (d) => yukle(...d.veri);
  const kacTane = (d) => YILLAR.filter((y) => D.deger[d.id][y] != null).length;
  const tamam = (d) => kacTane(d) === YILLAR.length;
  const ilkBos = (d, sonra) => { const l = YILLAR.filter((y) => D.deger[d.id][y] == null); return l.find((y) => sonra == null || y > sonra) ?? l[0] ?? null; };

  /* ---------- Bir sayıyı kontrol et ---------- */
  const esit = (a, b) => b != null && Math.abs(a - b) < 1e-6;
  function kontrol(d, y, girdi) {
    const x = oku(girdi);
    if (Number.isNaN(x)) return { ok: false, mesaj: `Bir sayı yaz. Örnek: ${d.isaretli ? '−0,66' : d.k === 1 ? '340,5' : '7,14'}` };
    const r = gercek(d, y);
    if (r == null) return { ok: false, mesaj: 'Bu yıl için veri bulunamadı.' };
    if (esit(x, r)) return { ok: true, deger: r };
    if (r !== 0 && esit(x, -r)) return { ok: false, mesaj: 'Sayı doğru ama işareti değil. Makinede sayının önünde − mi, + mı var? Eksi, o yılın ortalamadan serin olduğunu anlatır.' };
    if (d.id === 'tr' || d.id === 'dn') {
      const o = d.id === 'tr' ? DS.dn : DS.tr;
      if (esit(x, gercek(o, y))) return { ok: false, mesaj: `Dikkat, dedektif! Bu sayı ${o.id === 'dn' ? 'sarı Dünya' : 'mavi Türkiye'} kutusundan. Bu dosya için ${d.id === 'tr' ? 'mavi Türkiye' : 'sarı Dünya'} kutusuna bak.` };
    }
    if (d.id === 'co2') {
      for (let a = 1; a <= 12; a++) if (a !== 9 && esit(x, oku(sayiYaz(co2Ay(y, a), 1)))) return { ok: false, mesaj: `Bu, ${y} yılının ${AY_ADI[a - 1]} ayının sayısı. Kaydırıcıyla Eylül ayını seç.` };
      let t = 0, n = 0; for (let a = 1; a <= 12; a++) { const v = co2Ay(y, a); if (v != null) { t += v; n++; } }
      if (n === 12 && esit(x, oku(sayiYaz(t / 12, 1)))) return { ok: false, mesaj: 'Bu, bütün yılın ortalaması. Bu araştırmada her yıl için yalnızca Eylül ayının sayısını yazıyoruz.' };
    }
    for (let yy = y - 60; yy <= y + 60; yy++) if (yy !== y && esit(x, gercek(d, yy))) return { ok: false, mesaj: `Bu sayı ${yy} yılına ait. Makinede ${y} yılını seç.` };
    if (Math.abs(x - r) <= Math.pow(10, 1 - d.k) + 1e-9) return { ok: false, mesaj: 'Çok yaklaştın! Sayıyı makinede yazdığı gibi, virgülden sonraki basamaklarıyla birlikte aynen yaz.' };
    return { ok: false, mesaj: `Bu sayı tutmadı. Makinede ${y} yılında${d.ay ? ', Eylül ayında' : ''} olduğundan emin ol ve sayıyı yeniden oku.` };
  }

  /* ---------- Hesaplar ---------- */
  function hesap(d) {
    const a = A_YIL.map((y) => D.deger[d.id][y]), b = B_YIL.map((y) => D.deger[d.id][y]);
    const top = (l) => l.reduce((s, v) => s + v, 0);
    const ta = top(a), tb = top(b), oa = ta / 5, ob = tb / 5, fark = ob - oa;
    return { a, b, ta, tb, oa, ob, fark, yuzde: oa !== 0 ? (fark / oa) * 100 : null };
  }
  const yaz = (d, v, k = d.k) => (d.isaretli ? isaretYaz(v, k) : sayiYaz(v, k));
  const farkYaz = (v, k) => isaretYaz(v, k);
  const islem = (d, l) => l.map((v, i) => (i === 0 ? (v < 0 ? '−' : '') + sayiYaz(Math.abs(v), d.k) : (v < 0 ? ' − ' : ' + ') + sayiYaz(Math.abs(v), d.k))).join('');
  const yon = (f) => (Math.abs(f) < 1e-9 ? 'aynı kaldı' : f > 0 ? 'arttı' : 'azaldı');

  /* ---------- Görünüm ---------- */
  let acik = null;            // açık dosya
  let gorev = null;           // { dosya, yil, geri, bitti }
  let kendim = {};            // dosya → { acik, sonuc }
  let goster = {};            // dosya → hesap gösterildi mi
  let ipucu = {};             // `${dosya}-${yil}` → mesaj

  const ikon = (ad) => `<span class="ikon" data-ikon="${ad}">${typeof ikonSVG === 'function' ? ikonSVG(ad) : ''}</span>`;

  function rozetCiz() {
    const n = DOSYALAR.filter(tamam).length;
    $('dd-rozet').innerHTML = `<span class="rozet${n === 4 ? ' var' : ''}">🔍 İklim Dedektifi · ${n}/4 dosya</span>${n === 4 ? '<span class="rozet-yazi">Dört dosyayı da çözdün!</span>' : ''}`;
  }

  /* 1. Tahmin et */
  const tahminTaslak = { isinma: null, co2: 50, buz: 50, neden: '' };
  function buzKare(kalan, baslik) {
    const h = Math.max(0, Math.min(100, kalan)) * 1.2;
    return `<figure class="buz-kare"><svg viewBox="0 0 140 140" role="img" aria-label="${baslik}: buzun yüzde ${Math.round(kalan)}'i kaldı">
      <rect x="10" y="10" width="120" height="120" rx="10" fill="#2E6FB0"/>
      <path d="M22 40 q8 -5 16 0 t16 0 M70 70 q8 -5 16 0 t16 0 M30 100 q8 -5 16 0 t16 0" stroke="#7FB7E6" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${h > 0 ? `<rect x="10" y="${130 - h}" width="120" height="${h}" rx="${h > 14 ? 10 : 2}" fill="#F4FBFF"/><rect x="10" y="${130 - h}" width="120" height="${Math.min(h, 10)}" fill="#F4FBFF"/>` : ''}
      <rect x="10" y="10" width="120" height="120" rx="10" fill="none" stroke="#23264A" stroke-width="3"/>
      </svg><figcaption>${baslik}</figcaption></figure>`;
  }
  function tahminCiz() {
    const t = D.tahmin, kilit = !!t, v = t || tahminTaslak;
    const sec = (id, yazi, simge) => `<button type="button" class="secim${v.isinma === id ? ' secili' : ''}" data-isinma="${id}" ${kilit ? 'disabled' : ''} aria-pressed="${v.isinma === id}"><span class="emo">${simge}</span>${yazi}</button>`;
    $('dd-tahmin').innerHTML = `
      <div class="adim-bas"><span class="adim-no">1</span><div><h3>Tahmin et</h3><p>Verilere bakmadan önce tahminlerini yaz. Bilim insanları da tahminlerini veriye bakmadan önce kaydeder.</p></div></div>
      <div class="soru"><b>1981–1985'ten 2021–2025'e: Türkiye mi daha çok ısınmış olabilir, bütün Dünya mı?</b>
        <div class="secimler">${sec('turkiye', 'Türkiye daha çok', ikonSVG('harita'))}${sec('dunya', 'Dünya daha çok', ikonSVG('dunya'))}${sec('ayni', 'Aşağı yukarı aynı', '⚖️')}</div></div>
      <div class="soru"><b>Aynı sürede havadaki CO₂ yüzde kaç artmış olabilir?</b>
        <div class="kaydir"><input type="range" id="dd-t-co2" min="0" max="100" step="5" value="${v.co2}" ${kilit ? 'disabled' : ''} aria-label="CO₂ artış tahmini, yüzde"><output id="dd-t-co2-o">%${v.co2}</output></div>
        <p class="kucuk" id="dd-t-co2-a">${co2Aciklama(v.co2)}</p></div>
      <div class="soru"><b>Eylül'de Kuzey Kutbu'ndaki deniz buzunun yüzde kaçı kaybolmuş olabilir?</b>
        <div class="buz-satir"><div class="kaydir"><input type="range" id="dd-t-buz" min="0" max="100" step="5" value="${v.buz}" ${kilit ? 'disabled' : ''} aria-label="Kaybolan buz tahmini, yüzde"><output id="dd-t-buz-o">%${v.buz}</output></div>
        <div id="dd-t-buz-k">${buzKare(100 - v.buz, 'Tahminine göre kalan buz')}</div></div></div>
      <div class="soru"><b>Neden böyle düşünüyorsun?</b> <span class="kucuk">(isteğe bağlı)</span>
        <input type="text" id="dd-t-neden" maxlength="160" value="${(v.neden || '').replace(/"/g, '&quot;')}" ${kilit ? 'disabled' : ''} placeholder="Çünkü…" aria-label="Tahminin nedeni"></div>
      ${kilit
        ? '<p class="kilit">🔒 İlk tahminlerin kaydedildi. Değiştirme: sonunda gerçek verilerle karşılaştıracağız. Şimdi 2. adıma geç!</p>'
        : `<button type="button" class="dugme ana" id="dd-t-kaydet" ${v.isinma ? '' : 'disabled'}>Tahminlerimi kaydet</button>${v.isinma ? '' : '<span class="kucuk" style="margin-left:8px">Önce ilk soruda bir seçim yap.</span>'}`}`;
    if (kilit) return;
    document.querySelectorAll('#dd-tahmin .secim').forEach((b) => (b.onclick = () => { tahminTaslak.isinma = b.dataset.isinma; tahminCiz(); }));
    $('dd-t-co2').oninput = (e) => { tahminTaslak.co2 = +e.target.value; $('dd-t-co2-o').textContent = '%' + e.target.value; $('dd-t-co2-a').textContent = co2Aciklama(+e.target.value); };
    $('dd-t-buz').oninput = (e) => { tahminTaslak.buz = +e.target.value; $('dd-t-buz-o').textContent = '%' + e.target.value; $('dd-t-buz-k').innerHTML = buzKare(100 - e.target.value, 'Tahminine göre kalan buz'); };
    $('dd-t-neden').oninput = (e) => (tahminTaslak.neden = e.target.value);
    if ($('dd-t-kaydet')) $('dd-t-kaydet').onclick = () => {
      D.tahmin = { ...tahminTaslak, tarih: new Date().toISOString().slice(0, 10) }; kaydet(); ciz();
      $('dd-arastir').scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }
  function co2Aciklama(p) {
    return p === 0 ? '%0: hiç artmamış.' : p === 100 ? '%100: iki katına çıkmış. Havada 100 CO₂ parçacığı varsa 200 olmuş.' : `%${p}: havada 100 CO₂ parçacığı varsa ${100 + p} olmuş.`;
  }

  /* 2. Araştır */
  function arastirCiz() {
    if (!D.tahmin) {
      $('dd-arastir').innerHTML = `<div class="adim-bas soluk"><span class="adim-no">2</span><div><h3>Araştır</h3><p>🔒 Önce 1. adımda tahminlerini kaydet.</p></div></div>`;
      return;
    }
    const kart = (d) => { const n = kacTane(d); return `<button type="button" class="dosya${acik === d.id ? ' acik' : ''}${n === 10 ? ' bitti' : ''}" data-dosya="${d.id}" aria-expanded="${acik === d.id}">
      ${ikon(d.ikon)}<b>${d.ad}</b><span class="ilerleme"><span style="width:${n * 10}%"></span></span><small>${n === 10 ? '✓ Çözüldü' : `${n}/10 sayı`}</small></button>`; };
    $('dd-arastir').innerHTML = `
      <div class="adim-bas"><span class="adim-no">2</span><div><h3>Araştır</h3><p>Dört dosya var. Her dosyada 10 sayı bulacaksın: 1981–1985'ten 5 yıl, 2021–2025'ten 5 yıl. Bir dosya seç, <b>🔍 Makineye git</b>'e bas ve sayıları Zaman Makinesi'nden kendin oku.</p></div></div>
      <div class="dosyalar">${DOSYALAR.map(kart).join('')}</div>
      <div id="dd-dosya"></div>`;
    document.querySelectorAll('#dd-arastir .dosya').forEach((b) => (b.onclick = () => { acik = acik === b.dataset.dosya ? null : b.dataset.dosya; arastirCiz(); if (acik) $('dd-dosya').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }));
    if (acik) dosyaCiz(DS[acik]);
  }

  function dosyaCiz(d) {
    const kap = $('dd-dosya');
    if (!veriHazir(d)) { kap.innerHTML = '<p class="not">Veri yükleniyor…</p>'; veriYukle(d).then(() => acik === d.id && dosyaCiz(d), () => (kap.innerHTML = '<p class="not">Veri yüklenemedi. Sayfayı yenilemeyi dene.</p>')); return; }
    const satir = (y) => {
      const v = D.deger[d.id][y], ip = ipucu[`${d.id}-${y}`];
      return `<tr><th scope="row">${y}${d.ay ? ' <small>Eylül</small>' : ''}</th>
        <td>${v != null ? `<span class="bulundu">✓ ${yaz(d, v)}</span>` : `<input type="text" inputmode="${d.isaretli ? 'text' : 'decimal'}" class="dd-girdi" data-yil="${y}" aria-label="${y} ${d.ad}" placeholder="?" autocomplete="off">`}</td>
        <td>${v != null ? '' : `<button type="button" class="dugme kucuk-dugme" data-bul="${y}">🔍 Bul</button>`}</td></tr>
        ${ip ? `<tr class="ipucu-satir"><td colspan="3">💡 ${ip}</td></tr>` : ''}`;
    };
    const tablo = (bas, yillar) => `<table class="dd-tablo"><caption>${bas}</caption><thead><tr><th>Yıl</th><th>Bulduğun sayı (${d.birim})</th><th></th></tr></thead><tbody>${yillar.map(satir).join('')}</tbody></table>`;
    kap.innerHTML = `
      <div class="dosya-ic">
        <h4>${ikon(d.ikon)}${d.ad}</h4>
        <p class="nerede">📍 ${d.nerede} <span class="kucuk">Bu sayı, ${d.anlam} olduğunu gösterir.</span></p>
        ${d.isaretli ? '<p class="kucuk">İpucu: Eksi (−) ve artı (+) işaretlerini de yaz. Klavyede eksi yoksa sayının başına - koy.</p>' : ''}
        ${!tamam(d) ? `<button type="button" class="dugme ana" id="dd-git">🔍 Makineye git</button> <span class="kucuk">Sayıları buraya da yazabilirsin.</span>` : ''}
        <div class="iki-tablo">${tablo('A dönemi · 1981–1985', A_YIL)}${tablo('B dönemi · 2021–2025', B_YIL)}</div>
        ${tamam(d) ? hesapCiz(d) : ''}
      </div>`;
    if ($('dd-git')) $('dd-git').onclick = () => gorevBaslat(d.id, ilkBos(d));
    kap.querySelectorAll('[data-bul]').forEach((b) => (b.onclick = () => gorevBaslat(d.id, +b.dataset.bul)));
    kap.querySelectorAll('.dd-girdi').forEach((g) => {
      const dene = () => { if (!g.value.trim()) return; tabloGir(d, +g.dataset.yil, g.value); };
      g.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); dene(); } };
      g.onchange = dene;
    });
    if (tamam(d)) hesapBagla(d);
  }

  function tabloGir(d, y, metin) {
    const s = kontrol(d, y, metin);
    if (s.ok) { D.deger[d.id][y] = s.deger; delete ipucu[`${d.id}-${y}`]; kaydet(); }
    else ipucu[`${d.id}-${y}`] = s.mesaj;
    const bitti = tamam(d);
    ciz();
    if (s.ok && !bitti) { const sonraki = ilkBos(d, y); const g = sonraki && document.querySelector(`.dd-girdi[data-yil="${sonraki}"]`); if (g) g.focus(); }
    else if (!s.ok) { const g = document.querySelector(`.dd-girdi[data-yil="${y}"]`); if (g) { g.value = metin; g.focus(); g.select(); } }
    else $('dd-hesap')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function hesapCiz(d) {
    const h = hesap(d), kh = kendim[d.id] || {}, gos = goster[d.id];
    const k2 = d.k + 1;
    const kendimForm = `<div class="kendim">
        <p><b>Önce kendin hesaplamak ister misin?</b> Her dönemdeki 5 sayıyı topla, 5'e böl. Sonra B'den A'yı çıkar. Hesap makinesi kullanabilirsin.</p>
        <div class="kendim-satir">
          <label>A ortalaması <input type="text" inputmode="${d.isaretli ? 'text' : 'decimal'}" id="dd-k-a" value="${kh.a ?? ''}" autocomplete="off"></label>
          <label>B ortalaması <input type="text" inputmode="${d.isaretli ? 'text' : 'decimal'}" id="dd-k-b" value="${kh.b ?? ''}" autocomplete="off"></label>
          <label>B − A <input type="text" inputmode="text" id="dd-k-f" value="${kh.f ?? ''}" autocomplete="off"></label>
          <button type="button" class="dugme" id="dd-k-kontrol">Kontrol et</button>
        </div>
        <p class="kucuk" id="dd-k-sonuc" aria-live="polite">${kh.sonuc || ''}</p>
      </div>`;
    const tam = `<div class="hesap-adim">
        <p><b>A dönemi (1981–1985) ortalaması</b><br>(${islem(d, h.a)}) ÷ 5 = ${yaz(d, h.ta)} ÷ 5 = <b>${yaz(d, h.oa, k2)} ${d.birim}</b></p>
        <p><b>B dönemi (2021–2025) ortalaması</b><br>(${islem(d, h.b)}) ÷ 5 = ${yaz(d, h.tb)} ÷ 5 = <b>${yaz(d, h.ob, k2)} ${d.birim}</b></p>
        <p><b>Değişim: B − A</b><br>${yaz(d, h.ob, k2)} − ${h.oa < 0 ? `(${yaz(d, h.oa, k2)})` : sayiYaz(h.oa, k2)} = <b class="buyuk-sonuc ${h.fark >= 0 ? 'art' : 'azal'}">${farkYaz(h.fark, 2)} ${d.birim}</b> → ${yon(h.fark)}</p>
        ${h.yuzde != null && !d.isaretli ? `<p><b>Yüzde değişim</b><br>(B − A) ÷ A × 100 = ${farkYaz(h.fark, 2)} ÷ ${sayiYaz(h.oa, k2)} × 100 ≈ <b>%${sayiYaz(Math.abs(h.yuzde), 1)} ${h.yuzde >= 0 ? 'artış' : 'azalış'}</b></p>` : ''}
        ${d.isaretli ? '<p class="kucuk">Sıcaklık farkları için yüzde hesaplanmaz: buradaki sıfır, "hiç sıcaklık yok" demek değil, 1951–1980 ortalaması demektir.</p>' : ''}
        <p class="kucuk">Yuvarlamayı en sona bıraktık. Ortalamaları bir basamak fazla yazdık ki sonuç kaymasın.</p>
      </div>`;
    return `<div class="hesap" id="dd-hesap"><h4>🧮 Dosya çözüldü! Şimdi hesap zamanı</h4>${kendimForm}
      ${gos ? tam : '<button type="button" class="dugme ana" id="dd-goster">Hesabı adım adım göster</button>'}
      ${gos && D.tahmin ? '<p class="sonraki">Sonucunu tahmininle karşılaştırmak için 3. adıma in. ⬇</p>' : ''}</div>`;
  }
  function hesapBagla(d) {
    if ($('dd-goster')) $('dd-goster').onclick = () => { goster[d.id] = true; ciz(); $('dd-hesap')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
    $('dd-k-kontrol').onclick = () => {
      const h = hesap(d), tol = 0.5 * Math.pow(10, -d.k) + 1e-9;
      const a = $('dd-k-a').value, b = $('dd-k-b').value, f = $('dd-k-f').value;
      const iyi = (girdi, dogru) => { const x = oku(girdi); return Number.isNaN(x) ? null : Math.abs(x - dogru) <= tol; };
      const s = [['A ortalaması', iyi(a, h.oa)], ['B ortalaması', iyi(b, h.ob)], ['B − A', iyi(f, h.fark)]];
      const yazi = s.map(([ad, ok]) => `${ok === true ? '✓' : ok === false ? '✗' : '–'} ${ad}`).join(' · ');
      const hepsi = s.every(([, ok]) => ok);
      kendim[d.id] = { a, b, f, sonuc: hepsi ? `${yazi}. Harika, hepsi doğru! 🎉` : `${yazi}. ${s.some(([, ok]) => ok === false) ? 'İşaretlere ve virgülden sonraki basamaklara dikkat et; yuvarlamayı en sona bırak.' : 'Boş kutuları da doldur.'}` };
      if (hepsi) goster[d.id] = true;
      ciz();
    };
  }

  /* 3. Karşılaştır */
  function karsilastirCiz() {
    const kap = $('dd-karsilastir'), t = D.tahmin;
    if (!t) { kap.innerHTML = `<div class="adim-bas soluk"><span class="adim-no">3</span><div><h3>Sonuçlarını karşılaştır</h3><p>🔒 Tahminlerini kaydedip dosyaları çözünce burası açılacak.</p></div></div>`; return; }
    const kilitli = (ne) => `<div class="kars-kart kilitli"><p>🔒 ${ne}</p></div>`;
    const hazir = (...l) => l.every((id) => tamam(DS[id]));
    const parca = [];

    // 1. Türkiye mi, Dünya mı?
    if (hazir('tr', 'dn')) {
      const ft = hesap(DS.tr).fark, fd = hesap(DS.dn).fark;
      const gercekCevap = Math.abs(ft - fd) < 0.1 ? 'ayni' : ft > fd ? 'turkiye' : 'dunya';
      const ad = { turkiye: 'Türkiye daha çok', dunya: 'Dünya daha çok', ayni: 'Aşağı yukarı aynı' };
      const tuttu = t.isinma === gercekCevap;
      parca.push(`<div class="kars-kart"><h4>🌡️ Türkiye mi, Dünya mı daha çok ısındı?</h4>
        ${cubukGrafik([{ ad: 'Türkiye', v: ft, renk: '#0A7A6E' }, { ad: 'Dünya', v: fd, renk: '#24527A' }])}
        <p class="tahmin-sonuc ${tuttu ? 'tuttu' : 'tutmadi'}">Senin tahminin: <b>${ad[t.isinma]}</b> ${tuttu ? '✓ Tahminin verilerle uyuştu!' : '✗ Veriler başka bir şey gösterdi. Bu da bilimin bir parçası: tahmin edip veriyle sınarız.'}</p>
        <p>İki dönem arasında Türkiye <b>${farkYaz(ft, 2)} °C</b>, bütün Dünya <b>${farkYaz(fd, 2)} °C</b> ısındı. ${fd > 0 && ft > fd ? `Türkiye'deki ısınma, Dünya ortalamasının yaklaşık <b>${sayiYaz(ft / fd, 1)} katı</b>.` : ''}</p>
        <p class="kucuk">Neden? Karalar denizlerden hızlı ısınır. Dünya ortalamasında okyanuslar da var; Türkiye ise bir kara ülkesi ve hızlı ısınan Akdeniz bölgesinde.</p></div>`);
    } else parca.push(kilitli('Türkiye sıcaklığı ve Dünya sıcaklığı dosyalarını çöz.'));

    // 2. CO₂
    if (hazir('co2')) {
      const h = hesap(DS.co2);
      parca.push(`<div class="kars-kart"><h4>🏭 Havadaki CO₂ ne kadar arttı?</h4>
        ${yuzdeCubuk(t.co2, h.yuzde, 'artış')}
        <p>Eylül ayında havadaki CO₂ ortalaması <b>${sayiYaz(h.oa, 1)} ppm</b>'den <b>${sayiYaz(h.ob, 1)} ppm</b>'e çıktı: <b>${farkYaz(h.fark, 1)} ppm</b>, yani yaklaşık <b>%${sayiYaz(h.yuzde, 0)}</b> artış.</p>
        <p class="tahmin-sonuc ${Math.abs(t.co2 - h.yuzde) <= 10 ? 'tuttu' : 'tutmadi'}">Senin tahminin: <b>%${t.co2}</b>. ${yakinlik(t.co2, h.yuzde, 'artış')}</p></div>`);
    } else parca.push(kilitli('Havadaki CO₂ dosyasını çöz.'));

    // 3. Buz
    if (hazir('buz')) {
      const h = hesap(DS.buz), kayip = -h.yuzde;
      parca.push(`<div class="kars-kart"><h4>🧊 Deniz buzunun ne kadarı kayboldu?</h4>
        <div class="buz-ikili">${buzKare(100 - t.buz, `Senin tahminin: %${t.buz} kayıp`)}${buzKare(100 - kayip, `Gerçek: %${sayiYaz(kayip, 0)} kayıp`)}</div>
        <p>Eylül'de Kuzey Kutbu'ndaki deniz buzu ortalama <b>${sayiYaz(h.oa, 2)}</b> milyon km²'den <b>${sayiYaz(h.ob, 2)}</b> milyon km²'ye indi: <b>${farkYaz(h.fark, 2)} milyon km²</b>, yaklaşık <b>%${sayiYaz(kayip, 0)}</b> azalma. Kaybolan buz, yaklaşık <b>${sayiYaz(-h.fark / 0.783562, 1)} Türkiye</b> büyüklüğünde.</p>
        <p class="tahmin-sonuc ${Math.abs(t.buz - kayip) <= 10 ? 'tuttu' : 'tutmadi'}">Senin tahminin: <b>%${t.buz}</b>. ${yakinlik(t.buz, kayip, 'kayıp')}</p></div>`);
    } else parca.push(kilitli('Kutup deniz buzu dosyasını çöz.'));

    // Dedektif notları
    const notlar = [];
    if (hazir('tr')) {
      const sa = D.ikiYil?.a ?? 1981, sb = D.ikiYil?.b ?? 2021;
      notlar.push(`<div class="not-kart"><h5>🔎 Sadece iki yıla baksaydın?</h5>
        <p>Bir yıl A döneminden, bir yıl B döneminden seç:
        <select id="dd-yil-a" aria-label="A dönemi yılı">${A_YIL.map((y) => `<option${y === sa ? ' selected' : ''}>${y}</option>`).join('')}</select> →
        <select id="dd-yil-b" aria-label="B dönemi yılı">${B_YIL.map((y) => `<option${y === sb ? ' selected' : ''}>${y}</option>`).join('')}</select></p>
        <p id="dd-iki-yil" aria-live="polite">${ikiYil(sa, sb)}</p>
        <p class="kucuk">Tek tek yıllar inip çıkar: bazı yıllar sıcak, bazıları serin geçer. Bu yüzden birkaç yılın ortalamasını karşılaştırmak daha güvenilir sonuç verir.</p></div>`);
    }
    if (hazir('co2', 'buz')) {
      notlar.push(`<div class="not-kart"><h5>🔗 CO₂ arttı, buz azaldı. Bu bir kanıt mı?</h5>
        <p>İki ölçüm ters yönde değişti. Ama iki şeyin aynı zamanda değişmesi, tek başına birinin diğerine neden olduğunu kanıtlamaz. Bilim insanları bağlantıyı anlamak için başka ölçümlere ve deneylere de bakar.</p>
        <p class="kucuk">Sera etkisini <a href="temel-kavramlar.html">Bilgi Köşesi</a>'nde ve <a href="atolye.html">Mini Bilim Atölyesi</a>'nde inceleyebilirsin.</p></div>`);
    }
    if (DOSYALAR.every(tamam)) {
      notlar.push(`<div class="not-kart"><h5>🧭 Araştırmanın sınırları ve yeni sorun</h5>
        <p>Türkiye sıcaklığı 12 noktadan hesaplanıyor; bu yüzden her şehirde aynı değişimin olduğunu söyleyemeyiz. Ayrıca aradaki 35 yıla bakmadık.</p>
        <p><b>Yeni bir soru:</b> Türkiye'nin her bölgesi aynı mı ısındı? <a href="turkiye.html">Türkiye sayfasında</a> yedi bölgeyi karşılaştır.</p></div>`);
    }

    kap.innerHTML = `
      <div class="adim-bas"><span class="adim-no">3</span><div><h3>Sonuçlarını karşılaştır</h3><p>Bulduğun sayılarla hesaplanan gerçek sonuçlar ve senin tahminlerin. Her dosyayı çözdükçe yeni bir sonuç açılır.</p></div></div>
      <div class="kars-izgara">${parca.join('')}</div>
      ${notlar.length ? `<h4 class="notlar-bas">Dedektif notları</h4><div class="notlar">${notlar.join('')}</div>` : ''}`;
    if ($('dd-yil-a')) {
      const yenile = () => { D.ikiYil = { a: +$('dd-yil-a').value, b: +$('dd-yil-b').value }; kaydet(); $('dd-iki-yil').innerHTML = ikiYil(D.ikiYil.a, D.ikiYil.b); };
      $('dd-yil-a').onchange = yenile; $('dd-yil-b').onchange = yenile;
    }
  }
  function ikiYil(a, b) {
    const va = D.deger.tr[a], vb = D.deger.tr[b], f = vb - va, ort = hesap(DS.tr).fark;
    return `Türkiye için ${b} − ${a}: ${isaretYaz(vb, 2)} − ${va < 0 ? `(${isaretYaz(va, 2)})` : sayiYaz(va, 2)} = <b>${farkYaz(f, 2)} °C</b>. Beş yıllık ortalamalarla bulduğun değişim <b>${farkYaz(ort, 2)} °C</b>. Fark: <b>${sayiYaz(Math.abs(ort - f), 2)} °C</b>. Seçtiğin yıllar sonucu ${Math.abs(ort - f) < 0.1 ? 'pek değiştirmedi' : 'değiştirdi'}.`;
  }
  function yakinlik(tahmin, gercekY, ne) {
    const f = Math.abs(tahmin - gercekY);
    if (f <= 5) return 'Çok yakın, harika dedektiflik! 🎯';
    if (f <= 10) return 'Gerçeğe oldukça yakın!';
    return tahmin > gercekY ? `Gerçek ${ne}, tahmininden daha az çıktı.` : `Gerçek ${ne}, tahmininden daha fazla çıktı.`;
  }
  function cubukGrafik(l) {
    const W = 360, H = 250, sol = 40, alt = 30, ust = 30, maks = Math.max(1, Math.ceil(Math.max(...l.map((x) => x.v)) / 0.5) * 0.5 + 0.0001);
    const min = Math.min(0, Math.floor(Math.min(...l.map((x) => x.v)) / 0.5) * 0.5);
    const y = (v) => ust + (H - alt - ust) * (maks - v) / (maks - min);
    let iz = ''; for (let v = min; v <= maks + 1e-9; v += 0.5) iz += `<line x1="${sol}" x2="${W - 10}" y1="${y(v)}" y2="${y(v)}" stroke="${Math.abs(v) < 1e-9 ? '#23264A' : '#D5DCE4'}" stroke-width="${Math.abs(v) < 1e-9 ? 2 : 1}"/><text x="${sol - 8}" y="${y(v) + 4}" text-anchor="end" font-size="13" font-weight="700" fill="#565D80">${sayiYaz(v, 1)}</text>`;
    const gw = (W - sol - 10) / l.length, bw = Math.min(100, gw * 0.55);
    const cub = l.map((x, i) => { const cx = sol + gw * (i + 0.5), y0 = y(0), y1 = y(x.v); return `<rect x="${cx - bw / 2}" y="${Math.min(y0, y1)}" width="${bw}" height="${Math.abs(y1 - y0)}" fill="${x.renk}" rx="4"/><text x="${cx}" y="${Math.min(y0, y1) - 8}" text-anchor="middle" font-size="19" font-weight="800" fill="#23264A">${farkYaz(x.v, 2)} °C</text><text x="${cx}" y="${H - 10}" text-anchor="middle" font-size="16" font-weight="800" fill="#23264A">${x.ad}</text>`; }).join('');
    return `<svg class="dd-grafik" viewBox="0 0 ${W} ${H}" role="img" aria-label="Sıcaklık değişimi: ${l.map((x) => `${x.ad} ${farkYaz(x.v, 2)} derece`).join(', ')}"><text x="4" y="16" font-size="13" font-weight="800" fill="#565D80">°C değişim (B − A)</text>${iz}${cub}</svg>`;
  }
  function yuzdeCubuk(tahmin, gercekY, ne) {
    return `<div class="yuzde-cubuk" role="img" aria-label="Tahmin yüzde ${tahmin}, gerçek ${ne} yüzde ${Math.round(gercekY)}">
      <div class="iz"><div class="dolu" style="width:${Math.min(100, gercekY)}%"></div>
      <span class="isaret tahmin" style="left:${tahmin}%"><span>Senin tahminin %${tahmin}</span></span>
      <span class="isaret gercek" style="left:${Math.min(100, gercekY)}%"><span>Gerçek %${sayiYaz(gercekY, 0)}</span></span></div>
      <div class="olcek"><span>%0</span><span>%50</span><span>%100</span></div></div>`;
  }

  /* ---------- Dedektif defteri (makinelerin altında yüzen çubuk) ---------- */
  function gorevBaslat(id, yil) {
    const d = DS[id];
    if (yil == null) return;
    gorev = { dosya: id, yil, mesaj: '', bitti: false };
    veriYukle(d).then(() => {
      makineAc(d.makine);
      if (location.hash !== '#' + d.makine) history.replaceState(null, '', '#' + d.makine);
      defterCiz(true);
      $(d.makine).scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  function makineyiGetir() {
    const d = DS[gorev.dosya], M = MAKINELER[d.makine], y = gorev.yil;
    const bekle = () => {
      if (d.makine === 'sicaklik' && !M.durum().hazir) return setTimeout(bekle, 80);
      if (d.makine === 'buz' && !M.durum().hazir) return setTimeout(bekle, 80);
      M.durdur();
      if (d.makine === 'sicaklik') M.yilSec(window.SICAKLIK.dunya.yillar.indexOf(y));
      else if (d.makine === 'buz') M.yilSec(window.BUZ.harita.yillar.indexOf(y));
      else { const [iy, ia] = window.CO2.mbl.ilk.split('-').map(Number); M.ayaSec((y - iy) * 12 + (9 - ia)); }
    };
    bekle();
  }
  function defterCiz(odak) {
    const el = $('defter');
    const gorun = gorev && acikMakine !== 'dedektif';
    el.hidden = !gorun; document.body.classList.toggle('defter-acik', !!gorun);
    if (!gorun) return;
    const d = DS[gorev.dosya], n = kacTane(d), yer = acikMakine === d.makine;
    const ust = `<div class="defter-ust"><b>🔍 Dedektif defteri</b><span>${d.ad} · ${n}/10</span><button type="button" class="defter-kapat" id="df-kapat" aria-label="Defteri kapat">×</button></div>`;
    let govde;
    if (gorev.bitti) govde = `<p class="defter-mesaj iyi">🎉 Dosya çözüldü! On sayının hepsini buldun.</p><div class="defter-satir"><button type="button" class="dugme ana" id="df-don">Sonucu gör ◀ Deftere dön</button></div>`;
    else if (!yer) govde = `<p>Bu sayılar <b>${MAKINE_ADI[d.makine]}</b> makinesinde.</p><div class="defter-satir"><button type="button" class="dugme ana" id="df-makine">Makineye git</button><button type="button" class="dugme" id="df-don">◀ Deftere dön</button></div>`;
    else govde = `<p class="defter-gorev">Makinede <b>${gorev.yil}</b> yılını${d.ay ? ' ve <b>Eylül</b> ayını' : ''} seç. ${d.nerede.split('. ').slice(1).join('. ')}</p>
      <div class="defter-satir">
        <label class="defter-etiket">${gorev.yil}${d.ay ? ' Eylül' : ''}: <input type="text" inputmode="${d.isaretli ? 'text' : 'decimal'}" id="df-girdi" autocomplete="off" placeholder="?"></label><span class="birim">${d.birim}</span>
        <button type="button" class="dugme ana" id="df-yaz"><span class="uzun">Deftere yaz</span><span class="kisa">Yaz</span></button>
        <button type="button" class="dugme" id="df-getir" title="Makineyi bu yıla getirir"><span class="uzun">Bu yıla götür</span><span class="kisa">Götür</span></button>
        <button type="button" class="dugme" id="df-don">◀ <span class="uzun">Deftere dön</span><span class="kisa">Defter</span></button>
      </div>
      <p class="defter-mesaj ${gorev.iyi ? 'iyi' : ''}" aria-live="polite">${gorev.mesaj || ''}</p>`;
    el.innerHTML = ust + govde;
    $('df-kapat').onclick = () => { gorev = null; defterCiz(); };
    if ($('df-don')) $('df-don').onclick = deftereDon;
    if ($('df-makine')) $('df-makine').onclick = () => gorevBaslat(d.id, gorev.yil);
    if ($('df-getir')) $('df-getir').onclick = makineyiGetir;
    if ($('df-yaz')) {
      const g = $('df-girdi');
      const yazBas = () => {
        if (!g.value.trim()) { gorev.mesaj = 'Önce makinedeki sayıyı kutuya yaz.'; gorev.iyi = false; defterCiz(true); return; }
        const s = kontrol(d, gorev.yil, g.value);
        if (s.ok) {
          D.deger[d.id][gorev.yil] = s.deger; delete ipucu[`${d.id}-${gorev.yil}`]; kaydet();
          const once = gorev.yil, sonraki = ilkBos(d, once);
          gorev.iyi = true;
          if (sonraki == null) { gorev.bitti = true; gorev.mesaj = ''; }
          else { gorev.mesaj = `✓ ${once}: ${yaz(d, s.deger)} ${d.birim} deftere yazıldı. Sıradaki yıl: ${sonraki}${once <= 1985 && sonraki >= 2021 ? ' (B dönemine geçtin!)' : ''}`; gorev.yil = sonraki; }
          ciz();
        } else { gorev.mesaj = '💡 ' + s.mesaj; gorev.iyi = false; defterCiz(true); $('df-girdi').value = g.value; }
      };
      $('df-yaz').onclick = yazBas;
      g.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); yazBas(); } };
      if (odak) setTimeout(() => $('df-girdi')?.focus({ preventScroll: true }), 0);
    }
  }
  function deftereDon() {
    const d = gorev ? gorev.dosya : acik;
    gorev = null; acik = d;
    makineAc('dedektif');
    if (location.hash !== '#dedektif') history.replaceState(null, '', '#dedektif');
    ciz();
    setTimeout(() => ($('dd-hesap') || $('dd-dosya') || $('dedektif')).scrollIntoView({ behavior: 'smooth', block: 'start' }), 30);
  }

  /* ---------- Baştan başla ---------- */
  function sifirCiz(onay) {
    $('dd-sifir').innerHTML = onay
      ? `<span>Tahminlerin ve bulduğun bütün sayılar silinsin mi?</span> <button type="button" class="dugme" id="dd-sifir-evet">Evet, sil</button> <button type="button" class="dugme" id="dd-sifir-hayir">Vazgeç</button>`
      : `<button type="button" class="dugme kucuk-dugme" id="dd-sifir-bas">Baştan başla</button>`;
    if (onay) {
      $('dd-sifir-evet').onclick = () => { D = bos(); kaydet(); acik = null; gorev = null; kendim = {}; goster = {}; ipucu = {}; Object.assign(tahminTaslak, { isinma: null, co2: 50, buz: 50, neden: '' }); ciz(); sifirCiz(false); };
      $('dd-sifir-hayir').onclick = () => sifirCiz(false);
    } else $('dd-sifir-bas').onclick = () => sifirCiz(true);
  }

  /* ---------- Hepsini çiz ---------- */
  function ciz() {
    rozetCiz(); tahminCiz(); arastirCiz(); karsilastirCiz(); defterCiz();
  }
  let kuruldu = false;
  function baslat() { if (!kuruldu) { kuruldu = true; sifirCiz(false); } ciz(); }
  // Sekme değişince (makineAc'tan sonra çalışsın diye bir tık bekle)
  window.addEventListener('hashchange', () => setTimeout(() => { if (kuruldu && acikMakine === 'dedektif') ciz(); else defterCiz(); }, 0));
  return { baslat, durdur: () => {}, boyut: () => {}, defterCiz, durum: () => ({ D, acik, gorev }) };
})();
