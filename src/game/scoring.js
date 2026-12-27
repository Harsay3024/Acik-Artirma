// Hakemin notlarını puana çevirir ve puan tablosunu çıkarır.

const WIN = 3
const DRAW = 1
const DRAW_MARGIN = 3

/** Herkesi herkesle karşılaştırır. winner: kazananın sıra numarası, beraberlikte null. */
export function compareAll(scores) {
  const matches = []
  for (let a = 0; a < scores.length; a++) {
    for (let b = a + 1; b < scores.length; b++) {
      const isDraw = Math.abs(scores[a] - scores[b]) <= DRAW_MARGIN
      matches.push({ a, b, winner: isDraw ? null : scores[a] > scores[b] ? a : b })
    }
  }
  return matches
}

export function pointsFrom(matches, playerCount) {
  const points = Array(playerCount).fill(0)
  for (const { a, b, winner } of matches) {
    if (winner === null) {
      points[a] += DRAW
      points[b] += DRAW
    } else {
      points[winner] += WIN
    }
  }
  return points
}

/** Çoktan aza sıralı tablo. Eşit puan aynı sırayı paylaşır: 1, 1, 3. */
export function standings(points) {
  return points
    .map((value, seat) => ({ seat, points: value, rank: 1 + points.filter((p) => p > value).length }))
    .sort((x, y) => x.rank - y.rank || x.seat - y.seat)
}
