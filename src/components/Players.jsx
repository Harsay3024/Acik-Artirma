import { findItem } from '../data/categories.js'
import { SLOTS } from '../game/auction.js'
import Paddle from './Paddle.jsx'

const STATUS = { out: 'Çekildi', broke: 'Parası yetmedi', full: 'Listesi doldu' }

/** Herkesin parası ve topladığı ürünler. */
export default function Players({ names, auction }) {
  const isBidding = auction.phase === 'bidding'
  return (
    <ul className="players">
      {auction.players.map((player, seat) => {
        const status = auction.status[seat]
        const isTurn = isBidding && auction.turn === seat
        const note = isBidding && (auction.leader === seat ? 'En yüksek teklif' : STATUS[status])
        return (
          <li key={seat} className={`seat-${seat} ${isTurn ? 'turn' : ''} ${isBidding && status !== 'in' ? 'idle' : ''}`}>
            <Paddle seat={seat} size={26} />
            <span className="player-name">{names[seat]}</span>
            <span className="money">{player.money} TL</span>
            <span className="slots" role="img" aria-label={`${player.items.length} / ${SLOTS} ürün`}>
              {Array.from({ length: SLOTS }, (_, i) => (
                <span key={i}>{player.items[i] && findItem(player.items[i].id).emoji}</span>
              ))}
            </span>
            <span className="note">{note || `${player.items.length} / ${SLOTS} ürün`}</span>
          </li>
        )
      })}
    </ul>
  )
}
