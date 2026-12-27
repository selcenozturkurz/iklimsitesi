/* Mini Bilim Atölyesi: evde yapılabilecek 6 iklim deneyi.
   - Kara lahana deneyi Uraz'ın fikri. Deney seçimi, metinler, ekrandaki canlandırmalar ve kod
     Claude Code (yapay zekâ) ile hazırlandı; raporda ve Hakkında sayfasında beyan edilecek.
   - Bilgiler ve sayılar her deneyin "kaynaklar" listesindeki kaynaklardan alındı.
   - Canlandırmalardaki sayılar (sıcaklık, süre) temsilîdir; gerçek ölçüm değildir.

   Bir deneyin yapısı:
   { id, ad, soru, kisa, renk, sure, yetiskin (yoksa ''), uraz (true: Uraz'ın fikri),
     malzeme: [...], adimlar: [...], guvenlik: [...],
     tahmin: { soru, sec: [{ y, d, dogru }] },
     gozlem: { soru, sec: [{ y, d, beklenen }] }, olmadiysa,
     neden: [...], iklim, bag: { href, ad }, kaynaklar: [[atıf, adres]],
     sim: { dugmeler: [{ y, hedef, tut }], sure (ms), bitti(durum), etiket(v), ciz(v, o) } }
   ciz: v = 0…1 ilerleme (genleşmede –0,6…1), o = { t: zaman (ms), aktif: düğmeye basılı mı } */
