// Açık artırmanın kuralları. Ekranlardan bağımsızdır; her fonksiyon yeni bir durum döner.
//
// Teklifler sesli verilir. Telefonu tutan kişi fiyatı ayarlar, ürünü kazanana satar.
// Oyuncular sıra numarasıyla (0, 1, 2...) anılır.

export const START_MONEY = 20
export const SLOTS = 5
export const MIN_PLAYERS = 2
export const MAX_PLAYERS = 4
const START_PRICE = 1

export function createAuction({ playerCount, items }) {
  if (playerCount < MIN_PLAYERS || playerCount > MAX_PLAYERS) {
    throw new Error(`Oyuncu sayısı ${MIN_PLAYERS}-${MAX_PLAYERS} olmalı`)
  }
  if (items.length !== playerCount * SLOTS) {
    throw new Error(`${playerCount * SLOTS} ürün gerekli`)
  }
  const players = Array.from({ length: playerCount }, () => ({ money: START_MONEY, items: [] }))
  return { phase: 'bidding', items, players, index: 0, price: START_PRICE, sale: null, history: [] }
}

/** Oyuncunun verebileceği en yüksek fiyat: kalan diğer boş yerlerin her biri için 1 TL ayrılır. */
export function maxBid(player) {
  const emptySlots = SLOTS - player.items.length
  return emptySlots === 0 ? 0 : player.money - (emptySlots - 1)
}

/** Bu ürünün çıkabileceği en yüksek fiyat. Alabilecek tek kişi kaldıysa 1 TL'dir. */
export function maxPrice(auction) {
  const limits = auction.players.map(maxBid).filter((limit) => limit > 0)
  return limits.length === 1 ? START_PRICE : Math.max(...limits)
}

export function canBuy(auction, seat) {
  return auction.phase === 'bidding' && maxBid(auction.players[seat]) >= auction.price
}

/** Fiyatı `delta` kadar değiştirir; 1 TL ile en yüksek fiyat arasında tutar. */
export function changePrice(auction, delta) {
  if (auction.phase !== 'bidding') throw new Error('Satılan ürünün fiyatı değişmez')
  const price = Math.min(maxPrice(auction), Math.max(START_PRICE, auction.price + delta))
  return { ...auction, price }
}

export function sellTo(auction, seat) {
  if (!canBuy(auction, seat)) throw new Error('Bu oyuncu ürünü alamaz')
  const { price } = auction
  const item = { id: auction.items[auction.index], price }
  return {
    ...auction,
    phase: 'sold',
    sale: { winner: seat, price },
    players: replaceAt(auction.players, seat, (p) => ({ money: p.money - price, items: [...p.items, item] })),
    history: remember(auction),
  }
}

/** Oyuncu, aldığı bir ürünü başka bir oyuncuya satabilir mi? Alıcıda boş yer ve para olmalı. */
export function canTrade(auction, { from, itemId, to, price }) {
  return (
    from !== to &&
    price >= START_PRICE &&
    price <= maxBid(auction.players[to]) &&
    ownerOf(auction, itemId) === from
  )
}

/** Karşıya satış: ürün alıcıya, para satana geçer. Masadaki ürün etkilenmez. */
export function trade(auction, offer) {
  if (!canTrade(auction, offer)) throw new Error('Bu satış yapılamaz')
  const { from, itemId, to, price } = offer
  const players = auction.players.map((p, seat) => {
    if (seat === from) return { money: p.money + price, items: p.items.filter((i) => i.id !== itemId) }
    if (seat === to) return { money: p.money - price, items: [...p.items, { id: itemId, price }] }
    return p
  })
  const next = { ...auction, players, history: remember(auction) }
  return next.phase === 'bidding' ? changePrice(next, 0) : next
}

/** Ürünü elinde tutan oyuncunun sırası, kimsede değilse -1. */
export function ownerOf(auction, itemId) {
  return auction.players.findIndex((p) => p.items.some((item) => item.id === itemId))
}

/** Son satışı geri alır ve o anki ürüne döner. Art arda çağrılınca satışlar sondan başa silinir. */
export function undoLast(auction) {
  if (auction.history.length === 0) throw new Error('Geri alınacak satış yok')
  return { ...auction, ...auction.history.at(-1), history: auction.history.slice(0, -1) }
}

export function nextItem(auction) {
  if (auction.phase !== 'sold') throw new Error('Ürün henüz satılmadı')
  if (auction.index + 1 === auction.items.length) return { ...auction, phase: 'done' }
  return { ...auction, phase: 'bidding', index: auction.index + 1, price: START_PRICE, sale: null }
}

function remember({ phase, players, index, price, sale, history }) {
  return [...history, { phase, players, index, price, sale }]
}

function replaceAt(list, index, change) {
  return list.map((value, i) => (i === index ? change(value) : value))
}
