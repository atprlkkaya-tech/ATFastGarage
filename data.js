/* ==========================================================================
   ATP Fast Garage – BMW Teknik Veritabanı ve OEM ETK Veri Katmanı
   Kurucu: Ali Turan Parlakkaya
   Tüm metinler ve teknik tablolar Türkçe mühendislik terminolojisine uygundur.
   ========================================================================== */

window.ATP_DATA = {
  engines: [
    {
      id: "M57",
      code: "M57",
      name: "BMW M57 Turbo Dizel Serisi",
      category: "Dizel",
      isMSeries: false,
      featured: true,
      config: "Sıralı 6 Silindir (I6) Turbo / Bi-Turbo Dizel",
      years: "1998 – 2013",
      displacement: "2.5L / 3.0L (2497 – 2993 cc)",
      powerRange: "163 – 286 BG",
      torqueRange: "350 – 580 Nm",
      block: "Dökme Demir / Alüminyum Alaşım",
      fuelSystem: "Bosch Common Rail (1350 – 1800 bar)",
      oilSpec: "5W-30 / 5W-40 BMW Longlife-04 (7.2L – 8.2L)",
      chassis: ["E38", "E39", "E46", "E53", "E60", "E61", "E65", "E70", "E71", "E83", "E90", "E92"],
      summary: "BMW tarihinin en dayanıklı sıralı 6 silindir dizel mimarisi. Yüksek tork potansiyeli, döküm blok sağlamlığı ve modifiye elverişliliği ile efsaneleşmiştir.",
      highlights: [
        "306D1, 306D2, 306D3, 306D4 ve 306D5 alt varyantları",
        "Tek VNT ve Sıralı Çift Kademeli Bi-Turbo seçenekleri",
        "Stage 1-2-3 yazılımla 400+ BG potansiyel"
      ],
      chronicNotes: "Emme manifoldu kelebekleri (Swirl Flaps), EGR soğutucu, krank kasnağı damperi ve termostat kontrolü kritik öneme sahiptir."
    },
    {
      id: "N57",
      code: "N57",
      name: "BMW N57 Turbo Dizel Serisi",
      category: "Dizel",
      isMSeries: false,
      featured: false,
      config: "Sıralı 6 Silindir (I6) Turbo / Bi-Turbo / Tri-Turbo",
      years: "2008 – 2018",
      displacement: "3.0L (2993 cc)",
      powerRange: "204 – 381 BG",
      torqueRange: "450 – 740 Nm",
      block: "Alüminyum Alaşım (Çelik Gömlek)",
      fuelSystem: "Bosch Common Rail Piezo (1800 – 2500 bar)",
      oilSpec: "5W-30 BMW Longlife-04 (6.5L – 7.2L)",
      chassis: ["E90", "F01", "F07", "F10", "F11", "F15", "F16", "F25", "F30", "F32"],
      summary: "M57'nin alüminyum bloklu halefi. Arka tarafa alınan eksantrik zinciri ve 2500 bar'a ulaşan enjeksiyon basıncıyla M50d Tri-Turbo versiyonuna temel oluşturur.",
      highlights: [
        "N57D30O0, N57D30T0 ve M50d N57D30S1 Tri-Turbo türevleri",
        "Piezo enjektörler ve gelişmiş DPF / SCR egzoz sistemi",
        "ZF 8HP şanzıman ile yüksek verimlilik"
      ],
      chronicNotes: "180.000 km sonrası arka zamanlama zinciri gergi kontrolü, yatak aşınması önlemi için 10.000 km yağ değişimi ve emme manifoldu kurum temizliği önerilir."
    },
    {
      id: "B57",
      code: "B57",
      name: "BMW B57 Modüler Dizel Serisi",
      category: "Dizel",
      isMSeries: false,
      featured: false,
      config: "Sıralı 6 Silindir (I6) Modüler Turbo / Quad-Turbo",
      years: "2015 – Günümüz",
      displacement: "3.0L (2993 cc)",
      powerRange: "265 – 400 BG",
      torqueRange: "620 – 760 Nm",
      block: "Kapalı Güverteli Alüminyum Blok",
      fuelSystem: "Bosch Common Rail (2500 – 2700 bar)",
      oilSpec: "0W-30 / 5W-30 BMW Longlife-04 (6.5L)",
      chassis: ["G01", "G05", "G06", "G07", "G11", "G20", "G30", "G32"],
      summary: "B-serisi modüler mimarinin 6 silindirli dizel amiral gemisi. M50d versiyonunda 4 adet turbo (Quad-Turbo) kullanarak dizel mühendisliğinin zirvesine ulaşır.",
      highlights: [
        "Tek, Çift ve Dört Turbolu (B57D30C) konfigürasyonlar",
        "48V Mild-Hybrid entegrasyonu (LCI modellerde)",
        "Düşük sürtünmeli silindir kaplaması (LDS)"
      ],
      chronicNotes: "EGR soğutucu geri çağırma kontrolleri, AdBlue (SCR) dozajlama sensörleri ve yüksek basınçlı yakıt pompası filtre bakımı düzenli yapılmalıdır."
    },
    {
      id: "M47",
      code: "M47",
      name: "BMW M47 Turbo Dizel Serisi",
      category: "Dizel",
      isMSeries: false,
      featured: false,
      config: "Sıralı 4 Silindir (I4) VNT Turbo Dizel",
      years: "1998 – 2007",
      displacement: "2.0L (1951 – 1995 cc)",
      powerRange: "116 – 163 BG",
      torqueRange: "265 – 340 Nm",
      block: "Dökme Demir",
      fuelSystem: "VP44 / Bosch Common Rail Gen 2 (1600 bar)",
      oilSpec: "5W-30 / 5W-40 BMW Longlife-04 (5.5L)",
      chassis: ["E46", "E60", "E83", "E87", "E90", "E91"],
      summary: "Ön tarafta konumlandırılmış sağlam zamanlama zinciri ve dökme demir bloğuyla bilinen kompakt 4 silindirli dizel motor.",
      highlights: [
        "M47D20 (136 BG VP44) ve M47TU2D20 (163 BG Common Rail)",
        "Ön zincir mimarisi sayesinde düşük zincir kopma riski",
        "Ekonomik yakıt tüketimi ve yüksek dayanım"
      ],
      chronicNotes: "M47TU ve TU2 modellerinde emme kelebekleri iptali, krank kasnağı kontrolü ve karter havalandırma filtresi (vortex tipi güncelleme) hayati önem taşır."
    },
    {
      id: "N47",
      code: "N47",
      name: "BMW N47 Turbo Dizel Serisi",
      category: "Dizel",
      isMSeries: false,
      featured: false,
      config: "Sıralı 4 Silindir (I4) Turbo / Bi-Turbo Dizel",
      years: "2007 – 2017",
      displacement: "2.0L (1995 cc)",
      powerRange: "116 – 218 BG",
      torqueRange: "260 – 450 Nm",
      block: "Alüminyum Alaşım",
      fuelSystem: "Bosch Common Rail (1800 – 2000 bar)",
      oilSpec: "5W-30 BMW Longlife-04 (5.2L)",
      chassis: ["E60", "E81", "E84", "E87", "E90", "F10", "F20", "F25", "F30"],
      summary: "Yüksek verimli ve düşük emisyonlu 2.0 litrelik dizel ünite. 123d ve 325d modellerinde sıralı çift turbo teknolojisi sunar.",
      highlights: [
        "N47D20C revize zincir kiti uyumluluğu",
        "Alüminyum blok ile hafif ön aks ağırlık dağılımı",
        "Stage 1 yazılım ile 184 BG -> 220 BG / 450 Nm kazanım"
      ],
      chronicNotes: "Arka bölümdeki zamanlama zinciri ve kızaklar periyodik dinlenmeli; 2011 sonrası revize IWIS zincir ve gergi seti ile kalıcı çözüm sağlanmalıdır."
    },
    {
      id: "M54",
      code: "M54",
      name: "BMW M54 Atmosferik Benzinli Serisi",
      category: "Benzinli",
      isMSeries: false,
      featured: false,
      config: "Sıralı 6 Silindir (I6) Atmosferik Çift VANOS",
      years: "2000 – 2006",
      displacement: "2.2L / 2.5L / 3.0L (2171 – 2979 cc)",
      powerRange: "170 – 231 BG",
      torqueRange: "210 – 300 Nm",
      block: "Alüminyum Blok (Dökme Demir Gömlek)",
      fuelSystem: "Çok Noktalı Enjeksiyon (MS43 / MS45 ECU)",
      oilSpec: "5W-40 BMW Longlife-01 (6.5L)",
      chassis: ["E39", "E46", "E53", "E60", "E83", "E85"],
      summary: "BMW'nin doğal emişli sıralı 6 silindir kültürünü temsil eden M54; lineer gaz tepkisi, Çift VANOS ve DISA değişken emme sistemiyle öne çıkar.",
      highlights: [
        "M54B22 (170 BG), M54B25 (192 BG) ve M54B30 (231 BG)",
        "DISA emme valfi ve Çift VANOS eksantrik zamanlaması",
        "Mekanik sağlamlık ve atmosferik ses karakteri"
      ],
      chronicNotes: "CCV (karter havalandırma) hortumları, VANOS conta sertleşmesi, DISA klape pimi güçlendirmesi ve soğutma sistemi genleşme tankı kontrol edilmelidir."
    },
    {
      id: "N54",
      code: "N54",
      name: "BMW N54 Çift Turbolu Benzinli",
      category: "Benzinli",
      isMSeries: false,
      featured: false,
      config: "Sıralı 6 Silindir (I6) Paralel Çift Turbo (Bi-Turbo)",
      years: "2006 – 2016",
      displacement: "3.0L (2979 cc)",
      powerRange: "306 – 340 BG",
      torqueRange: "400 – 500 Nm",
      block: "Alüminyum Blok / Dövme Çelik Krank Mili",
      fuelSystem: "Yüksek Basınçlı Direkt Enjeksiyon (Piezo HPI)",
      oilSpec: "5W-40 BMW Longlife-01 (6.5L)",
      chassis: ["E60", "E71", "E82", "E89", "E90", "E92", "E93", "F01"],
      summary: "Benzinli tuning dünyasının 'Alman 2JZ'si olarak anılan N54; dövme iç aksamı ve paralel ikiz turbosu ile devasa modifiye potansiyeline sahiptir.",
      highlights: [
        "Dövme çelik krank mili ve kapalı güverte dayanımı",
        "MHD / Custom ECU kalibrasyonu ile 450+ BG kolay erişim",
        "1M Coupe (E82) ve 335is modellerinde özel kalibrasyon"
      ],
      chronicNotes: "Index 12 piezo enjektör revizyonu, HPFP yüksek basınç yakıt pompası, turbo wastegate çıngırdağı ve emme supabı ceviz kabuğu (walnut blast) temizliği önemlidir."
    },
    {
      id: "N55",
      code: "N55",
      name: "BMW N55 TwinScroll Turbo Benzinli",
      category: "Benzinli",
      isMSeries: false,
      featured: false,
      config: "Sıralı 6 Silindir (I6) TwinScroll Tek Turbo",
      years: "2009 – 2018",
      displacement: "3.0L (2979 cc)",
      powerRange: "306 – 370 BG",
      torqueRange: "400 – 500 Nm",
      block: "Alüminyum Blok / Valvetronic + Çift VANOS",
      fuelSystem: "Direkt Enjeksiyon (Solenoid Bosch HDEV5)",
      oilSpec: "5W-30 / 5W-40 BMW Longlife-01 (6.5L)",
      chassis: ["E70", "E82", "E90", "E92", "F10", "F15", "F20", "F30", "F32", "F87 M2"],
      summary: "N54'ün tek TwinScroll turbo ve Valvetronic teknolojisiyle rafine edilmiş versiyonu. M2 (F87) modelinde dövme piston ve S55 karter desteğiyle 370 BG üretir.",
      highlights: [
        "Valvetronic değişken supap kalkışı ile hızlı alt devir tepkisi",
        "EWG (Elektronik Wastegate) güncellemeli 2013+ versiyonlar",
        "M235i / F87 M2 güç aktarma mirası"
      ],
      chronicNotes: "Plastik Chargepipe (basınç borusu) alüminyum ile değiştirilmeli, yağ filtresi kütük contası (OFHG) sızdırmazlığı ve valf kapağı contası takip edilmelidir."
    },
    {
      id: "B58",
      code: "B58",
      name: "BMW B58 Modüler Turbo Benzinli",
      category: "Benzinli",
      isMSeries: false,
      featured: false,
      config: "Sıralı 6 Silindir (I6) TwinScroll Turbo (Closed-Deck)",
      years: "2015 – Günümüz",
      displacement: "3.0L (2998 cc)",
      powerRange: "326 – 387 BG",
      torqueRange: "450 – 500 Nm",
      block: "Kapalı Güverteli (Closed-Deck) Alüminyum Blok",
      fuelSystem: "350 bar Yüksek Basınçlı Direkt Enjeksiyon (Gen 2)",
      oilSpec: "0W-20 / 5W-30 BMW Longlife-01 FE / LL-04 (6.5L)",
      chassis: ["F20", "F30", "F32", "G20", "G22", "G29", "G30", "G42", "A90 Supra"],
      summary: "Modern çağın mühendislik harikası. Emme manifolduna entegre su soğutmalı intercooler, kapalı güverte blok ve arka zincir yerleşimiyle yüksek güçlere dayanıklıdır.",
      highlights: [
        "B58B30M0 (Gen 1) ve B58B30O1 (Gen 2 TU - 350 bar pompa)",
        "Stok iç aksamla 600–700 BG taşıyabilen kapalı güverte blok",
        "Isı yönetimi için entegre termal yönetim modülü"
      ],
      chronicNotes: "Soğutma sıvısı genleşme kapağı ve plastik yağ filtresi kütüğü kontrolü, yüksek güçlerde yüksek kapasiteli yakıt pompası (Dorche / TU HPFP) önerilir."
    },
    {
      id: "S58",
      code: "S58",
      name: "BMW M S58 Çift Turbolu M Serisi",
      category: "M Serisi",
      isMSeries: true,
      featured: false,
      config: "Sıralı 6 Silindir (I6) M TwinPower Çift Turbo",
      years: "2019 – Günümüz",
      displacement: "3.0L (2993 cc)",
      powerRange: "480 – 550 BG",
      torqueRange: "600 – 650 Nm",
      block: "Kapalı Güverteli Alüminyum Blok + 3D Baskı Silindir Kapağı",
      fuelSystem: "350 bar Çift Yüksek Basınçlı Enjeksiyon",
      oilSpec: "0W-30 / 5W-30 BMW Longlife-01 FE / LL-04 (7.0L)",
      chassis: ["F97 X3M", "F98 X4M", "G80 M3", "G82 M4", "G87 M2", "G81 M3 Touring"],
      summary: "B58 mimarisinden türetilen ancak %90 oranında özgün M Motorsport parçalarına sahip amiral gemisi. 3D baskı soğutma kanallı silindir kapağı ve pist tipi karter yapısına sahiptir.",
      highlights: [
        "Çift Mono-Scroll yüksek verimli M turboşarj ünitesi",
        "Pist G-kuvvetlerine dayanıklı çift kademeli yağ pompası ve bölmeli karter",
        "Yazılım ve Downpipe ile 700+ BG sınırına kolay erişim"
      ],
      chronicNotes: "Yüksek devir ve pist kullanımı sonrası 5.000–7.500 km yağ değişimi, soğutma intercooler taş koruması ve şanzıman yağı sıcaklığı takibi önerilir."
    }
  ],

  m57Variants: {
    "306D1": {
      code: "306D1",
      engineName: "M57D30 (1. Nesil)",
      years: "1998 – 2003",
      chassis: "E46 330d, E39 530d, E38 730d, E53 X5 3.0d",
      specs: {
        hp: "184 BG / 193 BG (4000 d/d)",
        torque: "390 Nm / 410 Nm (1750 – 3000 d/d)",
        compression: "18.0 : 1",
        blockMaterial: "Gri Dökme Demir (EN-GJL-250)",
        displacement: "2926 cc (84.0 x 88.0 mm)",
        fuelSystem: "Bosch Common Rail Gen 1 (1350 bar) – Solenoid Enjektör",
        ecu: "Bosch DDE 4.0",
        transmission: "ZF 5HP19 / GM 5L40-E / 5 İleri Manuel"
      },
      turbo: {
        type: "Tek Turbo (Değişken Geometrili VNT)",
        model: "Garrett GT2556V (Vakum Aktüatörlü)",
        boostStock: "1.15 – 1.25 bar (Göreceli)",
        architectureDesc: "Vakum kontrol selenoidi (basınç dönüştürücü) ve vakum tankı üzerinden yönetilen tek değişken geometrili turboşarj. Alt devirlerden itibaren pürüzsüz tork üretimi sağlar.",
        comparisonBadge: "Tek VNT Turbo"
      },
      chronicIssues: [
        {
          title: "Emme Manifoldu Kelebekleri (Swirl Flaps)",
          severity: "Kritik Risk",
          symptom: "Otomatik şanzımanlı E39/E46 modellerde 22 mm kelebek millerinin gevşeyip silindir içine düşmesi sonucu piston ve supap hasarı.",
          solution: "22 mm alüminyum kör tapa (Swirl Flap Blanking Kit) montajı ve yeni Victor Reinz / Elring emme manifoldu contalarıyla kesin koruma."
        },
        {
          title: "EGR Valfi ve Termostat Grubu",
          severity: "Orta Risk",
          symptom: "EGR termostatı arızası nedeniyle motor suyunun 70°C altında kalması, yüksek yakıt tüketimi ve emme manifoldunun kurumla dolması.",
          solution: "Ana termostat + EGR termostatının birlikte OEM (Behr/Mahle) ile değişimi, manifold kimyasal temizliği ve EGR yazılım optimizasyonu."
        },
        {
          title: "Krank Kasnağı (Titreşim Damperi)",
          severity: "Yüksek Risk",
          symptom: "Kauçuk vulkanize göbeğin yaşlanarak kopması, şarj dinamosu ve direksiyon pompasının devre dışı kalması, rölantide metalik vuruntu.",
          solution: "Corteco veya OEM BMW titreşim damperi değişimi; montajda merkezleme ve gergi rulmanlarının (INA) eş zamanlı yenilenmesi."
        },
        {
          title: "Common Rail Gen 1 Enjektörler & Ön Besleme Pompası",
          severity: "Orta Risk",
          symptom: "Geç çalışma, tam gazda yakıt basıncı düşüşü ve rölanti titremesi.",
          solution: "Enjektör geri dönüş (return) testi, bakır ısı pullarının değişimi ve koltuk altı ön besleme pompasının (Pierburg) basınç ölçümü."
        }
      ],
      stages: [
        {
          stage: "Stok (Orijinal)",
          power: "184 – 193 BG",
          torque: "390 – 410 Nm",
          boost: "1.20 bar",
          hardware: ["Fabrika standart donanım", "Sağlam vakum hatları ve temiz MAF sensörü"]
        },
        {
          stage: "Stage 1",
          power: "225 – 235 BG",
          torque: "480 – 500 Nm",
          boost: "1.45 bar",
          hardware: ["Özel ATP DDE 4.0 ECU Kalibrasyonu", "Swirl Flap Körleme + EGR İptali", "K&N / Pipercross Kutu İçi Hava Filtresi"]
        },
        {
          stage: "Stage 2",
          power: "255 – 270 BG",
          torque: "540 – 570 Nm",
          boost: "1.65 bar",
          hardware: ["Paslanmaz Downpipe & Düz Egzoz Hattı", "Büyük Hacimli Ön Intercooler (FMIC)", "GT2260V Turbo Upgrade + 3 Bar MAP Sensörü"]
        },
        {
          stage: "Stage 3",
          power: "310 – 340+ BG",
          torque: "640 – 680+ Nm",
          boost: "2.10 – 2.30 bar",
          hardware: ["Hibrit GT2260VK / GTD2872VRK Turbo", "306D2/535d Enjektör + R90 Yüksek Basınç Pompası", "4 Bar MAP Sensörü + Güçlendirilmiş Kevlar Debriyaj"]
        }
      ]
    },
    "306D2": {
      code: "306D2",
      engineName: "M57TUD30 (Teknik Güncelleme)",
      years: "2002 – 2007",
      chassis: "E46 330d (204 BG), E60 530d (218 BG), E83 X3, E53 X5, E65 730d",
      specs: {
        hp: "204 BG / 218 BG (4000 d/d)",
        torque: "410 Nm / 500 Nm (1750 – 2750 d/d)",
        compression: "17.0 : 1",
        blockMaterial: "Gri Dökme Demir (3.0L Stroker 90 mm Krank)",
        displacement: "2993 cc (84.0 x 90.0 mm)",
        fuelSystem: "Bosch Common Rail Gen 2 (1600 bar) – Solenoid Enjektör",
        ecu: "Bosch DDE 5.0",
        transmission: "ZF 6HP26 Otomatik / GS6-53DZ 6 İleri Manuel"
      },
      turbo: {
        type: "Tek Turbo (Elektronik veya Vakumlu VNT)",
        model: "Garrett GT2260V (E60'ta Hella Elektronik Aktüatör)",
        boostStock: "1.35 bar (Göreceli)",
        architectureDesc: "Daha verimli aerodinamik pale sahip GT2260V turboşarj ve 2993 cc stroker hacim birleşimi. E60 kasalarda hızlı tepkili elektronik aktüatör ile donatılmıştır.",
        comparisonBadge: "Tek VNT Turbo (GT2260V)"
      },
      chronicIssues: [
        {
          title: "Emme Manifoldu Kelebekleri (32 mm Güncel Tip Dahil)",
          severity: "Kritik Risk",
          symptom: "2004 sonrası kalınlaştırılmış 32 mm kelebeklerde dahi mil kopması ve conta çevresinden yoğun yağ terlemesi.",
          solution: "32 mm CNC işlenmiş alüminyum kör tapa seti uygulanması, emme manifoldu yuvarlak/kare contalarının tamamen yenilenmesi."
        },
        {
          title: "EGR Soğutucu & DPF Tıkanıklığı (Euro 4)",
          severity: "Yüksek Risk",
          symptom: "Şehir içi kısa mesafede DPF rejenerasyon hatası, karşı basınç artışı ve turbo mili yağlama sıcaklığının yükselmesi.",
          solution: "Termostatların 88°C çalışma sıcaklığına getirilmesi, EGR valf temizliği ve DPF diferansiyel basınç sensörü kalibrasyonu."
        },
        {
          title: "Krank Kasnağı ve Kayış Gergi Grubu",
          severity: "Yüksek Risk",
          symptom: "500 Nm tork yükü altında kauçuk damperin yarılması ve klima/alternatör kayışının atması.",
          solution: "Orijinal Corteco krank kasnağı (11238511371) + 4 adet yeni sabitleme cıvatası (tork + açı sıkma) ile değişim."
        },
        {
          title: "Solenoid Enjektör Sapmaları & Döküm Egzoz Manifoldu",
          severity: "Orta Risk",
          symptom: "E60 306D2'de ince sac egzoz manifoldunun çatlaması sonucu kabine egzoz kokusu sızması ve turbo gecikmesi.",
          solution: "Sac manifoldun 306D1/E39 tipi dökme demir egzoz manifoldu ile değiştirilmesi ve enjektör IMA kodlama kontrolü."
        }
      ],
      stages: [
        {
          stage: "Stok (Orijinal)",
          power: "204 – 218 BG",
          torque: "410 – 500 Nm",
          boost: "1.35 bar",
          hardware: ["Fabrika GT2260V Turbo", "1600 bar CP3 Pompa"]
        },
        {
          stage: "Stage 1",
          power: "260 – 272 BG",
          torque: "580 – 600 Nm",
          boost: "1.55 bar",
          hardware: ["ATP DDE 5.0 Performans Yazılımı", "Swirl Flap Körleme + Döküm Egzoz Manifoldu Kontrolü", "XHP Stage 2/3 ZF 6HP26 Şanzıman Yazılımı"]
        },
        {
          stage: "Stage 2",
          power: "290 – 310 BG",
          torque: "630 – 660 Nm",
          boost: "1.75 bar",
          hardware: ["76 mm Krom Downpipe + EGR İptali", "Wagner / FMIC Büyük Intercooler", "Hava Akış Metre Optimizasyonu"]
        },
        {
          stage: "Stage 3",
          power: "360 – 400+ BG",
          torque: "750 – 820 Nm",
          boost: "2.30 – 2.50 bar",
          hardware: ["Hibrit GT2260V / GTD2872VRK Rulmanlı Turbo", "R90 Yakıt Pompası + 535d 219/Piezo Enjektör Seti", "4 Bar MAP Sensörü + Komple 76 mm Egzoz"]
        }
      ]
    },
    "306D3": {
      code: "306D3",
      engineName: "M57TU2D30 (Alüminyum Blok + Piezo)",
      years: "2005 – 2010",
      chassis: "E90/E92 330d, E60 LCI 530d, E70 X5 3.0d, E65 LCI 730d",
      specs: {
        hp: "231 BG / 235 BG (4000 d/d)",
        torque: "500 Nm / 520 Nm (1750 – 3000 d/d)",
        compression: "17.0 : 1",
        blockMaterial: "Alüminyum Alaşım Blok (Termal İletkenliği Yüksek)",
        displacement: "2993 cc (84.0 x 90.0 mm)",
        fuelSystem: "Bosch Common Rail Gen 3 (1600 bar) – Piezo Enjektör",
        ecu: "Bosch DDE 6.0 / EDC16CP35",
        transmission: "ZF 6HP26 / 6HP28 Otomatik veya 6 İleri Manuel"
      },
      turbo: {
        type: "Tek Turbo (Elektronik Aktüatörlü GT2260VK)",
        model: "Garrett GT2260VK (Yüksek Sıcaklık Türbini)",
        boostStock: "1.45 bar (Göreceli)",
        architectureDesc: "Alüminyum blok ile 25 kg hafifletilen motor üzerinde milisaniye tepki süreli elektronik VNT aktüatörlü GT2260VK turbo görev yapar. Piezo enjektörlerle çoklu püskürtme destekler.",
        comparisonBadge: "Tek VNT Turbo (GT2260VK)"
      },
      chronicIssues: [
        {
          title: "Emme Manifoldu Kelebekleri ve Yağ Sızıntısı",
          severity: "Kritik Risk",
          symptom: "Kelebek millerinin yuvalarından yağ kaçırması, kızdırma bujisi beyninin üzerine yağ damlaması ve kelebek kopma riski.",
          solution: "Alüminyum kör tapa kiti (32 mm) ile kelebek iptali ve kızdırma bujisi kontrol ünitesi (Beru) + 6 adet kızdırma bujisi yenilemesi."
        },
        {
          title: "Piezo Enjektör ve Geri Dönüş Hattı",
          severity: "Orta Risk",
          symptom: "Piezo kristal enjektörlerin yüksek milajda iç sızdırmazlık kaybı, soğuk çalıştırmada sarsıntı ve siyah duman.",
          solution: "Bosch yetkili test tezgahında Piezo test, IMA kod doğrulama ve geri dönüş hortumu O-ring değişimi."
        },
        {
          title: "EGR Valfi & Soğutma Suyu Termostatları",
          severity: "Yüksek Risk",
          symptom: "Ana termostat ve EGR termostatı açık kaldığında DPF rejenerasyonu başlamaz ve yakıt tüketimi 1.5–2L/100km artar.",
          solution: "Her iki termostatın değişimi, gizli menüden su sıcaklığının 88–92°C aralığında doğrulanması."
        },
        {
          title: "Krank Kasnağı & Eksantrik Zinciri Kontrolü",
          severity: "Orta Risk",
          symptom: "250.000 km üzeri alüminyum bloklarda üst zincir gergisinde hafif ses ve krank kasnağı kauçuk çatlakları.",
          solution: "Üst zincir gergisi yenilemesi ve orijinal Corteco krank kasnağı değişimi."
        }
      ],
      stages: [
        {
          stage: "Stok (Orijinal)",
          power: "231 – 235 BG",
          torque: "500 – 520 Nm",
          boost: "1.45 bar",
          hardware: ["Garrett GT2260VK Turbo", "Piezo Enjektör + DDE 6.0"]
        },
        {
          stage: "Stage 1",
          power: "285 – 295 BG",
          torque: "610 – 630 Nm",
          boost: "1.65 bar",
          hardware: ["ATP EDC16CP35 Kalibrasyonu", "Swirl Flap Körleme + Sağlıklı Termostatlar", "XHP Stage 3 Şanzıman Kalibrasyonu"]
        },
        {
          stage: "Stage 2",
          power: "310 – 325 BG",
          torque: "660 – 690 Nm",
          boost: "1.80 bar",
          hardware: ["Downpipe + Spor/Düz Egzoz", "Büyük Ön Intercooler (FMIC)", "EGR İptali & 4 Bar MAP Sensörü"]
        },
        {
          stage: "Stage 3",
          power: "380 – 420+ BG",
          torque: "780 – 850 Nm",
          boost: "2.35 – 2.55 bar",
          hardware: ["Hibrit GT2260VK / GTD2872VRK Turbo", "R90 CP3 Pompa + 535d (306D5) Piezo Enjektörler", "4 Bar MAP + Güçlendirilmiş Şanzıman Tork Konvertörü"]
        }
      ]
    },
    "306D4": {
      code: "306D4",
      engineName: "M57TUD30 TOP (1. Nesil Bi-Turbo)",
      years: "2004 – 2007",
      chassis: "E60 / E61 535d (272 BG), E63 / E64 635d Ön Seri",
      specs: {
        hp: "272 BG (4400 d/d)",
        torque: "560 Nm (2000 d/d)",
        compression: "16.5 : 1",
        blockMaterial: "Güçlendirilmiş Gri Dökme Demir Blok",
        displacement: "2993 cc (84.0 x 90.0 mm)",
        fuelSystem: "Bosch Common Rail Gen 2 (1600 bar) – Yüksek Debili Solenoid",
        ecu: "Bosch DDE 5.0",
        transmission: "ZF 6HP26 Güçlendirilmiş Otomatik Şanzıman"
      },
      turbo: {
        type: "Çift Kademeli Sıralı Bi-Turbo",
        model: "BorgWarner KP39 (Küçük HP) + K26 (Büyük LP)",
        boostStock: "1.85 bar (2.85 bar Mutlak)",
        architectureDesc: "Alt devirlerde küçük KP39 turbo anında dolarak turbo boşluğunu sıfırlar; 2500–3000 d/d bandında kompresör bypass ve türbin kontrol valfleri büyük K26 turboyu devreye alır.",
        comparisonBadge: "Sıralı Çift Turbo (Bi-Turbo)"
      },
      chronicIssues: [
        {
          title: "Bi-Turbo Vakum Hortumları ve Basınç Konvertörleri",
          severity: "Kritik Risk",
          symptom: "3000 devir altında güçsüzlük veya üst devirde büyük turbonun devreye girmemesi (3F25 / 4530 düşük basınç hatası).",
          solution: "Tüm silikon/OEM vakum hortumlarının 3.5 mm yüksek ısı dayanımlı silikonla yenilenmesi ve Pierburg basınç dönüştürücülerin (2 adet) değişimi."
        },
        {
          title: "Emme Kelebekleri ve Kırmızı Turbo Basınç Hortumu",
          severity: "Yüksek Risk",
          symptom: "Kırmızı intercooler turbo hortumu O-ringlerinden yağ/basınç kaçağı ve emme kelebeklerinin mil koparması.",
          solution: "Swirl Flap körleme kiti uygulaması, kırmızı turbo hortumu contalarının yenilenmesi ve kelepçe sıkılık testi."
        },
        {
          title: "Krank Kasnağı & Enjektör Geri Dönüşleri",
          severity: "Yüksek Risk",
          symptom: "560 Nm tork yüküyle damper kopması; yüksek debili 535d enjektörlerinde yakıt düzeltme değerlerinin +2.0 üzerine çıkması.",
          solution: "Corteco krank kasnağı değişimi ve 6 adet enjektörün Bosch tezgahında kalibrasyonu."
        },
        {
          title: "EGR ve Şanzıman Yağ Soğutucu Termostatı",
          severity: "Orta Risk",
          symptom: "Motor ve şanzıman yağ sıcaklığının kararsız seyretmesi.",
          solution: "Ana termostat, EGR termostatı ve ZF 6HP26 mekatronik + yağ karter filtresi bakımı."
        }
      ],
      stages: [
        {
          stage: "Stok (Orijinal)",
          power: "272 BG",
          torque: "560 Nm",
          boost: "1.85 bar",
          hardware: ["BorgWarner KP39 + K26 Bi-Turbo", "Döküm Blok + 1600 bar CP3"]
        },
        {
          stage: "Stage 1",
          power: "320 – 330 BG",
          torque: "650 – 670 Nm",
          boost: "2.00 bar",
          hardware: ["ATP Bi-Turbo ECU Kalibrasyonu", "Silikon Vakum Hattı Revizyonu + Swirl Flap İptali", "XHP Stage 3 ZF 6HP26 Yazılımı"]
        },
        {
          stage: "Stage 2",
          power: "345 – 365 BG",
          torque: "700 – 730 Nm",
          boost: "2.15 bar",
          hardware: ["Büyük Hacimli Intercooler (Wagner Evo 1/2)", "DPF Downpipe + EGR İptali", "4 Bar MAP Sensörü"]
        },
        {
          stage: "Stage 3",
          power: "410 – 450+ BG",
          torque: "820 – 900 Nm",
          boost: "2.45 – 2.70 bar",
          hardware: ["Hibrit K26 Büyük Turbo + Güçlendirilmiş KP39", "R90 Yakıt Pompası + 4 Bar Rail Sensörü", "6HP28/6HP26 Güçlendirilmiş Kavrama & Soğutma"]
        }
      ]
    },
    "306D5": {
      code: "306D5",
      engineName: "M57TU2D30 TOP (2. Nesil Alüminyum Bi-Turbo)",
      years: "2006 – 2011",
      chassis: "E90/E92 335d, E60 LCI 535d, E63 635d, E70 X5 35d, E71 X6 35d",
      specs: {
        hp: "286 BG (4400 d/d)",
        torque: "580 Nm (1750 – 2250 d/d)",
        compression: "16.5 : 1",
        blockMaterial: "Alüminyum Alaşım Blok + Güçlendirilmiş Pistonlar",
        displacement: "2993 cc (84.0 x 90.0 mm)",
        fuelSystem: "Bosch Common Rail Gen 3 (1800 bar) – Piezo Enjektör",
        ecu: "Bosch DDE 6.26 / EDC16CP35",
        transmission: "ZF 6HP26 / 6HP28 Otomatik (Yüksek Tork Kapasiteli)"
      },
      turbo: {
        type: "Çift Kademeli Sıralı Bi-Turbo (Gelişmiş Kontrol)",
        model: "BorgWarner KP39 + K26 (Güncel Kanatçık Geometrisi)",
        boostStock: "1.95 bar (2.95 bar Mutlak)",
        architectureDesc: "M57 ailesinin zirve noktası. Piezo enjektörlerin hassas ön/ana püskürtme yeteneği ile sıralı Bi-Turbo ünitesinin birleşimi sayesinde 1750 devirde 580 Nm tork üretir.",
        comparisonBadge: "Sıralı Çift Turbo (Piezo + Bi-Turbo)"
      },
      chronicIssues: [
        {
          title: "Vakum Kontrol Sistemi ve Turbo Geçiş Valfi",
          severity: "Kritik Risk",
          symptom: "Sertleşip çatlayan örgülü vakum hortumları nedeniyle küçük-büyük turbo geçişinde dalgalanma ve performans kaybı.",
          solution: "Tam takım 3.5 mm silikon vakum hortumu değişimi, basınç dönüştürücüler ve vakum rezervuarı sızdırmazlık testi."
        },
        {
          title: "Kırmızı Turbo Çıkış Hortumu ve Emme Kelebekleri",
          severity: "Yüksek Risk",
          symptom: "Yüksek 2.0+ bar basınç altında intercooler çıkış hortumunun yırtılması veya kelepçe salması, emme manifoldundan yağ kaçırması.",
          solution: "Forge/Silikon güçlendirilmiş turbo basınç hortumu, CNC alüminyum swirl flap körleme kiti ve yeni manifold contaları."
        },
        {
          title: "Krank Kasnağı & Piezo Enjektör Sızdırmazlığı",
          severity: "Yüksek Risk",
          symptom: "Yazılımlı araçlarda artan torkla krank kasnağı kopması, yüksek kilometrede Piezo enjektör bakır pulu kaçağı.",
          solution: "OEM/Corteco titreşim damperi değişimi, enjektör yuvası temizliği ve yeni bakır pullarla torklu montaj."
        },
        {
          title: "EGR Soğutucu & Termostatlar",
          severity: "Orta Risk",
          symptom: "Soğuk çalışan motorun DPF'yi tıkaması ve yakıt tüketimini artırması.",
          solution: "Ana + EGR termostat yenilemesi ve soğutma suyunun 90°C sabitlenmesi."
        }
      ],
      stages: [
        {
          stage: "Stok (Orijinal)",
          power: "286 BG",
          torque: "580 Nm",
          boost: "1.95 bar",
          hardware: ["BorgWarner Bi-Turbo", "Piezo Enjektörler + Alüminyum Blok"]
        },
        {
          stage: "Stage 1",
          power: "340 – 355 BG",
          torque: "680 – 700 Nm",
          boost: "2.10 bar",
          hardware: ["ATP EDC16CP35 Özel Harita", "Silikon Vakum Seti + Swirl Flap Körleme", "XHP Stage 3 ZF 6HP28 Şanzıman Yazılımı"]
        },
        {
          stage: "Stage 2",
          power: "375 – 390 BG",
          torque: "740 – 780 Nm",
          boost: "2.25 bar",
          hardware: ["76 mm Downpipe + EGR İptali", "Wagner / MTC Büyük Intercooler (FMIC)", "Güçlendirilmiş Silikon Basınç Hortumu"]
        },
        {
          stage: "Stage 3",
          power: "430 – 470+ BG",
          torque: "860 – 950 Nm",
          boost: "2.55 – 2.80 bar",
          hardware: ["Hibrit Bi-Turbo (Billet KP39 + K26 / GTD)", "R90 Yakıt Pompası + 4 Bar MAP Sensörü", "Methanol Enjeksiyon (Opsiyonel) + ZF 6HP28 Güçlendirme"]
        }
      ]
    }
  },

  etkAssemblies: [
    {
      id: "block",
      title: "Motor Bloğu ve Krank Grubu",
      etkGroup: "Grup 11 – Motor Mekanik (M57D30)",
      diagramSubtitle: "ETK Şema 11_2314 / Blok, Krank Mili, Damper ve Yağlama",
      parts: [
        {
          pos: "01",
          oem: "11 11 7 792 072",
          name: "Silindir Bloğu Komple (M57D30 / 84.0 mm Standart)",
          torque: "Ana Yatak: 20 Nm + 70°",
          capacity: "Soğutma Hacmi: 9.8 L (Sistem Toplam)",
          notes: "306D1/D2 dökme demir, 306D3/D5 alüminyum blok. Honlama toleransı 0.03 mm."
        },
        {
          pos: "02",
          oem: "11 21 7 793 292",
          name: "Dövme Çelik Krank Mili (90 mm Strok – 306D2/D3/D4/D5)",
          torque: "Ana Kep Cıvataları: 20 Nm + 70°",
          capacity: "Eksenel Boşluk: 0.08 – 0.25 mm",
          notes: "306D1 için 88 mm strok (11 21 7 785 006) kullanılır."
        },
        {
          pos: "03",
          oem: "11 23 8 511 371",
          name: "Krank Kasnağı / Titreşim Damperi (Corteco OEM)",
          torque: "4x M10 Cıvata: 40 Nm + 60° + 60°",
          capacity: "Kayış Gergi: 6PK x 2080 / 4PK Klima",
          notes: "Her sökümde 4 adet tek kullanımlık esner cıvata yenilenmelidir."
        },
        {
          pos: "04",
          oem: "11 41 7 789 294",
          name: "Yüksek Debili Rotorlu Yağ Pompası Ünitesi",
          torque: "Pompa Gövde: 22 Nm / Dişli Somunu: 25 Nm",
          capacity: "Motor Yağı: 7.2L (E46/E90) – 8.2L (E60/E70)",
          notes: "Önerilen Yağ: 5W-30 / 5W-40 BMW LL-04 (Düşük Kül)."
        },
        {
          pos: "05",
          oem: "11 31 7 797 899",
          name: "Üst Zamanlama Zinciri & Hidrolik Zincir Gergisi",
          torque: "Gergi Tapası: 40 Nm / Palet Pimleri: 20 Nm",
          capacity: "Yağ Basıncı Rölanti: ≥ 1.3 bar",
          notes: "200.000 km üzeri motorlarda kızak ve gergi değişimi tavsiye edilir."
        },
        {
          pos: "06",
          oem: "11 13 7 791 817",
          name: "Alüminyum Yağ Karteri ve Manyetik Karter Tapası",
          torque: "M6 Cıvata: 10 Nm / Karter Tapası: 25 Nm",
          capacity: "Filtre Dahil Değişim: 7.5 L (Ortalama)",
          notes: "Karter tapası bakır pulu her yağ bakımında değiştirilmelidir."
        },
        {
          pos: "07",
          oem: "11 42 7 788 460",
          name: "Yağ Filtresi Elemanı & Kütük Conta Seti",
          torque: "Filtre Kapağı: 25 Nm",
          capacity: "Yağ Değişim Periyodu: 8.000 – 10.000 km",
          notes: "Yüksek torklu ve yazılımlı araçlarda 5W-40 LL-04 tercih edilmelidir."
        }
      ]
    },
    {
      id: "turbo",
      title: "Turbo ve Emme Sistemi",
      etkGroup: "Grup 11 / 13 – Turboşarj ve Hava Besleme",
      diagramSubtitle: "ETK Şema 11_3875 / Turboşarj, Emme Manifoldu, EGR & Swirl Flaps",
      parts: [
        {
          pos: "01",
          oem: "11 65 7 796 314",
          name: "Garrett GT2260VK Değişken Geometri Turboşarj (306D3)",
          torque: "Egzoz Flanş Somunu: 45 Nm (Bakır Somun)",
          capacity: "Yağ Besleme Rekoru: 22 Nm",
          notes: "306D4/D5 Bi-Turbo büyük ünite: 11 65 7 802 588."
        },
        {
          pos: "02",
          oem: "11 61 7 800 585",
          name: "Emme Manifoldu Komple & Swirl Flap Körleme Seti",
          torque: "M7 Somun & M6 Cıvata: 15 Nm (İçten Dışa)",
          capacity: "6x Kare + 6x Yuvarlak Viton Conta",
          notes: "ATP Garaj tavsiyesi: 22/32 mm kelebeklerin CNC alüminyum kör tapa ile iptali."
        },
        {
          pos: "03",
          oem: "11 71 7 804 381",
          name: "EGR Valfi ve Paslanmaz Soğutucu Grubu",
          torque: "EGR Bağlantı Cıvatası: 19 Nm",
          capacity: "EGR Termostatı Açılma Sıcaklığı: 70°C",
          notes: "Kurum tıkanıklığı performans kaybına ve DPF dolmasına yol açar."
        },
        {
          pos: "04",
          oem: "11 61 7 799 395",
          name: "Turbo – Intercooler Basınç Hortumu (Güçlendirilmiş)",
          torque: "Hızlı Bağlantı Klipsi / T-Bolt: 6 Nm",
          capacity: "Test Basıncı: 3.0 bar Kaçak Testi",
          notes: "306D4/D5 modellerde kırmızı hortum O-ringleri yüksek basınçta kontrol edilmelidir."
        },
        {
          pos: "05",
          oem: "11 74 7 796 634",
          name: "Pierburg Vakum Basınç Dönüştürücü Selenoid",
          torque: "Bağlantı Somunu: 10 Nm",
          capacity: "Vakum Hattı: 3.5 mm Silikon Hortum",
          notes: "Bi-Turbo modellerde küçük/büyük turbo geçişini yöneten kritik valf."
        },
        {
          pos: "06",
          oem: "13 62 7 792 260",
          name: "Emme Basıncı (MAP) Sensörü (4 Bar Upgrade Uyumlu)",
          torque: "Montaj Vidası: 6 Nm",
          capacity: "Ölçüm Aralığı: 3.0 bar Stok / 4.0 bar Modifiye",
          notes: "Stage 2–3 basınç kalibrasyonlarında 4 Bar BMW/Bosch MAP sensörü gerekir."
        }
      ]
    },
    {
      id: "fuel",
      title: "Yakıt ve Enjeksiyon Sistemi",
      etkGroup: "Grup 13 – Common Rail & Piezo Enjeksiyon",
      diagramSubtitle: "ETK Şema 13_1145 / CP3 Pompa, Yakıt Rayı ve Enjektörler",
      parts: [
        {
          pos: "01",
          oem: "13 51 7 797 875",
          name: "Bosch CP3 Yüksek Basınç Yakıt Pompası (R70 / R90)",
          torque: "Pompa Dişli Somunu: 50 Nm / Gövde: 22 Nm",
          capacity: "Çalışma Basıncı: 1600 – 1800 bar (R90: 2000+ bar)",
          notes: "350+ BG Stage 3 projelerde R90 yüksek debili pompa zorunludur."
        },
        {
          pos: "02",
          oem: "13 53 7 794 334",
          name: "Bosch Piezo Common Rail Enjektör (306D3 / 306D5)",
          torque: "Enjektör Saplama Somunu: 20 Nm (Eşit Çapraz)",
          capacity: "Geri Dönüş Limiti: ≤ 25 ml / dk",
          notes: "Değişim sonrası DDE/ECU üzerinden 7 haneli IMA kalibrasyon kodu girilmelidir."
        },
        {
          pos: "03",
          oem: "13 53 2 247 156",
          name: "Enjektör Bakır Isı Pulu ve Üst O-Ring Seti",
          torque: "Yuva Freze Sonrası: 20 Nm",
          capacity: "Kalınlık: 1.5 mm (Standart OEM)",
          notes: "Kompresyon kaçağını önlemek için her sökümde kesinlikle yenilenir."
        },
        {
          pos: "04",
          oem: "13 53 7 805 733",
          name: "Common Rail Yakıt Rayı Basınç Sensörü & Regülatör",
          torque: "Ray Sensörü: 70 Nm / DRV Valfi: 80 Nm",
          capacity: "Rölanti Hedef Basıncı: 290 – 320 bar",
          notes: "Yüksek basınç sapmalarında DRV regülatör mikro filtresi kontrol edilmelidir."
        },
        {
          pos: "05",
          oem: "13 53 7 794 553",
          name: "Yüksek Basınç Enjektör Rekor Boruları (6 Silindir)",
          torque: "Rekor Somunları: 25 Nm (Özel Açık Ağız Tork)",
          capacity: "Basınç Dayanımı: 2200 bar",
          notes: "Çatlama ve titreşim kaynaklı mazot sızıntısına karşı klipsleri tam takılmalıdır."
        },
        {
          pos: "06",
          oem: "12 23 7 786 869",
          name: "Bosch Kızdırma Bujisi (5V Seramik/Metal) & Kontrol Ünitesi",
          torque: "Kızdırma Bujisi: 15 Nm (Kırılma Limiti: 30 Nm)",
          capacity: "Çalışma Voltajı: 5.0V PWM",
          notes: "Sadece sıcak motorda dikkatlice sökülmelidir; DPF rejenerasyonu için şarttır."
        }
      ]
    }
  ],

  fluidsReference: [
    {
      system: "Motor Yağı (M57 / N57)",
      spec: "5W-30 / 5W-40 BMW Longlife-04",
      capacity: "7.2 – 8.2 Litre",
      interval: "8.000 – 10.000 km"
    },
    {
      system: "Motor Yağı (N54 / N55 / B58 / S58)",
      spec: "5W-40 LL-01 / 0W-30 LL-01 FE",
      capacity: "6.5 – 7.0 Litre",
      interval: "7.500 km"
    },
    {
      system: "Soğutma Sistemi (Radyatör + Blok)",
      spec: "BMW G48 Mavi Antifriz (%50 Karışım)",
      capacity: "9.2 – 10.0 Litre",
      interval: "4 Yıl / 80.000 km"
    },
    {
      system: "Otomatik Şanzıman (ZF 6HP / 8HP)",
      spec: "ZF Lifeguard Fluid 6 / 8",
      capacity: "6.5 – 9.0 Litre (Karter Dahil)",
      interval: "60.000 – 80.000 km"
    },
    {
      system: "Arka Diferansiyel",
      spec: "75W-90 / 75W-85 Hypoid GL-5",
      capacity: "1.1 – 1.3 Litre",
      interval: "60.000 km"
    }
  ]
};
