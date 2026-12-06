/* Oyunların ortak yardımcıları: perde (başlangıç/ara/bitiş ekranı), Termo ipucu, ses, rozet kaydı.
   ortak.js'ten sonra yüklenir (termoSVG, ikonSVG oradan gelir). */
const Oyun = (() => {
  const sahne = () => document.querySelector('.sahne');

  /* Perde: içerik + düğmeler. Seçilen düğmenin değeriyle çözülür. */
  function perde(icerik, dugmeler = [{ yazi: 'Başla', deger: 'tamam' }]) {
    return new Promise((coz) => {
      const p = document.createElement('div');
      p.className = 'perde';
      p.innerHTML = `<div class="perde-kart">${icerik}<div class="perde-dugmeler"></div></div>`;
      const kutu = p.querySelector('.perde-dugmeler');
      dugmeler.forEach((d) => {
        const b = document.createElement(d.href ? 'a' : 'button');
        b.className = 'dugme ' + (d.sinif || '');
        b.textContent = d.yazi;
        if (d.href) b.href = d.href;
        else b.onclick = () => { ses.tik(); p.remove(); coz(d.deger); };
        kutu.appendChild(b);
      });
      document.querySelectorAll('.ipucu').forEach((x) => x.remove());
      sahne().appendChild(p);
      p.querySelectorAll('[data-termo]').forEach((el) => (el.innerHTML = termoSVG(el.dataset.termo)));
      p.querySelectorAll('[data-ikon]').forEach((el) => (el.innerHTML = ikonSVG(el.dataset.ikon)));
    });
  }

  /* Termo'dan kısa ipucu balonu */
  let ipucuZaman;
  function ipucu(metin, durum = 'mutlu', sure = 2800) {
    document.querySelectorAll('.ipucu').forEach((x) => x.remove());
    clearTimeout(ipucuZaman);
    const d = document.createElement('div');
    d.className = 'ipucu';
    d.innerHTML = `<span class="termo">${termoSVG(durum)}</span><span>${metin}</span>`;
    sahne().appendChild(d);
    ipucuZaman = setTimeout(() => d.remove(), sure);
  }

  /* Yumuşak sesler (Web Audio). Ses düğmesiyle kapatılabilir. */
  let ctx = null, acik = localStorage.getItem('iklimsitesi_ses') !== 'kapali';
  function ton(f, sure = 0.12, tur = 'sine', gecikme = 0, hacim = 0.08) {
    if (!acik) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + gecikme;
      o.type = tur; o.frequency.value = f;
      g.gain.setValueAtTime(hacim, t); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + sure);
    } catch (e) { /* ses yoksa sessiz devam */ }
  }
  const ses = {
    tik: () => ton(660, 0.06, 'triangle'),
    dogru: () => { ton(523, 0.12, 'triangle'); ton(784, 0.16, 'triangle', 0.09); },
    hafif: () => ton(300, 0.14, 'sine', 0, 0.05),
    topla: () => ton(880, 0.08, 'sine', 0, 0.05),
    rozet: () => [523, 659, 784, 1047].forEach((f, i) => ton(f, 0.22, 'triangle', i * 0.1, 0.09)),
  };
  function sesDugmesi(el) {
    const yaz = () => (el.textContent = acik ? '🔊' : '🔇');
    el.onclick = () => { acik = !acik; localStorage.setItem('iklimsitesi_ses', acik ? 'acik' : 'kapali'); yaz(); };
    yaz();
  }

  /* Bitiş ekranı: yıldız, özet, rozet, gerçek hayat görevi. En iyi sonuç cihazda saklanır (kişisel bilgi yok). */
  function bitir({ ad, baslik, yildiz, metin = '', ozet = [], gorev, rozetAdi }) {
    const kayit = JSON.parse(localStorage.getItem('iklimsitesi_oyunlar') || '{}');
    const enIyi = Math.max(kayit[ad] || 0, yildiz);
    kayit[ad] = enIyi;
    localStorage.setItem('iklimsitesi_oyunlar', JSON.stringify(kayit));
    if (yildiz > 0) ses.rozet();
    const y = [1, 2, 3].map((i) => `<span class="${i <= yildiz ? '' : 'bos'}">★</span>`).join('');
    return perde(`
      <span class="termo" data-termo="${yildiz >= 2 ? 'serin' : 'mutlu'}"></span>
      <h2>${baslik}</h2>
      <div class="yildizlar">${y}</div>
      ${rozetAdi && yildiz > 0 ? `<p>🏅 <b>${rozetAdi}</b> rozetini kazandın!</p>` : ''}
      ${metin ? `<p>${metin}</p>` : ''}
      ${ozet.length ? `<div class="ozet">${ozet.map((o) => `<span>${o}</span>`).join('')}</div>` : ''}
      ${gorev ? `<div class="gorev-kart"><b>🌍 Gerçek hayat görevi</b>${gorev}</div>` : ''}`,
      [{ yazi: 'Tekrar oyna', deger: 'tekrar' }, { yazi: 'Oyunlara dön', href: 'index.html', sinif: 'ikinci' }]);
  }

  const karistir = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  document.addEventListener('DOMContentLoaded', () => {
    const s = document.querySelector('.ses-dugme');
    if (s) sesDugmesi(s);
  });

  const ipucuKapat = () => document.querySelectorAll('.ipucu').forEach((x) => x.remove());
  return { perde, ipucu, ipucuKapat, ses, bitir, karistir };
})();
