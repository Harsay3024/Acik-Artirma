import { expect, test } from 'vitest'
import { compareAll, pointsFrom, standings } from './scoring.js'

test.each([[2, 1], [3, 3], [4, 6]])('%i kişide %i karşılaşma olur', (n, count) => {
  expect(compareAll(Array(n).fill(50))).toHaveLength(count)
})

test('fark 3 ise berabere, 4 ise galibiyet', () => {
  expect(compareAll([70, 73])).toEqual([{ a: 0, b: 1, winner: null }])
  expect(compareAll([70, 74])).toEqual([{ a: 0, b: 1, winner: 1 }])
  expect(compareAll([74, 70])).toEqual([{ a: 0, b: 1, winner: 0 }])
})

test('galibiyet 3, beraberlik 1, mağlubiyet 0 puan', () => {
  // 0-1 berabere, 0 ve 1, 2'yi yener
  expect(pointsFrom(compareAll([80, 78, 40]), 3)).toEqual([4, 4, 0])
})

test('puan tablosu çoktan aza sıralanır', () => {
  expect(standings([1, 6, 3])).toEqual([
    { seat: 1, points: 6, rank: 1 },
    { seat: 2, points: 3, rank: 2 },
    { seat: 0, points: 1, rank: 3 },
  ])
})

test('eşit puanda birincilik paylaşılır', () => {
  expect(standings([4, 0, 4]).map((r) => r.rank)).toEqual([1, 1, 3])
})
