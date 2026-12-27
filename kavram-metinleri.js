/* =====================================================================
   BİLGİ KÖŞESİ METİNLERİ
   ---------------------------------------------------------------------
   Bu dosyadaki metinlerin kimin yazdığı (rapor ve Hakkında sayfası için):
   - URAZ yazdı: her kavramın "kisa" alanı (yazım düzeltmeleri: birdenbire, yüzyıldan, çeşitlilik, birbiriyle).
   - CLAUDE yazdı (kaynaklı): uzun, biliyor, biliyorKaynak, yap, soru, secenekler,
     dogru (0 = ilk seçenek), ipucu, kaynak.
   - Boş bırakılan alanlar sitede "Uraz yazacak" kutusu olarak görünür.
   - Metinler 27–28 Aralık 2026'da Uraz'ın Word dosyalarından ve Claude'un
     kaynaklı taslaklarından üretildi. Bundan sonra bu dosya elle de
     düzenlenebilir (kesme işareti için tırnakları değiştirmeye dikkat).
   ===================================================================== */
window.KAVRAM_METIN = {
  "iklim": {
    "kisa": "İklim değişikliği sorunları birdenbire ortaya çıkmadı. Ancak özellikle 20. yüzyıldan itibaren hava, su ve toprak kirlendi, biyolojik çeşitlilik azaldı, çevresel sorunlar arttı. Ve bu hepimizin iklim değişikliği ile ilgili düşünmesi ve yapabileceği şeyler olduğunu anlamamızı sağladı.",
    "uzun": "Güneş'in ışığı Dünya'yı ısıtır, ısınan Dünya da bu ısının bir kısmını uzaya geri gönderir. Havadaki karbondioksit ve metan gibi sera gazları bu ısının bir kısmını tutar; sera etkisi olmasaydı Dünya buz gibi olurdu. Ama kömür, petrol ve doğal gaz yaktıkça havaya daha çok sera gazı ekleriz. Gazlar arttıkça daha çok ısı tutulur ve Dünya ısınır. Isınma artarsa sıcak hava dalgaları, kuraklıklar ve şiddetli yağışlar daha sık görülür, buzullar erir ve deniz yükselir.",
    "biliyor": "Sera etkisi hiç olmasaydı Dünya'nın ortalama sıcaklığı yaklaşık –19 °C olurdu. Bugün ise yaklaşık +15 °C. Yani sera etkisi aslında yaşamı mümkün kılıyor; sorun, onun gereğinden fazla artması.",
    "biliyorKaynak": "NASA Ulusal Uzay Bilimi Veri Merkezi (NSSDCA). (t.y.). Earth fact sheet. https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html",
    "yap": "Evde kullanmadığın ışıkları ve cihazları kapat. Elektriğin bir kısmı hâlâ kömür ve doğal gaz yakılarak üretiliyor; daha az elektrik, havaya daha az CO₂ demek.",
    "soru": "Dünya'nın son yüz yılda ısınmasının en büyük sebebi nedir?",
    "secenekler": [
      "Güneş'in her yıl daha çok parlaması",
      "Kömür, petrol ve doğal gaz yakılınca havaya karışan sera gazları",
      "Volkanların daha sık patlaması"
    ],
    "dogru": 1,
    "ipucu": "Fabrikaları, arabaları ve elektrik santrallerini düşün. Hepsi bir şey yakıyor!",
    "kaynak": "NASA. (t.y.). Climate Change. https://science.nasa.gov/climate-change/ · NASA. (t.y.). Is the Sun causing global warming? https://science.nasa.gov/climate-change/faq/is-the-sun-causing-global-warming/"
  },
  "ekoloji": {
    "kisa": "Ekoloji çevre ile ilgili sorunlara bilimsel yaklaşımın temelini oluşturur.",
    "uzun": "Ekoloji, canlıların birbirleriyle ve yaşadıkları çevreyle (su, toprak, hava, sıcaklık) ilişkisini inceleyen bilim dalıdır. Bitkiler Güneş'in enerjisiyle besin üretir; otçullar bitkileri, etçiller de otçulları yer. Mantarlar ve bakteriler ise ölü canlıları ayrıştırıp besinleri toprağa geri kazandırır. Bu bağlantılar bir ağ gibidir: Bir halka koparsa diğerleri de etkilenir. Örneğin arılar azalırsa çiçekler tozlaşamaz, meyve azalır, meyveyle beslenen hayvanlar da zorlanır.",
    "biliyor": "\"Ekoloji\" kelimesini ilk kez 1866'da Alman bilim insanı Ernst Haeckel kullandı. Kelime, Yunanca \"ev\" anlamına gelen oikos'tan gelir. Yani ekoloji, canlıların evini inceleyen bilimdir.",
    "biliyorKaynak": "Encyclopaedia Britannica. (t.y.). Ecology. https://www.britannica.com/science/ecology",
    "yap": "Bir ağacın ya da çiçekli bir köşenin yanında 10 dakika otur ve gördüğün canlıları not et: Kim kimi yiyor, kim nerede saklanıyor? Sonra kendi küçük besin ağını çiz. Canlılara dokunma, sadece gözle.",
    "soru": "Bir ormanda bütün mantarlar ve bakteriler yok olsaydı ne olurdu?",
    "secenekler": [
      "Hiçbir şey değişmezdi",
      "Ölü yapraklar ve hayvanlar çürümez, toprak besinsiz kalırdı",
      "Ağaçlar daha hızlı büyürdü"
    ],
    "dogru": 1,
    "ipucu": "Sonbaharda dökülen yapraklara zamanla ne olduğunu düşün.",
    "kaynak": "Encyclopaedia Britannica. (t.y.). Ecology. https://www.britannica.com/science/ecology"
  },
  "ayakizi": {
    "kisa": "Yaptığımız her şey, ürettiğimiz ve tükettiğimiz her ürün dünyada bir iz bırakır. Buna karbon ayak izi diyoruz. Gereksiz tüketimi azaltırsak karbon ayak izini de azaltabiliriz.",
    "uzun": "Karbon ayak izi, yaptığımız işler yüzünden havaya karışan sera gazlarının toplamıdır. Arabayla yolculuk, evde ısınma, elektrik, yediğimiz yiyecekler ve aldığımız eşyalar; hepsinin üretimi ve taşınması için enerji harcanır. Bu enerji kömür, petrol ya da doğal gazdan geliyorsa havaya CO₂ karışır. Okula tek başına arabayla gitmek yerine yürür, bisiklete biner ya da otobüse binersek ayak izimiz küçülür.",
    "biliyor": "Yiyeceklerin de ayak izi var: 1 kg sığır eti üretmek, 1 kg bezelye üretmekten yaklaşık 100 kat fazla sera gazına yol açıyor.",
    "biliyorKaynak": "Poore, J. ve Nemecek, T. (2018). Reducing food’s environmental impacts through producers and consumers. Science, 360(6392), 987–992. Our World in Data tarafından işlenmiştir: https://ourworldindata.org/grapher/ghg-per-kg-poore",
    "yap": "Bir hafta boyunca okula nasıl gittiğini not et. Kısa yolları yürüyerek ya da bisikletle gitmeyi dene. Challengelar sayfasındaki \"Okula yürü\" görevi de bunu ölçüyor.",
    "soru": "Okula 2 km yolu hangisiyle gidersen karbon ayak izin en küçük olur?",
    "secenekler": [
      "Tek başına arabayla",
      "Otobüsle",
      "Yürüyerek"
    ],
    "dogru": 2,
    "ipucu": "Hangisi hiç yakıt yakmıyor?",
    "kaynak": "Our World in Data. (2023). Carbon footprint of travel per kilometer. https://ourworldindata.org/travel-carbon-footprint"
  },
  "biyocesitlilik": {
    "kisa": "Biyoçeşitlilik tüm yaşam biçimlerinin çeşitliliğidir. Bu çeşitlilik ne kadar azalırsa dünya açısından o kadar zararlı olur.",
    "uzun": "Biyoçeşitlilik, bir yerde yaşayan canlıların çeşitliliğidir: bitkiler, hayvanlar, mantarlar ve gözle göremediğimiz mikroplar. Çeşitlilik ne kadar fazlaysa doğa o kadar dayanıklı olur; bir tür zorlanınca onun işini bir başkası yapabilir. Örneğin çiçekli bitkilerin çoğunu arılar ve başka hayvanlar tozlar; tozlayıcılar azalırsa elma, kiraz ve badem gibi ürünler de azalır. İklim değişikliği, istilacı türler ve yaşam alanlarının yok edilmesi biyoçeşitliliği tehdit ediyor.",
    "biliyor": "Türkiye'de yaklaşık 12.000 bitki türü ve alt türü yetişiyor. Bunların yaklaşık üçte biri endemik, yani dünyada yalnızca Türkiye'de yetişiyor.",
    "biliyorKaynak": "Güner, A., Aslan, S., Ekim, T., Vural, M. ve Babaç, M. T. (Ed.). (2012). Türkiye Bitkileri Listesi (Damarlı Bitkiler). Nezahat Gökyiğit Botanik Bahçesi ve Flora Araştırmaları Derneği.",
    "yap": "Balkonuna ya da bahçene arıların sevdiği lavanta, kekik ya da biberiye gibi bir bitki ek ve ilaç (pestisit) kullanma.",
    "soru": "Bir bölgede arılar yok olursa en çok ne etkilenir?",
    "secenekler": [
      "Meyve ve sebze üretimi",
      "Rüzgârın hızı",
      "Denizin tuzluluğu"
    ],
    "dogru": 0,
    "ipucu": "Arıların çiçekten çiçeğe ne taşıdığını düşün.",
    "kaynak": "Birleşmiş Milletler Gıda ve Tarım Örgütü (FAO). (t.y.). Pollination. https://www.fao.org/pollination/en/"
  },
  "yenilenebilir": {
    "kisa": "Yenilenebilir enerji kaynakları kullanarak gelecek nesillere daha temiz bir dünya bırakabiliriz.",
    "uzun": "Yenilenebilir enerji, tükenmeyen ya da kısa sürede yenilenen kaynaklardan elde edilir: güneş, rüzgâr, akarsular (hidroelektrik), yerin altındaki sıcaklık (jeotermal) ve bitki atıkları (biyokütle). Kömür, petrol ve doğal gaz ise milyonlarca yılda oluşur ve yakılınca havaya CO₂ verir. Elektriği daha çok güneşten ve rüzgârdan üretirsek havaya daha az sera gazı karışır. Ama güneş gece, rüzgâr da her zaman yoktur; bu yüzden enerjiyi saklayan bataryalar da önemlidir.",
    "biliyor": "Güneş'ten Dünya yüzeyine bir buçuk saatte ulaşan enerji, bütün insanların bir yılda kullandığı enerjiye yetecek kadar çoktur.",
    "biliyorKaynak": "ABD Enerji Bakanlığı. (t.y.). How does solar work? https://www.energy.gov/eere/solar/how-does-solar-work",
    "yap": "Kullanmadığın şarj aletlerini prizden çek ve odadan çıkarken ışığı kapat. En temiz enerji, hiç harcanmayan enerjidir.",
    "soru": "Hangisi yenilenebilir bir enerji kaynağıdır?",
    "secenekler": [
      "Kömür",
      "Rüzgâr",
      "Doğal gaz"
    ],
    "dogru": 1,
    "ipucu": "Hangisi kullandıkça bitmez, yarın yine gelir?",
    "kaynak": "ABD Enerji Bakanlığı. (t.y.). How does solar work? https://www.energy.gov/eere/solar/how-does-solar-work · Ember ve Energy Institute. (2026). Share of electricity generated by renewables. Our World in Data. https://ourworldindata.org/grapher/share-electricity-renewables"
  },
  "surdurulebilir": {
    "kisa": "Bir yandan gelişirken diğer yandan gelecek nesillerin kaynaklarını azaltmamamız gerekmektedir.",
    "uzun": "Sürdürülebilir kalkınma, bugün yaşayan insanların ihtiyaçlarını karşılarken gelecekteki insanların da kendi ihtiyaçlarını karşılayabilmesini sağlamaktır. Yani suyu, ormanları, toprağı ve enerjiyi bitirmeden kullanmalıyız. Birleşmiş Milletler'e üye bütün ülkeler 2015'te, 2030 yılına kadar ulaşılacak 17 Sürdürülebilir Kalkınma Amacı belirledi. Bu amaçlar yoksulluğu ve açlığı bitirmekten iklim eylemine, temiz sudan nitelikli eğitime kadar birbirine bağlıdır.",
    "biliyor": "\"Sürdürülebilir kalkınma\" tanımı, 1987'de Birleşmiş Milletler için hazırlanan \"Ortak Geleceğimiz\" adlı raporda yapıldı. Rapor, komisyonun başkanı Gro Harlem Brundtland'ın adıyla Brundtland Raporu olarak da bilinir.",
    "biliyorKaynak": "Dünya Çevre ve Kalkınma Komisyonu. (1987). Our Common Future [Ortak Geleceğimiz]. Birleşmiş Milletler. https://sustainabledevelopment.un.org/content/documents/5987our-common-future.pdf",
    "yap": "17 amaçtan birini seç ve okulunda o amaç için yapılabilecek küçük bir şey bul. Örneğin 12. amaç (Sorumlu Üretim ve Tüketim) için kâğıdın iki yüzünü kullan.",
    "soru": "Sürdürülebilir Kalkınma Amaçları'na hangi yıla kadar ulaşılması hedefleniyor?",
    "secenekler": [
      "2030",
      "2050",
      "2100"
    ],
    "dogru": 0,
    "ipucu": "Yandaki sayılara bir daha bak.",
    "kaynak": "Birleşmiş Milletler Kalkınma Programı (UNDP) Türkiye. (2019). Türkçe çevirisi yenilenen Sürdürülebilir Kalkınma Amaç ve Hedefleri. · Dünya Çevre ve Kalkınma Komisyonu. (1987). Our Common Future [Ortak Geleceğimiz]. Birleşmiş Milletler. https://sustainabledevelopment.un.org/content/documents/5987our-common-future.pdf"
  },
  "ekosistem": {
    "kisa": "Ekosistem dünyadaki her şeyin birbiriyle etkileşimi demektir.",
    "uzun": "Ekosistem, bir yerdeki bütün canlıların ve onların cansız çevresinin (su, toprak, hava, ışık, sıcaklık) birlikte oluşturduğu sistemdir. Bir göl, bir orman, hatta kapalı bir kavanoz bile bir ekosistem olabilir. Cansız çevre değişirse canlılar da etkilenir: Göl suyu ısınırsa suda çözünen oksijen azalır, balıklar ve küçük canlılar nefes almakta zorlanır. Laboratuvar sayfasında beş farklı ekosistemi ısıtıp soğutarak bunu kendin deneyebilirsin.",
    "biliyor": "Soğuk su, sıcak sudan daha fazla oksijen tutabilir: 10 °C'deki suda, 30 °C'deki suya göre yaklaşık 1,5 kat fazla oksijen çözünebilir.",
    "biliyorKaynak": "ABD Jeoloji Araştırmaları Kurumu (USGS). (2018). Dissolved oxygen and water. https://www.usgs.gov/special-topics/water-science-school/science/dissolved-oxygen-and-water",
    "yap": "Bir kavanoza toprak, biraz yosun ve küçük bir bitki koyup kapağını kapat. Birkaç hafta boyunca içindeki suyun buharlaşıp camda damlacık olmasını ve yeniden toprağa dönmesini gözle. (Kavanoza hayvan koyma.)",
    "soru": "Bir göl çok ısınırsa sudaki balıklar neden zorlanır?",
    "secenekler": [
      "Suda daha az oksijen olur",
      "Su daha tuzlu olur",
      "Balıklar üşür"
    ],
    "dogru": 0,
    "ipucu": "Yandaki sayılara bak: Sıcaklık artınca sudaki oksijen ne oluyor?",
    "kaynak": "ABD Jeoloji Araştırmaları Kurumu (USGS). (2018). Dissolved oxygen and water. https://www.usgs.gov/special-topics/water-science-school/science/dissolved-oxygen-and-water"
  }
};
