// Tarayıcı ile hakem arasındaki sözleşme.
// İstek: { categoryId, players: [[ürün kimlikleri], ...] }. İsim ve para bilerek yoktur.
// Karar: { source, results: [{ score, comment, best, worst }, ...] }, oyuncularla aynı sırada.

import { MAX_PLAYERS, MIN_PLAYERS, SLOTS } from '../game/auction.js'
import { isCategory, itemIdsOf } from '../data/categories.js'

export function buildRequest({ categoryId, auction }) {
  return { categoryId, players: auction.players.map((p) => p.items.map((item) => item.id)) }
}

/** Geçerli isteği yalnızca beklenen alanlarla döner, geçersizse null. Serbest metin hakeme ulaşamaz. */
export function checkRequest(body) {
  const { categoryId, players } = body ?? {}
  if (!isCategory(categoryId) || !Array.isArray(players)) return null
  if (players.length < MIN_PLAYERS || players.length > MAX_PLAYERS) return null
  if (!players.every((list) => Array.isArray(list) && list.length === SLOTS)) return null
  const allowed = new Set(itemIdsOf(categoryId))
  const ids = players.flat()
  if (!ids.every((id) => allowed.has(id)) || new Set(ids).size < ids.length) return null
  return { categoryId, players }
}

/** Hakemin cevabı kullanılabilir durumdaysa kararı döner, değilse null. */
export function checkVerdict(body, { players }) {
  const { source, results } = body ?? {}
  if (typeof source !== 'string' || !Array.isArray(results)) return null
  if (results.length !== players.length) return null
  const isValid = results.every(
    (r, seat) =>
      Number.isInteger(r?.score) && r.score >= 0 && r.score <= 100 &&
      typeof r.comment === 'string' && r.comment.trim() !== '' &&
      players[seat].includes(r.best) && players[seat].includes(r.worst),
  )
  if (!isValid) return null
  return {
    source,
    results: results.map(({ score, comment, best, worst }) => ({ score, comment, best, worst })),
  }
}
