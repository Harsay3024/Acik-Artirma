// Oyunlar arası durum: hangi ekrandayız, kimler oynuyor, puanlar kaç.

import { MIXED, drawItems, findItem, isCategory } from '../data/categories.js'
import { SLOTS, createAuction } from './auction.js'
import { compareAll, pointsFrom } from './scoring.js'

const VERSION = 3
const SCREENS = ['setup', 'play', 'verdict', 'final']

export function newMatch(names = ['', '']) {
  return {
    version: VERSION,
    screen: 'setup',
    names,
    points: names.map(() => 0),
    gamesPlayed: 0,
    categoryId: MIXED,
    auction: null,
    verdict: null,
  }
}

export function cleanNames(names) {
  return names.map((name, seat) => name.trim() || `Oyuncu ${seat + 1}`)
}

export function hasDuplicate(names) {
  const lower = cleanNames(names).map((name) => name.toLocaleLowerCase('tr'))
  return new Set(lower).size < lower.length
}

/** Puan birikmeye başladıysa oyuncular sabittir; yalnızca kategori değişir. */
export function startGame(match, { names, categoryId }) {
  const isFirst = match.gamesPlayed === 0
  const players = isFirst ? cleanNames(names) : match.names
  return {
    ...match,
    screen: 'play',
    names: players,
    points: isFirst ? players.map(() => 0) : match.points,
    categoryId,
    verdict: null,
    auction: createAuction({
      playerCount: players.length,
      items: drawItems(categoryId, players.length * SLOTS),
    }),
  }
}

export function updateAuction(match, change) {
  return { ...match, auction: change(match.auction) }
}

export function recordVerdict(match, verdict) {
  if (match.screen !== 'play' || match.auction.phase !== 'done') return match
  const earned = pointsFrom(compareAll(verdict.results.map((r) => r.score)), match.names.length)
  return {
    ...match,
    screen: 'verdict',
    verdict,
    points: match.points.map((p, seat) => p + earned[seat]),
    gamesPlayed: match.gamesPlayed + 1,
  }
}

export function chooseNextGame(match) {
  return { ...match, screen: 'setup', auction: null, verdict: null }
}

/** Oyunu yarıda bırakır. O oyundan puan gelmez, önceki puanlar durur. */
export const abandonGame = chooseNextGame

export function finish(match) {
  return { ...match, screen: 'final', auction: null, verdict: null }
}

export function restart(match) {
  return { ...newMatch(match.names), categoryId: match.categoryId }
}

export function serialize(match) {
  return JSON.stringify(match)
}

/** Kayıt bozuksa null döner. Oyundaki bir ürün artık yoksa yalnızca o oyun silinir. */
export function deserialize(raw) {
  try {
    const match = upgrade(JSON.parse(raw))
    if (match?.version !== VERSION || !SCREENS.includes(match.screen)) return null
    if (!isCategory(match.categoryId)) return null
    if (match.auction && !match.auction.items.every(findItem)) return chooseNextGame(match)
    return match
  } catch {
    return null
  }
}

/** 2. sürümde satış geçmişi yoktu. */
function upgrade(match) {
  if (match?.version !== 2) return match
  return { ...match, version: VERSION, auction: match.auction && { ...match.auction, history: [] } }
}
