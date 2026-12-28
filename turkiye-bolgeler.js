/* =====================================================================
   TÜRKİYE · 7 COĞRAFİ BÖLGEDE İKLİM DEĞİŞİKLİĞİ · metinler
   ---------------------------------------------------------------------
   - Sayfa fikri: kullanıcı (28 Aralık 2026). Metinler Claude Code'un, kaynaklı
     (raporda beyan edilecek). Her cümlenin kaynağı "k" alanındaki anahtardır.
   - Harita ve bölge sıcaklıkları: veriler-bolgeler.js (araclar/bolge_guncelle.py).
   - Yeni bilgi eklerken: önce KAYNAKLAR'a ekle, sonra cümleye k: 'anahtar' yaz.
   ===================================================================== */
window.TR_KAYNAKLAR = {
  mgm25: ['Meteoroloji Genel Müdürlüğü. (2026). Türkiye 2025 yılı iklim değerlendirmesi.', 'https://www.mgm.gov.tr/FILES/iklim/yillikiklim/2025-iklim-raporu.pdf'],
  uyum: ['Çevre, Şehircilik ve İklim Değişikliği Bakanlığı. (2024). İklim değişikliğine uyum stratejisi ve eylem planı (2024–2030).', 'https://www.iklim.gov.tr/db/turkce/dokumanlar/iklim-degisikligine--8230-3121-20240321164752.pdf'],
  mgm20: ['Meteoroloji Genel Müdürlüğü. (2020). MGM\'nin hazırladığı "Türkiye iklim değişikliği projeksiyonları" [Basın bülteni].', 'https://www.mgm.gov.tr/FILES/Haberler/2020/15.05.2020iklimprojeksiyonuhaberi.pdf'],
  mgm17: ['Demircan, M., Gürkan, H., Arabacı, H. ve Coşkun, M. (2017). Türkiye için iklim değişikliği projeksiyonları. 16. Türkiye Harita Bilimsel ve Teknik Kurultayı, Ankara.', 'https://www.mgm.gov.tr/FILES/iklim/yayinlar/2017/1.pdf'],
  tuba: ['Öztürk, İ. ve Şeker, M. (Ed.). (2021). Marmara Denizi\'nin ekolojisi: Deniz salyası oluşumu, etkileşimleri ve çözüm önerileri. Türkiye Bilimler Akademisi.', 'https://www.tuba.gov.tr/files/yayinlar/bilim-ve-dusun/marmara-deniz-salyasi/TUBA-978-605-2249-73-4.pdf'],
  era5: ['Hersbach, H. ve diğ. (2020). The ERA5 global reanalysis. Quarterly Journal of the Royal Meteorological Society, 146(730), 1999–2049. Veriye Open-Meteo arşiv API\'si üzerinden erişildi (CC BY 4.0).', 'https://doi.org/10.1002/qj.3803'],
  ne: ['Natural Earth. (t.y.). 1:10m Cultural Vectors: Admin 1 – States, Provinces [Harita verisi, kamu malı].', 'https://www.naturalearthdata.com/'],
};

window.TR_GIRIS = [
  { y: "Türkiye, Akdeniz Havzası'nda. Dünya Meteoroloji Örgütü bu havzayı iklim değişikliğine karşı dünyanın en hassas yerlerinden biri sayıyor.", k: 'mgm20' },
  { y: "2025 yılında Türkiye'nin ortalama sıcaklığı 15,1 °C oldu. Bu, 1991–2020 ortalamasından 1,2 °C fazla: son 55 yılın en sıcak beşinci yılı!", k: 'mgm25' },
  { y: "Ama her bölge aynı şekilde değişmiyor. Kimi yerde kuraklık, kimi yerde sel, kimi yerde sıcak hava dalgaları öne çıkıyor.", k: 'uyum' },
];

