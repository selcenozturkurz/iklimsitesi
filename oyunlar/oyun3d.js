/* 3D oyunların ortak altyapısı (Three.js r158 üzerine).
   Sahne kurulumu, klavye + dokunmatik kontrol, takip kamerası, hedef oku, gürültülü arazi, alçak poligon yardımcıları.
   kutuphane/three.min.js ve oyun.js'ten sonra yüklenir. Global: O3 */
const O3 = (() => {
  const T = THREE;

  /* ---------- Sahne ---------- */
  function kur(kap, { gok = '#CFEFFF', sis = [70, 260], isik = 1 } = {}) {
    const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.domElement.className = 'o3-tuval';
    kap.appendChild(renderer.domElement);
    const scene = new T.Scene();
    scene.background = new T.Color(gok);
    scene.fog = new T.Fog(gok, sis[0], sis[1]);
    const camera = new T.PerspectiveCamera(60, 1, 0.1, 800);
    const hemi = new T.HemisphereLight(0xffffff, 0x7a9a5a, 2.1 * isik);
    const gunes = new T.DirectionalLight(0xfff4e0, 2.2 * isik);
    gunes.position.set(80, 140, 50);
    scene.add(hemi, gunes);
    function boyut() {
      const w = kap.clientWidth || 1, h = kap.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    new ResizeObserver(boyut).observe(kap);
    boyut();
    return { renderer, scene, camera, hemi, gunes, boyut };
  }

  /* Döngü: dt (saniye) ile çağırır; durdur() döner */
  function dongu(fn) {
    let son = performance.now(), acik = true;
    const kare = (s) => { if (!acik) return; const dt = Math.min(0.05, (s - son) / 1000); son = s; fn(dt, s / 1000); requestAnimationFrame(kare); };
    requestAnimationFrame(kare);
    return () => (acik = false);
  }

  /* ---------- Malzeme ve şekil yardımcıları ---------- */
  const malzemeler = new Map();
  function mal(renk, ek = {}) {
    const anahtar = renk + JSON.stringify(ek);
    if (!malzemeler.has(anahtar)) malzemeler.set(anahtar, new T.MeshLambertMaterial({ color: renk, flatShading: true, ...ek }));
    return malzemeler.get(anahtar);
  }
  function kutu(w, h, d, renk) { return new T.Mesh(new T.BoxGeometry(w, h, d), mal(renk)); }
  function kure(r, renk, s = 8) { return new T.Mesh(new T.SphereGeometry(r, s, Math.max(4, s - 2)), mal(renk)); }
  function silindir(r1, r2, h, renk, s = 8) { return new T.Mesh(new T.CylinderGeometry(r1, r2, h, s), mal(renk)); }
  function koni(r, h, renk, s = 7) { return new T.Mesh(new T.ConeGeometry(r, h, s), mal(renk)); }

  /* Zeminde yumuşak gölge lekesi */
  let golgeDoku = null;
  function golge(r = 1) {
    if (!golgeDoku) {
      const c = document.createElement('canvas'); c.width = c.height = 64;
      const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 2, 32, 32, 32);
      gr.addColorStop(0, 'rgba(0,0,0,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
      golgeDoku = new T.CanvasTexture(c);
    }
    const m = new T.Mesh(new T.PlaneGeometry(r * 2, r * 2), new T.MeshBasicMaterial({ map: golgeDoku, transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    return m;
  }

  /* ---------- Gürültü ve arazi ---------- */
  function gurultu(tohum = 1) {
    const p = new Uint8Array(512), r = (() => { let s = tohum * 9301 + 49297; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); })();
    const b = [...Array(256).keys()];
    for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
    for (let i = 0; i < 512; i++) p[i] = b[i & 255];
    const v = (x, y) => p[(p[x & 255] + y) & 511] / 255;
    const yum = (t) => t * t * (3 - 2 * t);
    const tek = (x, y) => {
      const x0 = Math.floor(x), y0 = Math.floor(y), fx = yum(x - x0), fy = yum(y - y0);
      const a = v(x0, y0), b2 = v(x0 + 1, y0), c = v(x0, y0 + 1), d = v(x0 + 1, y0 + 1);
      return (a + (b2 - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
    };
    return (x, y, oktav = 3) => { let t = 0, g = 1, f = 1, top = 0; for (let o = 0; o < oktav; o++) { t += tek(x * f, y * f) * g; top += g; g *= 0.5; f *= 2; } return t / top; };
  }

  /* yukseklik(x, z) fonksiyonuyla arazi; renk(y, x, z) köşe rengi döner */
  function arazi(boy, parca, yukseklik, renk) {
    const g = new T.PlaneGeometry(boy, boy, parca, parca);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, yukseklik(p.getX(i), p.getZ(i)));
    const ng = g.toNonIndexed();
    const q = ng.attributes.position, renkler = new Float32Array(q.count * 3), c = new T.Color();
    for (let i = 0; i < q.count; i += 3) {
      const y = (q.getY(i) + q.getY(i + 1) + q.getY(i + 2)) / 3, x = (q.getX(i) + q.getX(i + 1) + q.getX(i + 2)) / 3, z = (q.getZ(i) + q.getZ(i + 1) + q.getZ(i + 2)) / 3;
      c.set(renk(y, x, z));
      for (let k = 0; k < 3; k++) { renkler[(i + k) * 3] = c.r; renkler[(i + k) * 3 + 1] = c.g; renkler[(i + k) * 3 + 2] = c.b; }
    }
    ng.setAttribute('color', new T.BufferAttribute(renkler, 3));
    ng.computeVertexNormals();
    return new T.Mesh(ng, new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  }

  /* Örnekli (instanced) dağıtım: geometri + malzeme, konum listesi [{x,y,z,s,ry,renk?}] */
  function cogalt(geo, malzeme, liste) {
    const m = new T.InstancedMesh(geo, malzeme, liste.length), o = new T.Object3D(), c = new T.Color();
    liste.forEach((n, i) => {
      o.position.set(n.x, n.y, n.z); o.rotation.set(n.rx || 0, n.ry || 0, n.rz || 0); o.scale.setScalar(n.s || 1);
      if (n.sx) o.scale.set(n.sx, n.sy, n.sz);
      o.updateMatrix(); m.setMatrixAt(i, o.matrix);
      if (n.renk) { c.set(n.renk); m.setColorAt(i, c); }
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    return m;
  }

  /* ---------- Girdi: klavye + dokunmatik kol + düğmeler ---------- */
  function girdi(kap, { dikey = true, eylem = null } = {}) {
    const tus = {};
    const izle = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'];
    addEventListener('keydown', (e) => { tus[e.code] = true; if (izle.includes(e.code) && !e.target.closest('input,textarea')) e.preventDefault(); });
    addEventListener('keyup', (e) => (tus[e.code] = false));
    addEventListener('blur', () => Object.keys(tus).forEach((k) => (tus[k] = false)));

    const dokunmatik = matchMedia('(pointer: coarse)').matches;
    const kol = document.createElement('div');
    kol.className = 'o3-kol' + (dokunmatik ? '' : ' gizli');
    kol.innerHTML = '<div class="o3-topuz"></div>';
    kap.appendChild(kol);
    let jx = 0, jy = 0, jid = null;
    const topuz = kol.firstChild;
    const kolHareket = (e) => {
      const r = kol.getBoundingClientRect(), R = r.width / 2;
      let dx = e.clientX - (r.left + R), dy = e.clientY - (r.top + R);
      const d = Math.hypot(dx, dy); if (d > R) { dx *= R / d; dy *= R / d; }
      jx = dx / R; jy = dy / R;
      topuz.style.transform = `translate(${dx}px, ${dy}px)`;
    };
    kol.addEventListener('pointerdown', (e) => { jid = e.pointerId; kol.setPointerCapture(jid); kolHareket(e); });
    kol.addEventListener('pointermove', (e) => { if (e.pointerId === jid) kolHareket(e); });
    const birak = (e) => { if (e.pointerId !== jid) return; jid = null; jx = jy = 0; topuz.style.transform = ''; };
    kol.addEventListener('pointerup', birak); kol.addEventListener('pointercancel', birak);

    const dugmeler = document.createElement('div');
    dugmeler.className = 'o3-dugmeler' + (dokunmatik ? '' : ' gizli');
    const basili = {};
    const dugme = (ad, yazi, etiket) => {
      const b = document.createElement('button'); b.className = 'o3-d o3-' + ad; b.textContent = yazi; b.setAttribute('aria-label', etiket);
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); basili[ad] = true; b.classList.add('basili'); });
      const bb = () => { basili[ad] = false; b.classList.remove('basili'); };
      b.addEventListener('pointerup', bb); b.addEventListener('pointerleave', bb); b.addEventListener('pointercancel', bb);
      dugmeler.appendChild(b); return b;
    };
    if (dikey) { dugme('yukari', '▲', 'Yüksel'); dugme('asagi', '▼', 'Alçal'); }
    let eylemDugme = null;
    if (eylem) eylemDugme = dugme('eylem', eylem, eylem);
    kap.appendChild(dugmeler);

    const k = (...a) => a.some((c) => tus[c]) ? 1 : 0;
    const sinir = (v) => Math.max(-1, Math.min(1, v));
    return {
      dokunmatik,
      eylemYazi: (y) => eylemDugme && (eylemDugme.textContent = y),
      durum: () => ({
        ileri: sinir(k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown') - jy * 1.15),
        donus: sinir(k('KeyA', 'ArrowLeft') - k('KeyD', 'ArrowRight') - jx * 1.15),
        yukari: sinir(k('Space', 'KeyR') + (basili.yukari ? 1 : 0) - k('ShiftLeft', 'ShiftRight', 'KeyF', 'KeyC') - (basili.asagi ? 1 : 0)),
        eylem: !!(k('KeyE', 'Enter') || basili.eylem),
      }),
      gizle: (g) => { kol.classList.toggle('gizli', g || !dokunmatik); dugmeler.classList.toggle('gizli', g || !dokunmatik); },
    };
  }

  /* ---------- Takip kamerası ---------- */
  function takip(camera, hedef, { uzak = 9, yuksek = 3.5, bak = 1.2, yumusak = 6 } = {}) {
    const istenen = new T.Vector3(), bakis = new T.Vector3();
    let ilk = true;
    return (dt, ekYuksek = 0) => {
      const yon = hedef.rotation.y;
      istenen.set(hedef.position.x - Math.sin(yon) * uzak, hedef.position.y + yuksek + ekYuksek, hedef.position.z - Math.cos(yon) * uzak);
      if (ilk) { camera.position.copy(istenen); ilk = false; }
      else camera.position.lerp(istenen, 1 - Math.exp(-yumusak * dt));
      bakis.set(hedef.position.x, hedef.position.y + bak, hedef.position.z);
      camera.lookAt(bakis);
    };
  }

  /* ---------- Hedef oku (ekranın üstünde, hedefe doğru döner) ---------- */
  function hedefOku(kap) {
    const ok = document.createElement('div');
    ok.className = 'o3-ok';
    ok.innerHTML = '<div class="o3-ok-ic">➤</div><span class="o3-ok-yazi"></span>';
    kap.appendChild(ok);
    const ic = ok.querySelector('.o3-ok-ic'), yazi = ok.querySelector('.o3-ok-yazi');
    return (oyuncu, hedef, etiket = '') => {
      if (!hedef) { ok.style.display = 'none'; return; }
      ok.style.display = '';
      const dx = hedef.x - oyuncu.position.x, dz = hedef.z - oyuncu.position.z;
      const aci = Math.atan2(dx, dz) - oyuncu.rotation.y;          // 0: tam önde
      ic.style.transform = `rotate(${-aci * 180 / Math.PI - 90}deg)`;
      yazi.textContent = `${etiket}${etiket ? ' · ' : ''}${Math.round(Math.hypot(dx, dz))} m`;
    };
  }

  const ac = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  return { T, kur, dongu, mal, kutu, kure, silindir, koni, golge, gurultu, arazi, cogalt, girdi, takip, hedefOku, ac };
})();
