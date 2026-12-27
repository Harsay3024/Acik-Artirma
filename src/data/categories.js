// Kategoriler ve ürünler. Her satır: emoji, ad, gizli yedek puan (0-100).
// Gizli puan oyunda gösterilmez; hakem cevap vermezse sonucu belirler.

export const MIXED = 'karisik'

const LISTS = {
  futbolcular: [
    ['🐐', 'Lionel Messi', 98],
    ['👑', 'Cristiano Ronaldo', 96],
    ['⚡', 'Kylian Mbappé', 93],
    ['🤖', 'Erling Haaland', 92],
    ['🎩', 'Zinedine Zidane', 96],
    ['🪄', 'Ronaldinho', 95],
    ['🕺', 'Neymar', 88],
    ['🎯', 'Kevin De Bruyne', 90],
    ['🎼', 'Luka Modrić', 91],
    ['🏹', 'Robert Lewandowski', 90],
    ['🚀', 'Mohamed Salah', 91],
    ['🌟', 'Lamine Yamal', 92],
    ['💎', 'Jude Bellingham', 90],
    ['🔥', 'Vinícius Júnior', 90],
    ['🧱', 'Virgil van Dijk', 89],
    ['🧤', 'Manuel Neuer', 88],
    ['🎨', 'Arda Güler', 84],
    ['📐', 'Hakan Çalhanoğlu', 85],
    ['🌠', 'Kenan Yıldız', 83],
    ['🗝️', 'Mauro Icardi', 79],
    ['🎭', 'Mario Balotelli', 66],
    ['📣', 'Burak Yılmaz', 72],
    ['🛡️', 'Harry Maguire', 64],
    ['🍀', 'Nicklas Bendtner', 48],
    ['🪑', 'Jesse Lingard', 58],
  ],
  teknoloji: [
    ['📱', 'Katlanabilir telefon', 86],
    ['💻', 'Oyuncu dizüstü bilgisayarı', 92],
    ['🎮', 'Oyun konsolu', 90],
    ['🥽', 'Sanal gerçeklik gözlüğü', 80],
    ['🎧', 'Gürültü engelleyen kulaklık', 84],
    ['⌚', 'Akıllı saat', 76],
    ['📷', 'Aynasız fotoğraf makinesi', 85],
    ['🚁', 'Kameralı drone', 82],
    ['🖥️', '4K monitör', 81],
    ['📺', '75 inç televizyon', 88],
    ['🤖', 'Robot süpürge', 78],
    ['🖨️', '3D yazıcı', 74],
    ['🛴', 'Elektrikli scooter', 73],
    ['🔋', '20.000 mAh taşınabilir şarj', 60],
    ['🔊', 'Bluetooth hoparlör', 66],
    ['⌨️', 'Mekanik klavye', 64],
    ['🖱️', 'Kablosuz fare', 50],
    ['📡', 'Çift bantlı modem', 52],
    ['🔭', 'Dijital teleskop', 70],
    ['📽️', 'Mini projeksiyon', 72],
    ['💾', 'Disket kutusu', 12],
    ['📟', 'Çağrı cihazı', 14],
    ['📠', 'Faks makinesi', 10],
    ['☎️', 'Çevirmeli telefon', 24],
    ['📼', 'VHS oynatıcı', 20],
  ],
  arabalar: [
    ['🏎️', 'Ferrari F40', 98],
    ['🐂', 'Lamborghini Aventador', 96],
    ['🏁', 'Porsche 911', 95],
    ['🚀', 'Bugatti Chiron', 97],
    ['🔋', 'Tesla Model S', 84],
    ['🏔️', 'Mercedes G Serisi', 92],
    ['🛣️', 'BMW M3', 90],
    ['🌪️', 'Nissan GT-R', 91],
    ['🐎', 'Ford Mustang', 87],
    ['🎬', 'Aston Martin DB5', 94],
    ['🌃', 'Toyota Supra', 88],
    ['❄️', 'Audi RS6', 90],
    ['🎩', 'Rolls-Royce Phantom', 95],
    ['🥾', 'Land Rover Defender', 85],
    ['⚡', 'Togg T10X', 76],
    ['🐞', 'Volkswagen Beetle', 70],
    ['☕', 'Mini Cooper', 72],
    ['🏕️', 'Volkswagen Transporter', 71],
    ['🚙', 'Volkswagen Golf', 69],
    ['🚕', 'Fiat Egea', 52],
    ['👨‍👩‍👧', 'Renault Clio', 55],
    ['🌅', 'Tofaş Şahin', 50],
    ['🧿', 'Anadol A1', 58],
    ['🚜', 'Renault 12 Toros', 45],
    ['🧊', 'Fiat Multipla', 25],
  ],
  'ev-esyasi': [
    ['🛋️', 'Köşe koltuk takımı', 88],
    ['🛏️', 'Çift kişilik yatak', 92],
    ['🧊', 'Gardırop tipi buzdolabı', 90],
    ['🧺', 'Çamaşır makinesi', 91],
    ['🍽️', 'Bulaşık makinesi', 87],
    ['🍳', 'Ankastre fırın', 82],
    ['☕', 'Tam otomatik kahve makinesi', 80],
    ['❄️', 'Klima', 86],
    ['🔥', 'Şömine', 78],
    ['🛁', 'Jakuzi', 84],
    ['🪑', 'Masaj koltuğu', 79],
    ['🍟', 'Yağsız fritöz', 70],
    ['🫖', 'Çift demlikli çaycı', 75],
    ['🌬️', 'Dikey süpürge', 72],
    ['📚', 'Duvar boyu kitaplık', 68],
    ['🕰️', 'Sarkaçlı duvar saati', 50],
    ['🪞', 'Boy aynası', 56],
    ['💡', 'Lambader', 48],
    ['🍞', 'Ekmek kızartma makinesi', 46],
    ['🪴', 'Dev salon bitkisi', 52],
    ['🖼️', 'Ağlayan çocuk tablosu', 18],
    ['🧽', 'Bulaşık süngeri', 15],
    ['🪣', 'Kova ve paspas', 28],
    ['🕯️', 'Kokulu mum', 34],
    ['🛍️', 'Poşet dolu poşet', 22],
  ],
  giyim: [
    ['🧥', 'Deri ceket', 88],
    ['👟', 'Sınırlı üretim spor ayakkabı', 90],
    ['🤵', 'Dikim smokin', 86],
    ['👗', 'Tasarım gece elbisesi', 89],
    ['👜', 'Marka el çantası', 91],
    ['🥾', 'Su geçirmez bot', 76],
    ['👖', 'Klasik kot pantolon', 78],
    ['🧣', 'Kaşmir atkı', 72],
    ['🕶️', 'Damla güneş gözlüğü', 74],
    ['👔', 'Beyaz gömlek', 73],
    ['👕', 'Düz siyah tişört', 70],
    ['🎽', 'Nostaljik futbol forması', 80],
    ['👢', 'Kovboy çizmesi', 62],
    ['🧢', 'Beyzbol şapkası', 55],
    ['🎩', 'Silindir şapka', 44],
    ['🧤', 'Deri eldiven', 54],
    ['🩳', 'Çiçekli deniz şortu', 48],
    ['👘', 'İpek kimono', 68],
    ['🥼', 'Uzun kaşe palto', 84],
    ['🎒', 'Sırt çantası', 64],
    ['🧦', 'Tek kalmış çorap', 8],
    ['🩴', 'Banyo terliği', 25],
    ['👞', 'Sivri burun kundura', 40],
    ['🎀', 'Papyon', 36],
    ['🦺', 'Fosforlu yelek', 20],
  ],
}

export const CATEGORIES = [
  { id: 'futbolcular', name: 'Futbolcular', emoji: '⚽' },
  { id: 'teknoloji', name: 'Teknoloji', emoji: '🎮' },
  { id: 'arabalar', name: 'Arabalar', emoji: '🏎️' },
  { id: 'ev-esyasi', name: 'Ev Eşyası', emoji: '🛋️' },
  { id: 'giyim', name: 'Giyim', emoji: '👟' },
  { id: MIXED, name: 'Karışık', emoji: '🎁' },
]

const ITEMS = new Map(
  Object.entries(LISTS).flatMap(([categoryId, rows]) =>
    rows.map(([emoji, name, score]) => {
      const id = `${categoryId}:${name}`
      return [id, { id, categoryId, emoji, name, score }]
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
