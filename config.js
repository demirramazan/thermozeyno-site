/* ============================================================
   AYARLAR — Sadece burayı düzenleyin
   ============================================================ */

/* Atölye satırı: S(gün, "Gün adı", "saat", "yer", "özel atölye teması")
   Gün sayısı (d) sayesinde tarihi geçen atölyeler sitede otomatik gizlenir. */
var AY = "Aralık"; /* atölye takviminin ayı — her ay güncelleyin */
function S(d, dayName, time, place, topic) {
  return { d: d, date: d + " " + AY + " " + dayName, time: time, place: place, topic: topic || "" };
}

window.THERMOMIX_CONFIG = {
  /* ---- Danışman ---- */
  advisorName: "Zeynep Demir",
  advisorTitle: "Bağımsız Thermomix® Danışmanı",
  advisorId: "TM048014",

  /* Danışman bağlantısı: Vorwerk sitesine bu "ref" ile gelen müşteride
     danışman otomatik seçili olur (QR kodu ve danışman linkiyle aynı yöntem). */
  advisorRef: "TM048014@ZEYNEP_DEMİR",
  advisorStoreUrl: "https://thermomix.vorwerk.com.tr/pages/storepoint-turkiye/id_TM048014?ref={REF}",
  /* Vorwerk online mağaza (aksesuar, yedek parça, kitaplar) — danışman ref'iyle */
  shopUrl: "https://thermomix.vorwerk.com.tr/collections/e-magaza?ref={REF}",
  /* Cookidoo® mobil uygulamaları (@thermomixtr Linktree) */
  cookidooIosUrl: "https://apps.apple.com/tr/app/official-cookidoo-app/id714004506?l=tr",
  cookidooAndroidUrl: "https://play.google.com/store/apps/details?id=com.vorwerk.cookidoo",

  /* ---- KAMPANYALI MODELLER (satın alma) ----
     Satın almak için bu resmi kampanya sayfalarına gidilir.
     {REF} yerine advisorRef, {ID} yerine advisorId otomatik konur. */
  models: [
    {
      sku: "TM7",
      name: "Thermomix® TM7",
      tag: "ARALIK · YILIN SON FIRSATI",
      price: "89.990,00 TL",
      /* Taksit vurgusu: aylık tutar bu ikisinden otomatik hesaplanır. */
      installments: 6,
      installmentBase: "89.990,00 TL",
      image: "img/tm7-side.png",
      includes: [
        "Thermomix® TM7 — vade farksız 6 taksitle 89.990 ₺ (14.998,33 ₺/ay)",
        "1. seçenek: Termal Servis Kâsesi + 3 yıl uzatılmış garanti, kuponla 990 ₺ (12.780 ₺ yerine)",
        "2. seçenek: TM7 Spatula, Bıçak Kapağı ve Soyucu + 3 yıl uzatılmış garanti, kuponla 990 ₺ (12.970 ₺ yerine)",
        "Daha önce yıllık abonelik almamış hesaplara 3 ay ücretsiz Cookidoo®",
        "KDV dahil · ücretsiz kargo"
      ],
      details: "Kampanya 1 – 31 Aralık 2026 tarihleri arasında geçerlidir. Bağımsız Thermomix® danışmanlarının tanıtımlarından en az birine katılıp aynı tarihlerde Thermomix® TM7 satın alanlar iki seçenekten birini tercih eder: Termal Servis Kâsesi ve +3 Yıl Garanti (12.780 ₺ yerine kuponla 990 ₺) ya da TM7 Spatula, Bıçak Kapağı ve Soyucu ile +3 Yıl Garanti (12.970 ₺ yerine kuponla 990 ₺). TM7 vade farksız 6 taksitle 89.990 ₺'dir. Daha önce yıllık Cookidoo® aboneliği almamış hesaplara 3 aylık Cookidoo® üyeliği ücretsizdir. Kampanya toplam 2.000 adet TM7 ile sınırlıdır, başka kampanyalarla birleştirilemez.",
      /* Vorwerk Aralık 2026'da ürün adresini "thermomix®-tm7" yaptı (® = %C2%AE); eski /products/thermomix-tm7 404 */
      url: "https://thermomix.vorwerk.com.tr/products/thermomix%C2%AE-tm7?ref={REF}"
    }
  ],

  /* ---- Tanıtım videoları (gömülü / embed) ----
     embedId = YouTube video ID'si. Sitede oynatıcı olarak görünür. */
  videos: [
    { title: "Thermomix, Hiç Olmadığı Gibi — Yepyeni TM7 🔥", embedId: "__Pzaip-now" },
    { title: "Tek Seferde 3 Yemek! | TM7 ile Çok Katlı Pişirme", embedId: "QTIOX63tFvQ" }
  ],

  /* ---- Shortlar (@thermozeyno — gömülü / embed) ----
     id = short/video kodu. Sitede dikey oynatıcı olarak görünür. */
  shorts: [
    { title: "Kendinize yapacağınız en güzel iyilik 🫠", id: "cDluw1g-F9w" },
    { title: "Evde yorulmayan bir yardımcı 🙂", id: "KqIkeZvTryw" },
    { title: "Ofenburger tarifi", id: "QWhFEsKfzGs" },
    { title: "Pratik tarif", id: "hMkyuq9SzjQ" },
    { title: "Tam kıvam 🤌", id: "bQAg3Ii589E" },
    { title: "Çilek reçeli", id: "4-HMLmhPIf4" }
  ],

  /* ---- Sosyal medya & iletişim ---- */
  instagramUrl: "https://instagram.com/thermozeyno",
  instagramDmUrl: "https://ig.me/m/thermozeyno",
  instagramMessage: "Merhaba Zeynep Hanım, Aralık ayı Thermomix TM7 kampanyası hakkında bilgi almak istiyorum 🙂",
  youtubeUrl: "https://www.youtube.com/@thermozeyno",
  whatsappNumber: "905464022099",
  whatsappMessage: "Merhaba Zeynep Hanım, Aralık ayı Thermomix TM7 kampanyası hakkında bilgi almak istiyorum 🙂",
  email: "",

  gaMeasurementId: "G-65HE3LLNSQ",

  /* ---- Danışman satış kademeleri ---- */
  consultantTiers: [
    { count: 1, reward: "%20 indirim" },
    { count: 2, reward: "%50 indirim" },
    { count: 3, reward: "%80 indirim" },
    { count: 4, reward: "ÜCRETSİZ TM7", free: true }
  ],

  /* ---- 4U Kazanç Programı (danisman-ol.html) ---- */
  consultantProgram: {
    name: "4U Kazanç Programı",
    deadline: "2026-12-31T23:59:59+03:00",
    deadlineLabel: "31 Aralık 2026",
    oldDeadlineLabel: "31 Ekim",
    standardTarget: 6,
    programTarget: 4,
    devicePrice: 89990,
    sourceUrl: "https://www.instagram.com/p/DfPihf2jgJn/"
  },

  careerApplyUrl: "https://thermomix.vorwerk.com.tr/pages/danismani-olun",

  manuals: [
    { title: "Thermomix® TM7 Kullanım Kılavuzu", url: "https://thermomix.vorwerk.com.tr/tr/tr/c/dam-home/products/thermomix/FINAL_print_TR_11008_V1.0_CoSy_API_20241213.pdf" },
    { title: "TM7 Kesme Aparatı Kılavuzu", url: "https://thermomix.vorwerk.com.tr/tr/tr/c/dam-home/products/thermomix/CUTTER.pdf" },
    { title: "Thermomix® TM6 Kullanım Kılavuzu", url: "https://thermomix.vorwerk.com.tr/tr/tr/c/dam-home/service/web_25348_V4.0_TM6_TR_20220817.pdf" },
    { title: "Thermomix® TM5 Kullanım Kılavuzu", url: "https://thermomix.vorwerk.com.tr/tr/tr/c/dam-home/service/23855_SC_GA_TM5_TR_V4__170210.pdf" }
  ],

  /* ---- AÇILIŞ KAMPANYA POPUP'I ---- */
  campaignPopup: {
    enabled: true,
    once: true,              // aynı oturumda bir kez gösterilir
    delayMs: 1500,           // sayfa açıldıktan kaç ms sonra çıksın
    intervalMs: 5000,        // slaytlar arası süre
    /* Her slayt: görsel + kısa metin. Görsele tıklayınca "link" adresine gider. */
    slides: [
      { image: "img/kampanya-aralik-kase.jpg", alt: "Aralık kampanyası afişi: Termal Servis Kâsesi ve +3 yıl garanti 990 TL",
        tag: "Aralık · 1. seçenek", title: "Termal Servis Kâsesi + 3 yıl garanti 990 ₺", text: "12.780 ₺ yerine, TM7 alanlara kuponla", link: "#kampanya" },
      { image: "img/kampanya-aralik-spatula.jpg", alt: "Aralık kampanyası afişi: TM7 Spatula, Bıçak Kapağı ve Soyucu ile +3 yıl garanti 990 TL",
        tag: "Aralık · 2. seçenek", title: "Spatula, Bıçak Kapağı ve Soyucu + 3 yıl garanti 990 ₺", text: "12.970 ₺ yerine, TM7 alanlara kuponla", link: "#kampanya" },
      { image: "img/tm7-detail.png", alt: "Thermomix TM7 mutfak masasında",
        tag: "Vade farksız", title: "6 taksitle ayda 14.998 ₺", text: "Toplam 89.990 ₺ · KDV dahil, ücretsiz kargo", link: "#satin-al" },
      { image: "img/tm7-kitchen.jpg", alt: "Thermomix TM7 akşam ışığında mutfakta",
        tag: "Ücretsiz", title: "Aralık tadım ve tanıtım atölyeleri", text: "15 bölgede tarihler ve tanıtım evleri", link: "#atolyeler" },
      { image: "img/tm7-side.png", alt: "Thermomix TM7 ürün fotoğrafı", fit: "contain",
        tag: "4U Kazanç Programı", title: "4 satışta TM7'niz ücretsiz", text: "Son gün 31 Aralık", link: "danisman-ol.html" }
    ]
  },

  /* ---- THERMOMIX TANITIM EVLERİ ----
     Kaynak: https://thermomix.vorwerk.com.tr/pages/vorwerk-stores
     match: atölye takvimindeki "yer" bu ifadelerden birini içeriyorsa
     o satırda bu adres gösterilir. */
  showrooms: [
    { city: "İstanbul", name: "Bahçeşehir Tanıtım Evi", match: ["Bahçeşehir Tanıtım"], address: "Bahçeşehir 1. Kısım Mah. Vali Recep Yazıcıoğlu Cad. Vaditepe Göl Evleri A1 Apt. No:50 İç Kapı No:204, Başakşehir / İstanbul" },
    { city: "İstanbul", name: "Levent Tanıtım Evi", match: ["Levent Tanıtım"], address: "Levent, Çamlık Caddesi No:19, 34440 Beşiktaş / İstanbul" },
    { city: "İstanbul", name: "Suadiye Tanıtım Evi", match: ["Suadiye Tanıtım"], address: "Suadiye Mah. Turşucudere Sok. No:14A, Kadıköy / İstanbul" },
    { city: "Ankara", name: "Ankara Tanıtım Evi", match: ["Ankara Tanıtım"], address: "Gaziosmanpaşa Mah. Filistin Cad. Beyaz Zambaklar Sok. Nimet Bey Apt. No:7 Daire:11, Çankaya / Ankara" },
    { city: "İzmir", name: "İzmir Tanıtım Evi", match: ["Alsancak"], address: "Ali Çetinkaya Bulvarı, Ülman Apt. No:27 Kat:3 D:6, Alsancak, Konak / İzmir" },
    { city: "Antalya", name: "Antalya Tanıtım Evi", match: ["Antalya Tanıtım"], address: "Arapsuyu Mah. 663 Sok. Mim-A Apt. No:8 D:2, Konyaaltı / Antalya" },
    { city: "Konya", name: "Konya Tanıtım Evi", match: ["Konya Tanıtım"], address: "Aşkan Mah. Aşkan Cad. 6/B, Meram / Konya" }
  ],
  showroomPhone: "+90 850 255 3000",
  showroomSourceUrl: "https://thermomix.vorwerk.com.tr/pages/vorwerk-stores",

  /* ---- ÜCRETSİZ TANITIM ATÖLYELERİ (Aralık 2026) ----
     Kaynak: @thermomixtr Linktree'deki resmî kayıt formları (Google Forms).
     year/month: tarihi geçen satırların otomatik gizlenmesi için (month: 1-12). */
  workshops: {
    year: 2026,
    month: 12,
    monthLabel: "Aralık",
    note: "Şehrinizi seçin, uygun tarihi bulun ve ücretsiz TM7 Tadım & Tanıtım Buluşmasında yerinizi ayırın.",
    directoryUrl: "https://linktr.ee/thermomixtr",
    storyUrl: "https://www.instagram.com/thermomixtr/",
    locations: [
      {
        city: "İstanbul Anadolu 1",
        region: "Suadiye Tanıtım Evi · Üsküdar · Maltepe · Beykoz · Ümraniye · Çekmeköy · Zoom",
        formUrl: "https://forms.gle/zdNZ46PWth6r72cu7",
        sessions: [
          S(1, "Salı", "12.00 – 15.00", "Suadiye Tanıtım Evi"),
          S(1, "Salı", "19.00 – 21.00", "Suadiye Tanıtım Evi"),
          S(3, "Perşembe", "12.00 – 15.00", "Suadiye Tanıtım Evi"),
          S(5, "Cumartesi", "12.00 – 15.00", "Suadiye Tanıtım Evi"),
          S(8, "Salı", "12.00 – 15.00", "Suadiye Tanıtım Evi"),
          S(8, "Salı", "19.00 – 21.00", "Suadiye Tanıtım Evi"),
          S(9, "Çarşamba", "12.00 – 15.00", "Üsküdar"),
          S(10, "Perşembe", "12.00 – 15.00", "Suadiye Tanıtım Evi"),
          S(12, "Cumartesi", "12.00 – 15.00", "Suadiye Tanıtım Evi"),
          S(15, "Salı", "12.00 – 15.00", "Suadiye Tanıtım Evi"),
          S(15, "Salı", "19.00 – 21.00", "Suadiye Tanıtım Evi"),
          S(16, "Çarşamba", "12.00 – 15.00", "Maltepe"),
          S(16, "Çarşamba", "20.00 – 21.00", "Online · Zoom"),
          S(17, "Perşembe", "12.00 – 15.00", "Beykoz"),
          S(17, "Perşembe", "12.00 – 15.00", "Suadiye Tanıtım Evi"),
          S(19, "Cumartesi", "12.00 – 15.00", "Suadiye Tanıtım Evi"),
          S(22, "Salı", "12.00 – 15.00", "Suadiye Tanıtım Evi"),
          S(22, "Salı", "19.00 – 21.00", "Suadiye Tanıtım Evi"),
          S(23, "Çarşamba", "12.00 – 15.00", "Ümraniye"),
          S(23, "Çarşamba", "20.00 – 21.00", "Online · Zoom"),
          S(24, "Perşembe", "12.00 – 15.00", "Çekmeköy"),
          S(24, "Perşembe", "12.00 – 15.00", "Suadiye Tanıtım Evi"),
          S(26, "Cumartesi", "12.00 – 15.00", "Suadiye Tanıtım Evi"),
          S(29, "Salı", "12.00 – 15.00", "Suadiye Tanıtım Evi"),
          S(29, "Salı", "19.00 – 21.00", "Suadiye Tanıtım Evi")
        ]
      },
      {
        city: "İstanbul Anadolu 2",
        region: "Şile · Pendik · Tuzla · Kurtköy · Zoom",
        formUrl: "https://forms.gle/yEos1Aw99VQCKBSi9",
        sessions: [
          S(7, "Pazartesi", "12.00 – 14.00", "Şile"),
          S(8, "Salı", "21.00", "Online · Zoom"),
          S(9, "Çarşamba", "12.00 – 14.00", "Pendik"),
          S(11, "Cuma", "12.00 – 14.00", "Tuzla"),
          S(16, "Çarşamba", "12.00 – 14.00", "Kurtköy"),
          S(18, "Cuma", "12.00 – 14.00", "Tuzla"),
          S(21, "Pazartesi", "12.00 – 14.00", "Şile"),
          S(21, "Pazartesi", "21.00", "Online · Zoom"),
          S(23, "Çarşamba", "12.00 – 14.00", "Pendik"),
          S(25, "Cuma", "12.00 – 14.00", "Tuzla"),
          S(28, "Pazartesi", "12.00 – 14.00", "Şile"),
          S(30, "Çarşamba", "12.00 – 14.00", "Kurtköy")
        ]
      },
      {
        city: "İstanbul Avrupa 1",
        region: "Levent Tanıtım Evi · DOOR Maslak · Zoom",
        formUrl: "https://forms.gle/yyf66nagbZx8LiXK8",
        sessions: [
          S(2, "Çarşamba", "14.00 – 16.00", "Levent Tanıtım Evi"),
          S(3, "Perşembe", "12.00 – 16.00", "Levent Tanıtım Evi"),
          S(4, "Cuma", "12.00 – 16.00", "Levent Tanıtım Evi"),
          S(7, "Pazartesi", "14.00 – 16.00", "Levent Tanıtım Evi"),
          S(9, "Çarşamba", "12.00 – 16.00", "Levent Tanıtım Evi"),
          S(10, "Perşembe", "12.00 – 16.00", "Levent Tanıtım Evi"),
          S(11, "Cuma", "12.00 – 16.00", "Levent Tanıtım Evi"),
          S(12, "Cumartesi", "12.00 – 16.00", "Levent Tanıtım Evi"),
          S(14, "Pazartesi", "14.00 – 16.00", "Levent Tanıtım Evi"),
          S(15, "Salı", "12.00 – 16.00", "DOOR Maslak"),
          S(16, "Çarşamba", "12.00 – 16.00", "Levent Tanıtım Evi", "Yılbaşı Kokteylleri"),
          S(16, "Çarşamba", "20.30 – 22.00", "Online · Zoom"),
          S(17, "Perşembe", "12.00 – 16.00", "Levent Tanıtım Evi"),
          S(18, "Cuma", "12.00 – 16.00", "Levent Tanıtım Evi"),
          S(19, "Cumartesi", "12.00 – 16.00", "Levent Tanıtım Evi"),
          S(21, "Pazartesi", "14.00 – 16.00", "Levent Tanıtım Evi"),
          S(22, "Salı", "12.00 – 16.00", "DOOR Maslak"),
          S(23, "Çarşamba", "12.00 – 16.00", "Levent Tanıtım Evi"),
          S(23, "Çarşamba", "12.00 – 16.00", "Levent Tanıtım Evi", "Yılbaşı Cookieleri"),
          S(24, "Perşembe", "12.00 – 16.00", "Levent Tanıtım Evi"),
          S(25, "Cuma", "12.00 – 16.00", "Levent Tanıtım Evi"),
          S(26, "Cumartesi", "12.00 – 16.00", "Levent Tanıtım Evi"),
          S(28, "Pazartesi", "14.00 – 16.00", "Levent Tanıtım Evi"),
          S(30, "Çarşamba", "12.00 – 16.00", "Levent Tanıtım Evi"),
          S(31, "Perşembe", "12.00 – 16.00", "Levent Tanıtım Evi")
        ]
      },
      {
        city: "İstanbul Avrupa 2",
        region: "Bahçeşehir Tanıtım Evi · Beylikdüzü · Başakşehir · Silivri · Bayrampaşa · Büyükçekmece · Zoom",
        formUrl: "https://forms.gle/MjeYeWWxD6rUk49w9",
        sessions: [
          S(1, "Salı", "12.00 – 15.00", "Bahçeşehir Tanıtım Evi"),
          S(2, "Çarşamba", "12.00 – 15.00", "Beylikdüzü"),
          S(3, "Perşembe", "12.00 – 15.00", "Bahçeşehir Tanıtım Evi", "Rulo Pasta ve Ekler Yapımı"),
          S(5, "Cumartesi", "12.00 – 15.00", "Bahçeşehir Tanıtım Evi"),
          S(7, "Pazartesi", "13.00 – 16.00", "Bahçeşehir Tanıtım Evi"),
          S(7, "Pazartesi", "19.00 – 21.00", "Bahçeşehir Tanıtım Evi"),
          S(8, "Salı", "12.00 – 15.00", "Başakşehir"),
          S(9, "Çarşamba", "16.00 – 19.00", "Bahçeşehir Tanıtım Evi"),
          S(9, "Çarşamba", "20.30 – 22.00", "Online · Zoom"),
          S(10, "Perşembe", "12.00 – 15.00", "Bahçeşehir Tanıtım Evi", "Kandil Simidi ve Helva Yapımı"),
          S(11, "Cuma", "12.00 – 15.00", "Silivri"),
          S(12, "Cumartesi", "12.00 – 15.00", "Bahçeşehir Tanıtım Evi"),
          S(14, "Pazartesi", "13.00 – 16.00", "Bahçeşehir Tanıtım Evi"),
          S(15, "Salı", "12.00 – 15.00", "Bayrampaşa"),
          S(17, "Perşembe", "12.00 – 15.00", "Bahçeşehir Tanıtım Evi", "Arap Mutfağından Lezzetler"),
          S(17, "Perşembe", "19.00 – 21.00", "Beylikdüzü"),
          S(18, "Cuma", "12.00 – 15.00", "Bahçeşehir Tanıtım Evi"),
          S(21, "Pazartesi", "13.00 – 16.00", "Bahçeşehir Tanıtım Evi"),
          S(22, "Salı", "12.00 – 15.00", "Bahçeşehir Tanıtım Evi", "Yeni Yıl Kurabiyeleri ve Kurabiye Evi Yapımı"),
          S(22, "Salı", "19.00 – 21.00", "Başakşehir"),
          S(23, "Çarşamba", "12.00 – 15.00", "Büyükçekmece"),
          S(24, "Perşembe", "12.00 – 15.00", "Bahçeşehir Tanıtım Evi", "Çikolata Yapımı"),
          S(25, "Cuma", "12.00 – 15.00", "Bahçeşehir Tanıtım Evi"),
          S(26, "Cumartesi", "12.00 – 15.00", "Bahçeşehir Tanıtım Evi"),
          S(28, "Pazartesi", "13.00 – 16.00", "Bahçeşehir Tanıtım Evi"),
          S(29, "Salı", "12.00 – 15.00", "Bahçeşehir Tanıtım Evi")
        ]
      },
      {
        city: "İstanbul Avrupa 3",
        region: "Fatih · Arnavutköy · Bakırköy · Küçükçekmece · Bağcılar · Bahçelievler · Online",
        formUrl: "https://forms.gle/FPQtpfmvnspW3QQt7",
        sessions: [
          S(2, "Çarşamba", "12.00 – 14.00", "Bakırköy"),
          S(3, "Perşembe", "12.00 – 14.00", "Küçükçekmece"),
          S(7, "Pazartesi", "12.00 – 14.00", "Fatih"),
          S(8, "Salı", "15.00 – 17.00", "Arnavutköy"),
          S(9, "Çarşamba", "12.00 – 14.00", "Bahçelievler"),
          S(10, "Perşembe", "12.00 – 14.00", "Bağcılar"),
          S(12, "Cumartesi", "12.00 – 14.00", "Bağcılar"),
          S(14, "Pazartesi", "12.00 – 14.00", "Fatih"),
          S(15, "Salı", "15.00 – 17.00", "Arnavutköy"),
          S(16, "Çarşamba", "12.00 – 14.00", "Bakırköy"),
          S(17, "Perşembe", "12.00 – 14.00", "Küçükçekmece"),
          S(21, "Pazartesi", "12.00 – 14.00", "Fatih"),
          S(22, "Salı", "15.00 – 17.00", "Arnavutköy"),
          S(23, "Çarşamba", "12.00 – 14.00", "Bahçelievler"),
          S(23, "Çarşamba", "20.30 – 22.00", "Online"),
          S(24, "Perşembe", "12.00 – 14.00", "Bağcılar"),
          S(26, "Cumartesi", "12.00 – 14.00", "Bahçelievler"),
          S(28, "Pazartesi", "12.00 – 14.00", "Fatih"),
          S(29, "Salı", "15.00 – 17.00", "Arnavutköy"),
          S(30, "Çarşamba", "12.00 – 14.00", "Bakırköy"),
          S(31, "Perşembe", "12.00 – 14.00", "Küçükçekmece")
        ]
      },
      {
        city: "Ankara",
        region: "Ankara Tanıtım Evi · Ümitköy · Macunköy",
        formUrl: "https://forms.gle/aziYgUMWdVrRwe8y8",
        sessions: [
          S(5, "Cumartesi", "13.00 – 15.00", "Ankara Tanıtım Evi"),
          S(8, "Salı", "13.00 – 15.00", "Ankara Tanıtım Evi"),
          S(10, "Perşembe", "19.00 – 21.00", "Ankara Tanıtım Evi", "Aromatik Bitki Çayları"),
          S(12, "Cumartesi", "13.00 – 15.00", "Ankara Tanıtım Evi", "Profesyonel Pasta Atölyesi"),
          S(15, "Salı", "13.00 – 15.00", "Ankara Tanıtım Evi"),
          S(16, "Çarşamba", "12.00 – 14.00", "Cremama Coffee Ümitköy"),
          S(17, "Perşembe", "13.00 – 15.00", "Ankara Tanıtım Evi", "Ev Yemekleri Atölyesi"),
          S(19, "Cumartesi", "13.00 – 15.00", "Ankara Tanıtım Evi"),
          S(22, "Salı", "12.00 – 14.00", "Ankara Tanıtım Evi", "Pizza ve Sufle Atölyesi"),
          S(23, "Çarşamba", "12.00 – 14.00", "Lady Drink & Desert Macunköy"),
          S(24, "Perşembe", "19.00 – 21.00", "Ankara Tanıtım Evi", "Makarna Atölyesi"),
          S(26, "Cumartesi", "14.00 – 16.00", "Ankara Tanıtım Evi")
        ]
      },
      {
        city: "İzmir ve Ege",
        region: "İzmir Tanıtım Evi · Gaziemir · Narlıdere · Karşıyaka · Urla · Manisa · Denizli · Aydın · Fethiye · Online",
        formUrl: "https://forms.gle/apMTrW84eqKrAJrt9",
        sessions: [
          S(2, "Çarşamba", "21.00 – 22.30", "Online"),
          S(3, "Perşembe", "12.30 – 15.30", "İzmir Alsancak Tanıtım Evi"),
          S(8, "Salı", "12.30 – 15.30", "İzmir Alsancak Tanıtım Evi"),
          S(8, "Salı", "13.00 – 16.00", "Gaziemir"),
          S(8, "Salı", "18.00 – 21.00", "Manisa Güzelyurt"),
          S(9, "Çarşamba", "13.00 – 16.00", "Narlıdere"),
          S(9, "Çarşamba", "21.00 – 22.30", "Online"),
          S(10, "Perşembe", "12.30 – 15.30", "İzmir Alsancak Tanıtım Evi"),
          S(10, "Perşembe", "14.30 – 17.30", "Karşıyaka"),
          S(12, "Cumartesi", "14.00 – 17.00", "Manisa Akhisar"),
          S(15, "Salı", "12.30 – 15.30", "İzmir Alsancak Tanıtım Evi"),
          S(16, "Çarşamba", "21.00 – 22.30", "Online"),
          S(17, "Perşembe", "12.30 – 15.30", "İzmir Alsancak Tanıtım Evi"),
          S(17, "Perşembe", "14.30 – 17.30", "Karşıyaka"),
          S(22, "Salı", "12.30 – 15.30", "İzmir Alsancak Tanıtım Evi"),
          S(22, "Salı", "13.00 – 16.00", "Urla"),
          S(22, "Salı", "19.00 – 22.00", "Manisa Karaali"),
          S(23, "Çarşamba", "14.00 – 17.00", "Fethiye"),
          S(23, "Çarşamba", "21.00 – 22.30", "Online"),
          S(24, "Perşembe", "12.30 – 15.30", "İzmir Alsancak Tanıtım Evi"),
          S(24, "Perşembe", "13.00 – 16.00", "Denizli"),
          S(24, "Perşembe", "14.30 – 17.30", "Karşıyaka"),
          S(28, "Pazartesi", "12.00 – 15.00", "Aydın"),
          S(29, "Salı", "12.30 – 15.30", "İzmir Alsancak Tanıtım Evi"),
          S(29, "Salı", "13.00 – 16.00", "Gaziemir"),
          S(29, "Salı", "18.00 – 21.00", "Manisa Güzelyurt"),
          S(30, "Çarşamba", "21.00 – 22.30", "Online")
        ]
      },
      {
        city: "Antalya",
        region: "Antalya Tanıtım Evi · Manavgat",
        formUrl: "https://forms.gle/PjJrenFSJLKz5fLUA",
        sessions: [
          S(4, "Cuma", "13.00 – 16.00", "Antalya Tanıtım Evi"),
          S(8, "Salı", "13.00 – 16.00", "Antalya Tanıtım Evi", "Ekmek ve Salatalar"),
          S(9, "Çarşamba", "13.00 – 16.00", "Antalya Tanıtım Evi"),
          S(10, "Perşembe", "13.00 – 16.00", "Antalya Tanıtım Evi", "Yılbaşı Mezeleri"),
          S(11, "Cuma", "13.00 – 16.00", "Manavgat"),
          S(15, "Salı", "13.00 – 16.00", "Antalya Tanıtım Evi", "Uzak Doğu Lezzetleri"),
          S(15, "Salı", "20.00 – 22.00", "Antalya Tanıtım Evi"),
          S(18, "Cuma", "13.00 – 16.00", "Antalya Tanıtım Evi", "Yılbaşı Kurabiyeleri"),
          S(23, "Çarşamba", "13.00 – 16.00", "Antalya Tanıtım Evi", "Glutensiz Tatlılar"),
          S(24, "Perşembe", "13.00 – 16.00", "Antalya Tanıtım Evi"),
          S(26, "Cumartesi", "13.00 – 16.00", "Antalya Tanıtım Evi")
        ]
      },
      {
        city: "Adana",
        region: "Adana",
        formUrl: "https://forms.gle/yjymvuvP9xZZhTsJ7",
        sessions: [
          S(9, "Çarşamba", "14.00 – 16.00", "Adana", "Makarna Yapımı"),
          S(16, "Çarşamba", "14.00 – 16.00", "Adana"),
          S(23, "Çarşamba", "13.00 – 15.00", "Adana"),
          S(30, "Çarşamba", "14.00 – 16.00", "Adana")
        ]
      },
      {
        city: "Bursa",
        region: "Yıldırım · Özlüce · Karacabey · Orhangazi · Gemlik · Mudanya · İnegöl",
        formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdgwIpQmPUC4nBVO2tmLkZH_BwfrapGUEx6a-bY4gLwQGXm4g/viewform",
        sessions: [
          S(2, "Çarşamba", "13.00 – 15.00", "Yıldırım – Kafe"),
          S(3, "Perşembe", "13.00 – 15.00", "Özlüce Kafe"),
          S(8, "Salı", "13.00 – 15.00", "Karacabey"),
          S(11, "Cuma", "13.00 – 15.00", "Orhangazi Kafe"),
          S(15, "Salı", "13.00 – 15.00", "Gemlik Kafe"),
          S(16, "Çarşamba", "13.00 – 15.00", "Mudanya Kafe"),
          S(17, "Perşembe", "13.00 – 15.00", "Millet Mahallesi"),
          S(22, "Salı", "13.00 – 15.00", "İnegöl Kafe")
        ]
      },
      {
        city: "Kocaeli",
        region: "İzmit · Mutlukent · Bayramoğlu",
        formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeCsdggkuOy8Tgxm7sMClxyDsFHGVf5yJjZzOU-fIUGQS_EMQ/viewform",
        sessions: [
          S(8, "Salı", "12.00 – 14.00", "Kocaeli / Mutlukent"),
          S(10, "Perşembe", "12.00 – 14.00", "İzmit"),
          S(17, "Perşembe", "12.00 – 14.00", "İzmit"),
          S(22, "Salı", "12.00 – 14.00", "Kocaeli / Bayramoğlu"),
          S(24, "Perşembe", "12.00 – 14.00", "İzmit"),
          S(29, "Salı", "12.00 – 14.00", "Kocaeli / Mutlukent")
        ]
      },
      {
        city: "Kayseri",
        region: "Mihrimah Kahve · Zoom",
        formUrl: "https://forms.gle/rK765FN4tkLwA7tn6",
        sessions: [
          S(7, "Pazartesi", "20.00 – 22.00", "Online · Zoom"),
          S(10, "Perşembe", "13.30 – 15.30", "Kayseri Mihrimah Kahve", "Gün Tabağı Atölyesi"),
          S(11, "Cuma", "13.30 – 15.00", "Kayseri Mihrimah Kahve", "İtalyan Lezzetleri Atölyesi"),
          S(12, "Cumartesi", "13.30 – 15.00", "Kayseri Mihrimah Kahve"),
          S(15, "Salı", "20.00 – 22.00", "Kayseri Mihrimah Kahve"),
          S(15, "Salı", "20.00 – 22.00", "Online · Zoom"),
          S(16, "Çarşamba", "13.30 – 15.30", "Kayseri Mihrimah Kahve"),
          S(16, "Çarşamba", "20.00 – 22.00", "Kayseri Mihrimah Kahve", "Kahve Molası Lezzetleri"),
          S(18, "Cuma", "20.00 – 22.00", "Kayseri Mihrimah Kahve", "Ortadoğu Lezzetleri Atölyesi"),
          S(19, "Cumartesi", "13.30 – 15.30", "Kayseri Mihrimah Kahve", "Dünya Mutfağı Atölyesi"),
          S(22, "Salı", "20.00 – 22.00", "Online · Zoom"),
          S(23, "Çarşamba", "13.30 – 15.30", "Kayseri Mihrimah Kahve", "Thermomix 3 Kat 1 Menü Atölyesi"),
          S(25, "Cuma", "20.00 – 22.00", "Kayseri Mihrimah Kahve", "Zamansız Lezzetler Atölyesi"),
          S(29, "Salı", "20.00 – 22.00", "Online · Zoom")
        ]
      },
      {
        city: "Konya",
        region: "Konya Tanıtım Evi · Selçuklu · Zoom",
        formUrl: "https://forms.gle/shNbeoq1nRLoAZB1A",
        sessions: [
          S(2, "Çarşamba", "14.00", "Konya Tanıtım Evi"),
          S(3, "Perşembe", "13.00", "Konya Tanıtım Evi"),
          S(4, "Cuma", "12.00", "Konya Tanıtım Evi"),
          S(5, "Cumartesi", "14.00", "Konya Tanıtım Evi"),
          S(8, "Salı", "12.00", "Konya Tanıtım Evi"),
          S(9, "Çarşamba", "13.00", "Selçuklu / Yazır"),
          S(10, "Perşembe", "19.00", "Konya Tanıtım Evi"),
          S(11, "Cuma", "18.00", "Konya Tanıtım Evi", "Balık Atölyesi"),
          S(15, "Salı", "13.00", "Konya Tanıtım Evi", "Pilav Atölyesi"),
          S(17, "Perşembe", "17.00", "Konya Tanıtım Evi"),
          S(18, "Cuma", "13.00", "Konya Tanıtım Evi"),
          S(18, "Cuma", "20.00", "Online · Zoom"),
          S(19, "Cumartesi", "14.00", "Konya Tanıtım Evi"),
          S(22, "Salı", "13.00", "Konya Tanıtım Evi", "Yeni Yıl Sofrası"),
          S(23, "Çarşamba", "13.00", "Konya Tanıtım Evi", "İçli Köfte Atölyesi"),
          S(25, "Cuma", "13.00", "Konya Tanıtım Evi"),
          S(25, "Cuma", "20.00", "Online · Zoom"),
          S(29, "Salı", "13.00", "Konya Tanıtım Evi")
        ]
      },
      {
        city: "Karaman",
        region: "Karaman",
        formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdm6V78OBORWfXGrPqBwVHbHGj3Y3ljIrAp7wL-_FXU88w3cw/viewform",
        sessions: [
          S(16, "Çarşamba", "13.00", "Karaman")
        ]
      },
      {
        city: "Diğer İller",
        region: "Eskişehir · Balıkesir · Elazığ · Sakarya · Lüleburgaz · Sivas · Kırşehir · Gaziantep · Yalova · Osmaniye · Edremit · Nevşehir · Mersin · Hatay",
        formUrl: "https://forms.gle/zF7ASjwjgEhDxLnT8",
        sessions: [
          S(9, "Çarşamba", "13.00 – 15.00", "Eskişehir"),
          S(10, "Perşembe", "13.00 – 15.00", "Balıkesir Komünite Kafe"),
          S(12, "Cumartesi", "14.00 – 16.00", "Elazığ"),
          S(15, "Salı", "12.00 – 15.00", "Sakarya"),
          S(16, "Çarşamba", "13.00 – 15.00", "Lüleburgaz"),
          S(17, "Perşembe", "12.30 – 15.30", "Sivas Yamaç Cafe"),
          S(18, "Cuma", "13.00 – 15.00", "Kırşehir Afife Sanat Atölyesi"),
          S(19, "Cumartesi", "14.00 – 16.00", "Gaziantep"),
          S(19, "Cumartesi", "18.00 – 20.00", "Yalova"),
          S(22, "Salı", "14.00 – 16.00", "Osmaniye"),
          S(24, "Perşembe", "13.00 – 15.00", "Edremit"),
          S(24, "Perşembe", "13.30 – 15.30", "Nevşehir Nevada Coffee"),
          S(25, "Cuma", "15.00 – 17.00", "Mersin"),
          S(26, "Cumartesi", "14.00 – 16.00", "Hatay")
        ]
      },
      {
        city: "Online Tanıtım",
        region: "Türkiye Geneli · Zoom",
        formUrl: "https://thermomix.vorwerk.com.tr/pages/tm7-book-a-demo#form",
        ctaLabel: "Vorwerk'ten tanıtım talep et",
        info: "Bulunduğunuz yerden ücretsiz TM7 tanıtımına katılın; cihazı, Cookidoo®'yu ve Aralık kampanyasını canlı olarak görün. Dilerseniz bana WhatsApp'tan yazın, size özel bir Zoom tanıtımı planlayalım."
      }
    ]
  },

  /* ---- KAMPANYA GERİ SAYIMI ---- */
  campaignEndsAt: "2026-12-31T23:59:59+03:00",
  campaignStockNote: "Toplam 2.000 adet TM7 ile sınırlı",

  /* ---- HIZLI İLETİŞİM FORMU ---- */
  leadForm: {
    enabled: true,
    title: "30 Saniyede Bilgi Alın",
    sub: "Adınızı ve telefonunuzu bırakın — Aralık kampanyasının kupon kodunu ve size en yakın ücretsiz tanıtım tarihini ileteyim.",
    buttonText: "Bilgi İstiyorum →",
    note: "Bilgileriniz kimseyle paylaşılmaz. Gönder'e bastığınızda WhatsApp hazır mesajla açılır."
  },

  /* ---- AYIN KAMPANYALARI & HEDİYELERİ ---- */
  campaignPeriod: "1 – 31 Aralık 2026 · 2.000 Adetle Sınırlı",
  campaigns: [
    { icon: "💳", title: "Vade Farksız 9 Taksit: 9.999₺/Ay", desc: "Thermomix® TM7'ye bütçenizi zorlamadan, vade farksız 9 taksitle ayda yaklaşık 9.999₺ ödeyerek sahip olun (toplam 89.990₺).", tag: "ÖNE ÇIKAN FIRSAT" },
    { icon: "🥣", title: "Karıştırma Kabı 15.990₺ Yerine 6.000₺", desc: "1–30 Kasım'da tanıtıma katılıp TM7 alanlara, 15.990₺ değerindeki ikinci Thermomix® Karıştırma Kabı size özel kupon koduyla 6.000₺! (9.990₺ tasarruf)", tag: "İÇİNİZİ ISITAN FIRSAT" },
    { icon: "📲", title: "3 Ay Ücretsiz Cookidoo®", desc: "Daha önce yıllık Cookidoo® aboneliği almamış hesaplara 3 aylık üyelik ücretsiz. Süre, üyeliği cihazdan aktive ettiğiniz gün başlar.", tag: "HEDİYE" },
    { icon: "🎪", title: "Önce Tanıtım, Sonra Fırsat", desc: "Kampanya için satın almadan önce bir tanıtıma katılmak ve siparişte danışmanınızı belirtmek şart. Size en yakın ücretsiz atölyeyi birlikte seçelim.", tag: "KOŞUL" },
    { icon: "🍲", title: "İki Kap, Kesintisiz Mutfak", desc: "Çorba bir kapta pişerken tatlıyı diğerinde hazırlayın. İkinci Karıştırma Kabı ile yıkama beklemeden tarife devam edin.", tag: "NEDEN İKİNCİ KAP?" },
    { icon: "👩‍🍳", title: "Hanımlara Özel Ücretsiz Demo", desc: "Yüz yüze veya Zoom ile, yalnızca hanımlara özel ücretsiz tanıtım demosu ve tarif danışmanlığı.", tag: "HANIMLARA ÖZEL" }
  ],

  /* ---- INSTAGRAM GÖNDERİLERİ ---- */
  instagramPosts: [
    "https://www.instagram.com/p/DcImhQgDhJD/",
    "https://www.instagram.com/p/DcGy9jGqGv8/",
    "https://www.instagram.com/p/DM0Vu7dtxDX/",
    "https://www.instagram.com/reel/DZppd7-oKHN/",
    "https://www.instagram.com/reel/DZfUllAsgQF/"
  ],

  /* ---- AKSESUARLAR ---- */
  accessories: [
    { icon: "🔪", title: "Kesme Aparatı+", desc: "Dilimleme, rendeleme ve doğrama için pratik aparat. Kampanyalı fiyat — detay için yazın." },
    { icon: "🌫️", title: "Varoma Buhar Seti", desc: "Aynı anda birkaç katta buharda sağlıklı pişirme." },
    { icon: "🦋", title: "Çırpma Teli (Kelebek)", desc: "Krema, yumurta akı ve hafif karışımları çırpmak için." },
    { icon: "🥄", title: "Spatula", desc: "Güvenli karıştırma ve hazneyi temizleme için özel spatula." },
    { icon: "🧺", title: "Süzgeç Sepeti", desc: "Süzme, haşlama ve yıkama işlemleri için pratik sepet." },
    { icon: "🥣", title: "Karıştırma Kabı", desc: "İkinci hazne ile kesintisiz mutfak akışı. Kasım'da TM7 alanlara kuponla 15.990₺ yerine 6.000₺." }
  ],

  /* ---- TEK CİHAZ, KOCA BİR MUTFAK ---- */
  replaces: [
    { icon: "🥤", name: "Blender" },
    { icon: "🍲", name: "Düdüklü tencere" },
    { icon: "⚖️", name: "Mutfak terazisi" },
    { icon: "🌀", name: "Doğrayıcı / Rondo" },
    { icon: "🥛", name: "Yoğurt makinesi" },
    { icon: "🌫️", name: "Buhar / Varoma" },
    { icon: "🥄", name: "Mikser" },
    { icon: "🍚", name: "Pilav pişirici" },
    { icon: "☕", name: "Öğütücü" },
    { icon: "🍦", name: "Dondurma makinesi" },
    { icon: "🥣", name: "El blenderı" },
    { icon: "🔥", name: "Sote tavası" },
    { icon: "🫕", name: "Çikolata eritici" },
    { icon: "🥖", name: "Hamur yoğurucu" },
    { icon: "♨️", name: "Su ısıtıcı" },
    { icon: "🧈", name: "Krema çırpıcı" }
  ],

  /* ---- TM7 MODLARI / FONKSİYONLARI ---- */
  modes: [
    { icon: "🧫", name: "Mayalama", desc: "Ev yapımı yoğurt ve hamur kabartma (37–85°C, 12 saate kadar)." },
    { icon: "💧", name: "Su Isıtıcı", desc: "Çay, biberon, makarna için hızlı su ısıtma." },
    { icon: "⚖️", name: "Tartma", desc: "1 g hassasiyetle, 6 kg'a kadar dijital tartım." },
    { icon: "🌀", name: "Turbo", desc: "Yüksek hızda (10.700 devir) anlık doğrama/öğütme." },
    { icon: "🚿", name: "Ön Yıkama", desc: "Hazneyi saniyeler içinde hızlıca temizler." },
    { icon: "🥩", name: "Sous-Vide", desc: "Et, balık ve deniz ürünlerini nazikçe vakumda pişirir." },
    { icon: "🔥", name: "Yüksek Sıcaklık", desc: "Soğan karamelize, et sotelemede 160°C'ye kadar." },
    { icon: "🥤", name: "Karıştırma", desc: "Smoothie, püre ve çorbalarda kusursuz kıvam." },
    { icon: "🥖", name: "Hamur Yoğurma", desc: "Ekmek ve köfte hamuru için güçlü yoğurma (1 kg'a kadar)." },
    { icon: "🥣", name: "Koyulaştırma", desc: "Sosların kıvamını otomatik ayarlar." },
    { icon: "🍚", name: "Pilav Pişirici", desc: "Pirinç ve tahılları mükemmel pişirir." },
    { icon: "🥚", name: "Yumurta Haşlama", desc: "Beş farklı kıvamda yumurta seçeneği." },
    { icon: "🍲", name: "Yavaş Pişirme", desc: "Et ve güveçler için uzun, dokunmadan pişirme." },
    { icon: "🍬", name: "Şeker Aşamaları", desc: "Karamel, lolipop ve şekerleme için hassas kontrol." }
  ],

  /* ---- KULLANICI YORUMLARI ----*/
  testimonials: [
    { text: "Kullanmayı becerince gerçekten işleri kolaylaştırıyor; el altında hem rondo, hem pişiren bir şey, hem hassas tartı olması gerçekten güzel.", name: "Nimooo", source: "Kadınlar Kulübü" },
    { text: "Her iş için ayrı ayrı makineler var; bu, her işi bir arada topluyor. Çok mantıklı geliyor.", name: "Lady Guinevere", source: "Kadınlar Kulübü" },
    { text: "Bir şeyi parçalarken / pişirirken aynı anda başka iş yapabilmek, mutfağı toplayabilmek yeterince mucize.", name: "kahvetelvesi", source: "Kadınlar Kulübü" },
    { text: "Kek tariflerini güzel yapıyor, benim yerime köfteyi yoğuruyor; baya kullanışlı.", name: "Nimooo", source: "Kadınlar Kulübü" }
  ],

  /* ---- HİKAYELER (Instagram tarzı) ---- */
  stories: [
    { label: "@thermozeyno", emoji: "👩‍🍳", link: "https://instagram.com/thermozeyno" },
    { label: "Tarifler", emoji: "🍝", link: "https://www.youtube.com/@thermozeyno" },
    { label: "TM7", emoji: "✨", highlight: "https://www.instagram.com/stories/highlights/18279330316302892/", slides: [
      { emoji: "✨", title: "Thermomix® TM7", text: "Yeni nesil — 10 inç çoklu dokunmatik ekran", bg: "linear-gradient(160deg,#8134af,#dd2a7b)" },
      { emoji: "📲", title: "Cookidoo® Rehberli", text: "100.000+ tarif, ekranda adım adım yönlendirme", bg: "linear-gradient(160deg,#dd2a7b,#f58529)" },
      { emoji: "⚖️", title: "28 Fonksiyon", text: "Tartar, pişirir, doğrar, yoğurur, buharda pişirir", bg: "linear-gradient(160deg,#0a8d48,#0fbf61)" },
      { emoji: "🎬", title: "Hikayenin Tamamı", text: "TM7 öne çıkanlarını Instagram'da izle", bg: "linear-gradient(160deg,#1f2937,#4b5563)" }
    ] },
    { label: "@thermomixtr", emoji: "🟢", link: "https://instagram.com/thermomixtr" },
    { label: "Karıştırma Kabı", emoji: "🥣", link: "#kampanya" },
    { label: "Kampanya", emoji: "🎁", link: "#kampanya" },
    { label: "Atölyeler", emoji: "🎪", link: "#atolyeler" },
    { label: "Danışman Ol", emoji: "💚", link: "danisman-ol.html" },
    { label: "Demo", emoji: "🎬", link: "#danisman" }
  ]
};
