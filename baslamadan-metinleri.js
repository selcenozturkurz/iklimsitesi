/* =====================================================================
   BAŞLAMADAN ÖNCE METİNLERİ
   ---------------------------------------------------------------------
   Bu dosyadaki metinlerin kimin yazdığı (rapor ve Hakkında sayfası için):
   - URAZ yazdı: giris, dallar (kimya, biyoloji, coğrafya: kisa, ornek), tarihGiris
     (tarihGiris'teki yıl, sayfadaki zaman yoluyla uyuşsun diye 1895 → 1824 yapıldı).
   - CLAUDE yazdı (kaynaklı): olaylar.*.metin ve olaylar.*.kaynak.
   - URAZ (28 Aralık): dallar.*.kaynak = kendi cümleleri. Boş: olaylar.*.baslik (boşsa sitedeki başlık).
   - Boş bırakılan alanlar sitede "Uraz yazacak" kutusu olarak görünür.
   - Metinler 27–28 Aralık 2026'da Uraz'ın Word dosyalarından ve Claude'un
     kaynaklı taslaklarından üretildi. Bundan sonra bu dosya elle de
     düzenlenebilir (kesme işareti için tırnakları değiştirmeye dikkat).
   ===================================================================== */
window.BASLAMADAN_METIN = {
  "giris": "Merhaba arkadaşlar bu site sizlere detaylı bir şekilde iklim değişikliğini anlatmak üzere tasarlanmıştır. Umarım eğlenerek öğrenirsiniz.",
  "dallar": {
    "kimya": {
      "kisa": "Kimya bilimi molekülleri detaylı şekilde inceler.",
      "ornek": "Örneğin dünyada bulunan oksijen, azot gibi gazları kimya bilimi ile inceleriz. Bu gazların da iklim değişikliği ile yakından ilişkisi vardır.",
      "kaynak": "Uraz'ın kendi bilgisi ve cümleleri"
    },
    "biyoloji": {
      "kisa": "Biyoloji canlıların anatomisini inceleyen bir bilim dalıdır.",
      "ornek": "Örneğin iklim değişikliği açısından önemli bir konu olan çiçeklerde tozlanma süreci biyolojinin temel konularından biridir.",
      "kaynak": "Uraz'ın kendi bilgisi ve cümleleri"
    },
    "cografya": {
      "kisa": "Coğrafya dünyanın fiziksel özelliklerini inceleyen bilim dalıdır.",
      "ornek": "Örneğin istilacı türlerin geliş noktaları ve o konumlarda çıkardığı sorunlar coğrafyanın alanına girer.",
      "kaynak": "Uraz'ın kendi bilgisi ve cümleleri"
    }
  },
  "tarihGiris": "İklim değişikliği 1824 yılından itibaren bilim insanları tarafından incelenmeye başlanmıştır. İklim değişikliği zaman içinde giderek daha büyük bir sorun haline gelmiştir.",
  "olaylar": {
    "fourier": {
      "baslik": "",
      "kaynak": "Weart, S. (t.y.). The discovery of global warming: Timeline. American Institute of Physics. https://history.aip.org/climate/timeline.htm",
      "metin": "Fransız bilim insanı Joseph Fourier, Dünya'nın Güneş'ten aldığı ısıyı hesapladı. Hesabına göre Dünya'nın aslında çok daha soğuk olması gerekiyordu. Fourier, havanın bir battaniye gibi ısının bir kısmını tuttuğunu düşündü. Bugün buna sera etkisi diyoruz."
    },
    "foote": {
      "baslik": "",
      "kaynak": "Foote, E. (1856). Circumstances affecting the heat of the sun's rays. American Journal of Science and Arts, 22, 382–383. · Weart, S. (t.y.). The discovery of global warming: Timeline. American Institute of Physics. https://history.aip.org/climate/timeline.htm",
      "metin": "Amerikalı bilim insanı Eunice Foote, içinde farklı gazlar olan cam silindirleri güneşe koydu. Karbondioksit (CO₂) dolu silindir en çok ısındı ve en geç soğudu. Foote, havada daha çok CO₂ olursa Dünya'nın daha sıcak olacağını yazdı. Çalışması uzun yıllar unutuldu; bugün ilk keşiflerden biri sayılıyor."
    },
    "tyndall": {
      "baslik": "",
      "kaynak": "Weart, S. (t.y.). The discovery of global warming: Timeline. American Institute of Physics. https://history.aip.org/climate/timeline.htm",
      "metin": "İrlandalı bilim insanı John Tyndall, laboratuvarında gazların ısıyı ne kadar tuttuğunu ölçtü. Havanın büyük kısmını oluşturan azot ve oksijenin ısıyı neredeyse hiç tutmadığını, su buharı ve CO₂'nin ise ısıyı tuttuğunu gösterdi. Sera etkisini yapan gazlar böylece ölçümle bulundu."
    },
    "arrhenius": {
      "baslik": "",
      "kaynak": "Weart, S. (t.y.). The discovery of global warming: Timeline. American Institute of Physics. https://history.aip.org/climate/timeline.htm",
      "metin": "İsveçli bilim insanı Svante Arrhenius, havadaki CO₂ iki katına çıkarsa Dünya'nın ne kadar ısınacağını aylarca elle hesapladı ve 5–6 °C kadar bir ısınma buldu. Bu, CO₂ ile sıcaklık arasındaki bağı sayılarla gösteren ilk hesaplardan biriydi. Arrhenius, insanların bu kadar CO₂'yi havaya katmasının binlerce yıl süreceğini düşünüyordu."
    },
    "callendar": {
      "baslik": "",
      "kaynak": "Weart, S. (t.y.). The discovery of global warming: Timeline. American Institute of Physics. https://history.aip.org/climate/timeline.htm",
      "metin": "İngiliz mühendis Guy Stewart Callendar, dünyanın dört bir yanındaki eski sıcaklık kayıtlarını topladı. Dünya'nın son 50 yılda biraz ısındığını ve havadaki CO₂'nin arttığını gösterdi. Bunun yakılan kömürden kaynaklanabileceğini söyledi, ama o zamanlar pek az bilim insanı ona inandı."
    },
    "keeling": {
      "baslik": "",
      "kaynak": "Weart, S. (t.y.). The discovery of global warming: Timeline. American Institute of Physics. https://history.aip.org/climate/timeline.htm · NOAA Küresel İzleme Laboratuvarı ve Scripps Oşinografi Enstitüsü. (2026). Trends in atmospheric carbon dioxide: Mauna Loa Observatory. https://gml.noaa.gov/ccgg/trends/",
      "metin": "Charles David Keeling, Hawaii'deki Mauna Loa yanardağının üstünde havadaki CO₂'yi düzenli olarak ölçmeye başladı. Bu ölçümler bugün hâlâ sürüyor. İlk yıl yaklaşık 315 ppm olan CO₂, bugün 420 ppm'in üzerinde. Ölçümlerin çizdiği, testere dişli ve hep yükselen eğriye Keeling eğrisi denir."
    },
    "ozon": {
      "baslik": "",
      "kaynak": "Farman, J. C., Gardiner, B. G. ve Shanklin, J. D. (1985). Large losses of total ozone in Antarctica reveal seasonal ClOx/NOx interaction. Nature, 315, 207–210. · NASA. (t.y.). NASA Ozone Watch. https://ozonewatch.gsfc.nasa.gov/",
      "metin": "İngiliz bilim insanları Joseph Farman, Brian Gardiner ve Jonathan Shanklin, Antarktika'daki ölçümlerinde Güney Kutbu'nun üstündeki ozonun her ilkbaharda (Eylül–Ekim) çok azaldığını buldu: ozon deliği. Ozon tabakası bizi Güneş'in zararlı morötesi ışınlarından korur. Deliğin sebebi, spreylerde ve buzdolaplarında kullanılan CFC gazlarıydı."
    },
    "montreal": {
      "baslik": "",
      "kaynak": "BM Çevre Programı (UNEP) Ozon Sekretaryası. (t.y.). The Montreal Protocol on Substances that Deplete the Ozone Layer. https://ozone.unep.org/treaties/montreal-protocol",
      "metin": "Ülkeler, Kanada'nın Montreal şehrinde ozon tabakasını incelten gazları azaltmak için anlaştı. Sonraki yıllarda bu gazların neredeyse tamamı yasaklandı. Montreal Protokolü'nü dünyadaki bütün ülkeler kabul etti ve ozon tabakası şimdi yavaş yavaş iyileşiyor. Bu, ülkeler birlikte çalışınca bir çevre sorununun çözülebileceğini gösteriyor."
    },
    "ipcc": {
      "baslik": "",
      "kaynak": "Hükümetlerarası İklim Değişikliği Paneli (IPCC). (t.y.). Intergovernmental Panel on Climate Change. https://www.ipcc.ch/ · Weart, S. (t.y.). The discovery of global warming: Timeline. American Institute of Physics. https://history.aip.org/climate/timeline.htm",
      "metin": "Dünya Meteoroloji Örgütü ve BM Çevre Programı, iklim değişikliğini incelemek için IPCC'yi kurdu. IPCC kendisi ölçüm yapmaz; dünyanın dört bir yanındaki binlerce bilim insanının çalışmalarını inceleyip raporlar hazırlar. Ülkeler iklim kararlarını alırken bu raporlara güvenir. IPCC, 2007'de Nobel Barış Ödülü'nü aldı."
    },
    "rio": {
      "baslik": "",
      "kaynak": "UNFCCC. (t.y.). What is the United Nations Framework Convention on Climate Change? https://unfccc.int/process-and-meetings/what-is-the-united-nations-framework-convention-on-climate-change",
      "metin": "Brezilya'nın Rio de Janeiro şehrinde dünya liderleri çevre için bir araya geldi. Burada BM İklim Değişikliği Çerçeve Sözleşmesi imzaya açıldı. Ülkeler, havadaki sera gazlarını tehlikeli olmayacak bir düzeyde tutmaya söz verdi. Her yıl yapılan COP toplantıları bu sözleşmeden doğdu."
    },
    "kyoto": {
      "baslik": "",
      "kaynak": "UNFCCC. (t.y.). Kyoto Protocol. https://unfccc.int/kyoto_protocol",
      "metin": "Japonya'nın Kyoto şehrinde, sanayileşmiş ülkelerin sera gazlarını azaltması için bir anlaşma yapıldı. Bu ülkeler 2008–2012 yıllarında sera gazı salımlarını 1990'a göre en az %5 azaltacaktı. Kyoto Protokolü, ülkelere sayıyla hedef veren ilk iklim anlaşmasıydı."
    },
    "paris": {
      "baslik": "",
      "kaynak": "UNFCCC. (t.y.). The Paris Agreement. https://unfccc.int/process-and-meetings/the-paris-agreement",
      "metin": "Paris'teki COP21 toplantısında neredeyse bütün ülkeler Paris Anlaşması'nı kabul etti. Amaç, Dünya'nın ısınmasını sanayi öncesine göre 2 °C'nin epey altında tutmak ve 1,5 °C ile sınırlamaya çalışmak. Her ülke ne yapacağını kendisi belirler ve planını beş yılda bir daha iddialı hâle getirir."
    },
    "turkiye": {
      "baslik": "",
      "kaynak": "Türkiye Cumhuriyeti. (2024). Türkiye's Long Term Climate Strategy [Uzun Dönemli İklim Stratejisi]. UNFCCC. https://unfccc.int/sites/default/files/resource/Turkiye_Long_Term_Climate_Strategy.pdf",
      "metin": "Türkiye, Paris Anlaşması'nı Ekim 2021'de Türkiye Büyük Millet Meclisi'nde onayladı ve 2053 yılına kadar net sıfır emisyona ulaşma hedefini açıkladı. Net sıfır, havaya verilen sera gazı kadarını ormanlar gibi yollarla yeniden havadan çekmek, yani dengeyi sıfırlamak demektir."
    },
    "birbucuk": {
      "baslik": "",
      "kaynak": "Dünya Meteoroloji Örgütü (WMO). (2025). WMO confirms 2024 as warmest year on record at about 1.55°C above pre-industrial level [Basın bülteni]. https://wmo.int/news/media-centre/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level",
      "metin": "Dünya Meteoroloji Örgütü'ne göre 2024, ölçümlerin başladığından beri en sıcak yıl oldu: Dünya, sanayi öncesine göre yaklaşık 1,55 °C daha sıcaktı. Tek bir yılın ortalaması ilk kez 1,5 °C'yi geçti. Paris hedefi tek bir yıla değil, uzun yılların ortalamasına bakar; yani hedef henüz kaçırılmış sayılmaz, ama çok yaklaştık."
    },
    "cop31": {
      "baslik": "",
      "kaynak": "Carbon Brief. (2026, 23 Kasım). COP31: Key outcomes agreed at the UN climate talks in Antalya. https://www.carbonbrief.org/cop31-key-outcomes-agreed-at-the-un-climate-talks-in-antalya",
      "metin": "BM İklim Değişikliği Konferansı COP31, 9–22 Kasım 2026'da Antalya'da yapıldı. Ev sahibi Türkiye'ydi, müzakereleri Avustralya yönetti. Ülkeler uyum, adil geçiş ve iklim finansmanı gibi konularda kararlar aldı. Ancak her şeyi kapsayan \"Antalya Paktı\" metni, fosil yakıtlardan söz etmediği için birçok ülkenin itirazıyla kabul edilmedi."
    }
  }
};
