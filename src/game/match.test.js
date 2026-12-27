import { describe, expect, test } from 'vitest'
import { canBuy, changePrice, nextItem, sellTo } from './auction.js'
import * as M from './match.js'

const names = ['Ada', 'Can']
const verdict = (...scores) => ({
  source: 'deneme',
  results: scores.map((score) => ({ score, comment: 'x', best: 'a', worst: 'b' })),
})
const started = () => M.startGame(M.newMatch(), { names, categoryId: 'giyim' })
function played(match) {
  let m = match
  while (m.auction.phase !== 'done') {
    m = M.updateAuction(m, (a) => nextItem(sellTo(a, canBuy(a, 0) ? 0 : 1)))
  }
  return m
}

describe('isimler', () => {
  test('boş isim yerine Oyuncu numarası gelir, boşluklar kırpılır', () => {
    expect(M.cleanNames([' Ada ', '', '  '])).toEqual(['Ada', 'Oyuncu 2', 'Oyuncu 3'])
  })
  test('aynı isim iki kez kullanılamaz', () => {
    expect(M.hasDuplicate(['Işık', 'ışık'])).toBe(true)
    expect(M.hasDuplicate(['', 'oyuncu 1'])).toBe(true)
    expect(M.hasDuplicate(['Ada', 'Can'])).toBe(false)
  })
})

test('oyun seçilen kategoriden oyuncu x 5 ürünle başlar', () => {
  const m = started()
  expect(m).toMatchObject({ screen: 'play', names, points: [0, 0], categoryId: 'giyim' })
  expect(m.auction.items).toHaveLength(10)
})

test('hakem kararı puanı bir kez ekler', () => {
  const m = M.recordVerdict(played(started()), verdict(80, 60))
  expect(m).toMatchObject({ screen: 'verdict', points: [3, 0], gamesPlayed: 1 })
  expect(M.recordVerdict(m, verdict(80, 60))).toBe(m)
})

test('ürünler bitmeden hakem kararı işlenmez', () => {
  const m = started()
  expect(M.recordVerdict(m, verdict(80, 60))).toBe(m)
})

test('yeni oyunda isimler ve puanlar kalır', () => {
  let m = M.chooseNextGame(M.recordVerdict(played(started()), verdict(80, 60)))
  expect(m).toMatchObject({ screen: 'setup', auction: null, points: [3, 0] })
  m = M.startGame(m, { names: ['Başka', 'Biri', 'Daha'], categoryId: 'arabalar' })
  expect(m).toMatchObject({ names, points: [3, 0] })
  m = M.recordVerdict(played(m), verdict(50, 51))
  expect(m.points).toEqual([4, 1])
})

test('yarıda bırakılan oyun puanları değiştirmez', () => {
  let m = M.chooseNextGame(M.recordVerdict(played(started()), verdict(80, 60)))
  m = M.abandonGame(M.startGame(m, { names, categoryId: 'giyim' }))
  expect(m).toMatchObject({ screen: 'setup', auction: null, points: [3, 0], gamesPlayed: 1 })
})

test('Bitir finale götürür, baştan başlayınca puanlar silinir, isimler kalır', () => {
  let m = M.finish(M.recordVerdict(played(started()), verdict(80, 60)))
  expect(m.screen).toBe('final')
  m = M.restart(m)
  expect(m).toMatchObject({ screen: 'setup', names, points: [0, 0], gamesPlayed: 0 })
})

describe('kaldığı yerden devam', () => {
  test('kaydedilen oyun aynen geri gelir', () => {
    const m = M.updateAuction(started(), (a) => changePrice(a, 4))
    expect(M.deserialize(M.serialize(m))).toEqual(m)
  })
  test.each([null, '', '{bozuk', '{}', '{"version":999}', '{"version":1,"screen":"play"}', 'null'])('bozuk kayıt %s yok sayılır', (raw) => {
    expect(M.deserialize(raw)).toBeNull()
  })
  test('önceki sürümün kaydı isim, puan ve ürünleriyle açılır', () => {
    const m = started()
    const { history, ...auction } = m.auction
    expect(M.deserialize(JSON.stringify({ ...m, version: 2, auction }))).toEqual(m)
  })
  test('artık olmayan ürün içeren oyun silinir, isimler ve puanlar kalır', () => {
    const m = { ...started(), points: [3, 1], gamesPlayed: 1 }
    const old = { ...m, auction: { ...m.auction, items: ['silinmis', ...m.auction.items.slice(1)] } }
    expect(M.deserialize(M.serialize(old))).toMatchObject({
      screen: 'setup', auction: null, names, points: [3, 1], gamesPlayed: 1,
    })
  })
})
