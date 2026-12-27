import { expect, test } from 'vitest'
import { CATEGORIES, MIXED, drawItems, findItem, itemIdsOf } from './categories.js'

test('beş kategori ve Karışık vardır', () => {
  expect(CATEGORIES.map((c) => c.name)).toEqual([
    'Futbolcular', 'Teknoloji', 'Arabalar', 'Ev Eşyası', 'Giyim', 'Karışık',
  ])
})

test('ilk beşinin her birinde 25 ürün, Karışık’ta hepsi olur', () => {
  for (const c of CATEGORIES) expect(itemIdsOf(c.id)).toHaveLength(c.id === MIXED ? 125 : 25)
})

test('ürünlerin adı ve kimliği tekrar etmez, emojisi ve gizli puanı vardır', () => {
  const items = itemIdsOf(MIXED).map(findItem)
  expect(new Set(items.map((i) => i.id)).size).toBe(125)
  expect(new Set(items.map((i) => i.name)).size).toBe(125)
  for (const i of items) {
    expect(i.emoji).toMatch(/\p{Extended_Pictographic}/u)
    expect(i.score).toBeGreaterThanOrEqual(0)
    expect(i.score).toBeLessThanOrEqual(100)
  }
})

test('istenen sayıda farklı ürünü o kategoriden seçer', () => {
  const drawn = drawItems('arabalar', 20)
  expect(new Set(drawn).size).toBe(20)
  for (const id of drawn) expect(itemIdsOf('arabalar')).toContain(id)
})

test('seçim rastgeledir', () => {
  expect(drawItems('giyim', 10, () => 0)).not.toEqual(drawItems('giyim', 10, () => 0.99))
})

test('bilinmeyen ürün undefined döner', () => {
  expect(findItem('yok')).toBeUndefined()
  expect(findItem('constructor')).toBeUndefined()
})
