/**
 * Yaşam Maratonu: Büyük Dünya v4 — Config, Careers, Pets, Achievements, Daily Events & Customization
 */
window.YasamDunya = window.YasamDunya || {};

(function (YD) {
  'use strict';

  YD.WORLD_W = 4600;
  YD.WORLD_H = 3600;

  YD.clampWorldCoords = function (x, y) {
    const result = new window.constructor();
    const validX = Number.isFinite(x);
    const validY = Number.isFinite(y);
    const clampedX = validX ? Math.max(0, Math.min(YD.WORLD_W, x)) : 0;
    const clampedY = validY ? Math.max(0, Math.min(YD.WORLD_H, y)) : 0;

    result.x = clampedX;
    result.y = clampedY;
    result.clamped = !validX || !validY || clampedX !== x || clampedY !== y;
    return result;
  };

  YD.MOUNTAIN_Y = 740;
  YD.BEACH_Y    = 2560;
  YD.SEA_Y      = 2920;
  YD.CITY_X1    = 1740;
  YD.CITY_X2    = 3260;

  YD.SEASONS = [
    { id: 'spring', name: 'İlkbahar', icon: '🌸', grass: '#7ccf6c', forest: '#4ba856', park: '#86dc72', particle: '#fbcfe8' },
    { id: 'summer', name: 'Yaz',      icon: '☀️', grass: '#6bc45c', forest: '#3d9948', park: '#7bd666', particle: null },
    { id: 'autumn', name: 'Sonbahar', icon: '🍂', grass: '#b6a84c', forest: '#9a6b32', park: '#c99b44', particle: '#fb923c' },
    { id: 'winter', name: 'Kış',      icon: '❄️', grass: '#cbd5e1', forest: '#94a3b8', park: '#e2e8f0', particle: '#ffffff' }
  ];

  YD.WEATHERS = [
    { id: 'clear', name: 'Güneşli',  icon: '☀️' },
    { id: 'rain',  name: 'Yağmurlu', icon: '🌧️' },
    { id: 'storm', name: 'Fırtına',  icon: '⛈️' },
    { id: 'snow',  name: 'Karlı',    icon: '❄️' }
  ];

  YD.JACKET_COLORS = [
    { name: 'Okyanus', hex: '#38bdf8' },
    { name: 'Mercan',  hex: '#f43f5e' },
    { name: 'Zümrüt',  hex: '#10b981' },
    { name: 'Amber',   hex: '#f59e0b' },
    { name: 'Mor',     hex: '#a855f7' }
  ];

  YD.CAREERS = [
    { minLv: 1,  title: 'Stajyer',           bonus: 1.0 },
    { minLv: 3,  title: 'Uzman',             bonus: 1.35 },
    { minLv: 5,  title: 'Kıdemli Mühendis',  bonus: 1.75 },
    { minLv: 8,  title: 'Direktör',          bonus: 2.25 },
    { minLv: 12, title: '4D Vizyoner CEO',   bonus: 3.0 }
  ];

  YD.getCareer = (lv) => {
    let cur = YD.CAREERS[0];
    for (const c of YD.CAREERS) if (lv >= c.minLv) cur = c;
    return cur;
  };

  YD.DAILY_EVENTS = [
    { id: 'normal',   name: 'Sakin Şehir Günü',       icon: '🌤️', desc: 'Her şey yolunda, dünyayı özgürce keşfet.' },
    { id: 'beach',    name: 'Sahil Festivali! (2x)',   icon: '🎉', desc: 'Denizde yüzme ve balık tutma 2 kat ödül verir!' },
    { id: 'work',     name: 'Kariyer Bonus Günü!',    icon: '💼', desc: 'İş Merkezinde maaşlar +%50 yüksek!' },
    { id: 'crystal',  name: 'Zirve Kristal Bolluğu!', icon: '💎', desc: 'Karlı Zirvedeki kristaller +%60 daha değerli!' }
  ];

  YD.SHOP_ITEMS = [
    { id: 'bike',      name: 'Şehir Bisikleti',     icon: '🚲', price: 160, desc: '[B] ile bin — 2x hızlı ulaşım!' },
    { id: 'car',       name: 'Elektrikli Araba',    icon: '🚗', price: 340, desc: '[V] ile sür — Drift, farlar, korna & 3x hız!' },
    { id: 'boat',      name: 'Sürat Teknesi',       icon: '🚤', price: 280, desc: 'Denizde [U] ile bin — Hazine Adasına hızla yelken aç!' },
    { id: 'umbrella',  name: 'Renkli Şemsiye',      icon: '☂️', price: 65,  desc: 'Yağmur & fırtınada otomatik açılır, üşümeni engeller!' },
    { id: 'petfood',   name: 'Hayvan Maması (5x)',  icon: '🥫', price: 40,  consumable: true, desc: 'Sokak kedi/köpekleri, ördekler & orman hayvanlarını besle!' },
    { id: 'pet_dog',   name: 'Altın Köpek "Paşa"',  icon: '🐶', price: 180, desc: 'Peşinden gelir, [P] ile sev (+Mutluluk), eşya koklar!' },
    { id: 'pet_cat',   name: 'Tekir Kedi "Pamuk"',  icon: '🐱', price: 150, desc: 'Tatlı yol arkadaşın! [P] ile sev, şans verir!' },
    { id: 'rod',       name: 'Pro Olta Takımı',     icon: '🎣', price: 140, desc: 'Balık mini-oyununda dev Altın bölge & nadir balık!' },
    { id: 'hourglass', name: '4D Kum Saati',        icon: '⏳', price: 300, desc: '[T] ile mevsimi & zamanı bük!' },
    { id: 'lantern',   name: 'Antik Fener',         icon: '🏮', price: 170, desc: 'Gece ve fırtınada dev altın ışık halkası!' },
    { id: 'sisyphus',  name: 'Sisyphos Taşı',       icon: '🪨', price: 260, desc: 'Çalışma, spor ve madenden +%40 kazanç!' },
    { id: 'phoenix',   name: 'Anka Tüyü',           icon: '🪶', price: 420, desc: 'Enerji bittiğinde bayılmanı engeller!' }
  ];

  YD.HOME_DECOR = [
    { id: 'espresso_m', name: 'Espresso Makinesi', icon: '☕', price: 110, desc: 'Her sabah +15 Mutluluk ve dinç uyanış!' },
    { id: 'pc_desk',    name: 'Oyun & İş PC\'si',  icon: '🖥️', price: 190, desc: 'Evden Remote Çalışma (+₺95 & +22 XP) açılır!' },
    { id: 'sofa_tv',    name: 'Lüks Koltuk & TV',  icon: '🛋️', price: 160, desc: 'Evde film molası (+35 Mutluluk) açılır!' },
    { id: 'plants',     name: 'Botanik Köşe',      icon: '🪴', price: 95,  desc: 'Her sabah +15 Sağlık yeniler!' },
    { id: 'guitar',     name: 'Gitar & Plakçalar', icon: '🎸', price: 140, desc: 'Evde müzik çal (+25 Mutluluk & +10 XP)!' }
  ];

  YD.CROPS = {
    tomato:     { id: 'tomato',     name: 'Domates',         icon: '🍅', seedPrice: 15, growSec: 36, sell: 55,  hunger: 30, health: 12, energy: 10, happy: 8  },
    strawberry: { id: 'strawberry', name: 'Organik Çilek',   icon: '🍓', seedPrice: 25, growSec: 46, sell: 95,  hunger: 25, health: 10, energy: 14, happy: 22 },
    sunflower:  { id: 'sunflower',  name: 'Altın Ayçiçeği',  icon: '🌻', seedPrice: 45, growSec: 58, sell: 175, hunger: 0,  health: 0,  energy: 20, happy: 15, xp: 40 }
  };

  YD.CAFE_PRICE = 450;
  YD.CAFE_ORDERS = [
    { key: '1', code: 'Digit1', id: 'espresso',  icon: '☕', name: 'Espresso' },
    { key: '2', code: 'Digit2', id: 'croissant', icon: '🥐', name: 'Kruvasan' },
    { key: '3', code: 'Digit3', id: 'cake',      icon: '🍰', name: 'Pasta' },
    { key: '4', code: 'Digit4', id: 'matcha',    icon: '🍵', name: 'Matcha' }
  ];

  YD.HOME_ROOM = {
    w: 680,
    h: 440,
    spots: [
      { id: 'bed',      kind: 'bed',      decor: null,         x: 110, y: 110, w: 115, h: 78, icon: '🛏️', label: 'YATAK — Uyu & Yeni Gün' },
      { id: 'kitchen',  kind: 'kitchen',  decor: null,         x: 78,  y: 212, w: 68,  h: 64, icon: '🍳', label: 'MUTFAK — Şef Yemekleri Pişir' },
      { id: 'espresso', kind: 'espresso', decor: 'espresso_m', x: 285, y: 82,  w: 84,  h: 48, icon: '☕', label: 'ESPRESSO (+25 Enerji)' },
      { id: 'plants',   kind: 'plants',   decor: 'plants',     x: 410, y: 82,  w: 76,  h: 52, icon: '🪴', label: 'BOTANİK KÖŞE (+10 Sağlık)' },
      { id: 'pc',       kind: 'pc',       decor: 'pc_desk',    x: 560, y: 112, w: 108, h: 66, icon: '🖥️', label: 'İŞ PC — Evden Çalış (+₺95)' },
      { id: 'sofa',     kind: 'sofa',     decor: 'sofa_tv',    x: 135, y: 315, w: 145, h: 76, icon: '🛋️', label: 'KOLTUK & TV — Film Molası' },
      { id: 'guitar',   kind: 'guitar',   decor: 'guitar',     x: 565, y: 325, w: 86,  h: 66, icon: '🎸', label: 'GİTAR — Müzik Çal' },
      { id: 'catalog',  kind: 'catalog',  decor: null,         x: 622, y: 220, w: 54,  h: 64, icon: '📋', label: 'DEKORASYON KATALOĞU' },
      { id: 'exit',     kind: 'exit',     decor: null,         x: 340, y: 405, w: 110, h: 36, icon: '🚪', label: 'DIŞARI ÇIK (Şehir)' }
    ]
  };

  YD.BAG_ITEMS = {
    berry:      { name: 'Orman Böğürtleni',     icon: '🍓', hunger: 18,  health: 8,  energy: 6,  sell: 22  },
    mushroom:   { name: 'Yabani Mantar',        icon: '🍄', hunger: 22,  health: 10, energy: 10, sell: 28  },
    fish:       { name: 'Taze Levrek',          icon: '🐟', hunger: 28,  health: 12, energy: 12, sell: 65  },
    goldfish:   { name: '4D Altın Balık',       icon: '🌟', hunger: 40,  health: 25, energy: 30, sell: 165 },
    grilled:    { name: 'Izgara Balık',         icon: '🍢', hunger: 65,  health: 25, energy: 35, sell: 115 },
    soup:       { name: 'Orman Mantar Çorbası', icon: '🥣', hunger: 75,  health: 35, energy: 45, sell: 155 },
    pie:        { name: 'Orman Meyveli Turta',  icon: '🥧', hunger: 60,  health: 20, energy: 40, sell: 195 },
    feast:      { name: '4D Şefin Altın Menüsü', icon: '🍱', hunger: 100, health: 60, energy: 80, sell: 290 },
    crystal:    { name: 'Zirve Kristali',       icon: '💎', hunger: 0,   health: 0,  energy: 15, sell: 85  },
    tomato:     { name: 'Organik Domates',      icon: '🍅', hunger: 30,  health: 12, energy: 10, sell: 55  },
    strawberry: { name: 'Bahçe Çileği',         icon: '🍓', hunger: 25,  health: 10, energy: 14, sell: 95  },
    sunflower:  { name: 'Altın Ayçiçeği',       icon: '🌻', hunger: 0,   health: 0,  energy: 20, sell: 175 },
    petfood:    { name: 'Hayvan Maması',        icon: '🥫', hunger: 0,   health: 0,  energy: 0,  sell: 6   }
  };

  YD.RECIPES = [
    {
      id: 'grilled',
      name: 'Izgara Levrek',
      icon: '🍢',
      ingredients: { fish: 1 },
      ingText: '1x 🐟 Taze Levrek',
      hunger: 65, energy: 35, health: 25, happy: 15,
      sell: 115, xp: 22
    },
    {
      id: 'soup',
      name: 'Orman Mantar Çorbası',
      icon: '🥣',
      ingredients: { mushroom: 1, tomato: 1 },
      ingText: '1x 🍄 Yabani Mantar + 1x 🍅 Organik Domates',
      hunger: 75, energy: 45, health: 35, happy: 22,
      sell: 155, xp: 30
    },
    {
      id: 'pie',
      name: 'Orman Meyveli Turta',
      icon: '🥧',
      ingredients: { berry: 1, strawberry: 1 },
      ingText: '1x 🍓 Orman Böğürtleni + 1x 🍓 Bahçe Çileği',
      hunger: 60, energy: 40, health: 20, happy: 45,
      sell: 195, xp: 34
    },
    {
      id: 'feast',
      name: '4D Şefin Altın Menüsü',
      icon: '🍱',
      ingredients: { fish: 1, tomato: 1, mushroom: 1 },
      ingText: '1x 🐟 Levrek + 1x 🍅 Domates + 1x 🍄 Mantar',
      hunger: 100, energy: 80, health: 60, happy: 45,
      sell: 290, xp: 50
    }
  ];

  YD.UNI_CERTS = [
    { id: 'cert_agri',     name: 'Ziraat & Botanik Diploması',   icon: '🌿', price: 180, desc: 'Bahçe ürünleri +%40 hızlı büyür, hasat ve toplayıcılık +%35 değerli satılır!' },
    { id: 'cert_fin',      name: 'Ekonomi & Finans Diploması',   icon: '📈', price: 240, desc: 'Banka günlük faizi %12\'ye çıkar, Ofis ve Kurye gelirleri +%25 artar!' },
    { id: 'cert_culinary', name: 'Gastronomi & Şeflik Akademisi', icon: '👨‍🍳', price: 210, desc: 'Pişirilen yemekler +%35 değerli satılır, Barista müşteri sabrı +%25 uzar!' }
  ];

  YD.UNI_QUIZ = [
    { q: 'Sisyphos efsanesinde zirveye çıkarılan kaya neyi simgeler?', opts: ['Azim ve yaşam mücadelesini', 'Sadece yorgunluğu', 'Deniz fenerini'], ans: 0 },
    { q: 'Organik bahçedeki ekinlerin 2 kat hızlı büyümesi için ne gerekir?', opts: ['Gece beklemek', 'Sulamak veya yağmur yağması', 'Korna çalmak'], ans: 1 },
    { q: '4D uzay-zamanda dördüncü boyut aşağıdakilerden hangisidir?', opts: ['Derinlik', 'Zaman', 'Kütle'], ans: 1 },
    { q: 'Yağmurlu ve fırtınalı havada üşüyüp enerji kaybetmemek için ne kullanılır?', opts: ['Renkli Şemsiye veya Araba', 'Pro Olta Takımı', 'Gitar'], ans: 0 },
    { q: 'Büyük Dünya\'da Tropik Hazine Adası hangi yönde yer alır?', opts: ['Kuzeydoğu Dağlarında', 'Güneybatı Açık Denizinde', 'Doğu Parkı Göletinde'], ans: 1 },
    { q: 'Şehir Bankasına yatırılan birikimler her sabah nasıl değer kazanır?', opts: ['Günlük bileşik faizle (%8–%12)', 'Hiç değişmez', 'Sadece kışın artar'], ans: 0 },
    { q: 'Ormandaki geyik ve tavşanların kaçmaması için nasıl yaklaşmalısın?', opts: ['Koşarak (Shift ile)', 'Sakin yürüyerek (Shift basmadan)', 'Arabayla korna çalarak'], ans: 1 },
    { q: 'Güneş enerjisi ve iç mekan bitkileri ev ekonomisine nasıl katkı sağlar?', opts: ['Ev faturasını düşürür ve sağlık verir', 'Arabayı boyar', 'Mevsimi kış yapar'], ans: 0 }
  ];

  YD.PHOTO_SPOTS = [
    { id: 'ph_summit',     name: '🪨 Sisyphos Zirve Manzarası', x: 2040, y: 240,  r: 175, reward: 65, xp: 35 },
    { id: 'ph_hotspring',  name: '♨️ Buharlı Dağ Kaplıcası',    x: 2560, y: 390,  r: 190, reward: 60, xp: 30 },
    { id: 'ph_lighthouse', name: '🗼 Deniz Feneri & Ufuk',      x: 4220, y: 2830, r: 195, reward: 65, xp: 35 },
    { id: 'ph_island',     name: '🏝️ Tropik Hazine Adası',      x: 920,  y: 3395, r: 215, reward: 75, xp: 40 },
    { id: 'ph_pond',       name: '🦆 Yeşil Park Göleti',        x: 3880, y: 1420, r: 255, reward: 50, xp: 28 },
    { id: 'ph_altar',      name: '⏳ Antik 4D Orman Sunağı',    x: 520,  y: 920,  r: 175, reward: 60, xp: 32 },
    { id: 'ph_fountain',   name: '⛲ Şehir Dilek Çeşmesi',      x: 2490, y: 1955, r: 155, reward: 45, xp: 25 },
    { id: 'ph_pier',       name: '🎣 Altın Sahil İskelesi',     x: 2330, y: 3020, r: 225, reward: 50, xp: 28 }
  ];

  YD.BUS_STOPS = [
    { id: 'bus_city',     name: '🏙️ Şehir Merkezi',  x: 1945, y: 1632, spawnX: 1945, spawnY: 1600 },
    { id: 'bus_mountain', name: '🏔️ Karlı Zirve',    x: 2215, y: 515,  spawnX: 2215, spawnY: 550  },
    { id: 'bus_forest',   name: '🌲 Kuzey Ormanı',   x: 1055, y: 1365, spawnX: 1055, spawnY: 1330 },
    { id: 'bus_beach',    name: '🏖️ Altın Sahil',    x: 2455, y: 2490, spawnX: 2455, spawnY: 2455 }
  ];

  YD.DELIVERY_TARGETS = [
    { id: 'dt_lodge',      name: '🏔️ Dağ Kulübesi',    x: 1625, y: 445,  reward: 230 },
    { id: 'dt_cabin',      name: '🪵 Orman Kulübesi',  x: 1190, y: 1270, reward: 190 },
    { id: 'dt_lighthouse', name: '🗼 Deniz Feneri',    x: 4220, y: 2874, reward: 250 },
    { id: 'dt_uni',        name: '🎓 Üniversite',      x: 2762, y: 2060, reward: 140 },
    { id: 'dt_hospital',   name: '🏥 Şehir Hastanesi', x: 2082, y: 1050, reward: 145 },
    { id: 'dt_park',       name: '🪑 Gölet Bankı',     x: 3880, y: 1605, reward: 185 },
    { id: 'dt_cafe',       name: '☕ Kafe & Fırın',    x: 2062, y: 2045, reward: 145 }
  ];

  YD.QUESTS = [
    { id: 'q_animals',  title: '3 Hayvanı Sev veya Besle (Kedi/Köpek/Geyik/Ördek)', target: 3, rewardMoney: 140, rewardXp: 50 },
    { id: 'q_cook',     title: 'Mutfakta veya Kamp Ateşinde 2 Gurme Yemek Pişir',   target: 2, rewardMoney: 165, rewardXp: 55 },
    { id: 'q_photo',    title: 'Kamera [F] ile 3 Farklı Manzara Fotoğrafı Çek',     target: 3, rewardMoney: 150, rewardXp: 50 },
    { id: 'q_uni',      title: 'Üniversitede Burs Sınavını Geç veya Diploma Al',    target: 1, rewardMoney: 170, rewardXp: 60 },
    { id: 'q_forest',   title: 'Ormanda 3 Böğürtlen/Mantar Topla',                  target: 3, rewardMoney: 120, rewardXp: 40 },
    { id: 'q_fish',     title: 'İskelede Balık Mini-Oyunuyla 2 Balık Tut',          target: 2, rewardMoney: 180, rewardXp: 55 },
    { id: 'q_garden',   title: 'Bahçende 2 Organik Ürün Hasat Et',                  target: 2, rewardMoney: 160, rewardXp: 50 },
    { id: 'q_cafe',     title: 'Kendi Kafeni Aç & Barista Vardiyası Yap',           target: 1, rewardMoney: 220, rewardXp: 70 },
    { id: 'q_delivery', title: 'Şehirde 1 Ekspres Kurye Teslimatı Yap',             target: 1, rewardMoney: 175, rewardXp: 55 },
    { id: 'q_island',   title: 'Tropik Hazine Adasına Çık & Sandığı Aç',            target: 1, rewardMoney: 210, rewardXp: 65 },
    { id: 'q_mountain', title: 'Karlı Zirveye Çık & Kaplıcada Dinlen',              target: 1, rewardMoney: 170, rewardXp: 60 },
    { id: 'q_park',     title: 'Yeşil Parkta Spor Yap veya Dinlen',                 target: 1, rewardMoney: 95,  rewardXp: 35 },
    { id: 'q_work',     title: 'Şehirde 1 Vardiya Çalış',                           target: 1, rewardMoney: 150, rewardXp: 45 },
    { id: 'q_swim',     title: 'Turkuaz Denizde Yüz',                               target: 1, rewardMoney: 110, rewardXp: 35 },
    { id: 'q_dilemma',  title: 'Haritada 2 Kader Kavşağı Olayında Seçim Yap',       target: 2, rewardMoney: 185, rewardXp: 60 },
    { id: 'q_mastery',  title: 'Ustalık Barında 2 Kez Altın Bölge Yakala',          target: 2, rewardMoney: 190, rewardXp: 60 },
    { id: 'q_rush',     title: 'Haritada 1 ⚡ Acil Teslimat Meydan Okuması Tamamla', target: 1, rewardMoney: 220, rewardXp: 70 },
    { id: 'q_ledger',   title: 'Yan Hikâye: Kayıp Usta Defteri Zincirini Tamamla',  target: 1, rewardMoney: 260, rewardXp: 90 }
  ];

  YD.STARTER_TASKS = [
    {
      id: 'st_home', icon: '🏡',
      title: 'Evine Gir & Odanı Keşfet',
      hint: 'Ev kapısına yaklaş ve [E] ile içeri gir',
      rewardMoney: 35, rewardXp: 20,
      waypoint: { type: 'point', x: 2062, y: 1510 }
    },
    {
      id: 'st_animal', icon: '🐱',
      title: 'Bir Hayvan Dostu Edin',
      hint: 'Sokak kedisi/köpeği veya ördekleri [E] ile sev/besle',
      rewardMoney: 40, rewardXp: 25,
      waypoint: { type: 'stray' }
    },
    {
      id: 'st_garden', icon: '🌱',
      title: 'Bahçene İlk Tohumunu Ek',
      hint: 'Ev arkası toprakta [E] ile organik tohum ek',
      rewardMoney: 45, rewardXp: 25,
      waypoint: { type: 'garden' }
    },
    {
      id: 'st_work', icon: '💼',
      title: 'İlk Maaşını Kazan',
      hint: 'İş Merkezinde [E] ile vardiya veya Kurye yap',
      rewardMoney: 55, rewardXp: 30,
      waypoint: { type: 'point', x: 2762, y: 1510 }
    },
    {
      id: 'st_fish', icon: '🎣',
      title: 'Sahil İskelesinde Balık Tut',
      hint: 'Güneydeki Altın Sahil İskelesine in ve [E] bas',
      rewardMoney: 60, rewardXp: 30,
      waypoint: { type: 'pier' }
    },
    {
      id: 'st_shop', icon: '🛍️',
      title: 'Marketten İlk Eşyanı Al',
      hint: '[I] tuşuna basıp Bisiklet, Mama veya Evcil Hayvan al',
      rewardMoney: 50, rewardXp: 25,
      waypoint: null
    },
    {
      id: 'st_campus', icon: '🎓',
      title: 'Üniversite veya Kafeye Uğra',
      hint: 'Üniversitede [E] Burs Sınavı çöz ya da Kafede mola ver',
      rewardMoney: 65, rewardXp: 35,
      waypoint: { type: 'point', x: 2762, y: 2060 }
    },
    {
      id: 'st_tech', icon: '🎵',
      title: 'Müzik Stüdyosu veya Oto-Pilotu Dene',
      hint: '[N] Radyo Stüdyosunu aç veya [O] Swarm AI başlat',
      rewardMoney: 100, rewardXp: 50,
      waypoint: null
    }
  ];

  YD.ACHIEVEMENTS = [
    { id: 'ach_animals',    icon: '🐾', name: 'Hayvan Dostu',      desc: '3 farklı hayvanla dost ol veya besle' },
    { id: 'ach_chef',       icon: '👨‍🍳', name: 'Usta Şef',          desc: 'Mutfakta gurme bir yemek pişir' },
    { id: 'ach_photo',      icon: '📸', name: 'Doğa Fotoğrafçısı', desc: 'Kamera [F] ile 3 manzara fotoğrafı çek' },
    { id: 'ach_grad',       icon: '🎓', name: 'Akademi Mezunu',    desc: 'Üniversiteden bir uzmanlık diploması al' },
    { id: 'ach_summit',     icon: '🏔️', name: 'Zirve Fatihi',      desc: 'Sisyphos Zirvesine ulaş' },
    { id: 'ach_island',     icon: '🏝️', name: 'Ada Kaşifi',        desc: 'Tropik Hazine Sandığını aç' },
    { id: 'ach_courier',    icon: '📦', name: 'Hızlı Kurye',       desc: 'İlk Ekspres Teslimatı tamamla' },
    { id: 'ach_farmer',     icon: '🌱', name: 'Usta Bahçıvan',     desc: 'Bahçenden ilk ürününü hasat et' },
    { id: 'ach_barista',    icon: '☕', name: 'Kafe Patronu',      desc: 'Kendi kafeni satın al ve işlet' },
    { id: 'ach_car',        icon: '🚗', name: 'Yolların Kralı',    desc: 'Elektrikli Araba satın al' },
    { id: 'ach_pet',        icon: '🐶', name: 'Sadık Dost',        desc: 'Bir evcil hayvan sahiplen' },
    { id: 'ach_decor',      icon: '🏡', name: 'Hayalindeki Ev',    desc: 'Evine en az 3 dekor al' },
    { id: 'ach_echo',       icon: '✨', name: '4D Efsanesi',       desc: 'Geçmiş benlik yankına dokun' },
    { id: 'ach_rich',       icon: '💰', name: 'Zengin Yaşam',      desc: '₺1.000 birikime ulaş' },
    { id: 'ach_crossroads', icon: '⚖️', name: 'Kader Yolcusu',     desc: '3 Kader Kavşağı ikileminde karar ver' },
    { id: 'ach_gift',       icon: '🎁', name: 'Cömert Gönül',      desc: 'Dostlarına 3 kez hediye veya ikram ver' },
    { id: 'ach_mastery',    icon: '⚡', name: 'Altın Refleks',     desc: 'Ustalık Barında x3 Kombo Serisine ulaş' },
    { id: 'ach_rush',       icon: '⏱️', name: 'Yıldırım Kurye',    desc: 'Zamana karşı ⚡ Acil Teslimat tamamla' },
    { id: 'ach_ledger',     icon: '🏅', name: 'Usta Mührü',        desc: 'Kayıp Usta Defteri yan hikâyesini tamamla' },
    { id: 'ach_hard_rent',  icon: '🔥', name: 'Zorlu Maratoncu',   desc: 'Zorlu Maraton modunda kiranı zamanında öde' }
  ];

  YD.GIFT_VALUES = {
    berry:      { hearts: 1, vicdan: 1, xp: 14, happy: 10 },
    mushroom:   { hearts: 1, vicdan: 1, xp: 14, happy: 10 },
    tomato:     { hearts: 1, vicdan: 1, xp: 16, happy: 12 },
    strawberry: { hearts: 1, vicdan: 1, xp: 18, happy: 14 },
    fish:       { hearts: 1, vicdan: 1, xp: 18, happy: 12 },
    grilled:    { hearts: 1, vicdan: 2, xp: 24, happy: 16 },
    soup:       { hearts: 2, vicdan: 2, xp: 30, happy: 20 },
    pie:        { hearts: 2, vicdan: 2, xp: 32, happy: 22 },
    feast:      { hearts: 2, vicdan: 3, xp: 45, happy: 28 },
    goldfish:   { hearts: 2, vicdan: 2, xp: 36, happy: 22 },
    sunflower:  { hearts: 2, vicdan: 2, xp: 32, happy: 24 },
    crystal:    { hearts: 2, vicdan: 2, xp: 34, happy: 20 }
  };

  YD.DILEMMA_SPOTS = [
    { id: 'spot_plaza',    x: 2310, y: 1585, label: ['Meydan Kavşağı', 'Central Plaza'] },
    { id: 'spot_fountain', x: 2375, y: 1965, label: ['Çeşme Önü', 'Fountain Walk'] },
    { id: 'spot_beach',    x: 2210, y: 2630, label: ['Sahil Kordonu', 'Seafront Promenade'] },
    { id: 'spot_park',     x: 3580, y: 1560, label: ['Park Yürüyüş Yolu', 'Park Walkway'] },
    { id: 'spot_forest',   x: 1320, y: 1390, label: ['Orman Patikası', 'Forest Trail'] },
    { id: 'spot_mountain', x: 2330, y: 560,  label: ['Dağ Geçidi', 'Mountain Pass'] }
  ];

  YD.DILEMMAS = [
    {
      id: 'dl_wallet',
      icon: '👛',
      chapters: [0, 1, 2, 3, 4],
      title: ['Sahipsiz Deri Cüzdan', 'The Lost Leather Wallet'],
      desc: [
        'Yerde içinde yüklü nakit ve eski bir aile fotoğrafı bulunan yıpranmış bir cüzdan buldun. Kimse seni görmedi.',
        'You spot a worn wallet stuffed with cash and a faded family photo on the pavement. Nobody saw you pick it up.'
      ],
      choices: [
        {
          label: ['🌟 Sahibini bulup kuruşuna dokunmadan teslim et', '🌟 Track down the owner and return every coin'],
          note: ['Dürüstlüğün mahallede duyulur, sahibi duayla teşekkür eder.', 'Your honesty warms a family and earns lasting respect.'],
          money: 45, vicdan: 4, vicdanKey: 'help', happy: 20, xp: 38, heartBonus: 1
        },
        {
          label: ['⚖️ Karakola / danışmaya bırakıp yoluna devam et', '⚖️ Drop it at the local desk and move on'],
          note: ['Zaman kaybetmeden doğru olanı yaptın.', 'You did the right thing without losing time.'],
          money: 0, vicdan: 2, vicdanKey: 'help', happy: 10, xp: 24, heartBonus: 0
        },
        {
          label: ['🔥 Nakti cebine at, cüzdanı kenara bırak', '🔥 Pocket the bills and toss the wallet aside'],
          note: ['Cüzdanın şişti ama içindeki fotoğraf aklından çıkmıyor...', 'Easy cash in your pocket, yet that family photo haunts you...'],
          money: 240, vicdan: -4, vicdanKey: 'selfish', happy: -10, xp: 12, heartBonus: 0
        }
      ]
    },
    {
      id: 'dl_tekirdag_net',
      icon: '⚓',
      chapters: [0, 4],
      title: ['Marmara İskelesinde Yırtılan Ağ', 'Torn Nets on the Marmara Pier'],
      desc: [
        'Lodos fırtınası genç bir balıkçının tek ağını kayalara taktı. Tek başına çekerse ağ parçalanacak.',
        'A sudden Marmara gale snagged a young fisher\'s only net on the rocks. Pulling alone will shred it.'
      ],
      choices: [
        {
          label: ['🌟 Kolları sıva, suya girip ağı birlikte kurtar (-15 Enerji)', '🌟 Wade in and haul the net free together (-15 Energy)'],
          note: ['Balıkçı kasasından pay verdi, tüm sahil vefanı konuştu!', 'He shares his catch and the whole pier salutes you!'],
          money: 65, energy: -15, vicdan: 4, vicdanKey: 'help', happy: 22, xp: 42, heartBonus: 1, bagAdd: 'fish'
        },
        {
          label: ['⚖️ İp ve yedek malzeme için ₺30 destek ver', '⚖️ Chip in $30 for spare rope and tackle'],
          note: ['Cebinden ufak bir katkı ağın onarılmasına yetti.', 'A modest contribution saves his gear.'],
          money: -30, vicdan: 2, vicdanKey: 'charity', happy: 14, xp: 26, heartBonus: 0
        },
        {
          label: ['🔥 Fırsat bu fırsat: panik halindeyken balıklarını ucuza kapat', '🔥 Exploit his panic and buy his catch dirt-cheap'],
          note: ['Kasayı yok pahasına alıp sattın ama bakışı buz gibiydi.', 'You flipped his fish for a tidy profit, leaving him bitter.'],
          money: 195, vicdan: -4, vicdanKey: 'selfish', happy: -8, xp: 14, heartBonus: 0
        }
      ]
    },
    {
      id: 'dl_istanbul_rent',
      icon: '🌉',
      chapters: [1],
      title: ['Galata Yokuşunda Öğrenci Ev Arkadaşı', 'Stranded Student on Galata Hill'],
      desc: [
        'Yan dairedeki üniversiteli gencin bursu gecikmiş; ev sahibi kapıda sıkıştırıyor, eşyaları sokağa konmak üzere.',
        'A scholarship student next door missed rent by a day; the landlord is threatening eviction on the stairs.'
      ],
      choices: [
        {
          label: ['🌟 Eksik kirayı kapat (₺80) ve kefil ol', '🌟 Cover the $80 shortfall and vouch for them'],
          note: ['Genç gözyaşlarıyla sarıldı; mahallede itibarın zirve yaptı.', 'You saved their semester and earned deep gratitude.'],
          money: -80, vicdan: 5, vicdanKey: 'charity', happy: 26, xp: 48, heartBonus: 1
        },
        {
          label: ['⚖️ Ev sahibiyle konuşup 1 hafta ek süre kopar', '⚖️ Negotiate a one-week grace period with the landlord'],
          note: ['Tatlı dille krizi yumuşattın.', 'Calm diplomacy defused the crisis.'],
          money: 0, vicdan: 2, vicdanKey: 'help', happy: 14, xp: 30, heartBonus: 0
        },
        {
          label: ['🔥 Ucuz fiyata öğrencinin bilgisayarını satın almayı teklif et', '🔥 Lowball their laptop while they\'re desperate for cash'],
          note: ['Kelepir alışverişten kâr ettin ama vicdanın sızladı.', 'You profited off desperation, and it weighs on your soul.'],
          money: 230, vicdan: -5, vicdanKey: 'selfish', happy: -12, xp: 12, heartBonus: 0
        }
      ]
    },
    {
      id: 'dl_berlin_credit',
      icon: '🎨',
      chapters: [2],
      title: ['Kreuzberg Atölyesinde İmzasız Tasarım', 'Unsigned Blueprint in Kreuzberg'],
      desc: [
        'Ortak çalıştığın genç stajyer harika bir çözüm buldu ama toplantıya yetişemedi. Patron projeyi senin yaptığını sanıyor.',
        'A junior intern cracked a brilliant design right before missing the pitch. The director assumes it\'s all yours.'
      ],
      choices: [
        {
          label: ['🌟 Hakkı teslim et, stajyerin adını başa yazdır', '🌟 Give full credit to the intern in front of everyone'],
          note: ['Dürüst liderliğin takımı kenetledi, ortak ödül aldınız!', 'Honest leadership unites the studio and earns a shared bonus!'],
          money: 110, vicdan: 4, vicdanKey: 'help', happy: 22, xp: 46, heartBonus: 1
        },
        {
          label: ['⚖️ Ortak ekip çalışması olarak sun, primi bölüş', '⚖️ Present it as joint team work and split the bonus'],
          note: ['Adil bir paylaşım herkesi memnun etti.', 'A fair split keeps everyone content.'],
          money: 150, vicdan: 1, vicdanKey: 'help', happy: 10, xp: 30, heartBonus: 0
        },
        {
          label: ['🔥 Tüm övgüyü ve büyük primi tek başına üstlen', '🔥 Claim sole credit and pocket the entire bonus'],
          note: ['Banka hesabın kabardı ama stajyerin yüzüne bakamıyorsun.', 'Big bonus in the bank, but you crushed someone\'s spark.'],
          money: 310, vicdan: -5, vicdanKey: 'selfish', happy: -14, xp: 15, heartBonus: 0
        }
      ]
    },
    {
      id: 'dl_ny_deal',
      icon: '🗽',
      chapters: [3],
      title: ['Manhattan Gece Vardiyası Teklifi', 'Midnight Deal in Manhattan'],
      desc: [
        'Wall Street\'ten bir aracı, küçük esnafı zarara uğratacak gri bir sözleşmeye imza atarsan anında nakit komisyon öneriyor.',
        'A slick broker offers an instant fat commission if you sign off on a contract that squeezes local shopkeepers.'
      ],
      choices: [
        {
          label: ['🌟 Teklifi reddet ve esnafı gizlice uyar', '🌟 Refuse the bribe and warn the local shopkeepers'],
          note: ['Mahalle esnafı seni kahraman ilan etti, helal ikramlar yağdı!', 'Local shopkeepers hail you as a hero!'],
          money: 85, vicdan: 5, vicdanKey: 'help', happy: 26, xp: 52, heartBonus: 1, bagAdd: 'feast'
        },
        {
          label: ['⚖️ İmza atmadan sessizce masadan kalk', '⚖️ Decline quietly and walk away clean'],
          note: ['Elini kirletmeden beladan uzak durdun.', 'You kept your hands clean and walked away.'],
          money: 0, vicdan: 2, vicdanKey: 'help', happy: 12, xp: 28, heartBonus: 0
        },
        {
          label: ['🔥 Gözünü kapat, imzayı at ve komisyonu kap', '🔥 Look the other way, sign, and take the payout'],
          note: ['Cebin dolarla doldu ama kepenk kapatan dükkânlar senin eserin.', 'Rich payout, paid for by shuttered neighborhood shops.'],
          money: 340, vicdan: -5, vicdanKey: 'selfish', happy: -15, xp: 16, heartBonus: 0
        }
      ]
    },
    {
      id: 'dl_stray_shelter',
      icon: '🐾',
      chapters: [0, 1, 2, 3, 4],
      title: ['Yağmur Altında Üşüyen Yavrular', 'Shivering Strays by the Curb'],
      desc: [
        'Karton kutunun içinde tir tir titreyen iki sokak yavrusu buldun. Veteriner kontrolü ve sıcak kulübe gerekiyor.',
        'Two tiny stray pups are shivering inside a damp cardboard box. They need food, warmth, and a vet check.'
      ],
      choices: [
        {
          label: ['🌟 Veteriner & ahşap kulübe masrafını üstlen (-₺45)', '🌟 Pay for the vet check and build a warm shelter (-$45)'],
          note: ['Yavrular mırıldanarak kuyruk salladı, için sıcacık oldu!', 'Warm paws and happy tails fill your heart with joy!'],
          money: -45, vicdan: 4, vicdanKey: 'animal', happy: 28, xp: 40, heartBonus: 1
        },
        {
          label: ['⚖️ Kendi yiyeceğini ve enerjini paylaşıp kutuyu saçak altına taşı', '⚖️ Carry them under dry eaves and warm them up (-12 Energy)'],
          note: ['Yavrular güvende ve kuru kaldı.', 'They\'re dry, safe, and resting peacefully.'],
          money: 0, energy: -12, vicdan: 2, vicdanKey: 'animal', happy: 16, xp: 26, heartBonus: 0
        },
        {
          label: ['🔥 "Başkası ilgilenir" deyip hızla uzaklaş', '🔥 Shrug it off and hurry past'],
          note: ['Zaman kaybetmedin ama arkandan gelen cılız ses içini burktu.', 'You saved a few minutes, but that whimper lingers.'],
          money: 0, vicdan: -3, vicdanKey: 'neglect', happy: -10, xp: 5, heartBonus: 0
        }
      ]
    },
    {
      id: 'dl_heirloom',
      icon: '🕰️',
      chapters: [0, 1, 4],
      title: ['Eski Çınar Altında Yadigâr Köstekli Saat', 'Antique Pocket Watch Under the Plane Tree'],
      desc: [
        'Bankın altında kapağında el yazısı bir ithaf bulunan gümüş bir köstekli saat parlıyor. Antikacı yüksek fiyat verir.',
        'Under a park bench gleams a silver pocket watch engraved with an old dedication. An antique dealer would pay handsomely.'
      ],
      choices: [
        {
          label: ['🌟 İthaftaki ismi araştırıp yaşlı sahibine ulaştır', '🌟 Trace the engraving and return it to its elderly owner'],
          note: ['Yaşlı amca dedesinin saatini görünce hayır duası ve harçlık verdi!', 'Tears of joy — the elder insists on rewarding your kindness!'],
          money: 75, vicdan: 4, vicdanKey: 'reunion', happy: 24, xp: 44, heartBonus: 1
        },
        {
          label: ['⚖️ Park görevlisine tutanakla teslim et', '⚖️ Log it with the park warden\'s lost-and-found'],
          note: ['Kurallara uygun ve temiz bir davranış.', 'Proper, honest, and by the book.'],
          money: 0, vicdan: 2, vicdanKey: 'help', happy: 10, xp: 24, heartBonus: 0
        },
        {
          label: ['🔥 Doğruca antikacıya götürüp nakde çevir', '🔥 Sell it straight to the antique shop for cash'],
          note: ['İyi para etti ama bir ailenin hatırasını sattın.', 'Good money, traded for someone\'s irreplaceable memory.'],
          money: 220, vicdan: -4, vicdanKey: 'selfish', happy: -10, xp: 12, heartBonus: 0
        }
      ]
    },
    {
      id: 'dl_bakery_surplus',
      icon: '🥖',
      chapters: [0, 1, 2, 3, 4],
      title: ['Akşamüstü Fırın Tezgâhı', 'Evening Bakery Surplus'],
      desc: [
        'Fırıncı kapanış öncesi kalan sıcak poğaça ve ekmekleri ne yapacağını soruyor: toptancıya indirimli satmak mı, ihtiyaç sahiplerine dağıtmak mı?',
        'At closing time, the baker asks whether to liquidate leftover warm loaves for cash or distribute them to families in need.'
      ],
      choices: [
        {
          label: ['🌟 Kasaları yüklenip mahallede ücretsiz dağıt (-10 Enerji)', '🌟 Carry the baskets and share them freely (-10 Energy)'],
          note: ['Sofralara bereket taşıdın, sana da sıcak bir turta ayrıldı!', 'Warm bread for neighbors — and a fresh pie saved for you!'],
          money: 0, energy: -10, vicdan: 3, vicdanKey: 'charity', happy: 22, xp: 36, heartBonus: 1, bagAdd: 'pie'
        },
        {
          label: ['⚖️ Yarısını paylaş, yarısını maliyetine değerlendir', '⚖️ Share half with neighbors and cover costs with the rest'],
          note: ['Hem israf önlendi hem tezgâh zarara girmedi.', 'Zero waste and balanced books.'],
          money: 70, vicdan: 1, vicdanKey: 'charity', happy: 12, xp: 26, heartBonus: 0
        },
        {
          label: ['🔥 Etiketleri yenileyip ertesi gün tam fiyattan sattır', '🔥 Relabel day-old loaves as fresh for maximum profit'],
          note: ['Kasa doldu ama müşteriyi kandırmış oldun.', 'Extra profit, earned by fooling trusting regulars.'],
          money: 185, vicdan: -3, vicdanKey: 'selfish', happy: -8, xp: 10, heartBonus: 0
        }
      ]
    }
  ];

  YD.NPC_TEMPLATES = [
    { name: 'Barista Ela',     zone: 'city',     x: 2205, y: 2035, color: '#f472b6', lines: ['Taze espresso kokusu şehri uyandırır! Bir gün kafeyi devralmak ister misin?', 'Evindeki mutfak tezgahında bahçe ürünleriyle harika yemekler pişirebilirsin!', 'Seninle sohbet etmek harika, al benden ufak bir hediye!'] },
    { name: 'Balıkçı Hasan',   zone: 'beach',    x: 2330, y: 2860, color: '#0284c7', lines: ['İskelede oltayı at, ibre ALTIN bölgeye gelince [E] bas!', 'Sahildeki dondurma arabasından soğuk limonata ve dondurma denedin mi?', 'Sen artık usta bir denizcisin dostum!'] },
    { name: 'Ormancı Kerim',   zone: 'forest',   x: 1020, y: 1280, color: '#15803d', lines: ['Kuzeyde Karlı Zirve ve Sıcak Kaplıca seni bekliyor!', 'Ormandaki mantar ve böğürtlenleri evinde pişirip ziyafet çekebilirsin!', 'Ormanın gerçek dostu sensin!'] },
    { name: 'Dağcı Alp',       zone: 'mountain', x: 2155, y: 420,  color: '#06b6d4', lines: ['Karlı Zirveye hoş geldin! [F] tuşuyla zirve manzarasının fotoğrafını çek!', 'Duraklardan otobüse veya yoldan geçen taksilere binebilirsin!', 'Zirvenin efsanesi oldun!'] },
    { name: 'Koşucu Deniz',    zone: 'park',     x: 3720, y: 1730, color: '#f97316', lines: ['Üniversitede burs sınavına girip uzmanlık diplomaları alabilirsin!', 'Park göletinde ördekleri beslemek ve fotoğraf çekmek mutluluğu uçuruyor!', 'Harika bir kondisyonun var!'] },
    { name: 'Antikacı Bilge',  zone: 'city',     x: 2740, y: 1050, color: '#9333ea', lines: ['Şehir meydanındaki Dilek Çeşmesinde dilek tutmayı unutma...', 'Dünkü rotanda yürüyen altın yankına dokunmayı unutma!', 'Zamanın sırrını çözdün gezgin!'] }
  ];

  // ───────────────────────── v14.0: GAMEPLAY DEPTH, ECONOMY & MASTERY ─────────────────────────
  YD.DIFFICULTIES = {
    normal: {
      id: 'normal',
      icon: '🌿',
      name: ['Normal', 'Normal'],
      short: ['🌿 Normal', '🌿 Normal'],
      desc: ['Dengeli kira, klasik yaşam temposu', 'Balanced rent & classic life pace'],
      rentMult: 1.0,
      needDrainMult: 1.0,
      skillSpeedMult: 1.0,
      skillGreenHalf: 0.21,
      skillGoldHalf: 0.075,
      rushTimeSec: 43,
      rewardMult: 1.0,
      xpMult: 1.0
    },
    hard: {
      id: 'hard',
      icon: '🔥',
      name: ['🔥 Zorlu Maraton', '🔥 Hard Marathon'],
      short: ['🔥 Zorlu', '🔥 Hard'],
      desc: ['x1.55 Kira & Fatura, hızlı Ustalık Barı, +%30 XP & +%18 Kazanç!', 'x1.55 Rent & Bills, faster Skill Bar, +30% XP & +18% Pay!'],
      rentMult: 1.55,
      needDrainMult: 1.45,
      skillSpeedMult: 1.34,
      skillGreenHalf: 0.175,
      skillGoldHalf: 0.06,
      rushTimeSec: 36,
      rewardMult: 1.18,
      xpMult: 1.30
    }
  };

  // City-scaled 3-day Rent & Kitchen Living Bill per Life Chapter (Tekirdağ → İstanbul → Berlin → NY → Tekirdağ → Afterlife)
  YD.RENT_CYCLE_DAYS = 3;
  YD.RENT_STRESS_ENERGY_CAP = 72;
  YD.CHAPTER_RENTS = [125, 260, 390, 540, 190, 0];

  // Live Daily City Market / Stock Fluctuations (📈 Surge x1.6 vs 📉 Glut x0.75)
  YD.CITY_MARKETS = [
    {
      id: 'mkt_fish_boom',
      trend: 'up',
      icon: '📈',
      badge: ['📈 Balık Fırsatı x1.6', '📈 Fish Surge x1.6'],
      desc: [
        'Deniz ürünlerine yüksek talep! Balıkçılık & balık satışı x1.6, tarım/pazar x0.85',
        'High seafood demand! Fishing & fish sales x1.6, crop/market sales x0.85'
      ],
      mults: { fish: 1.6, sell: 0.85, work: 1.0, courier: 1.0 }
    },
    {
      id: 'mkt_courier_boom',
      trend: 'up',
      icon: '📈',
      badge: ['📈 Kurye Fırsatı x1.6', '📈 Courier Surge x1.6'],
      desc: [
        'Şehirde teslimat patlaması! Acil & Ekspres Kurye x1.6, masa başı vardiya x0.8',
        'City logistics boom! Rush & Express Courier x1.6, desk shifts x0.8'
      ],
      mults: { fish: 1.0, sell: 1.0, work: 0.8, courier: 1.6 }
    },
    {
      id: 'mkt_harvest_boom',
      trend: 'up',
      icon: '📈',
      badge: ['📈 Pazar Fırsatı x1.6', '📈 Market Surge x1.6'],
      desc: [
        'Gurme yemek, bahçe hasadı & kristal satışı x1.6! Sahilde balık bolluğu x0.75',
        'Gourmet dishes, crops & crystals sell at x1.6! Pier fish glut x0.75'
      ],
      mults: { fish: 0.75, sell: 1.6, work: 1.0, courier: 1.0 }
    },
    {
      id: 'mkt_work_boom',
      trend: 'up',
      icon: '📈',
      badge: ['📈 Mesai Fırsatı x1.6', '📈 Shift Surge x1.6'],
      desc: [
        'Şirketler mesai primi dağıtıyor! İş & Barista x1.6, çanta satışları x0.8',
        'Overtime bonus wave! Work & Barista shifts x1.6, bag sales x0.8'
      ],
      mults: { fish: 1.0, sell: 0.8, work: 1.6, courier: 1.1 }
    },
    {
      id: 'mkt_glut_market',
      trend: 'down',
      icon: '📉',
      badge: ['📉 Pazar Bolluğu x0.75', '📉 Supply Glut x0.75'],
      desc: [
        'Tezgâhlar doldu taştı (Satış x0.75, Balık x0.85); ama Kurye işleri x1.4 kazandırır!',
        'Market stalls flooded (Sales x0.75, Fish x0.85); Courier runs pay x1.4!'
      ],
      mults: { fish: 0.85, sell: 0.75, work: 1.05, courier: 1.4 }
    },
    {
      id: 'mkt_glut_work',
      trend: 'down',
      icon: '📉',
      badge: ['📉 Durgun Mesai x0.75', '📉 Slow Shifts x0.75'],
      desc: [
        'Ofis mesaileri durgun (İş x0.75); balıkçılık x1.45 ve ürün satışı x1.35 değerlendi!',
        'Office shifts slow (Work x0.75); fishing x1.45 & bag sales x1.35 are hot!'
      ],
      mults: { fish: 1.45, sell: 1.35, work: 0.75, courier: 0.9 }
    }
  ];

  // Interactive Skill-Check Timing Mini-Game Zones & Pure Evaluator
  YD.SKILL_ZONES = {
    gold:  { id: 'gold',  mult: 1.75, extraFatigue: 0,  happyDelta: 8,  color: '#fde047', label: ['🌟 KRİTİK USTALIK!', '🌟 CRITICAL MASTERY!'] },
    green: { id: 'green', mult: 1.15, extraFatigue: 0,  happyDelta: 3,  color: '#4ade80', label: ['✅ İYİ İŞ!', '✅ GOOD WORK!'] },
    red:   { id: 'red',   mult: 0.55, extraFatigue: 10, happyDelta: -6, color: '#f87171', label: ['💥 SAKARLIK!', '💥 FUMBLE!'] }
  };

  YD.evaluateSkillBar = (pos, center = 0.5, goldHalf = 0.075, greenHalf = 0.21) => {
    const p = Math.max(0, Math.min(1, Number(pos) || 0));
    const c = Math.max(0.15, Math.min(0.85, Number(center) || 0.5));
    const dist = Math.abs(p - c);
    if (dist <= goldHalf) return YD.SKILL_ZONES.gold;
    if (dist <= greenHalf) return YD.SKILL_ZONES.green;
    return YD.SKILL_ZONES.red;
  };

  // Map-Spawned Timed Rush Courier ("⚡ Acil Teslimat") Dispatch Spots
  YD.RUSH_PICKUP_SPOTS = [
    { id: 'rp_plaza',  x: 2415, y: 1625, label: ['⚡ Meydan Acil Kurye', '⚡ Plaza Rush Dispatch'] },
    { id: 'rp_harbor', x: 2215, y: 2525, label: ['⚡ Sahil Acil Kurye',  '⚡ Harbor Rush Dispatch'] },
    { id: 'rp_campus', x: 2945, y: 1920, label: ['⚡ Kampüs Acil Kurye', '⚡ Campus Rush Dispatch'] },
    { id: 'rp_north',  x: 2215, y: 1065, label: ['⚡ Kuzey Acil Kurye',  '⚡ North Rush Dispatch'] }
  ];

  // 3-Stage Side Story Chain: "Kayıp Usta Defteri / The Master's Lost Ledger"
  // Connects Kemal Usta (City Workshop) -> Rüstem Reis (Lighthouse Coast) -> Ayşe Teyze (Forest Cabin)
  YD.MASTER_SEAL_BONUS = {
    incomeMult: 1.20,
    goldZoneMult: 1.25,
    rentDiscount: 0.85
  };

  YD.LEDGER_NPCS = [
    {
      name: 'Kemal Usta',
      en: 'Master Kemal',
      ledgerStep: 0,
      zone: 'city',
      x: 2545,
      y: 1565,
      color: '#d97706',
      lines: {
        s: ['Evlat! Dedemin deri ciltli Usta Defteri fırtınada rıhtım sandıklarına karıştı...', 'Kid! My grandfather\'s leather Master Ledger slipped into the harbor crates during the gale...'],
        a: ['Deniz Feneri kıyısındaki Rüstem Reis dalgalardan eski bir sandık çıkarmış!', 'Captain Rüstem down by the Lighthouse salvaged an old chest from the waves!'],
        f: ['Usta Defteri sayesinde el emeğinin bereketi bir başka olur.', 'With the Master\'s Ledger restored, honest craft shines brighter than ever.'],
        b: ['Usta Mührü artık seninle evlat — alın terin hep altın olsun!', 'The Master\'s Seal is yours now, kid — may your craft always strike gold!']
      }
    },
    {
      name: 'Rüstem Reis',
      en: 'Captain Rüstem',
      ledgerStep: 1,
      zone: 'beach',
      x: 4135,
      y: 2860,
      color: '#0369a1',
      lines: {
        s: ['Fener nöbetinde kemiklerim buz kesti... Dalgalardan tuzlu bir deri defter kurtardım!', 'Night watch by the lighthouse chilled my bones... I pulled a salt-soaked leather ledger from the surf!'],
        a: ['Mürekkebi dağılmadan Kuzey Ormanı\'ndaki Ayşe Teyze\'ye yetiştir!', 'Hurry to Auntie Ayşe in the Northern Forest before the walnut ink fades!'],
        f: ['Denizci sözü mühür gibidir, o defteri iyi korudun!', 'A mariner\'s word is iron — you guarded that ledger well!'],
        b: ['Rüzgârın hep pruvandan değil, pupandan essin usta!', 'May fair winds always fill your sails, young master!']
      }
    },
    {
      name: 'Ayşe Teyze',
      en: 'Auntie Ayşe',
      ledgerStep: 2,
      zone: 'forest',
      x: 1185,
      y: 1320,
      color: '#15803d',
      lines: {
        s: ['Orman bitkileriyle solmuş ceviz mürekkebini canlandırabilirim yavrum.', 'With wild forest herbs I can revive faded walnut ink, my dear.'],
        a: ['Kemal Usta\'nın dedesi bu sayfaları alın teriyle yazmıştı.', 'Master Kemal\'s grandfather penned these pages with lifelong devotion.'],
        f: ['Usta Mührü\'nü hak ettin — hem elin mahir hem kalbin temiz!', 'You earned the Master\'s Seal — skilled hands and a pure heart!'],
        b: ['Ne zaman yolun ormana düşerse ıhlamurum kaynıyor yavrum.', 'Whenever your path crosses the woods, my linden tea is brewing, dear.']
      }
    }
  ];

  YD.LOST_LEDGER_STAGES = [
    {
      stage: 0,
      npcName: 'Kemal Usta',
      title: ['Bölüm 1/3 · Atölyeden Kaybolan Sır', 'Part 1/3 · The Workshop\'s Missing Secret'],
      desc: [
        'Kemal Usta\'nın dedesinden kalan asırlık "Kayıp Usta Defteri", lodos fırtınasında liman sandıklarıyla birlikte sürüklenmiş. Kemal Usta, Deniz Feneri kıyısında nöbet tutan eski denizci Rüstem Reis\'in iz bulduğunu duydu.',
        'Master Kemal\'s heirloom leather notebook — "The Master\'s Lost Ledger" — washed away with harbor crates during a gale. Old mariner Captain Rüstem near the Lighthouse spotted wreckage ashore.'
      ],
      reqItems: [],
      altCost: 0,
      btnItem: ['📜 İzi Sür & Görevi Kabul Et', '📜 Follow the Lead & Accept'],
      rewardMoney: 65,
      rewardXp: 35,
      vicdan: 2,
      nextHint: ['Deniz Feneri kıyısındaki Rüstem Reis\'i bul (Güneydoğu Sahili)', 'Find Captain Rüstem near the Lighthouse (Southeast Coast)']
    },
    {
      stage: 1,
      npcName: 'Rüstem Reis',
      title: ['Bölüm 2/3 · Fener Kıyısında Tuzlu Sandık', 'Part 2/3 · Salt-Soaked Chest at the Lighthouse'],
      desc: [
        'Rüstem Reis defteri kayalıklardan kurtarmış ama gece nöbetinde tir tir titriyor. Ona çantandan sıcak bir yemek/balık ikram et (veya ₺45 ile sıcak balıkçı çorbası ısmarla) ki ıslak defteri sana emanet etsin!',
        'Captain Rüstem rescued the ledger from the rocks, but he\'s freezing on watch. Share 1 fish or cooked meal from your bag (or buy him hot soup for $45) to receive the damp ledger!'
      ],
      reqItems: ['feast', 'soup', 'grilled', 'pie', 'goldfish', 'fish'],
      altCost: 45,
      btnItem: ['🍲 Çantadan Balık/Yemek İkram Et & Defteri Al', '🍲 Share Fish/Meal from Bag & Take Ledger'],
      btnCoin: ['🍵 Sıcak Çorba Ismarla (-₺45) & Defteri Al', '🍵 Buy Hot Fisherman\'s Soup (-$45) & Take Ledger'],
      rewardMoney: 100,
      rewardXp: 50,
      vicdan: 2,
      nextHint: ['Kuzey Ormanı Kulübesi önündeki Ayşe Teyze\'ye götür', 'Bring the damp ledger to Auntie Ayşe by the Forest Cabin']
    },
    {
      stage: 2,
      npcName: 'Ayşe Teyze',
      title: ['Bölüm 3/3 · Ceviz Mürekkebi & Usta Mührü', 'Part 3/3 · Walnut Ink & The Master\'s Seal'],
      desc: [
        'Tuzlu su defterin sayfalarını soldurmuş! Ayşe Teyze orman özleriyle yazıları kurtarabilir. Çantandan 1 orman meyvesi/mantar/ürün ver (veya ₺35 bitkisel karışım al) ve üç dostu birleştirip kalıcı "🏅 Usta Mührü"nü kazan!',
        'Saltwater blurred the ancient pages! Auntie Ayşe can restore the ink using woodland extracts. Provide 1 forest berry/mushroom/crop from your bag (or $35 herbal mix) to unlock the permanent "🏅 Master\'s Seal"!'
      ],
      reqItems: ['mushroom', 'berry', 'sunflower', 'strawberry', 'tomato'],
      altCost: 35,
      btnItem: ['🌿 Çantadan Orman Bitkisi Ver & Mührü Aç!', '🌿 Give Forest Herb from Bag & Unlock Seal!'],
      btnCoin: ['🧪 Bitkisel Öz Karışımı Al (-₺35) & Mührü Aç!', '🧪 Buy Herbal Extract (-$35) & Unlock Seal!'],
      rewardMoney: 220,
      rewardXp: 90,
      vicdan: 3,
      nextHint: ['🏅 Usta Mührü Aktif: +%20 Kazanç, +%25 Altın Bar Bölgesi, -%15 Kira!', '🏅 Master\'s Seal Active: +20% Earnings, +25% Gold Bar Zone, -15% Rent!']
    }
  ];

  // Product roadmap: shared targets for the Career & Milestone evaluator.
  YD.MILESTONE_DEFS = [
    { id: 'first_steps', title: 'İlk Adımlar', field: 'day', target: 3 },
    { id: 'emergency_fund', title: 'Güvenli Birikim', field: 'cash', target: 500 },
    { id: 'energy_keeper', title: 'Enerji Ustası', field: 'energy', target: 80 },
    { id: 'career_builder', title: 'İş Dünyasında İlerleme', field: 'completedJobs', target: 10 },
    { id: 'level_up', title: 'Seviye Atlayan', field: 'level', target: 5 }
  ];
})(window.YasamDunya);
