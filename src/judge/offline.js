// Yapay zeka kullanmayan iki hakem. İkisi de ürünlerin gizli puanlarına bakar.

import { findItem } from '../data/categories.js'

const COMMENTS = [
  [80, ['Salon ayağa kalktı, bu koleksiyona söyleyecek söz yok.', 'Neredeyse her parça vitrinlik. Çok güçlü bir seçki.']],
  [68, ['Sağlam bir seçki, birkaç parça işi taşıyor.', 'Dengeli gitmiş, büyük hata yok.']],
  [54, ['İyi parçalar var ama yanına gelenler havayı bozmuş.', 'Yarısı vitrinlik, yarısı depoluk.']],
  [0, ['Bunları eve götürürken kimseye görünme.', 'Cesur seçimler. Fazla cesur.']],
]

/** Gerçek yapay zeka bağlanana kadar kullanılan deneme hakemi. Aynı ürünlere hep aynı kararı verir. */
export function fakeVerdict({ players }) {
  return {
    source: 'deneme',
    results: players.map((ids, seat) => {
      const mood = (ids.join('').length % 9) - 4
      const score = Math.min(100, Math.max(0, average(ids) + mood))
      const [, lines] = COMMENTS.find(([from]) => score >= from)
      return { score, comment: lines[seat % lines.length], ...extremes(ids) }
    }),
  }
}

/** Hakem cevap vermediğinde kullanılan yedek sonuç. */
export function fallbackVerdict({ players }) {
  return {
    source: 'yedek',
    results: players.map((ids) => ({
      score: average(ids),
      comment: 'Hakeme ulaşılamadı, not ürünlerin yedek puanlarından hesaplandı.',
      ...extremes(ids),
    })),
  }
}

function average(ids) {
  return Math.round(ids.reduce((sum, id) => sum + findItem(id).score, 0) / ids.length)
}

function extremes(ids) {
  const sorted = [...ids].sort((a, b) => findItem(b).score - findItem(a).score)
  return { best: sorted[0], worst: sorted.at(-1) }
}
