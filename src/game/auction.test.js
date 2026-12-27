import { describe, expect, test } from 'vitest'
import { canBuy, changePrice, createAuction, maxPrice, nextItem, sellTo, undoSale } from './auction.js'

const start = (playerCount) =>
  createAuction({ playerCount, items: Array.from({ length: playerCount * 5 }, (_, i) => `u${i + 1}`) })
const sellNext = (auction, seat, price = 1) => nextItem(sellTo(changePrice(auction, price - 1), seat))

describe('başlangıç', () => {
  test('herkes 20 TL ve boş listeyle, ilk ürün 1 TL’den başlar', () => {
    const a = start(3)
    expect(a.players).toEqual(Array(3).fill({ money: 20, items: [] }))
    expect(a).toMatchObject({ phase: 'bidding', index: 0, price: 1, sale: null })
  })

  test('ürün sayısı oyuncu sayısı x 5 değilse hata verir', () => {
    expect(() => createAuction({ playerCount: 2, items: ['u1'] })).toThrow()
  })

  test.each([1, 5])('%i oyuncu kabul edilmez', (n) => {
    expect(() => start(n)).toThrow()
  })
})

describe('fiyat', () => {
  test('artar ve azalır', () => {
    const a = changePrice(changePrice(start(2), 5), -2)
    expect(a.price).toBe(4)
  })

  test('1 TL’nin altına inmez', () => {
    expect(changePrice(start(2), -1).price).toBe(1)
  })

  test('kimsenin veremeyeceği fiyata çıkmaz', () => {
    expect(changePrice(start(2), 40).price).toBe(16)
  })

  test('satıştan sonra değişmez', () => {
    expect(() => changePrice(sellTo(start(2), 0), 1)).toThrow()
  })
})

describe('satış', () => {
  test('ürün seçilen oyuncuya ekrandaki fiyattan gider', () => {
    const a = sellTo(changePrice(start(2), 6), 1)
    expect(a.phase).toBe('sold')
    expect(a.sale).toEqual({ winner: 1, price: 7 })
    expect(a.players[1]).toEqual({ money: 13, items: [{ id: 'u1', price: 7 }] })
    expect(a.players[0]).toEqual({ money: 20, items: [] })
  })

  test('aynı ürün iki kez satılamaz', () => {
    expect(() => sellTo(sellTo(start(2), 0), 1)).toThrow()
  })

  test('geri alınca para ve ürün döner, fiyat kalır', () => {
    const before = changePrice(start(2), 6)
    expect(undoSale(sellTo(before, 1))).toEqual(before)
  })

  test('satılmamış ürün geri alınamaz', () => {
    expect(() => undoSale(start(2))).toThrow()
  })

  test('kalan her boş yer için 1 TL ayrılır', () => {
    let a = sellNext(start(2), 0, 16)
    expect(a.players[0].money).toBe(4)
    expect(canBuy(a, 0)).toBe(true)
    a = changePrice(a, 1)
    expect(canBuy(a, 0)).toBe(false)
    expect(canBuy(a, 1)).toBe(true)
    expect(() => sellTo(a, 0)).toThrow()
  })

  test('5 ürünü tamamlayan alamaz, tek kalan oyuncu ürünleri 1 TL’ye alır', () => {
    let a = start(2)
    for (let i = 0; i < 5; i++) a = sellNext(a, 0)
    expect(canBuy(a, 0)).toBe(false)
    expect(maxPrice(a)).toBe(1)
    expect(changePrice(a, 1).price).toBe(1)
  })
})

describe('sonraki ürün', () => {
  test('fiyat yeniden 1 TL olur', () => {
    expect(sellNext(start(2), 0, 9)).toMatchObject({ phase: 'bidding', index: 1, price: 1, sale: null })
  })

  test('satılmadan geçilemez', () => {
    expect(() => nextItem(start(2))).toThrow()
  })

  test('son üründen sonra oyun biter', () => {
    let a = start(2)
    for (let i = 0; i < 10; i++) a = sellNext(a, i % 2)
    expect(a.phase).toBe('done')
  })
})

test('rastgele oynanan oyunlar hep kurallara uygun biter', () => {
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let game = 0; game < 600; game++) {
    const n = 2 + (game % 3)
    let a = start(n)
    while (a.phase !== 'done') {
      a = changePrice(a, Math.floor(random() ** 3 * 20))
      const buyers = a.players.map((_, seat) => seat).filter((seat) => canBuy(a, seat))
      expect(buyers.length).toBeGreaterThan(0)
      a = nextItem(sellTo(a, buyers[Math.floor(random() * buyers.length)]))
    }
    for (const p of a.players) {
      expect(p.items).toHaveLength(5)
      expect(p.money).toBeGreaterThanOrEqual(0)
      expect(p.money + p.items.reduce((sum, i) => sum + i.price, 0)).toBe(20)
    }
  }
})
