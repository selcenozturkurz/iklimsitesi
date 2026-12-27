/* =====================================================================
   CHALLENGELAR METİNLERİ
   ---------------------------------------------------------------------
   Bu dosyadaki metinlerin kimin yazdığı (rapor ve Hakkında sayfası için):
   - URAZ yazdı: giris (karşılama; "Sen de" düzeltildi), bitis (12 görev bitince tebrik).
   - CLAUDE yazdı (kaynaklı): gorevler.*.metin ve gorevler.*.kaynak.
   - Boş: gorevler.*.baslik (boşsa sitedeki başlık kullanılır).
   - Boş bırakılan alanlar sitede "Uraz yazacak" kutusu olarak görünür.
   - Metinler 27–28 Aralık 2026'da Uraz'ın Word dosyalarından ve Claude'un
     kaynaklı taslaklarından üretildi. Bundan sonra bu dosya elle de
     düzenlenebilir (kesme işareti için tırnakları değiştirmeye dikkat).
   ===================================================================== */
window.CHALLENGE_METIN = {
  "giris": "Sen de evinde, okulunda veya mahallende küçük değişiklikler yaparak daha sürdürülebilir bir dünya yaratabilirsin.",
  "bitis": "Gelecek nesiller için harika bir adım attın. Tebrikler.",
  "gorevler": {
    "dus": {
      "baslik": "",
      "metin": "Duşta su her dakika akar: Standart bir duş başlığı dakikada yaklaşık 9,5 litre su kullanır. Duşunu birkaç dakika kısaltmak her gün onlarca litre su kazandırır. Sabunlanırken suyu kapatırsan daha da fazla tasarruf edersin.",
      "kaynak": "ABD Çevre Koruma Ajansı (EPA). (2026). WaterSense: Showerheads. https://www.epa.gov/watersense/showerheads"
    },
    "musluk": {
      "baslik": "",
      "metin": "Dişlerini fırçalarken musluk açık kalırsa her dakika yaklaşık 8 litre su boşa akar. Fırçalamaya başlamadan önce musluğu kapat; ağzını çalkalamak için bir bardak su yeter.",
      "kaynak": "ABD Çevre Koruma Ajansı (EPA). (2026). WaterSense: Bathroom faucets. https://www.epa.gov/watersense/bathroom-faucets"
    },
    "isik": {
      "baslik": "",
      "metin": "Boş bir odada yanan lamba, kimsenin işine yaramadan elektrik harcar. Türkiye'de elektriğin bir kısmı hâlâ kömür ve doğal gaz yakılarak üretiliyor; boşa harcanan her elektrik havaya CO₂ ekler. Odadan çıkarken ışığı kapatmayı alışkanlık hâline getir.",
      "kaynak": "Ember. (2026). Lifecycle carbon intensity of electricity generation. Our World in Data. https://ourworldindata.org/grapher/carbon-intensity-electricity"
    },
    "tabak": {
      "baslik": "",
      "metin": "Dünyada insanların alabileceği yiyeceklerin yaklaşık beşte biri evlerde, lokantalarda ve marketlerde israf ediliyor. Çöpe giden yemekle birlikte onu yetiştirmek, taşımak ve pişirmek için harcanan su ve enerji de boşa gider. Tabağına önce az al; doymazsan yeniden alırsın.",
      "kaynak": "BM Çevre Programı (UNEP). (2024). Food Waste Index Report 2024. https://www.unep.org/resources/publication/food-waste-index-report-2024"
    },
    "matara": {
      "baslik": "",
      "metin": "Tek kullanımlık plastik şişeler kısa sürede çöpe gider ve doğada çok uzun süre parçalanmadan kalabilir. Kendi mataranı doldurup okula götürürsen her gün bir şişe daha az çöp çıkar. Matarayı her gün yıkamayı unutma.",
      "kaynak": "Ritchie, H., Samborska, V. ve Roser, M. (2023). Plastic pollution. Our World in Data. https://ourworldindata.org/plastic-pollution"
    },
    "kagit": {
      "baslik": "",
      "metin": "Kâğıt ağaçlardan yapılır ve üretimi için çok su ve enerji harcanır. Bir sayfanın iki yüzünü de kullanırsan aynı işi yarı kâğıtla yapmış olursun. Biten kâğıtları da geri dönüşüm kutusuna at.",
      "kaynak": "ABD Çevre Koruma Ajansı (EPA). (t.y.). Paper and paperboard: Material-specific data. https://www.epa.gov/facts-and-figures-about-materials-waste-and-recycling/paper-and-paperboard-material-specific-data"
    },
    "teneffus": {
      "baslik": "",
      "metin": "Teneffüste sınıf boşken ışıkları ve akıllı tahtayı kapatmak, her gün boşa harcanan elektriği önler. Bunu bütün sınıflar birlikte yaparsa okulun karbon ayak izi küçülür. Sınıfınızda her hafta bir \"ışık sorumlusu\" seçebilirsiniz.",
      "kaynak": "Ember. (2026). Lifecycle carbon intensity of electricity generation. Our World in Data. https://ourworldindata.org/grapher/carbon-intensity-electricity"
    },
    "canli": {
      "baslik": "",
      "metin": "Okul bahçesinde 10 dakika boyunca gördüğün canlıları say: kuşlar, böcekler, çiçekler, ağaçlar. Bilim insanları da bir yerdeki biyoçeşitliliği böyle sayımlarla izler; dünyanın her yerinden gönüllülerin katıldığı kuş sayımları bile var. Canlılara dokunma ve yuvalarını rahatsız etme; sadece gözle ve not al.",
      "kaynak": "Cornell Lab of Ornithology, National Audubon Society ve Birds Canada. (t.y.). Great Backyard Bird Count. https://www.birdcount.org/"
    },
    "yuru": {
      "baslik": "",
      "metin": "Okula yürüyerek ya da bisikletle gidersen hiç yakıt yakmazsın. Benzinli bir arabada tek kişi her kilometrede yaklaşık 170 gram sera gazı (CO₂ eşdeğeri) salar. Yürümek ve bisiklet sürmek sağlığına da iyi gelir. Yola bir büyüğünle çık ve trafik kurallarına uy.",
      "kaynak": "Our World in Data. (2023). Carbon footprint of travel per kilometer. https://ourworldindata.org/travel-carbon-footprint"
    },
    "ari": {
      "baslik": "",
      "metin": "Arılar ve diğer tozlayıcılar, çiçekli bitkilerin çoğunun tozlaşmasına yardım eder. Lavanta, kekik ve biberiye gibi bitkiler arılara nektar ve polen sağlar. Saksına ya da bahçene bu bitkilerden ek ve ilaç (pestisit) kullanma.",
      "kaynak": "Birleşmiş Milletler Gıda ve Tarım Örgütü (FAO). (t.y.). Pollination. https://www.fao.org/pollination/en/ · Birleşmiş Milletler. (t.y.). World Bee Day, 20 May. https://www.un.org/en/observances/bee-day"
    },
    "kus": {
      "baslik": "",
      "metin": "Sıcak yaz günlerinde kuşlar içecek ve yıkanacak su bulmakta zorlanır. Balkona ya da bahçeye sığ bir kap koy ve kuşların konabilmesi için içine birkaç taş yerleştir. Suyu her gün tazele, kabı haftada bir yıka. Kabı, kuşların etrafı rahatça görebileceği bir yere koy.",
      "kaynak": "Kraliyet Kuşları Koruma Derneği (RSPB). (t.y.). Make the perfect bird bath. https://rspb.org.uk/helping-nature/what-you-can-do/activities/make-the-perfect-bird-bath"
    },
    "pil": {
      "baslik": "",
      "metin": "Atık pillerin içinde zararlı metaller olabilir; çöpe atılırsa bunlar toprağa ve suya karışabilir. Biten pilleri okullarda, marketlerde ve belediyelerde bulunan atık pil kutularına at. Türkiye'de atık pilleri TAP (Taşınabilir Pil Üreticileri ve İthalatçıları Derneği) topluyor.",
      "kaynak": "TAP Taşınabilir Pil Üreticileri ve İthalatçıları Derneği. (t.y.). https://www.tap.org.tr/"
    }
  }
};
