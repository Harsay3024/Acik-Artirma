// Açık artırmanın kuralları. Ekranlardan bağımsızdır; her fonksiyon yeni bir durum döner.
//
// Oyuncular sıra numarasıyla (0, 1, 2...) anılır. status her üründe oyuncunun yerini söyler:
//   in: yarışta, out: çekildi, broke: parası yetmedi, full: 5 ürünü tamam

export const START_MONEY = 20
export const SLOTS = 5
export const MIN_PLAYERS = 2
export const MAX_PLAYERS = 4

export function createAuction({ playerCount, items, firstSeat = 0 }) {
  if (playerCount < MIN_PLAYERS || playerCount > MAX_PLAYERS) {
    throw new Error(`Oyuncu sayısı ${MIN_PLAYERS}-${MAX_PLAYERS} olmalı`)
  }
  if (items.length !== playerCount * SLOTS) {
    throw new Error(`${playerCount * SLOTS} ürün gerekli`)
  }
  const players = Array.from({ length: playerCount }, () => ({ money: START_MONEY, items: [] }))
  return openItem({ items, players }, 0, firstSeat)
}

/** Oyuncunun verebileceği en yüksek teklif: kalan diğer boş yerlerin her biri için 1 TL ayrılır. */
export function maxBid(player) {
  return player.money - (SLOTS - player.items.length - 1)
}

/** Sıradaki oyuncunun verebileceği en düşük teklif. */
export function minBid(auction) {
  return auction.price + 1
}

export function bid(auction, amount) {
  requireBidding(auction)
  const max = maxBid(auction.players[auction.turn])
  if (!Number.isInteger(amount) || amount < minBid(auction) || amount > max) {
    throw new Error(`Teklif ${minBid(auction)}-${max} TL arasında olmalı`)
  }
  return passTurn({ ...auction, price: amount, leader: auction.turn })
}

export function withdraw(auction) {
  requireBidding(auction)
  return passTurn({ ...auction, status: replaceAt(auction.status, auction.turn, 'out') })
}

export function nextItem(auction) {
  if (auction.phase !== 'sold') throw new Error('Ürün henüz satılmadı')
  if (auction.index + 1 === auction.items.length) return { ...auction, phase: 'done' }
  return openItem(auction, auction.index + 1, auction.starter + 1)
}

function openItem({ items, players }, index, wantedSeat) {
  const status = players.map((p) => (p.items.length < SLOTS ? 'in' : 'full'))
  const starter = nextInRace(status, wantedSeat)
  return settle({
    phase: 'bidding', items, players, index, starter, turn: starter, status,
    price: 0, leader: null, sale: null,
  })
}

/** Sırayı fiyata gücü yeten bir sonraki oyuncuya verir; gücü yetmeyenler otomatik çekilir. */
function passTurn(auction) {
  let status = auction.status
  let turn = nextInRace(status, auction.turn + 1)
  while (countInRace(status) > 1 && maxBid(auction.players[turn]) < minBid(auction)) {
    status = replaceAt(status, turn, 'broke')
    turn = nextInRace(status, turn + 1)
  }
  return settle({ ...auction, status, turn })
}

/** Tek kişi kaldıysa ürünü ona satar. Hiç teklif verilmediyse fiyat 1 TL'dir. */
function settle(auction) {
  if (countInRace(auction.status) > 1) return auction
  const winner = auction.status.indexOf('in')
  const price = auction.price || 1
  const item = auction.items[auction.index]
  const buyer = auction.players[winner]
  return {
    ...auction,
    phase: 'sold',
    turn: winner,
    sale: { item, winner, price },
    players: replaceAt(auction.players, winner, {
      money: buyer.money - price,
      items: [...buyer.items, { id: item, price }],
    }),
  }
}

function replaceAt(list, index, value) {
  return list.map((old, i) => (i === index ? value : old))
}

function countInRace(status) {
  return status.filter((s) => s === 'in').length
}

function nextInRace(status, from) {
  let seat = from % status.length
  while (status[seat] !== 'in') seat = (seat + 1) % status.length
  return seat
}

function requireBidding(auction) {
  if (auction.phase !== 'bidding') throw new Error('Şu an teklif verilemez')
}
