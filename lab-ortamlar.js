/* Laboratuvar ortamları: koşullar, canlılar (özellikleri ve 3D modelleri) ve sahneler.
   laboratuvar.html bu dosyayı kullanır. Global: LAB_ORTAMLAR
   Not: Canlıların "rahat" aralıkları yaklaşıktır ve benzetim için basitleştirilmiştir.
   Bu dosyayı Claude Code yazdı; raporda beyan edilecek. */
(() => {
  const T = THREE;

  /* ---------- Model yardımcıları: her tür kendi malzemelerini alır (renk solması için) ---------- */
  function yardim() {
    const cache = new Map();
    const m = (renk, ek = {}) => { const k = renk + JSON.stringify(ek); if (!cache.has(k)) cache.set(k, new T.MeshLambertMaterial({ color: renk, flatShading: true, ...ek })); return cache.get(k); };
    const at = (o, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.set(rx, ry, rz); return o; };
    return {
      m, at,
      K: (r, c, s = 8) => new T.Mesh(new T.SphereGeometry(r, s, Math.max(4, s - 2)), m(c)),
      S: (r1, r2, h, c, s = 8) => new T.Mesh(new T.CylinderGeometry(r1, r2, h, s), m(c)),
      C: (r, h, c, s = 7) => new T.Mesh(new T.ConeGeometry(r, h, s), m(c)),
      B: (w, h, d, c) => new T.Mesh(new T.BoxGeometry(w, h, d), m(c)),
      G: (...ch) => { const g = new T.Group(); ch.flat(Infinity).forEach((c) => c && g.add(c)); return g; },
    };
  }

  /* ---------- Ortak modeller ---------- */
  const MODEL = {
    solucan: (h) => h.G([0, 1, 2, 3, 4, 5].map((i) => h.at(h.K(0.1, i % 2 ? '#E58C8A' : '#D9787A', 6), (i - 2.5) * 0.15, Math.sin(i * 0.9) * 0.08 + 0.02, Math.cos(i * 0.7) * 0.06))),
    mantar: (renk) => (h) => h.G(h.at(h.S(0.08, 0.11, 0.42, '#F4EDE0', 6), 0, 0.21, 0), h.at(h.K(0.3, renk, 9), 0, 0.42, 0, 1, 0.55, 1),
      h.at(h.K(0.05, '#FFFFFF', 5), 0.12, 0.56, 0.05), h.at(h.K(0.04, '#FFFFFF', 5), -0.1, 0.55, -0.08), h.at(h.K(0.035, '#FFFFFF', 5), 0, 0.59, -0.15)),
    bakteri: (h) => h.G([0, 1, 2, 3, 4, 5, 6].map((i) => h.at(h.K(0.07, i % 2 ? '#BFF0B8' : '#E8F7A6', 5), Math.cos(i * 2.4) * 0.25, 0.06 + (i % 3) * 0.05, Math.sin(i * 2.4) * 0.25))),
    salyangoz: (kabuk) => (h) => h.G(h.at(h.K(0.15, '#D9C9A3', 6), 0, 0.09, 0.18, 1, 0.55, 2.1), h.at(h.K(0.22, kabuk, 8), 0, 0.27, -0.02, 1, 1, 0.9),
      h.at(h.K(0.12, '#8C5A2B', 6), 0.12, 0.3, -0.02, 0.6, 0.9, 0.8), h.at(h.S(0.015, 0.015, 0.16, '#D9C9A3', 4), 0.05, 0.22, 0.42, 1, 1, 1, 0.5), h.at(h.S(0.015, 0.015, 0.16, '#D9C9A3', 4), -0.05, 0.22, 0.42, 1, 1, 1, 0.5)),
    kanat: (h, renk, x, s = 1) => h.at(h.B(0.5 * s, 0.02, 0.28 * s, renk), x, 0, 0),
  };

  /* ---------- Yuvarlak arazi (diorama) ---------- */
  function diskArazi(r, parca, yfn, renk, sabitRenk) {
    const g = new T.PlaneGeometry(r * 2, r * 2, parca, parca);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), z = p.getZ(i); const d = Math.hypot(x, z);
      if (d > r) { x *= r / d; z *= r / d; p.setX(i, x); p.setZ(i, z); }
      p.setY(i, yfn(x, z));
    }
    const ng = g.toNonIndexed();
    if (!sabitRenk) {
      const q = ng.attributes.position, renkler = new Float32Array(q.count * 3), c = new T.Color();
      for (let i = 0; i < q.count; i += 3) {
        const y = (q.getY(i) + q.getY(i + 1) + q.getY(i + 2)) / 3, x = (q.getX(i) + q.getX(i + 1) + q.getX(i + 2)) / 3, z = (q.getZ(i) + q.getZ(i + 1) + q.getZ(i + 2)) / 3;
        c.set(renk(y, x, z));
        for (let k = 0; k < 3; k++) { renkler[(i + k) * 3] = c.r; renkler[(i + k) * 3 + 1] = c.g; renkler[(i + k) * 3 + 2] = c.b; }
      }
      ng.setAttribute('color', new T.BufferAttribute(renkler, 3));
    }
    ng.computeVertexNormals();
    return new T.Mesh(ng, sabitRenk ? new T.MeshLambertMaterial({ color: sabitRenk, flatShading: true }) : new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  }
  /* Diorama yan duvarı: üst kenar arazinin kenarını izler, alt kenar tabana iner */
  function etek(kok, yfn, renk = '#8A6E4B', r = 10, alt = -3.4) {
    const n = 120, poz = [], idx = [];
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r; poz.push(x, yfn(x * 0.998, z * 0.998), z, x, alt, z); }
    for (let i = 0; i < n; i++) { const a = 2 * i; idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(poz, 3)); g.setIndex(idx); g.computeVertexNormals();
    kok.add(new T.Mesh(g, new T.MeshLambertMaterial({ color: renk, side: T.DoubleSide })));
  }
  const rastgeleDisk = (rMin, rMax) => { const a = Math.random() * Math.PI * 2, r = Math.sqrt(rMin * rMin + Math.random() * (rMax * rMax - rMin * rMin)); return [Math.cos(a) * r, Math.sin(a) * r]; };
  const lerp = (a, b, t) => a + (b - a) * t;
  const sinir = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

  /* ---------- Koşul tanımları ---------- */
  const SICAKLIK = (ad, normal, min, max) => ({ id: 'sicaklik', ad, ikon: '🌡️', birim: ' °C', min, max, adim: 1, normal, tol: 8, az: 'çok soğuk', azIkon: '🥶', cok: 'çok sıcak', cokIkon: '🥵' });
  const ISIK = (ad = 'Işık', normal = 65) => ({ id: 'isik', ad, ikon: '☀️', birim: ' %', min: 0, max: 100, adim: 5, normal, tol: 35, az: 'ışık az', azIkon: '🌑', cok: 'ışık çok fazla', cokIkon: '🔆' });
  const SU = (ad, normal, az, cok = 'çok ıslak') => ({ id: 'su', ad, ikon: '💧', birim: ' %', min: 0, max: 100, adim: 5, normal, tol: 30, az, azIkon: '🏜️', cok, cokIkon: '💦' });
  const isinma = (ek = []) => [{ ad: 'Normal', normal: true }, { ad: '+1,5 °C', ayar: { sicaklik: 1.5 }, goreli: true }, { ad: '+2 °C', ayar: { sicaklik: 2 }, goreli: true }, { ad: '+4 °C', ayar: { sicaklik: 4 }, goreli: true }, ...ek];

  /* =====================================================================
     1. CAM KAVANOZ BAHÇESİ
     ===================================================================== */
  const kavanoz = {
    id: 'kavanoz', ad: 'Cam kavanoz bahçesi', emoji: '🫙', renk: '#DDF5E7', kisa: 'Kapağı kapalı küçük bir dünya', ozel: 'hava',
    kosullar: [SICAKLIK('Sıcaklık', 21, 2, 40), SU('Nem', 60, 'çok kuru'), ISIK('Işık', 60)],
    senaryolar: isinma([{ ad: 'Kapak açık kaldı', ayar: { su: 25 } }, { ad: 'Karanlık dolap', ayar: { isik: 5 } }, { ad: 'Güneşli pencere', ayar: { isik: 100, sicaklik: 31 } }]),
    turler: [
      { id: 'yosun', ad: 'Yosun', emoji: '🌱', tip: 'uretici', hareket: 'sabit', bolge: 'zemin', max: 10, hazir: 6, rahat: { sicaklik: [8, 25], su: [50, 100], isik: [15, 70] },
        model: (h) => h.G(h.at(h.K(0.45, '#5E9E3A', 7), 0, 0.08, 0, 1, 0.4, 1), h.at(h.K(0.32, '#76B84A', 7), 0.38, 0.08, 0.2, 1, 0.45, 1), h.at(h.K(0.3, '#4E8A30', 7), -0.34, 0.06, -0.18, 1, 0.42, 1)) },
      { id: 'egrelti', ad: 'Eğrelti otu', emoji: '🌿', tip: 'uretici', hareket: 'sabit', bolge: 'zemin', max: 6, hazir: 3, rahat: { sicaklik: [14, 27], su: [50, 95], isik: [20, 70] },
        model: (h) => h.G([0, 1, 2, 3, 4, 5].map((i) => { const a = i / 6 * Math.PI * 2; return h.at(h.C(0.2, 1.5, i % 2 ? '#3F9A45' : '#4FAE52', 4), Math.sin(a) * 0.32, 0.62, Math.cos(a) * 0.32, 1, 1, 0.35, Math.cos(a) * 0.55, a, -Math.sin(a) * 0.55); })) },
      { id: 'fittonya', ad: 'Fittonya', emoji: '🪴', tip: 'uretici', hareket: 'sabit', bolge: 'zemin', max: 6, hazir: 3, rahat: { sicaklik: [17, 29], su: [55, 95], isik: [25, 75] },
        model: (h) => h.G(h.at(h.S(0.04, 0.05, 0.4, '#5C8A3A', 5), 0, 0.2, 0), [0, 1, 2, 3, 4].map((i) => { const a = i * 1.26; return h.at(h.K(0.2, i % 2 ? '#4BAA5A' : '#E7739A', 6), Math.cos(a) * 0.22, 0.42 + (i % 2) * 0.06, Math.sin(a) * 0.22, 1, 0.35, 0.7, 0, -a, 0); })) },
      { id: 'salyangoz', ad: 'Salyangoz', emoji: '🐌', tip: 'tuketici', hareket: 'yuru', hiz: 0.25, bolge: 'zemin', max: 5, hazir: 2, yer: ['yosun', 'egrelti', 'fittonya'], rahat: { sicaklik: [10, 26], su: [55, 100] }, model: MODEL.salyangoz('#C98A3E') },
      { id: 'tespih', ad: 'Tespih böceği', emoji: '🪲', tip: 'ayristirici', hareket: 'yuru', hiz: 0.5, bolge: 'zemin', max: 6, hazir: 3, rahat: { sicaklik: [10, 28], su: [50, 100] },
        model: (h) => h.G(h.at(h.K(0.2, '#6E7287', 7), 0, 0.1, 0, 1, 0.5, 1.5), [-0.15, 0, 0.15].map((z) => h.at(h.B(0.36, 0.02, 0.03, '#565A6E'), 0, 0.2, z)), h.at(h.K(0.08, '#565A6E', 5), 0, 0.1, 0.3)) },
      { id: 'solucan', ad: 'Solucan', emoji: '🪱', tip: 'ayristirici', hareket: 'kazi', bolge: 'zemin', max: 5, hazir: 2, rahat: { sicaklik: [8, 24], su: [45, 90] }, model: MODEL.solucan },
      { id: 'mantar', ad: 'Mantar', emoji: '🍄', tip: 'ayristirici', hareket: 'sabit', bolge: 'zemin', max: 5, hazir: 2, rahat: { sicaklik: [8, 26], su: [60, 100] }, model: MODEL.mantar('#D9534F') },
    ],
    sahne(ctx) {
      const { kok } = ctx, g = O3.gurultu(3);
      const yer = (x, z) => 2.9 + (g(x * 0.35 + 5, z * 0.35 + 5) - 0.5) * 0.7;
      const ayak = new T.Mesh(new T.CylinderGeometry(6.8, 7.2, 3.4, 48), new T.MeshLambertMaterial({ color: '#C9A86A', flatShading: true }));
      ayak.position.y = -1.7; kok.add(ayak);
      const cakil = new T.Mesh(new T.CylinderGeometry(6.05, 6.05, 1.4, 40), new T.MeshLambertMaterial({ color: '#A3A8AE', flatShading: true }));
      cakil.position.y = 0.7; kok.add(cakil);
      const toprakYan = new T.Mesh(new T.CylinderGeometry(6.04, 6.04, 1.3, 40, 1, true), new T.MeshLambertMaterial({ color: '#6B4A2E' }));
      toprakYan.position.y = 2.05; kok.add(toprakYan);
      const toprak = diskArazi(6.03, 36, yer, null, '#6B4A2E'); kok.add(toprak);
      // Cam ve kapak
      const cam = new T.Mesh(new T.CylinderGeometry(6.25, 6.25, 12, 48, 1, true), new T.MeshLambertMaterial({ color: '#DDF3FF', transparent: true, opacity: 0.16, side: T.DoubleSide, depthWrite: false }));
      cam.position.y = 6; cam.renderOrder = 5; kok.add(cam);
      const parilti = new T.Mesh(new T.PlaneGeometry(0.5, 9), new T.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.35, depthWrite: false }));
      parilti.position.set(-4.4, 6.5, 4.4); parilti.rotation.y = -Math.PI / 4; parilti.renderOrder = 6; kok.add(parilti);
      const kapak = new T.Mesh(new T.CylinderGeometry(6.5, 6.5, 0.9, 48), new T.MeshLambertMaterial({ color: '#C9A86A', flatShading: true }));
      kapak.position.y = 12.45; kok.add(kapak);
      // Buğu damlaları (nem)
      const damlaSay = 90, damla = new T.InstancedMesh(new T.SphereGeometry(0.09, 5, 4), new T.MeshLambertMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.6 }), damlaSay), o = new T.Object3D();
      for (let i = 0; i < damlaSay; i++) { const a = Math.random() * Math.PI * 2, y = 3.6 + Math.random() * 8; o.position.set(Math.cos(a) * 6.18, y, Math.sin(a) * 6.18); o.scale.setScalar(0.6 + Math.random() * 0.9); o.updateMatrix(); damla.setMatrixAt(i, o.matrix); }
      damla.renderOrder = 4; kok.add(damla);
      const kuru = new T.Color('#B8925E'), islak = new T.Color('#4E3320');
      return {
        yer, kamera: { uzak: 21, hedefY: 5 },
        nokta(bolge) { const [x, z] = rastgeleDisk(0, 5.1); return { x, y: bolge === 'hava' ? yer(x, z) + 1.5 + Math.random() * 4 : yer(x, z), z }; },
        guncelle(K) {
          const t = sinir(K.su / 100);
          toprak.material.color.copy(kuru).lerp(islak, t); toprakYan.material.color.copy(toprak.material.color);
          damla.count = Math.round(damlaSay * sinir((K.su - 35) / 60));
        },
      };
    },
  };

  /* =====================================================================
     2. GÖLET
     ===================================================================== */
  const golet = {
    id: 'golet', ad: 'Gölet', emoji: '🐸', renk: '#DDF3FF', kisa: 'Küçük bir tatlı su dünyası', ozel: 'o2',
    kosullar: [SICAKLIK('Su sıcaklığı', 18, 2, 34), SU('Su seviyesi', 70, 'su azaldı', 'taşkın'), ISIK('Işık', 65)],
    senaryolar: isinma([{ ad: 'Kurak yaz', ayar: { su: 25, sicaklik: 26 } }, { ad: 'Sıcak hava dalgası', ayar: { sicaklik: 30 } }]),
    turler: [
      { id: 'alg', ad: 'Yeşil alg', emoji: '🟢', tip: 'uretici', hareket: 'yuz', hiz: 0.15, bolge: 'yuzey', max: 8, hazir: 5, rahat: { sicaklik: [10, 32], su: [15, 100], isik: [30, 100] },
        model: (h) => h.G([0, 1, 2, 3, 4, 5].map((i) => h.at(h.K(0.09, i % 2 ? '#7BC96F' : '#A6D96A', 5), Math.cos(i * 1.1) * 0.25, 0.02, Math.sin(i * 1.7) * 0.25))) },
      { id: 'subitkisi', ad: 'Su bitkisi', emoji: '🌿', tip: 'uretici', hareket: 'sabit', bolge: 'dip', max: 8, hazir: 5, rahat: { sicaklik: [6, 27], su: [40, 100], isik: [30, 90] },
        model: (h) => h.G([-0.15, 0.05, 0.2].map((x, i) => h.G(h.at(h.S(0.03, 0.04, 1.3 + i * 0.2, '#2E8B57', 4), x, 0.65 + i * 0.1, 0), [0.3, 0.7, 1.1].map((y) => h.at(h.K(0.12, '#3FA36B', 5), x + 0.08, y, 0, 1, 0.35, 0.6, 0, 0, 0.6))))) },
      { id: 'nilufer', ad: 'Nilüfer', emoji: '🪷', tip: 'uretici', hareket: 'sabit', bolge: 'yuzey', max: 6, hazir: 3, rahat: { sicaklik: [12, 30], su: [40, 100], isik: [45, 100] },
        model: (h) => h.G(h.at(h.S(0.55, 0.55, 0.04, '#3E9B45', 12), 0, 0.02, 0), h.at(h.S(0.35, 0.35, 0.05, '#55B25A', 10), 0.5, 0.02, 0.3), [0, 1, 2, 3, 4].map((i) => h.at(h.C(0.08, 0.3, '#F49AC1', 4), Math.cos(i * 1.26) * 0.08, 0.18, Math.sin(i * 1.26) * 0.08, 1, 1, 1, Math.sin(i * 1.26) * 0.5, 0, -Math.cos(i * 1.26) * 0.5)), h.at(h.K(0.06, '#FFC93C', 5), 0, 0.2, 0)) },
      { id: 'supiresi', ad: 'Su piresi', emoji: '🦐', tip: 'tuketici', hareket: 'yuz', hiz: 0.6, bolge: 'su', max: 8, hazir: 4, yer: ['alg'], o2: 3, rahat: { sicaklik: [8, 26], su: [25, 100] },
        model: (h) => h.G(h.at(h.K(0.1, '#F2A65A', 5), 0, 0, 0, 0.8, 1, 1.1, 0, 0, 0), h.at(h.K(0.03, '#23264A', 4), 0, 0.03, 0.1)) },
      { id: 'susalyangozu', ad: 'Su salyangozu', emoji: '🐌', tip: 'tuketici', hareket: 'yuru', hiz: 0.15, bolge: 'dip', max: 5, hazir: 2, yer: ['subitkisi', 'alg'], o2: 2, rahat: { sicaklik: [8, 28], su: [30, 100] }, model: MODEL.salyangoz('#5A4632') },
      { id: 'sazan', ad: 'Sazan', emoji: '🐟', tip: 'tuketici', hareket: 'yuz', hiz: 0.9, bolge: 'su', max: 4, hazir: 2, yer: ['supiresi', 'subitkisi'], o2: 4, rahat: { sicaklik: [8, 30], su: [45, 100] },
        model: (h) => h.G(h.at(h.K(0.3, '#D9A441', 8), 0, 0, 0, 0.55, 0.7, 1.6), h.at(h.C(0.22, 0.35, '#C38A2E', 4), 0, 0, -0.55, 1, 0.3, 1, -Math.PI / 2), h.at(h.C(0.1, 0.25, '#C38A2E', 4), 0, 0.22, 0, 0.3, 1, 1.2), h.at(h.K(0.05, '#23264A', 4), 0.12, 0.06, 0.38), h.at(h.K(0.05, '#23264A', 4), -0.12, 0.06, 0.38)) },
      { id: 'kurbaga', ad: 'Kurbağa', emoji: '🐸', tip: 'tuketici', hareket: 'zipla', hiz: 0.8, bolge: 'kiyi', max: 4, hazir: 2, yer: ['yusufcuk'], rahat: { sicaklik: [8, 28], su: [35, 100] },
        model: (h) => h.G(h.at(h.K(0.3, '#4DAA48', 8), 0, 0.22, 0, 1, 0.65, 1.15), h.at(h.K(0.1, '#FFFFFF', 5), 0.13, 0.42, 0.22), h.at(h.K(0.1, '#FFFFFF', 5), -0.13, 0.42, 0.22), h.at(h.K(0.05, '#23264A', 4), 0.15, 0.45, 0.3), h.at(h.K(0.05, '#23264A', 4), -0.15, 0.45, 0.3),
          h.at(h.K(0.12, '#3E8E3A', 5), 0.28, 0.08, -0.15, 1, 0.5, 1.6), h.at(h.K(0.12, '#3E8E3A', 5), -0.28, 0.08, -0.15, 1, 0.5, 1.6)) },
      { id: 'yusufcuk', ad: 'Yusufçuk', emoji: '🪽', tip: 'tuketici', hareket: 'uc', hiz: 1.4, bolge: 'hava', max: 5, hazir: 2, yer: ['supiresi'], rahat: { sicaklik: [14, 32], su: [35, 100] },
        model: (h) => { const g = h.G(h.at(h.S(0.04, 0.03, 0.9, '#2F7DD1', 5), 0, 0, -0.1, 1, 1, 1, Math.PI / 2), h.at(h.K(0.08, '#1E5FA8', 5), 0, 0, 0.38)); const k1 = h.G(h.at(h.B(0.7, 0.01, 0.12, '#DDF3FF'), 0.38, 0, 0.12), h.at(h.B(0.6, 0.01, 0.11, '#DDF3FF'), 0.33, 0, -0.05)); k1.children.forEach((c) => (c.material = h.m('#DDF3FF', { transparent: true, opacity: 0.6 }))); const k2 = k1.clone(); k2.scale.x = -1; g.add(k1, k2); g.userData.kanatlar = [k1, k2]; return g; } },
      { id: 'bakteri', ad: 'Çürükçül bakteriler', emoji: '🦠', tip: 'ayristirici', hareket: 'sabit', bolge: 'dip', max: 5, hazir: 3, rahat: { sicaklik: [4, 36] }, model: MODEL.bakteri },
    ],
    sahne(ctx) {
      const { kok } = ctx, g = O3.gurultu(7), R0 = 6.2;
      const cukur = (r) => (r < R0 ? -2 * (1 - (r / R0) ** 2) : 0);
      const yer = (x, z) => { const r = Math.hypot(x, z); return cukur(r) + (g(x * 0.4 + 3, z * 0.4 + 3) - 0.5) * (r < R0 ? 0.2 : 0.4); };
      const arazi = diskArazi(10, 56, yer, (y, x, z) => (y < -0.15 ? (y < -1 ? '#6E5638' : '#8A6E4B') : (g(x * 0.8, z * 0.8) > 0.5 ? '#6DBE5A' : '#5AAE4C')));
      kok.add(arazi); etek(kok, yer, '#7A5C3A');
      // Sazlar (süs)
      for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + Math.random() * 0.2, r = 6.6 + Math.random() * 0.8; const s = new T.Mesh(new T.CylinderGeometry(0.04, 0.05, 1.6, 4), O3.mal('#5E8A3A')); s.position.set(Math.cos(a) * r, yer(Math.cos(a) * r, Math.sin(a) * r) + 0.8, Math.sin(a) * r); kok.add(s); if (i % 2) { const u = new T.Mesh(new T.CylinderGeometry(0.09, 0.09, 0.4, 6), O3.mal('#7A4E2A')); u.position.set(s.position.x, s.position.y + 0.75, s.position.z); kok.add(u); } }
      const suMal = new T.MeshLambertMaterial({ color: '#3E9FD6', transparent: true, opacity: 0.62, depthWrite: false });
      const su = new T.Mesh(new T.CircleGeometry(1, 56), suMal); su.rotation.x = -Math.PI / 2; su.renderOrder = 3; kok.add(su);
      let s = -0.5, rw = 5.4;
      const mavi = new T.Color('#3E9FD6'), yesil = new T.Color('#6FA650');
      const api = {
        yer, kamera: { uzak: 20, hedefY: 0 },
        get yuzeyY() { return s; },
        nokta(bolge) {
          const ic = Math.max(0, rw - 0.6);
          if (bolge === 'su' || bolge === 'dip' || bolge === 'yuzey') {
            if (ic < 0.5) { return { x: 0, y: cukur(0) + 0.15, z: 0 }; }
            const [x, z] = rastgeleDisk(0, ic), dip = yer(x, z);
            if (bolge === 'dip') return { x, y: dip, z };
            if (bolge === 'yuzey') return { x, y: s + 0.03, z };
            const alt = dip + 0.3, ust = s - 0.25; return { x, y: ust > alt ? lerp(alt, ust, Math.random()) : (dip + s) / 2, z };
          }
          if (bolge === 'kiyi') { const [x, z] = rastgeleDisk(Math.max(0.5, rw - 0.3), Math.min(9, rw + 1.6)); return { x, y: Math.max(yer(x, z), s), z }; }
          if (bolge === 'hava') { const [x, z] = rastgeleDisk(0, 7.5); return { x, y: Math.max(0, s) + 1.4 + Math.random() * 2.6, z }; }
          const [x, z] = rastgeleDisk(6.9, 9.3); return { x, y: yer(x, z), z };
        },
        guncelle(K) {
          s = -2 + 2.15 * sinir(K.su / 100, 0, 1.2);
          rw = R0 * Math.sqrt(Math.max(0, 1 + Math.min(0, s) / 2));
          if (s > 0) rw = R0 + s * 3;
          su.visible = rw > 0.2; su.position.y = s; su.scale.setScalar(Math.max(0.01, rw));
          suMal.color.copy(mavi).lerp(yesil, sinir((K.sicaklik - 22) / 10));
        },
      };
      return api;
    },
  };

  /* =====================================================================
     3. ORMAN
     ===================================================================== */
  function yagmur(kok, alan = 9, sayi = 360) {
    const geo = new T.BufferGeometry(), poz = new Float32Array(sayi * 6), hiz = new Float32Array(sayi);
    for (let i = 0; i < sayi; i++) { const [x, z] = rastgeleDisk(0, alan), y = Math.random() * 12; poz.set([x, y, z, x, y - 0.5, z], i * 6); hiz[i] = 9 + Math.random() * 4; }
    geo.setAttribute('position', new T.BufferAttribute(poz, 3));
    const cizgi = new T.LineSegments(geo, new T.LineBasicMaterial({ color: '#8FC8EA', transparent: true, opacity: 0.6 }));
    kok.add(cizgi);
    return (dt, siddet) => {
      cizgi.visible = siddet > 0.05;
      if (!cizgi.visible) return;
      cizgi.material.opacity = 0.25 + siddet * 0.55;
      const n = Math.floor(sayi * siddet);
      geo.setDrawRange(0, n * 2);
      for (let i = 0; i < n; i++) { let y = poz[i * 6 + 1] - hiz[i] * dt; if (y < 0) y += 12; poz[i * 6 + 1] = y; poz[i * 6 + 4] = y - 0.5; }
      geo.attributes.position.needsUpdate = true;
    };
  }
  const karaZemin = (renkA, renkB, kuruRenk, tohum) => (ctx, ekle) => {
    const { kok } = ctx, g = O3.gurultu(tohum);
    const yer = (x, z) => (g(x * 0.25 + 9, z * 0.25 + 9) - 0.5) * 0.9;
    const arazi = diskArazi(10, 48, yer, (y, x, z) => (g(x * 0.7 + 1, z * 0.7 + 1) > 0.55 ? renkB : renkA));
    kok.add(arazi); etek(kok, yer, '#7A5C3A');
    if (ekle) ekle(kok, yer, g);
    const yag = yagmur(kok), beyaz = new T.Color('#FFFFFF'), kuru = new T.Color(kuruRenk);
    return {
      yer, kamera: { uzak: 22, hedefY: 1.5 },
      nokta(bolge) {
        if (bolge === 'hava') { const [x, z] = rastgeleDisk(0, 7.5); return { x, y: 3 + Math.random() * 3.2, z }; }
        if (bolge === 'alcakHava') { const [x, z] = rastgeleDisk(0, 8); return { x, y: yer(x, z) + 0.8 + Math.random() * 1.6, z }; }
        const [x, z] = rastgeleDisk(0.5, 9); return { x, y: yer(x, z), z };
      },
      guncelle(K, dt) {
        arazi.material.color.copy(beyaz).lerp(kuru, sinir((40 - K.su) / 35) * 0.9 + sinir((K.sicaklik - 30) / 12) * 0.3);
        yag(dt || 0, sinir((K.su - 45) / 50));
      },
    };
  };

  const orman = {
    id: 'orman', ad: 'Orman', emoji: '🌳', renk: '#E8F5EE', kisa: 'Ağaçlar, mantarlar ve gizli hayvanlar',
    kosullar: [SICAKLIK('Sıcaklık', 16, -5, 40), SU('Yağış', 60, 'kuraklık', 'çok yağış'), ISIK('Güneş ışığı', 65)],
    senaryolar: isinma([{ ad: 'Kurak ve sıcak yaz', ayar: { su: 15, sicaklik: 30 } }, { ad: 'Çok yağmurlu yıl', ad2: '', ayar: { su: 100 } }]),
    turler: [
      { id: 'mese', ad: 'Meşe ağacı', emoji: '🌳', tip: 'uretici', hareket: 'sabit', bolge: 'zemin', max: 5, hazir: 3, rahat: { sicaklik: [4, 28], su: [35, 90], isik: [40, 100] }, ust: 5.2,
        model: (h) => h.G(h.at(h.S(0.22, 0.34, 2.4, '#7A5230', 6), 0, 1.2, 0), h.at(h.K(1.4, '#3E8E41', 7), 0, 3.4, 0), h.at(h.K(1, '#4FA04F', 7), 0.9, 3, 0.3), h.at(h.K(1, '#357A38', 7), -0.8, 3.1, -0.3), h.at(h.K(0.9, '#46954A', 7), 0, 4.2, 0.2)) },
      { id: 'cam', ad: 'Karaçam', emoji: '🌲', tip: 'uretici', hareket: 'sabit', bolge: 'zemin', max: 5, hazir: 3, rahat: { sicaklik: [-2, 26], su: [25, 85], isik: [40, 100] }, ust: 5.6,
        model: (h) => h.G(h.at(h.S(0.16, 0.25, 1.6, '#6B4428', 6), 0, 0.8, 0), h.at(h.C(1.4, 2, '#2F6B3A', 7), 0, 2.2, 0), h.at(h.C(1.1, 1.8, '#357A43', 7), 0, 3.3, 0), h.at(h.C(0.75, 1.5, '#3B864A', 7), 0, 4.3, 0)) },
      { id: 'bogurtlen', ad: 'Böğürtlen çalısı', emoji: '🫐', tip: 'uretici', hareket: 'sabit', bolge: 'zemin', max: 6, hazir: 4, rahat: { sicaklik: [6, 30], su: [30, 85], isik: [30, 100] },
        model: (h) => h.G(h.at(h.K(0.5, '#3D7A3A', 7), 0, 0.4, 0, 1.2, 0.8, 1), h.at(h.K(0.4, '#4A8C45', 7), 0.45, 0.35, 0.1), h.at(h.K(0.38, '#356E33', 7), -0.4, 0.33, -0.1), [0, 1, 2, 3, 4, 5].map((i) => h.at(h.K(0.07, i % 2 ? '#3B1F4A' : '#5A2D6B', 5), Math.cos(i) * 0.5, 0.55 + (i % 3) * 0.08, Math.sin(i) * 0.4))) },
      { id: 'sincap', ad: 'Sincap', emoji: '🐿️', tip: 'tuketici', hareket: 'zipla', hiz: 1.3, bolge: 'zemin', max: 4, hazir: 2, yer: ['mese', 'cam'], rahat: { sicaklik: [-2, 28] },
        model: (h) => h.G(h.at(h.K(0.25, '#B5652B', 7), 0, 0.28, 0, 0.9, 1, 1.2), h.at(h.K(0.17, '#B5652B', 6), 0, 0.5, 0.25), h.at(h.C(0.05, 0.14, '#9A5222', 4), 0.08, 0.68, 0.25), h.at(h.C(0.05, 0.14, '#9A5222', 4), -0.08, 0.68, 0.25), h.at(h.K(0.25, '#C77A3A', 6), 0, 0.6, -0.35, 0.8, 1.5, 0.8, -0.3), h.at(h.K(0.03, '#23264A', 4), 0.07, 0.54, 0.4), h.at(h.K(0.03, '#23264A', 4), -0.07, 0.54, 0.4)) },
      { id: 'fare', ad: 'Orman faresi', emoji: '🐭', tip: 'tuketici', hareket: 'yuru', hiz: 1, bolge: 'zemin', max: 5, hazir: 3, yer: ['bogurtlen', 'mese'], rahat: { sicaklik: [0, 28] },
        model: (h) => h.G(h.at(h.K(0.16, '#8D7B6A', 6), 0, 0.14, 0, 0.9, 0.8, 1.3), h.at(h.K(0.08, '#F2B6C0', 5), 0.08, 0.27, 0.15, 1, 1, 0.4), h.at(h.K(0.08, '#F2B6C0', 5), -0.08, 0.27, 0.15, 1, 1, 0.4), h.at(h.S(0.015, 0.01, 0.35, '#C9A8A0', 4), 0, 0.1, -0.33, 1, 1, 1, Math.PI / 2.4)) },
      { id: 'kirpi', ad: 'Kirpi', emoji: '🦔', tip: 'tuketici', hareket: 'yuru', hiz: 0.45, bolge: 'zemin', max: 3, hazir: 2, yer: ['solucan'], rahat: { sicaklik: [4, 28], su: [30, 95] },
        model: (h) => h.G(h.at(h.K(0.3, '#6B4E33', 7), 0, 0.22, 0, 1, 0.75, 1.2), [0, 1, 2, 3, 4, 5, 6, 7].map((i) => h.at(h.C(0.06, 0.25, '#3E2C1C', 4), Math.cos(i * 0.8) * 0.2, 0.38 + (i % 2) * 0.05, -0.1 + Math.sin(i * 0.8) * 0.2, 1, 1, 1, -0.5 + (i % 3) * 0.3, 0, Math.cos(i) * 0.4)), h.at(h.C(0.1, 0.25, '#D9C29A', 5), 0, 0.18, 0.38, 1, 1, 1, Math.PI / 2), h.at(h.K(0.03, '#23264A', 4), 0, 0.19, 0.5)) },
      { id: 'baykus', ad: 'Baykuş', emoji: '🦉', tip: 'tuketici', hareket: 'uc', hiz: 1.1, bolge: 'hava', max: 2, hazir: 1, yer: ['fare'], rahat: { sicaklik: [-5, 30] },
        model: (h) => { const g = h.G(h.at(h.K(0.35, '#8A6A45', 7), 0, 0, 0, 0.9, 1.15, 0.85), h.at(h.K(0.22, '#E8D6B0', 6), 0, 0.12, 0.18, 1, 1, 0.5), h.at(h.K(0.07, '#FFC93C', 5), 0.09, 0.16, 0.28), h.at(h.K(0.07, '#FFC93C', 5), -0.09, 0.16, 0.28), h.at(h.C(0.04, 0.1, '#E0A030', 4), 0, 0.05, 0.31, 1, 1, 1, Math.PI / 2)); const k1 = h.at(h.B(0.7, 0.04, 0.35, '#7A5A38'), 0.45, 0, -0.05), k2 = h.at(h.B(0.7, 0.04, 0.35, '#7A5A38'), -0.45, 0, -0.05); g.add(k1, k2); g.userData.kanatlar = [k1, k2]; return g; } },
      { id: 'solucan', ad: 'Solucan', emoji: '🪱', tip: 'ayristirici', hareket: 'kazi', bolge: 'zemin', max: 5, hazir: 3, rahat: { sicaklik: [5, 24], su: [40, 95] }, model: MODEL.solucan },
      { id: 'mantar', ad: 'Mantar', emoji: '🍄', tip: 'ayristirici', hareket: 'sabit', bolge: 'zemin', max: 6, hazir: 3, rahat: { sicaklik: [5, 24], su: [50, 100] }, model: MODEL.mantar('#A0522D') },
    ],
    sahne: karaZemin('#5E8C3A', '#4F7A33', '#C9B27A', 11),
  };

  /* =====================================================================
     4. ÇAYIR
     ===================================================================== */
  const cayir = {
    id: 'cayir', ad: 'Çayır', emoji: '🌼', renk: '#FFF1B8', kisa: 'Çiçekler, arılar ve tavşanlar',
    kosullar: [SICAKLIK('Sıcaklık', 20, 0, 42), SU('Yağış', 50, 'kuraklık', 'çok yağış'), ISIK('Güneş ışığı', 75)],
    senaryolar: isinma([{ ad: 'Kuraklık', ayar: { su: 10 } }, { ad: 'Sıcak hava dalgası', ayar: { sicaklik: 36 } }]),
    turler: [
      { id: 'ot', ad: 'Çayır otu', emoji: '🌾', tip: 'uretici', hareket: 'sabit', bolge: 'zemin', max: 12, hazir: 9, rahat: { sicaklik: [5, 32], su: [25, 85], isik: [40, 100] },
        model: (h) => h.G([0, 1, 2, 3, 4, 5, 6].map((i) => h.at(h.C(0.06, 0.9 + (i % 3) * 0.2, i % 2 ? '#7CB342' : '#8BC34A', 4), Math.cos(i * 0.9) * 0.18, 0.45, Math.sin(i * 0.9) * 0.18, 1, 1, 1, Math.sin(i) * 0.25, 0, Math.cos(i) * 0.25))) },
      { id: 'gelincik', ad: 'Gelincik', emoji: '🌺', tip: 'uretici', hareket: 'sabit', bolge: 'zemin', max: 8, hazir: 5, rahat: { sicaklik: [8, 30], su: [20, 75], isik: [50, 100] },
        model: (h) => h.G(h.at(h.S(0.025, 0.03, 0.9, '#6E9E3A', 4), 0, 0.45, 0), [0, 1, 2, 3].map((i) => h.at(h.K(0.16, '#E63946', 6), Math.cos(i * 1.57) * 0.11, 0.95, Math.sin(i * 1.57) * 0.11, 1, 0.35, 1)), h.at(h.K(0.06, '#23264A', 5), 0, 0.99, 0)) },
      { id: 'yonca', ad: 'Yonca', emoji: '☘️', tip: 'uretici', hareket: 'sabit', bolge: 'zemin', max: 8, hazir: 5, rahat: { sicaklik: [8, 28], su: [35, 85], isik: [45, 100] },
        model: (h) => h.G([0, 1, 2].map((i) => h.at(h.K(0.13, '#3F9A45', 6), Math.cos(i * 2.1) * 0.14, 0.25, Math.sin(i * 2.1) * 0.14, 1, 0.3, 1)), h.at(h.S(0.02, 0.02, 0.55, '#5C8A3A', 4), 0.2, 0.28, 0), h.at(h.K(0.12, '#F0E6F5', 6), 0.2, 0.58, 0), h.at(h.K(0.07, '#D98CC0', 5), 0.2, 0.66, 0)) },
      { id: 'ari', ad: 'Bal arısı', emoji: '🐝', tip: 'tuketici', hareket: 'uc', hiz: 1.6, bolge: 'alcakHava', max: 6, hazir: 4, yer: ['gelincik', 'yonca'], rahat: { sicaklik: [12, 32] },
        model: (h) => { const g = h.G(h.at(h.K(0.14, '#FFC93C', 6), 0, 0, 0, 0.9, 0.85, 1.3), h.at(h.B(0.25, 0.25, 0.04, '#23264A'), 0, 0, 0.02), h.at(h.B(0.24, 0.24, 0.04, '#23264A'), 0, 0, -0.08), h.at(h.K(0.07, '#23264A', 5), 0, 0, 0.18)); const k1 = h.at(h.K(0.1, '#FFFFFF', 5), 0.12, 0.1, 0, 1.3, 0.2, 0.8), k2 = h.at(h.K(0.1, '#FFFFFF', 5), -0.12, 0.1, 0, 1.3, 0.2, 0.8); k1.material = k2.material = h.m('#FFFFFF', { transparent: true, opacity: 0.75 }); g.add(k1, k2); g.userData.kanatlar = [k1, k2]; return g; } },
      { id: 'kelebek', ad: 'Kelebek', emoji: '🦋', tip: 'tuketici', hareket: 'uc', hiz: 0.9, bolge: 'alcakHava', max: 5, hazir: 3, yer: ['gelincik', 'yonca'], rahat: { sicaklik: [14, 32] },
        model: (h) => { const g = h.G(h.at(h.S(0.03, 0.02, 0.35, '#3B2A1E', 4), 0, 0, 0, 1, 1, 1, Math.PI / 2)); const k1 = h.G(h.at(h.B(0.32, 0.01, 0.26, '#FF8A3D'), 0.17, 0, 0.06), h.at(h.B(0.22, 0.01, 0.18, '#FFC93C'), 0.13, 0, -0.14)), k2 = k1.clone(); k2.scale.x = -1; g.add(k1, k2); g.userData.kanatlar = [k1, k2]; g.userData.cirp = true; return g; } },
      { id: 'cekirge', ad: 'Çekirge', emoji: '🦗', tip: 'tuketici', hareket: 'zipla', hiz: 1.1, bolge: 'zemin', max: 6, hazir: 4, yer: ['ot'], rahat: { sicaklik: [15, 38] },
        model: (h) => h.G(h.at(h.K(0.1, '#7CB342', 5), 0, 0.12, 0, 0.8, 0.8, 2.6), h.at(h.K(0.07, '#6A9E36', 5), 0, 0.15, 0.25), h.at(h.B(0.03, 0.03, 0.3, '#5E8C2E'), 0.1, 0.18, -0.05, 1, 1, 1, -0.7), h.at(h.B(0.03, 0.03, 0.3, '#5E8C2E'), -0.1, 0.18, -0.05, 1, 1, 1, -0.7)) },
      { id: 'tavsan', ad: 'Yaban tavşanı', emoji: '🐇', tip: 'tuketici', hareket: 'zipla', hiz: 1.2, bolge: 'zemin', max: 4, hazir: 2, yer: ['ot', 'yonca'], rahat: { sicaklik: [0, 30] },
        model: (h) => h.G(h.at(h.K(0.3, '#A68A6D', 7), 0, 0.3, 0, 0.9, 0.9, 1.25), h.at(h.K(0.18, '#A68A6D', 6), 0, 0.52, 0.32), h.at(h.K(0.07, '#A68A6D', 4), 0.07, 0.82, 0.28, 0.6, 2.4, 0.4), h.at(h.K(0.07, '#A68A6D', 4), -0.07, 0.82, 0.28, 0.6, 2.4, 0.4), h.at(h.K(0.09, '#FFFFFF', 5), 0, 0.33, -0.38), h.at(h.K(0.03, '#23264A', 4), 0.08, 0.56, 0.46), h.at(h.K(0.03, '#23264A', 4), -0.08, 0.56, 0.46)) },
      { id: 'serce', ad: 'Serçe', emoji: '🐦', tip: 'tuketici', hareket: 'uc', hiz: 1.5, bolge: 'hava', max: 4, hazir: 2, yer: ['cekirge'], rahat: { sicaklik: [0, 34] },
        model: (h) => { const g = h.G(h.at(h.K(0.2, '#8A6A45', 6), 0, 0, 0, 0.9, 0.85, 1.3), h.at(h.K(0.13, '#7A5A38', 6), 0, 0.1, 0.22), h.at(h.C(0.04, 0.1, '#E0A030', 4), 0, 0.08, 0.36, 1, 1, 1, Math.PI / 2), h.at(h.K(0.1, '#E8D6B0', 5), 0, -0.06, 0.08, 1, 0.6, 1)); const k1 = h.at(h.B(0.38, 0.03, 0.2, '#6B4E33'), 0.25, 0.04, 0), k2 = h.at(h.B(0.38, 0.03, 0.2, '#6B4E33'), -0.25, 0.04, 0); g.add(k1, k2); g.userData.kanatlar = [k1, k2]; return g; } },
      { id: 'solucan', ad: 'Solucan', emoji: '🪱', tip: 'ayristirici', hareket: 'kazi', bolge: 'zemin', max: 5, hazir: 3, rahat: { sicaklik: [6, 24], su: [35, 90] }, model: MODEL.solucan },
    ],
    sahne: karaZemin('#7CCB5B', '#8FD46A', '#D9C27A', 21),
  };

  /* =====================================================================
     5. KIYI (Akdeniz kayalık kıyısı)
     ===================================================================== */
  const kiyi = {
    id: 'kiyi', ad: 'Kıyı', emoji: '🦀', renk: '#F8E7B0', kisa: 'Kumsal, kayalar ve deniz çayırı',
    kosullar: [Object.assign(SICAKLIK('Deniz sıcaklığı', 20, 10, 34), { tol: 4 }),
      { id: 'seviye', ad: 'Deniz seviyesi yükselmesi', ikon: '🌊', birim: ' cm', min: 0, max: 100, adim: 5, normal: 0, tol: 50, az: 'deniz çekildi', azIkon: '🏜️', cok: 'kumsal sular altında', cokIkon: '🌊' },
      { id: 'berraklik', ad: 'Su berraklığı', ikon: '🔍', birim: ' %', min: 0, max: 100, adim: 5, normal: 75, tol: 35, az: 'su bulanık', azIkon: '🌫️', cok: 'çok berrak', cokIkon: '🔆' }],
    senaryolar: isinma([{ ad: 'Deniz sıcak hava dalgası', ayar: { sicaklik: 29 } }, { ad: 'Deniz 50 cm yükseldi', ayar: { seviye: 50 } }, { ad: 'Bulanık su', ayar: { berraklik: 20 } }]),
    turler: [
      { id: 'posidonia', ad: 'Deniz çayırı (Posidonia)', emoji: '🌿', tip: 'uretici', hareket: 'sabit', bolge: 'dip', max: 10, hazir: 7, rahat: { sicaklik: [12, 26], berraklik: [50, 100] },
        model: (h) => h.G([0, 1, 2, 3, 4].map((i) => h.at(h.B(0.08, 1.4 + (i % 3) * 0.3, 0.02, i % 2 ? '#2E7D4F' : '#3C9A5F'), Math.cos(i * 1.3) * 0.12, 0.7, Math.sin(i * 1.3) * 0.12, 1, 1, 1, Math.sin(i) * 0.15, i * 0.6, Math.cos(i) * 0.15))) },
      { id: 'yosun', ad: 'Deniz yosunu', emoji: '🌱', tip: 'uretici', hareket: 'sabit', bolge: 'kaya', max: 8, hazir: 5, rahat: { sicaklik: [12, 29], berraklik: [30, 100] },
        model: (h) => h.G([0, 1, 2, 3, 4].map((i) => h.at(h.K(0.16, i % 2 ? '#8B5A2B' : '#A0703A', 5), Math.cos(i * 1.2) * 0.18, 0.12 + (i % 2) * 0.12, Math.sin(i * 1.2) * 0.18, 0.8, 1.4, 0.8))) },
      { id: 'midye', ad: 'Midye', emoji: '🦪', tip: 'tuketici', filtre: true, hareket: 'sabitHayvan', bolge: 'kaya', max: 8, hazir: 4, rahat: { sicaklik: [10, 26], berraklik: [25, 100] },
        model: (h) => h.G(h.at(h.K(0.14, '#2B2F4A', 6), 0.07, 0.07, 0, 0.7, 0.5, 1.4, 0, 0, 0.3), h.at(h.K(0.14, '#363B5C', 6), -0.07, 0.07, 0, 0.7, 0.5, 1.4, 0, 0, -0.3)) },
      { id: 'kestane', ad: 'Deniz kestanesi', emoji: '🟣', tip: 'tuketici', hareket: 'yuru', hiz: 0.08, bolge: 'dip', max: 5, hazir: 2, yer: ['yosun', 'posidonia'], rahat: { sicaklik: [12, 28] },
        model: (h) => h.G(h.at(h.K(0.2, '#4A2458', 7), 0, 0.15, 0, 1, 0.75, 1), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const a = i * 0.63, b = (i % 3) * 0.5; return h.at(h.C(0.025, 0.3, '#2E1638', 3), Math.cos(a) * 0.17, 0.17 + Math.sin(b) * 0.05, Math.sin(a) * 0.17, 1, 1, 1, Math.sin(a) * 1.3, 0, -Math.cos(a) * 1.3); })) },
      { id: 'yengec', ad: 'Yengeç', emoji: '🦀', tip: 'tuketici', hareket: 'yuru', hiz: 0.7, bolge: 'kumsal', max: 4, hazir: 2, yer: ['midye'], rahat: { sicaklik: [12, 30], seviye: [0, 40] },
        model: (h) => h.G(h.at(h.K(0.22, '#D9534F', 7), 0, 0.14, 0, 1.3, 0.5, 1), h.at(h.K(0.1, '#C0403C', 5), 0.32, 0.16, 0.18, 1.2, 0.7, 1), h.at(h.K(0.1, '#C0403C', 5), -0.32, 0.16, 0.18, 1.2, 0.7, 1), [-1, 1].map((s) => [0, 1, 2].map((i) => h.at(h.B(0.25, 0.03, 0.03, '#B8383A'), s * 0.3, 0.06, -0.1 + i * 0.1, 1, 1, 1, 0, 0, s * 0.4))), h.at(h.K(0.03, '#23264A', 4), 0.07, 0.26, 0.15), h.at(h.K(0.03, '#23264A', 4), -0.07, 0.26, 0.15)) },
      { id: 'cipura', ad: 'Çipura', emoji: '🐠', tip: 'tuketici', hareket: 'yuz', hiz: 1, bolge: 'su', max: 4, hazir: 2, yer: ['midye', 'kestane'], rahat: { sicaklik: [13, 27], berraklik: [30, 100] },
        model: (h) => h.G(h.at(h.K(0.3, '#C9D3DC', 8), 0, 0, 0, 0.45, 0.85, 1.5), h.at(h.B(0.29, 0.06, 0.06, '#E8B84A'), 0, 0.12, 0.3), h.at(h.C(0.22, 0.32, '#AEB8C2', 4), 0, 0, -0.52, 1, 0.3, 1, -Math.PI / 2), h.at(h.K(0.04, '#23264A', 4), 0.12, 0.06, 0.32), h.at(h.K(0.04, '#23264A', 4), -0.12, 0.06, 0.32)) },
      { id: 'marti', ad: 'Martı', emoji: '🕊️', tip: 'tuketici', hareket: 'uc', hiz: 1.4, bolge: 'hava', max: 3, hazir: 1, yer: ['cipura', 'yengec'], rahat: { sicaklik: [0, 35], seviye: [0, 50] },
        model: (h) => { const g = h.G(h.at(h.K(0.25, '#FFFFFF', 7), 0, 0, 0, 0.8, 0.75, 1.5), h.at(h.K(0.15, '#FFFFFF', 6), 0, 0.12, 0.35), h.at(h.C(0.04, 0.16, '#FFC93C', 4), 0, 0.1, 0.52, 1, 1, 1, Math.PI / 2), h.at(h.C(0.12, 0.3, '#B8BDCB', 4), 0, 0.02, -0.42, 1, 0.3, 1, -Math.PI / 2)); const k1 = h.at(h.B(0.8, 0.03, 0.26, '#B8BDCB'), 0.5, 0.05, 0), k2 = h.at(h.B(0.8, 0.03, 0.26, '#B8BDCB'), -0.5, 0.05, 0); g.add(k1, k2); g.userData.kanatlar = [k1, k2]; return g; } },
      { id: 'bakteri', ad: 'Çürükçül bakteriler', emoji: '🦠', tip: 'ayristirici', hareket: 'sabit', bolge: 'dip', max: 5, hazir: 3, rahat: { sicaklik: [10, 34] }, model: MODEL.bakteri },
    ],
    sahne(ctx) {
      const { kok } = ctx, g = O3.gurultu(31);
      const profil = (x) => (x < -4 ? 1.1 : x < 1 ? lerp(1.1, -0.35, (x + 4) / 5) : lerp(-0.35, -3.1, sinir((x - 1) / 6)));
      const yer = (x, z) => profil(x) + (g(x * 0.4 + 2, z * 0.4 + 2) - 0.5) * 0.35;
      kok.add(diskArazi(10, 56, yer, (y, x) => (x < -4.3 ? (g(x, y) > 0.5 ? '#9CBF6A' : '#8DB35E') : y > -0.5 ? '#EBD8A0' : y > -1.6 ? '#D9C48A' : '#BFA978'))); etek(kok, yer, '#B89A68');
      // Kayalar
      const kayalar = [];
      for (let i = 0; i < 9; i++) {
        const x = -0.5 + Math.random() * 4.5, z = -7 + i * 1.7 + Math.random() * 0.6; if (Math.hypot(x, z) > 9) continue;
        const r = 0.5 + Math.random() * 0.6, k = new T.Mesh(new T.DodecahedronGeometry(r, 0), O3.mal(i % 2 ? '#8D8F94' : '#9EA1A6'));
        k.position.set(x, yer(x, z) + r * 0.45, z); k.rotation.set(Math.random(), Math.random(), Math.random()); kok.add(k);
        kayalar.push({ x, z, ust: k.position.y + r * 0.7, r });
      }
      const suMal = new T.MeshLambertMaterial({ color: '#3FA9D9', transparent: true, opacity: 0.5, depthWrite: false });
      const deniz = new T.Mesh(new T.CircleGeometry(10, 64), suMal); deniz.rotation.x = -Math.PI / 2; deniz.renderOrder = 3; kok.add(deniz);
      const berrak = new T.Color('#3FA9D9'), bulanik = new T.Color('#7E9A6A');
      let sY = -0.15;
      const deneme = (fn, kosul, n = 40) => { for (let i = 0; i < n; i++) { const p = fn(); if (kosul(p)) return p; } return fn(); };
      return {
        yer, kamera: { uzak: 22, hedefY: 0 },
        get yuzeyY() { return sY; },
        nokta(bolge) {
          if (bolge === 'hava') { const [x, z] = rastgeleDisk(0, 8); return { x, y: 2.6 + Math.random() * 2.6, z }; }
          if (bolge === 'kaya') { const k = kayalar[Math.floor(Math.random() * kayalar.length)], a = Math.random() * Math.PI * 2; return { x: k.x + Math.cos(a) * k.r * 0.5, y: k.ust - 0.1, z: k.z + Math.sin(a) * k.r * 0.5 }; }
          if (bolge === 'kumsal') { const p = deneme(() => { const [x, z] = rastgeleDisk(0, 9); return { x, z }; }, (p) => p.x > -4.5 && yer(p.x, p.z) > sY + 0.05 && yer(p.x, p.z) < 1); return { x: p.x, y: Math.max(yer(p.x, p.z), sY), z: p.z }; }
          const p = deneme(() => { const [x, z] = rastgeleDisk(0, 9.2); return { x, z }; }, (p) => yer(p.x, p.z) < sY - 0.7);
          const dip = yer(p.x, p.z);
          if (bolge === 'dip') return { x: p.x, y: dip, z: p.z };
          const alt = dip + 0.35, ust = sY - 0.3; return { x: p.x, y: ust > alt ? lerp(alt, ust, Math.random()) : (dip + sY) / 2, z: p.z };
        },
        guncelle(K) {
          sY = -0.15 + K.seviye / 100 * 1.0; deniz.position.y = sY;
          const b = sinir(K.berraklik / 100);
          suMal.color.copy(bulanik).lerp(berrak, b); suMal.opacity = lerp(0.88, 0.45, b);
        },
      };
    },
  };

  window.LAB_ORTAMLAR = [kavanoz, golet, orman, cayir, kiyi];
  window.LAB_YARDIM = yardim;
})();