(function () {
  const F = "font-family:'Baloo 2',Nunito,sans-serif;font-weight:800";
  const M = '#23264A';
  const yazi = (x, y, s, boy = 16, renk = M, hiza = 'middle') => `<text x="${x}" y="${y}" text-anchor="${hiza}" style="${F};font-size:${boy}px" fill="${renk}">${s}</text>`;
  const karis = (a, b, k) => {
    const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
    const [x, y] = [h(a), h(b)];
    return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('');
  };
  const renkSkala = (k, duraklar) => {
    k = Math.max(0, Math.min(1, k));
    const n = duraklar.length - 1, i = Math.min(n - 1, Math.floor(k * n));
    return karis(duraklar[i], duraklar[i + 1], k * n - i);
  };
  const gunes = (x, y, t, r = 30) => {
    const don = (t / 60) % 360;
    let isin = '';
    for (let a = 0; a < 360; a += 45) isin += `<path d="M${r + 8} 0 H${r + 20}" stroke="#FFB000" stroke-width="5" stroke-linecap="round" transform="rotate(${a + don})"/>`;
    return `<g transform="translate(${x} ${y})">${isin}<circle r="${r}" fill="#FFC93C" stroke="${M}" stroke-width="3"/></g>`;
  };
  // Kabarcıklar zamana göre hesaplanır (her karede yeniden çizildiği için CSS animasyonu kullanılmaz)
  const kabarcik = (x0, yAlt, yUst, t, adet, gen = 18, hiz = 1, r = 4) => {
    let s = '';
    for (let i = 0; i < adet; i++) {
      const k = ((t / 1000) * 0.6 * hiz + i / adet) % 1;
      const x = x0 + Math.sin(i * 2.3 + k * 6) * gen * 0.5 + ((i * 37) % gen) - gen / 2;
      s += `<circle cx="${x.toFixed(1)}" cy="${(yAlt - (yAlt - yUst) * k).toFixed(1)}" r="${r}" fill="#fff" fill-opacity="${(0.85 * (1 - k)).toFixed(2)}" stroke="${M}" stroke-opacity="${(0.4 * (1 - k)).toFixed(2)}"/>`;
    }
    return s;
  };
  const bardak = (x, y, g, h, sivi, doluluk, ic = '') => {
    const yS = y + h * (1 - doluluk);
    const kenar = (yy) => (yy - y) / h * 10;
    return `<path d="M${x + kenar(yS)} ${yS} L${x + g - kenar(yS)} ${yS} L${x + g - 10} ${y + h} L${x + 10} ${y + h}Z" fill="${sivi}"/>${ic}
      <path d="M${x} ${y} L${x + 10} ${y + h} L${x + g - 10} ${y + h} L${x + g} ${y}" fill="none" stroke="${M}" stroke-width="4" stroke-linejoin="round"/>`;
  };
  const zemin = (renk = '#FFF8E6') => `<rect width="480" height="300" fill="${renk}"/><rect y="262" width="480" height="38" fill="#E7D3AE"/>`;

  /* 1 · Kara lahana suyu */
  const LAHANA = {
    id: 'lahana', uraz: true, ad: 'Kara lahana suyuna üfle', soru: 'Nefesimiz suyun rengini değiştirir mi?',
    kisa: 'Lahana suyundan bir "renk dedektifi" yap, nefesindeki CO₂\'yi yakala.', renk: '#EBDDFB',
    sure: '30 dk + 30 dk hazırlık', yetiskin: 'Sıcak suyu bir yetişkin döker.',
    malzeme: ['Birkaç yaprak kara lahana (mor lahana)', 'Sıcak su (yetişkin döker)', 'Süzgeç ve bir kâse', '2 şeffaf bardak', 'Musluk suyu, çay kaşığı', 'Bir tutam karbonat (yemek sodası)', 'Kâğıt pipet'],
    adimlar: [
      'Lahana yapraklarını elinle küçük parçalara yırt ve kâseye koy.',
      'Bir yetişkin üzerine sıcak su döksün. 30 dakika bekleyin; su mora boyanacak.',
      'Mor suyu süzgeçten geçir. Bu senin "renk dedektifin".',
      'İki bardağa yarımşar çay bardağı musluk suyu koy, ikisine de 1 çay kaşığı mor su ekle.',
      'Su açık mavi değilse iki bardağa da minicik bir tutam karbonat ekleyip karıştır. İkisi de açık mavi olsun.',
      'Bardaklardan birine pipetle yavaş yavaş 3–5 dakika üfle. Diğerine dokunma; karşılaştırmak için onu kullanacaksın.',
    ],
    guvenlik: ['Pipetle yalnızca üfle; asla çekme, suyu içme.', 'Su sıçramasın diye yavaş üfle.', 'Gözlüğün varsa tak. Bitince ellerini yıka.'],
    tahmin: { soru: 'Üflediğin bardaktaki suyun rengi ne olur?', sec: [{ y: 'Hiç değişmez', d: 'a' }, { y: 'Koyu maviye, yeşile döner', d: 'b' }, { y: 'Mora, pembeye doğru döner', d: 'c', dogru: true }] },
    gozlem: { soru: 'Ne oldu?', sec: [{ y: 'Mora / pembeye döndü', d: 'a', beklenen: true }, { y: 'Hiç değişmedi', d: 'b' }, { y: 'Başka bir renk oldu', d: 'c' }] },
    olmadiysa: 'Biraz daha uzun üfle. Su çok koyuysa biraz daha musluk suyu ekle; renk ne kadar açıksa değişim o kadar kolay görünür. Karbonatı fazla koyduysan yeni bir bardakla baştan dene.',
    neden: [
      'Lahana suyu bir renk dedektifidir: asitli suda pembeleşir, karbonatlı (bazik) suda maviye ve yeşile döner.',
      'Nefesimizde karbondioksit (CO₂) var. CO₂ suya karışınca suyu biraz asitli yapar. Bu yüzden açık mavi su mora, pembeye doğru kayar.',
    ],
    iklim: 'Denizler de aynısını yaşıyor. Okyanus, havaya salınan CO₂\'nin yaklaşık %30\'unu emiyor. Sanayi Devrimi\'nden beri deniz yüzeyinin asitliği yaklaşık %30 arttı. Buna okyanus asitlenmesi denir; istiridye ve mercan gibi kabuk ve iskelet yapan canlılar zorlanır.',
    bag: { href: 'zaman-makinesi.html#co2', ad: 'Havadaki CO₂ nasıl arttı? (Zaman Makinesi)' },
    kaynaklar: [
      ['NOAA. (2026). Ocean acidification [Eğitim kaynakları].', 'https://www.noaa.gov/education/resource-collections/ocean-coasts/ocean-acidification'],
      ['Sailors for the Sea. (2019). Increases in CO2 creates a more acidic ocean [Çocuklar için ders planı].', 'https://sailorsforthesea.org/sites/default/files/Acidic_Ocean_1.pdf'],
    ],
    sim: {
      dugmeler: [{ y: '🌬️ Üfle (basılı tut)', hedef: 1, tut: true }], sure: 7000,
      bitti: (d) => d.v >= 0.97,
      etiket: (v) => (v < 0.05 ? 'Pipete basılı tutarak üfle' : v < 0.97 ? 'Üflemeye devam…' : 'Renk değişti!'),
      ciz: (v, o) => {
        const ilk = '#8FC6EE', renk = renkSkala(v, [ilk, '#9D94D8', '#C78BCB']);
        const pipet = `<path d="M372 40 L352 236" stroke="#E5243B" stroke-width="9" stroke-linecap="round"/><path d="M372 40 L352 236" stroke="#fff" stroke-width="3" stroke-dasharray="6 8"/>`;
        return `${zemin()}
          ${bardak(70, 110, 120, 150, ilk, 0.7)}${bardak(290, 110, 120, 150, renk, 0.7, pipet + (o.aktif ? kabarcik(352, 250, 160, o.t, 9, 26, 2.2, 5) : ''))}
          ${yazi(130, 288, 'Üflenmeyen', 16)}${yazi(350, 288, 'Üflenen', 16)}
          <g transform="translate(120 28)"><rect width="240" height="16" rx="8" fill="url(#lsk)" stroke="${M}" stroke-width="2"/>${yazi(0, 36, 'asitli', 13, M, 'start')}${yazi(120, 36, 'nötr', 13)}${yazi(240, 36, 'bazik', 13, M, 'end')}</g>
          <defs><linearGradient id="lsk"><stop offset="0" stop-color="#E5679B"/><stop offset=".35" stop-color="#B07CC9"/><stop offset=".6" stop-color="#8FC6EE"/><stop offset="1" stop-color="#5DBB7A"/></linearGradient></defs>`;
      },
    },
  };

  /* 2 · Kavanozda sera etkisi */
  const SERA = {
    id: 'sera', ad: 'Kavanozda sera etkisi', soru: 'Kapalı kavanoz mu daha çok ısınır, açık kavanoz mu?',
    kisa: 'İki kavanoz, biraz güneş ve bir termometre: Dünya\'nın "örtüsünü" kendin dene.', renk: '#FFE9C7',
    sure: '30 dk', yetiskin: '',
    malzeme: ['2 aynı cam kavanoz ya da bardak', '2 termometre (yoksa 2 aynı büyüklükte buz küpü)', 'Streç film ya da kavanoz kapağı', 'Güneşli bir pencere kenarı', 'Saat, kâğıt ve kalem'],
    adimlar: [
      'Termometreleri kavanozların içine koy. Kavanozları 5 dakika gölgede beklet ve sıcaklıkları yaz; ikisi aynı olmalı.',
      'Kavanozlardan birinin ağzını streç filmle sıkıca kapat, diğerini açık bırak.',
      'İkisini aynı anda, yan yana güneşe koy.',
      '30 dakika boyunca her 10 dakikada bir iki sıcaklığı da yaz.',
      'Termometren yoksa her kavanoza aynı büyüklükte birer buz küpü koy ve hangisinin önce eridiğine bak.',
    ],
    guvenlik: ['Güneşe doğrudan bakma.', 'Cam kavanoz güneşte ısınabilir; dikkatli tut.', 'Cıvalı termometre kullanma.'],
    tahmin: { soru: 'Güneşte hangi kavanoz daha çok ısınır?', sec: [{ y: 'Kapalı kavanoz', d: 'a', dogru: true }, { y: 'Açık kavanoz', d: 'b' }, { y: 'İkisi aynı ısınır', d: 'c' }] },
    gozlem: { soru: 'Ne oldu?', sec: [{ y: 'Kapalı kavanoz daha çok ısındı', d: 'a', beklenen: true }, { y: 'Açık kavanoz daha çok ısındı', d: 'b' }, { y: 'Fark olmadı', d: 'c' }] },
    olmadiysa: 'Güneş yeterince güçlü olmayabilir; öğle saatlerinde ve en az 20–30 dakika dene. İki kavanoz da aynı güneşi almalı. Termometreye güneş doğrudan vurmasın; arkasına küçük bir kâğıt koyarak gölgele.',
    neden: [
      'Güneş ışığı camdan geçip kavanozun içini ısıtır. Kapalı kavanozda ısınan hava dışarı çıkamaz; açık kavanozda ise sıcak hava yükselip kaçar. Bu yüzden kapalı kavanoz daha çok ısınır.',
      'Atmosferdeki sera gazları da Dünya\'nın ısısını tutar ama biraz farklı bir yolla: Havanın kaçmasını engellemezler; yerden yayılan ısıyı emip bir kısmını geri gönderirler. Kavanoz bir benzetme, sonuç ise benzer: İçerisi ısınır.',
    ],
    iklim: 'NASA, sera gazlarını bir seranın camına benzetiyor: Güneş\'in ısısını yeryüzüne yakın tutuyorlar. Sera gazları olmasaydı Dünya buz gibi olurdu. Ama kömür, petrol ve doğal gaz yaktıkça bu "cam" kalınlaşıyor ve Dünya ısınıyor.',
    bag: { href: 'videolar.html#sera', ad: 'Sera gazı: Dünya\'nın battaniyesi (Video)' },
    kaynaklar: [['NASA. (2025). What is the greenhouse effect? NASA Science for Kids.', 'https://science.nasa.gov/kids/earth/what-is-the-greenhouse-effect']],
    sim: {
      dugmeler: [{ y: '▶ Güneşe koy', hedef: 1 }], sure: 8000,
      bitti: (d) => d.v >= 0.99,
      etiket: (v) => `${Math.round(v * 30)}. dakika`,
      ciz: (v, o) => {
        const ac = 22 + 4 * v, ka = 22 + 10 * v;
        const kav = (x, kapali, s) => {
          const h = (s - 15) / 25;
          return `<g transform="translate(${x} 110)">
            <rect x="0" y="0" width="130" height="150" rx="18" fill="#E6F6FF" fill-opacity=".55" stroke="${M}" stroke-width="4"/>
            ${kapali ? `<path d="M-6 2 Q65 -14 136 2" fill="none" stroke="#7FB8E8" stroke-width="7" stroke-linecap="round"/>` + (v > 0.15 ? `<path d="M40 ${60 - 6 * Math.sin(o.t / 300)} q8 -8 16 0 t16 0 M70 ${85 - 6 * Math.cos(o.t / 300)} q8 -8 16 0 t16 0" stroke="#FF6B3D" stroke-width="3" fill="none" opacity="${Math.min(1, v * 1.5)}"/>` : '') : (v > 0.15 ? `<path d="M55 ${-10 - ((o.t / 25) % 40)} q8 -8 16 0 t16 0" stroke="#FF6B3D" stroke-width="3" fill="none" opacity=".7"/>` : '')}
            <g transform="translate(52 30)"><rect x="0" y="0" width="16" height="96" rx="8" fill="#fff" stroke="${M}" stroke-width="3"/><rect x="4" y="${80 - 72 * h}" width="8" height="${72 * h + 6}" rx="4" fill="#E5243B"/><circle cx="8" cy="94" r="11" fill="#E5243B" stroke="${M}" stroke-width="3"/></g>
            ${yazi(65, 180, (kapali ? 'Kapalı' : 'Açık') + ' · ' + s.toFixed(0) + ' °C', 20)}
          </g>`;
        };
        return `${zemin('#DDF3FF')}${gunes(60, 52, o.t * (v > 0 && v < 1 ? 1 : 0))}
          ${kav(80, false, ac)}${kav(270, true, ka)}
          ${yazi(470, 22, 'Sayılar temsilîdir', 12, '#565D80', 'end')}`;
      },
    },
  };

  /* 3 · Kara buzu mu, deniz buzu mu? */
  const BUZ = {
    id: 'buz', ad: 'Kara buzu mu, deniz buzu mu?', soru: 'Hangi buz eriyince deniz yükselir?',
    kisa: 'İki kap, biraz oyun hamuru ve buz küpleri: Denizleri asıl hangi buz yükseltiyor?', renk: '#DDF3FF',
    sure: '1 saat (çoğu bekleme)', yetiskin: '',
    malzeme: ['2 aynı şeffaf plastik kap', 'Oyun hamuru, kil ya da birkaç taş', '8 buz küpü', 'Musluk suyu', 'Kalıcı kalem ya da bant', 'Cetvel'],
    adimlar: [
      'Birinci kabın bir yanına oyun hamurundan bir "kara" yap. 4 buz küpünü bu karanın üstüne koy: Bu kara buzu.',
      'İkinci kaba 4 buz küpünü doğrudan koy: Bu deniz buzu.',
      'İki kaba da aynı yüksekliğe kadar su ekle. Birinci kapta su, karadaki buzlara değmesin.',
      'İki kaptaki su seviyesini kalemle ya da bantla işaretle.',
      'Buzlar eriyene kadar bekle (yaklaşık 1 saat). Sonra yeni seviyeleri cetvelle ölç.',
    ],
    guvenlik: ['Dökülen suyu hemen sil; kayabilirsin.'],
    tahmin: { soru: 'Buzlar eriyince hangi kapta su seviyesi yükselir?', sec: [{ y: 'Kara buzu olan kapta', d: 'a', dogru: true }, { y: 'Deniz buzu olan kapta', d: 'b' }, { y: 'İkisinde de', d: 'c' }] },
    gozlem: { soru: 'Ne oldu?', sec: [{ y: 'Kara buzlu kapta yükseldi, diğerinde neredeyse aynı kaldı', d: 'a', beklenen: true }, { y: 'İkisinde de yükseldi', d: 'b' }, { y: 'Hiçbirinde değişmedi', d: 'c' }] },
    olmadiysa: 'Deniz buzu kabında buzlar dibe değiyorsa seviye biraz yükselebilir; biraz daha su koyup buzların yüzdüğünden emin ol. Kara buzu kabında buzlar baştan suya değiyorsa onları karanın daha yukarısına koy.',
    neden: [
      'Suyun üstünde yüzen buz, eridiğinde suyun içinde kapladığı yer kadar su verir. Bu yüzden deniz buzu eriyince seviye neredeyse hiç değişmez.',
      'Karadaki buz ise eriyince denize yepyeni su ekler ve seviye yükselir.',
    ],
    iklim: 'Kuzey Kutbu\'ndaki deniz buzu eriyince denizler doğrudan yükselmez (ama başka bir sorun yaratır: "Siyah mı beyaz mı?" deneyine bak!). Dağlardaki buzullar ile Grönland ve Antarktika\'daki dev buz tabakaları ise eridikçe denizlere su ekliyor ve deniz seviyesi yükseliyor.',
    bag: { href: 'zaman-makinesi.html#deniz', ad: 'Deniz seviyesi nasıl yükseldi? (Zaman Makinesi)' },
    kaynaklar: [['NASA Jet İtki Laboratuvarı (JPL). (2025). What\'s causing sea-level rise? Land ice vs. sea ice [Ders planı].', 'https://www.jpl.nasa.gov/edu/resources/lesson-plan/whats-causing-sea-level-rise-land-ice-vs-sea-ice/']],
    sim: {
      dugmeler: [{ y: '▶ Buzları erit', hedef: 1 }], sure: 8000,
      bitti: (d) => d.v >= 0.99,
      etiket: (v) => `${Math.round(v * 60)}. dakika`,
      ciz: (v) => {
        const y0 = 200, yA = y0 - 22 * v, s = Math.max(0, 1 - v * 1.05);
        const kup = (x, y, k) => (k > 0.02 ? `<rect x="${x + 13 * (1 - k)}" y="${y + 26 * (1 - k)}" width="${26 * k}" height="${26 * k}" rx="${4 * k}" fill="#E9FAFF" stroke="${M}" stroke-width="2.5"/>` : '');
        const kap = (x, ic) => `<g transform="translate(${x} 0)">${ic}<path d="M0 100 V262 H190 V100" fill="none" stroke="${M}" stroke-width="4"/><path d="M-6 ${y0} H196" stroke="#E5243B" stroke-width="2.5" stroke-dasharray="7 5"/></g>`;
        const a = `<rect x="2" y="${yA}" width="186" height="${262 - yA}" fill="#4FB6E8" fill-opacity=".75"/>
          <path d="M2 262 V150 Q2 130 30 128 L80 128 Q100 130 100 150 V262Z" fill="#C98B5A" stroke="${M}" stroke-width="3"/>
          ${kup(8, 100, s)}${kup(36, 100, s)}${kup(64, 100, s)}${kup(36, 74, s)}
          ${v > 0.02 && v < 0.98 ? '<path d="M100 150 q6 20 0 40" stroke="#4FB6E8" stroke-width="4" fill="none"/>' : ''}`;
        const b = `<rect x="2" y="${y0}" width="186" height="${262 - y0}" fill="#4FB6E8" fill-opacity=".75"/>
          ${kup(20, y0 - 8, s)}${kup(60, y0 - 8, s)}${kup(100, y0 - 8, s)}${kup(140, y0 - 8, s)}`;
        return `${zemin()}${kap(30, a)}${kap(260, b)}
          ${yazi(125, 40, 'Kara buzu', 20)}${yazi(355, 40, 'Deniz buzu', 20)}
          ${yazi(125, 288, v > 0.5 ? `Seviye yükseldi ↑` : 'kesik çizgi: ilk seviye', 14)}${yazi(355, 288, v > 0.5 ? 'Seviye aynı kaldı' : 'kesik çizgi: ilk seviye', 14)}`;
      },
    },
  };

  /* 4 · Isınan su genleşir */
  const GENLESME = {
    id: 'genlesme', ad: 'Isınan su genleşir', soru: 'Su ısınınca daha çok yer kaplar mı?',
    kisa: 'Bir şişe, bir pipet ve ılık su ile kendi termometreni yap; denizlerin neden yükseldiğini gör.', renk: '#FFE1D6',
    sure: '20 dk', yetiskin: 'Ilık suyu hazırlarken bir yetişkinden yardım al.',
    malzeme: ['Küçük plastik şişe', 'Şeffaf pipet', 'Oyun hamuru', 'Gıda boyası (birkaç damla)', 'Soğuk su', 'Bir kâse ılık su (sıcak değil)', 'Bir kâse buzlu su', 'Kalem ya da bant'],
    adimlar: [
      'Şişeyi ağzına kadar soğuk suyla doldur ve birkaç damla boya ekle.',
      'Pipeti şişeye sok. Pipetin ucu suyun içinde olsun ama dibe değmesin.',
      'Şişenin ağzını, pipetin çevresinden hava kaçırmayacak şekilde oyun hamuruyla kapat. Su pipette biraz yükselecek.',
      'Pipetteki su seviyesini işaretle.',
      'Şişeyi ılık su kâsesine koy ve 5–10 dakika izle.',
      'Sonra şişeyi buzlu suya koy ve yeniden izle.',
    ],
    guvenlik: ['Kaynar su kullanma; ılık musluk suyu yeter.', 'Pipetten su içme.'],
    tahmin: { soru: 'Şişe ılık suya girince pipetteki su ne yapar?', sec: [{ y: 'Yükselir', d: 'a', dogru: true }, { y: 'Alçalır', d: 'b' }, { y: 'Değişmez', d: 'c' }] },
    gozlem: { soru: 'Ne oldu?', sec: [{ y: 'Ilık suda yükseldi, buzlu suda indi', d: 'a', beklenen: true }, { y: 'Hiç değişmedi', d: 'b' }, { y: 'Alçaldı', d: 'c' }] },
    olmadiysa: 'Oyun hamuru hava kaçırıyorsa su yükselmez; şişenin ağzını iyice kapat. Şişede hava kabarcığı kalmamalı. Kâsedeki su gerçekten ılık olmalı; birkaç dakika daha bekle.',
    neden: [
      'Su ısınınca molekülleri daha hızlı hareket eder ve birbirinden biraz uzaklaşır; su daha çok yer kaplar. Buna genleşme denir.',
      'Şişenin içinde gidecek başka yer olmadığı için su pipette yükselir. Soğuyunca da küçülür ve iner. Termometreler de aynı yolla çalışır!',
    ],
    iklim: 'Okyanuslar ısındıkça deniz suyu da genleşir. NASA\'ya göre deniz seviyesinin yükselmesinin iki ana nedeni var: karadaki buzların erimesi ve ısınan deniz suyunun genleşmesi. Önceki deney birini, bu deney diğerini gösteriyor.',
    bag: { href: 'videolar.html#deniz', ad: 'Denizler yükseldiğinde (Video)' },
    kaynaklar: [['NASA. (2026). Earth indicators: Sea level.', 'https://science.nasa.gov/earth/explore/earth-indicators/sea-leve/']],
    sim: {
      dugmeler: [{ y: '🔥 Ilık suya koy', hedef: 1 }, { y: '🧊 Buzlu suya koy', hedef: -0.6 }], sure: 2800,
      bitti: (d) => d.enCok >= 0.97 && d.enAz <= -0.55,
      etiket: (v) => (v > 0.05 ? 'Su ısınıyor, genleşiyor ↑' : v < -0.05 ? 'Su soğuyor, küçülüyor ↓' : 'İki düğmeyi de dene'),
      ciz: (v) => {
        const kase = v > 0.02 ? karis('#E6F6FF', '#FFB38A', Math.min(1, v)) : v < -0.02 ? karis('#E6F6FF', '#8FD3FF', Math.min(1, -v / 0.6)) : '#E6F6FF';
        const sut = 150 - 70 * v;
        return `${zemin()}
          <path d="M120 190 Q120 270 240 270 Q360 270 360 190Z" fill="${kase}" stroke="${M}" stroke-width="4"/>
          ${v < -0.1 ? '<rect x="140" y="205" width="18" height="18" rx="3" fill="#fff" stroke="#23264A" stroke-width="2"/><rect x="310" y="212" width="16" height="16" rx="3" fill="#fff" stroke="#23264A" stroke-width="2"/>' : ''}
          ${v > 0.1 ? `<path d="M150 182 q8 -10 16 0 t16 0 M300 182 q8 -10 16 0 t16 0" stroke="#FF6B3D" stroke-width="3" fill="none"/>` : ''}
          <path d="M205 250 V150 Q205 128 225 122 V108 H255 V122 Q275 128 275 150 V250Z" fill="#6FA8FF" stroke="${M}" stroke-width="4"/>
          <rect x="222" y="98" width="36" height="14" rx="4" fill="#FF9F68" stroke="${M}" stroke-width="3"/>
          <rect x="234" y="20" width="12" height="200" fill="#fff" stroke="${M}" stroke-width="3"/>
          <rect x="237" y="${sut}" width="6" height="${220 - sut}" fill="#2E6FE0"/>
          <path d="M228 150 H290" stroke="#E5243B" stroke-width="3" stroke-dasharray="4 3"/>${yazi(296, 155, 'ilk seviye', 14, '#E5243B', 'start')}`;
      },
    },
  };

  /* 5 · Siyah mı beyaz mı? */
  const ALBEDO = {
    id: 'albedo', ad: 'Siyah mı beyaz mı?', soru: 'Buz hangi kâğıdın üstünde önce erir?',
    kisa: 'Güneşte bir siyah, bir beyaz kâğıt: Kutuplarda eriyen buz neden ısınmayı hızlandırıyor?', renk: '#EEF0F6',
    sure: '30 dk', yetiskin: '',
    malzeme: ['Bir siyah, bir beyaz kâğıt (ya da kumaş)', '2 aynı büyüklükte buz küpü', 'Güneşli bir yer', 'Saat'],
    adimlar: [
      'Siyah ve beyaz kâğıdı güneşte yan yana koy.',
      'Her kâğıdın ortasına birer buz küpü koy.',
      'Her 5 dakikada bir bak ve hangi buzun daha hızlı eridiğini not et.',
    ],
    guvenlik: ['Güneşe doğrudan bakma.'],
    tahmin: { soru: 'Hangi kâğıttaki buz önce erir?', sec: [{ y: 'Siyah kâğıttaki', d: 'a', dogru: true }, { y: 'Beyaz kâğıttaki', d: 'b' }, { y: 'İkisi aynı anda', d: 'c' }] },
    gozlem: { soru: 'Ne oldu?', sec: [{ y: 'Siyah kâğıttaki önce eridi', d: 'a', beklenen: true }, { y: 'Beyaz kâğıttaki önce eridi', d: 'b' }, { y: 'Aynı anda eridiler', d: 'c' }] },
    olmadiysa: 'Bu deney güçlü güneş ister; bulutlu bir günde fark az olur. İki kâğıt da aynı güneşi almalı ve buzlar aynı büyüklükte olmalı.',
    neden: [
      'Beyaz yüzeyler güneş ışığının çoğunu geri yansıtır; siyah yüzeyler ise çoğunu emer ve ısınır. Isınan siyah kâğıt buzu daha hızlı eritir.',
      'Bir yüzeyin güneş ışığını ne kadar geri yansıttığına "albedo" denir.',
    ],
    iklim: 'Deniz buzu güneş enerjisinin %50–70\'ini, üstü karla kaplı buz ise %90\'a kadarını geri yansıtır. Açık deniz ise yalnızca yaklaşık %6\'sını yansıtır, gerisini emer. Kuzey Kutbu\'nda buz eridikçe yerini koyu deniz alıyor. Deniz daha çok ısı emiyor, bu da daha çok buzun erimesine yol açıyor: Kendini büyüten bir döngü!',
    bag: { href: 'zaman-makinesi.html#buz', ad: 'Kutup buzu nasıl azaldı? (Zaman Makinesi)' },
    kaynaklar: [['Ulusal Kar ve Buz Veri Merkezi (NSIDC). (t.y.). Science of sea ice.', 'https://nsidc.org/learn/parts-cryosphere/sea-ice/science-sea-ice']],
    sim: {
      dugmeler: [{ y: '▶ Güneşe koy', hedef: 1 }], sure: 8000,
      bitti: (d) => d.v >= 0.99,
      etiket: (v) => `${Math.round(v * 30)}. dakika`,
      ciz: (v, o) => {
        const sS = Math.max(0, 1 - v / 0.7), sB = 1 - 0.55 * v;
        const kagit = (x, renk, s) => `<g transform="translate(${x} 0)"><path d="M10 250 L50 165 H190 L150 250Z" fill="${renk}" stroke="${M}" stroke-width="3"/>
          <ellipse cx="100" cy="212" rx="${8 + 34 * (1 - s)}" ry="${4 + 12 * (1 - s)}" fill="#4FB6E8" fill-opacity=".6"/>
          ${s > 0.02 ? `<rect x="${100 - 22 * s}" y="${212 - 40 * s}" width="${44 * s}" height="${40 * s}" rx="${6 * s}" fill="#E9FAFF" stroke="${M}" stroke-width="2.5"/>` : ''}</g>`;
        return `${zemin('#DDF3FF')}${gunes(240, 50, o.t * (v > 0 && v < 1 ? 1 : 0))}
          ${kagit(30, '#2B2B33', sS)}${kagit(250, '#FFFFFF', sB)}
          ${yazi(110, 288, 'Siyah kâğıt', 16)}${yazi(330, 288, 'Beyaz kâğıt', 16)}
          <path d="M215 85 L150 170" stroke="#FFB000" stroke-width="3" stroke-dasharray="6 5"/><path d="M265 85 L340 170" stroke="#FFB000" stroke-width="3" stroke-dasharray="6 5"/><path d="M345 168 L395 110" stroke="#FFB000" stroke-width="3" stroke-dasharray="6 5"/>
          ${yazi(405, 104, 'yansır', 13, '#B07A00', 'start')}${yazi(470, 22, 'Süreler temsilîdir', 12, '#565D80', 'end')}`;
      },
    },
  };

  /* 6 · Sirkede yumurta kabuğu */
  const KABUK = {
    id: 'kabuk', ad: 'Sirkede yumurta kabuğu', soru: 'Asitli su kabukları ne yapar?',
    kisa: 'Yumurta kabuğu, deniz kabukları ve mercanlar aynı maddeden yapılır. Asit onlara ne yapar?', renk: '#DDF5E7',
    sure: '10 dk + 1 gün bekleme', yetiskin: '',
    malzeme: ['Birkaç yıkanmış yumurta kabuğu parçası', '2 bardak', 'Beyaz sirke', 'Su'],
    adimlar: [
      'Yumurta kabuklarını iyice yıka ve kurula.',
      'Bir bardağa sirke, diğerine su koy.',
      'İki bardağa da aynı büyüklükte birkaç kabuk parçası at.',
      'İlk dakikalarda iki bardağa da yakından bak.',
      'Bir gün bekle. Sonra kabukları çıkar ve parmaklarınla dokun.',
    ],
    guvenlik: ['Çiğ yumurtaya dokunduktan sonra ellerini sabunla yıka.', 'Sirkeyi gözüne kaçırma.', 'Kimse içmesin diye bardakların üstüne not yaz.'],
    tahmin: { soru: 'Sirkedeki kabuğa ne olur?', sec: [{ y: 'Hiçbir şey olmaz', d: 'a' }, { y: 'Kabarcık çıkar, kabuk incelip yumuşar', d: 'b', dogru: true }, { y: 'Kabuk daha da sertleşir', d: 'c' }] },
    gozlem: { soru: 'Ne oldu?', sec: [{ y: 'Kabarcık çıktı, kabuk inceldi / yumuşadı', d: 'a', beklenen: true }, { y: 'Hiçbir değişiklik olmadı', d: 'b' }, { y: 'Başka bir şey oldu', d: 'c' }] },
    olmadiysa: 'Sirke çok eski ya da sulandırılmışsa etkisi azalır; taze beyaz sirke kullan. Kabarcıkları görmek için ilk dakikalarda yakından bak. Kabuğun incelmesi birkaç saatten bir güne kadar sürebilir.',
    neden: [
      'Yumurta kabuğu; deniz kabukları ve mercanlar gibi kalsiyum karbonattan yapılır.',
      'Sirke bir asittir ve kalsiyum karbonatı çözer. Çıkan kabarcıklar karbondioksittir. Sudaki kabuğa ise bir şey olmaz.',
    ],
    iklim: 'Okyanus hiçbir zaman sirke kadar asitli olmayacak; bu deney farkı büyüterek gösteriyor. Ama okyanus havadaki CO₂\'nin bir kısmını emdikçe biraz daha asitli oluyor. Bu küçük değişim bile istiridye ve mercan gibi canlıların kabuk ve iskelet yapmasını zorlaştırıyor.',
    bag: { href: 'temel-kavramlar.html#ekosistem', ad: 'Ekosistemler (Temel Kavramlar)' },
    kaynaklar: [['NOAA. (2026). Ocean acidification [Eğitim kaynakları].', 'https://www.noaa.gov/education/resource-collections/ocean-coasts/ocean-acidification']],
    sim: {
      dugmeler: [{ y: '▶ Kabukları at', hedef: 1 }], sure: 8000,
      bitti: (d) => d.v >= 0.99,
      etiket: (v) => `${Math.round(v * 24)}. saat`,
      ciz: (v, o) => {
        const parca = (x, y, k, a = 0) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(${k.toFixed(3)})" d="M-16 4 Q-12 -10 4 -12 Q16 -8 14 4 Q2 10 -16 4Z" fill="#FFF4E0" stroke="${M}" stroke-width="${(2.5 / Math.max(k, 0.3)).toFixed(2)}"/>`;
        const k = 1 - 0.65 * v, kabarc = v > 0 && v < 0.98;
        return `${zemin()}
          ${bardak(60, 90, 140, 170, '#FFF6C9', 0.75, parca(110, 245, k, -10) + parca(150, 248, k * 0.9, 20) + (kabarc ? kabarcik(130, 245, 140, o.t, 10, 60, 1.2, 4) : ''))}
          ${bardak(280, 90, 140, 170, '#CFEFFF', 0.75, parca(330, 245, 1, -10) + parca(370, 248, 0.9, 20))}
          ${yazi(130, 60, 'Sirke', 20)}${yazi(350, 60, 'Su', 20)}
          ${yazi(130, 288, v > 0.6 ? 'Kabuk inceldi' : kabarc ? 'Kabarcıklar: CO₂' : '', 15)}${yazi(350, 288, v > 0.6 ? 'Değişmedi' : '', 15)}`;
      },
    },
  };

  window.DENEYLER = [LAHANA, SERA, BUZ, GENLESME, ALBEDO, KABUK];
})();
