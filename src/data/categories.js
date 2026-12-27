// Kategoriler ve ürünler. Her satır: ad, gizli yedek puan (0-100).
// Gizli puan oyunda gösterilmez; hakem cevap vermezse sonucu belirler.
// Aralık 2026'da güncellendi: futbolcular Transfermarkt piyasa değerlerine, arabaların bir bölümü
// ODMD'nin Ocak-Kasım 2026 satışlarına, teknoloji 2026'nın yeni ürünlerine göre.

export const MIXED = 'karisik'

const LISTS = {
  futbolcular: [
    ['Lamine Yamal', 98],
    ['Erling Haaland', 96],
    ['Kylian Mbappé', 95],
    ['Jude Bellingham', 94],
    ['Michael Olise', 94],
    ['Pedri', 91],
    ['Vitinha', 89],
    ['João Neves', 88],
    ['Khvicha Kvaratskhelia', 88],
    ['Arda Güler', 87],
    ['Désiré Doué', 86],
    ['Declan Rice', 86],
    ['Vinícius Júnior', 86],
    ['Bukayo Saka', 85],
    ['Cole Palmer', 84],
    ['Julián Álvarez', 84],
    ['Lionel Messi', 90],
    ['Cristiano Ronaldo', 88],
    ['Victor Osimhen', 80],
    ['Rafael Leão', 74],
    ['Dušan Vlahović', 71],
    ['Barış Alper Yılmaz', 70],
    ['Orkun Kökçü', 69],
    ['Gabriel Sara', 66],
    ['Matteo Guendouzi', 64],
  ],
  teknoloji: [
    ['iPhone 18 Pro', 94],
    ['iPhone Duo', 92],
    ['Galaxy S26 Ultra', 91],
    ['Galaxy Z Fold 8', 89],
    ['Galaxy Z Flip 8', 82],
    ['MacBook Neo', 80],
    ['M5 MacBook Air', 88],
    ['PlayStation 5', 87],
    ['Nintendo Switch 2', 86],
    ['Steam Machine', 85],
    ['ROG Xbox Ally X20', 83],
    ['Steam Frame', 81],
    ['Ray-Ban Meta', 74],
    ['AirPods 5', 76],
    ['AirPods Max 2', 79],
    ['Sony WF-1000XM6', 77],
    ['Apple Watch Ultra 4', 82],
    ['Oura Ring 5', 68],
    ['Kindle Colorsoft', 64],
    ['Insta360 X6', 70],
    ['Sony Bravia 9 II', 90],
    ['LG C6 OLED televizyon', 88],
    ['Eufy Omni E35 robot süpürge', 72],
    ['Çağrı cihazı', 14],
    ['Faks makinesi', 10],
  ],
  arabalar: [
    ['Ferrari F40', 98],
    ['Bugatti Chiron', 97],
    ['Lamborghini Aventador', 96],
    ['Porsche 911', 95],
    ['Rolls-Royce Phantom', 95],
    ['Mercedes G Serisi', 92],
    ['Nissan GT-R', 91],
    ['BMW M3', 90],
    ['Toyota Supra', 88],
    ['Ford Mustang', 87],
    ['Togg T10X', 76],
    ['Togg T10F', 75],
    ['Kia Sportage', 71],
    ['Hyundai Tucson', 71],
    ['Nissan Qashqai', 70],
    ['Toyota Corolla', 69],
    ['Volkswagen Taigo', 67],
    ['Renault Duster', 66],
    ['Renault Megane Sedan', 63],
    ['Hyundai i20', 59],
    ['Renault Clio', 58],
    ['Fiat Egea', 52],
    ['Tofaş Şahin', 50],
    ['Renault 12 Toros', 45],
    ['Fiat Multipla', 25],
  ],
  'ev-esyasi': [
    ['Köşe koltuk takımı', 88],
    ['Çift kişilik yatak', 92],
    ['Gardırop tipi buzdolabı', 90],
    ['Çamaşır makinesi', 91],
    ['Bulaşık makinesi', 87],
    ['Ankastre fırın', 82],
    ['Tam otomatik kahve makinesi', 80],
    ['Klima', 86],
    ['Şömine', 78],
    ['Jakuzi', 84],
    ['Masaj koltuğu', 79],
    ['Yağsız fritöz', 70],
    ['Çift demlikli çaycı', 75],
    ['Dikey süpürge', 72],
    ['Duvar boyu kitaplık', 68],
    ['Sarkaçlı duvar saati', 50],
    ['Boy aynası', 56],
    ['Lambader', 48],
    ['Ekmek kızartma makinesi', 46],
    ['Dev salon bitkisi', 52],
    ['Ağlayan çocuk tablosu', 18],
    ['Bulaşık süngeri', 15],
    ['Kova ve paspas', 28],
    ['Kokulu mum', 34],
    ['Poşet dolu poşet', 22],
  ],
  giyim: [
    ['Deri ceket', 88],
    ['Sınırlı üretim spor ayakkabı', 90],
    ['Dikim smokin', 86],
    ['Tasarım gece elbisesi', 89],
    ['Marka el çantası', 91],
    ['Su geçirmez bot', 76],
    ['Klasik kot pantolon', 78],
    ['Kaşmir atkı', 72],
    ['Damla güneş gözlüğü', 74],
    ['Beyaz gömlek', 73],
    ['Düz siyah tişört', 70],
    ['Nostaljik futbol forması', 80],
    ['Kovboy çizmesi', 62],
    ['Beyzbol şapkası', 55],
    ['Silindir şapka', 44],
    ['Deri eldiven', 54],
    ['Çiçekli deniz şortu', 48],
    ['İpek kimono', 68],
    ['Uzun kaşe palto', 84],
    ['Sırt çantası', 64],
    ['Tek kalmış çorap', 8],
    ['Banyo terliği', 25],
    ['Sivri burun kundura', 40],
    ['Papyon', 36],
    ['Fosforlu yelek', 20],
  ],
}

export const CATEGORIES = [
  { id: 'futbolcular', name: 'Futbolcular' },
  { id: 'teknoloji', name: 'Teknoloji' },
  { id: 'arabalar', name: 'Arabalar' },
  { id: 'ev-esyasi', name: 'Ev Eşyası' },
  { id: 'giyim', name: 'Giyim' },
  { id: MIXED, name: 'Karışık' },
]

const ITEMS = new Map(
  Object.entries(LISTS).flatMap(([categoryId, rows]) =>
    rows.map(([name, score]) => {
      const id = `${categoryId}:${name}`
      return [id, { id, categoryId, name, score }]
    }),
  ),
)

export function isCategory(id) {
  return CATEGORIES.some((c) => c.id === id)
}

export function findItem(id) {
  return ITEMS.get(id)
}

export function itemIdsOf(categoryId) {
  return [...ITEMS.values()]
    .filter((item) => categoryId === MIXED || item.categoryId === categoryId)
    .map((item) => item.id)
}

/** Kategoriden `count` farklı ürünü rastgele sırayla seçer. */
export function drawItems(categoryId, count, random = Math.random) {
  const pool = itemIdsOf(categoryId)
  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(random() * (pool.length - i))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, count)
}