window.TR_BOLGELER = [
  {
    id: 'marmara', ad: 'Marmara', renk: '#7CC6FE', ikon: '🌉',
    iklim: 'Geçiş iklimi: Karadeniz, Akdeniz ve karasal iklimin özellikleri burada karışır.',
    olaylar: [
      { b: 'Kurak yaz', y: "2025 yazı, Marmara'da son 65 yılın en az yağış alan yazı oldu.", k: 'mgm25' },
      { b: 'Su', y: "Nüfus kalabalık, su ihtiyacı çok. İstanbul dahil bölgenin doğusundaki illerde su kaynakları kuraklıktan çok etkileniyor.", k: 'uyum' },
      { b: 'Sağanak ve sel', y: "İstanbul, Tekirdağ, Kocaeli, Sakarya ve Yalova'da şiddetli yağış riski yüksek. Projeksiyonlara göre Doğu ve Güney Marmara, şiddetli yağışların ve rüzgârlı günlerin en çok artacağı yerlerden.", k: 'uyum' },
      { b: 'Deniz salyası', y: "2021'de Marmara Denizi'ni deniz salyası (müsilaj) kapladı. Başlıca sebep denize dökülen kirli sular; ısınan deniz de bunu kolaylaştırıyor.", k: 'tuba' },
    ],
    biliyor: { y: "Yüzyılın sonuna doğru Marmara'da orman yangınına uygun hava koşullarının %15 azalacağı öngörülüyor. İklim değişikliği her yerde aynı sonucu doğurmuyor!", k: 'uyum' },
    yap: 'Suyu idareli kullan. Lavaboya yağ ve çöp dökme; denize giden su ne kadar temiz olursa deniz o kadar sağlıklı olur.',
  },
  {
    id: 'ege', ad: 'Ege', renk: '#B39DDB', ikon: '🫒',
    iklim: 'Akdeniz iklimi: Yazlar sıcak ve kurak, kışlar ılık ve yağışlı.',
    olaylar: [
      { b: 'Sıcak hava dalgası', y: "Sıcak hava dalgası riskinin en yüksek olduğu yerler Doğu ve Güneydoğu Anadolu ile Ege'deki Aydın ve Manisa. Uşak, Denizli ve Afyonkarahisar'da da risk yüksek.", k: 'uyum' },
      { b: 'Orman yangınları', y: "Ege ve Akdeniz'deki illerde yangınlarda kaybedilen orman alanı fazla. 2021'de Muğla'daki yangınlar büyük kayıplara yol açtı.", k: 'uyum' },
      { b: 'Kuraklık', y: "Manisa'da kuraklık riski yüksek; İzmir, Aydın ve Denizli'de su kaynakları kuraklığa karşı hassas.", k: 'uyum' },
    ],
    biliyor: { y: "2025 yılında Türkiye genelinde yaz yağışları normalin %53 altında kaldı.", k: 'mgm25' },
    yap: "Ormanda ve kırda ateş yakma, cam şişe ve çöp bırakma. Duman ya da ateş görürsen bir yetişkine söyle ve 112'yi arayın.",
  },
  {
    id: 'akdeniz', ad: 'Akdeniz', renk: '#FF9F68', ikon: '🍊',
    iklim: 'Akdeniz iklimi: Yazlar sıcak ve kurak, kışlar ılık ve yağışlı.',
    olaylar: [
      { b: 'Sıcak hava dalgası', y: "Türkiye'de sıcak hava dalgaları en sık Mersin çevresinde görülüyor: yılda ortalama 12 gün.", k: 'uyum' },
      { b: 'Daha da ısınacak', y: "İklim projeksiyonlarına göre Adana–Osmaniye–Hatay çevresi, sıcaklık artışının ve sıcak hava dalgalarının en fazla beklendiği yerlerden; yangın riski de yüksek.", k: 'uyum' },
      { b: 'Sağanak ve sel', y: "Mersin, Adana, Hatay ve Osmaniye'de kentlerdeki şiddetli yağış riski çok yüksek.", k: 'uyum' },
      { b: 'Kuraklık', y: "Doğu Akdeniz'deki bütün illerde kuraklık riski yüksek.", k: 'uyum' },
    ],
    biliyor: { y: "2020–2022 yıllarında Antalya ve Muğla'daki orman yangınları önemli can ve mal kayıplarına yol açtı.", k: 'uyum' },
    yap: 'Çok sıcak günlerde öğle saatlerinde gölgede kal, sık sık su iç. Yaşlı komşularını ve evcil hayvanları da unutma!',
  },
  {
    id: 'icanadolu', ad: 'İç Anadolu', renk: '#FFD166', ikon: '🌾',
    iklim: "Karasal iklim: Yazlar sıcak ve kurak, kışlar soğuk ve karlı. Türkiye'nin en az yağış alan yeri Tuz Gölü çevresi: yılda yalnızca 250–300 mm.",
    olaylar: [
      { b: 'Kuraklık ve tarım', y: "İklim değişikliğinin tarımda beklenen en önemli etkisi kuraklık. Risk en çok İç, Doğu ve Güneydoğu Anadolu'da.", k: 'uyum' },
      { b: 'Obruklar', y: "Yeraltı ve yüzey sularının azalması ve yağıştaki değişimler, Konya gibi illerde sık sık obruk (yerde aniden açılan çukur) oluşmasına neden oluyor.", k: 'uyum' },
      { b: 'Sulak alanlar', y: "İç Anadolu ve Göller Yöresi'ndeki sulak alanlar kuraklıktan çok etkileniyor.", k: 'uyum' },
      { b: 'Yağışlar azalabilir', y: "Gelecekte yağışlardaki azalmanın en çok Anadolu'nun iç kesimlerini ve güneyini etkilemesi bekleniyor.", k: 'mgm20' },
      { b: 'Daha sıcak yazlar', y: "İklim projeksiyonlarına göre İç Anadolu, sıcaklık artışının ve sıcak hava dalgalarının en fazla beklendiği yerlerden.", k: 'uyum' },
    ],
    biliyor: { y: "AFAD kayıtlarına göre yalnızca 2022 yılında Türkiye'de 13 obruk oluştu.", k: 'uyum' },
    yap: 'Musluğu açık bırakma. Yemeğini israf etme: Tarlada buğday ve sebze yetiştirmek için de çok su harcanır.',
  },
  {
    id: 'karadeniz', ad: 'Karadeniz', renk: '#4CC38A', ikon: '🌰',
    iklim: "Karadeniz iklimi: Her mevsim yağışlı. Doğu Karadeniz, Türkiye'nin en çok yağış alan yeri: yılda 1.200–2.500 mm.",
    olaylar: [
      { b: 'Sel ve heyelan', y: "Düzce'den Artvin'e kadar kıyıdaki pek çok ilde şiddetli yağış riski yüksek. Dik yamaçlarda sel ve heyelan tehlikesi artıyor.", k: 'uyum' },
      { b: 'Yaşanan seller', y: "2020–2022 yıllarında Giresun, Rize ve Artvin'de su baskınları, Sinop, Bartın ve Kastamonu'da seller can ve mal kaybına yol açtı.", k: 'uyum' },
      { b: 'Şaşırtan kuraklık', y: "Bu kadar yağışlı bölgede bile 2025 yazı, son 65 yılın en az yağış alan yazı oldu.", k: 'mgm25' },
    ],
    biliyor: { y: "Doğu Karadeniz, Tuz Gölü çevresine göre yaklaşık 4 ile 10 kat daha fazla yağış alır.", k: 'uyum' },
    yap: 'Sağanak ve sel uyarısı varsa dere yataklarına ve dik yamaçlara yaklaşma. Ağaçları koru: Kökleri toprağı tutar.',
  },
  {
    id: 'doguanadolu', ad: 'Doğu Anadolu', renk: '#E5989B', ikon: '🏔️',
    iklim: "Sert karasal iklim: Türkiye'nin en soğuk ve en uzun kışları burada; dağlar uzun süre karla kaplıdır.",
    olaylar: [
      { b: 'Kurak kış', y: "2025 kışı, Doğu ve Güneydoğu Anadolu'da son 65 yılın en az yağış alan kışı oldu.", k: 'mgm25' },
      { b: 'Kar azalıyor', y: "Isınmayla kışın kar yerine daha çok yağmur yağması ve karın baharda daha erken erimesi bekleniyor. Kar, yıl boyunca nehirleri besleyen önemli bir su kaynağı.", k: 'mgm17' },
      { b: 'Buzullar ve nehirler', y: "Kar örtüsü ve buzullar eridikçe nehirlerdeki su azalabilir. Kar suyuyla çalışan hidroelektrik santralleri de risk altında.", k: 'uyum' },
      { b: 'Sıcak ve sağlık', y: "Sıcak hava dalgalarına karşı sağlık önlemlerinde Doğu ve Güneydoğu Anadolu'daki illere öncelik verilmesi gerekiyor.", k: 'uyum' },
    ],
    biliyor: { y: "Yüzyılın sonuna doğru Türkiye'nin kuzeydoğusundaki Artvin, Ardahan, Iğdır ve Kars'ta orman yangınına uygun hava koşullarının %40 artacağı öngörülüyor.", k: 'uyum' },
    yap: 'Kar suyu yaz boyunca nehirleri ve barajları doldurur. Suyu boşa akıtma; bahçeyi sabah erken ya da akşam sula.',
  },
  {
    id: 'guneydogu', ad: 'Güneydoğu Anadolu', renk: '#C8A27A', ikon: '☀️',
    iklim: "Yazları Türkiye'nin en sıcak yeri: Uzun, sıcak ve kurak yazlar; kışlar daha yağışlı.",
    olaylar: [
      { b: 'Sıcaklık rekoru', y: "Temmuz 2025'te Silopi'de (Şırnak) 50,5 °C ölçüldü. Bu, Türkiye'nin sıcaklık rekoru!", k: 'mgm25' },
      { b: 'Uzun sıcak dalgaları', y: "2025'te sıcak hava dalgaları bölgede 5 ile 34 gün sürdü; batıda ve Akdeniz'de 5 ile 20 gün. En uzun süre, 34 gün, Şırnak'taydı.", k: 'mgm25' },
      { b: 'Kuraklık', y: "Güneydoğu Anadolu'nun tamamında kuraklık riski yüksek. Fırat–Dicle havzasında gelecekte yağışların azalması bekleniyor.", k: 'uyum' },
      { b: 'Ani sağanaklar', y: "Şırnak, Batman ve Diyarbakır'da kentlerdeki şiddetli yağış riski çok yüksek.", k: 'uyum' },
    ],
    biliyor: { y: "2025 kışı, Güneydoğu Anadolu'da son 65 yılın en az yağış alan kışıydı.", k: 'mgm25' },
    yap: 'Sıcak günlerde güneşe şapkasız çıkma, bol su iç. Sıcakta yorulan, başı dönen birini görürsen hemen bir yetişkine haber ver.',
  },
];
