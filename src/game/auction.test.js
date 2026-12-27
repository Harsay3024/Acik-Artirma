import { describe, expect, test } from 'vitest'
import { bid, createAuction, maxBid, minBid, nextItem, withdraw } from './auction.js'

const ids = (count) => Array.from({ length: count }, (_, i) => `u${i + 1}`)
const start = (playerCount, firstSeat = 0) =>
  createAuction({ playerCount, items: ids(playerCount * 5), firstSeat })

/** Sıradaki ürünü `seat` oyuncusuna `price` TL'ye satar. */
function sellTo(auction, seat, price) {
  let a = auction
  while (a.phase === 'bidding') {
    if (a.turn === seat && a.leader !== seat && a.price < price) a = bid(a, price)
    else a = withdraw(a)
  }
  expect(a.sale).toMatchObject({ winner: seat, price })
  return a
}

describe('başlangıç', () => {
  test('herkes 20 TL ve boş listeyle başlar', () => {
    const a = start(3)
    expect(a.players).toEqual([
      { money: 20, items: [] },
      { money: 20, items: [] },
      { money: 20, items: [] },
    ])
    expect(a).toMatchObject({ phase: 'bidding', index: 0, turn: 0, price: 0, leader: null })
  })

  test('ürün sayısı oyuncu sayısı x 5 değilse hata verir', () => {
    expect(() => createAuction({ playerCount: 2, items: ids(9) })).toThrow()
  })

  test.each([1, 5])('%i oyuncu kabul edilmez', (n) => {
    expect(() => start(n)).toThrow()
  })
})

describe('teklif', () => {
  test('ilk teklif en az 1 TL, en fazla 16 TL', () => {
    const a = start(2)
    expect(minBid(a)).toBe(1)
    expect(maxBid(a.players[0])).toBe(16)
    expect(() => bid(a, 0)).toThrow()
    expect(() => bid(a, 17)).toThrow()
    expect(() => bid(a, 1.5)).toThrow()
  })

  test('yeni teklif en az 1 TL fazla olur ve sıra ilerler', () => {
    const a = bid(start(3), 4)
    expect(a).toMatchObject({ price: 4, leader: 0, turn: 1 })
    expect(minBid(a)).toBe(5)
    expect(() => bid(a, 4)).toThrow()
  })

  test('önceki durumu değiştirmez', () => {
    const a = start(2)
    bid(a, 3)
    expect(a.price).toBe(0)
  })
})

describe('çekilme ve satış', () => {
  test('çekilen o ürüne geri dönemez', () => {
    let a = bid(start(3), 1)
    a = withdraw(a)
    a = bid(a, 2)
    expect(a.turn).toBe(0)
    a = bid(a, 3)
    expect(a.turn).toBe(2)
    expect(a.status[1]).toBe('out')
  })

  test('tek kişi kalınca son fiyattan alır', () => {
    const a = withdraw(bid(bid(start(2), 3), 7))
    expect(a.phase).toBe('sold')
    expect(a.sale).toEqual({ item: 'u1', winner: 1, price: 7 })
    expect(a.players[1]).toEqual({ money: 13, items: [{ id: 'u1', price: 7 }] })
    expect(a.players[0].money).toBe(20)
  })

  test('hiç teklif yoksa son kalan 1 TL öder', () => {
    const a = withdraw(withdraw(start(3)))
    expect(a.sale).toEqual({ item: 'u1', winner: 2, price: 1 })
  })

  test('sıradaki fiyata parası yetmeyen otomatik çekilir', () => {
    const a = bid(start(2), 16)
    expect(a.status[1]).toBe('broke')
    expect(a.sale).toMatchObject({ winner: 0, price: 16 })
  })

  test('satış ekranındayken teklif ve çekilme olmaz', () => {
    const a = withdraw(start(2))
    expect(() => bid(a, 5)).toThrow()
    expect(() => withdraw(a)).toThrow()
  })
})

describe('sonraki ürün', () => {
  test('ilk teklif sırası bir sonraki oyuncuya geçer', () => {
    let a = start(3)
    const starters = []
    for (let i = 0; i < 4; i++) {
      starters.push(a.turn)
      a = nextItem(withdraw(withdraw(a)))
    }
    expect(starters).toEqual([0, 1, 2, 0])
  })

  test('ilk oyuncu firstSeat ile seçilebilir', () => {
    expect(start(3, 2).turn).toBe(2)
  })

  test('kalan her boş yer için 1 TL ayrılır', () => {
    const a = nextItem(sellTo(start(2), 0, 16))
    expect(a.players[0].money).toBe(4)
    expect(maxBid(a.players[0])).toBe(1)
  })

  test('5 ürünü tamamlayan teklif vermez, tek kalan ürünleri 1 TL’ye alır', () => {
    let a = start(2)
    for (let i = 0; i < 5; i++) a = nextItem(sellTo(a, 0, 1))
    for (let i = 5; i < 10; i++) {
      expect(a.phase).toBe('sold')
      expect(a.status[0]).toBe('full')
      expect(a.sale).toEqual({ item: `u${i + 1}`, winner: 1, price: 1 })
      a = nextItem(a)
    }
    expect(a.phase).toBe('done')
    expect(a.players[1].money).toBe(15)
  })

  test('listesi dolan oyuncu başlama sırasında atlanır', () => {
    let a = start(3)
    for (let i = 0; i < 5; i++) a = nextItem(sellTo(a, 2, 1))
    // 5. ürünü 1 açtı; sıra 2'de ama listesi dolu, 0 başlar.
    expect(a.turn).toBe(0)
    expect(a.status).toEqual(['in', 'in', 'full'])
  })
})

test('rastgele oynanan oyunlar hep kurallara uygun biter', () => {
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let game = 0; game < 600; game++) {
    const n = 2 + (game % 3)
    let a = start(n, game % n)
    let steps = 0
    while (a.phase !== 'done') {
      expect(++steps).toBeLessThan(2000)
      if (a.phase === 'sold') {
        a = nextItem(a)
        continue
      }
      expect(a.turn).not.toBe(a.leader)
      const min = minBid(a)
      const max = maxBid(a.players[a.turn])
      expect(max).toBeGreaterThanOrEqual(min)
      a = random() < 0.4 ? withdraw(a) : bid(a, min + Math.floor(random() ** 3 * (max - min + 1)))
    }
    for (const p of a.players) {
      expect(p.items).toHaveLength(5)
      expect(p.money).toBeGreaterThanOrEqual(0)
      expect(p.money + p.items.reduce((sum, i) => sum + i.price, 0)).toBe(20)
    }
    expect(new Set(a.players.flatMap((p) => p.items.map((i) => i.id))).size).toBe(n * 5)
  }
})
