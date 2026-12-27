import { useRef } from 'react'
import Valance from '../components/Valance.jsx'
import { findItem } from '../data/categories.js'
import { SLOTS, canBuy, maxPrice } from '../game/auction.js'

/** Artırma ve satış ekranı: fiyat elle ayarlanır, kazanana dokununca ürün ona satılır. */
export default function Auction({ match, onPrice, onSell, onUndo, onNext, onLeave }) {
  const { names, auction } = match
  const { index, items, price, sale } = auction
  const dialog = useRef(null)
  return (
    <main className="page">
      <section className="stage">
        <Valance />
        <div className="stage-top">
          <span>{index + 1}. ürün, toplam {items.length}</span>
          <button type="button" className="link" onClick={() => dialog.current.showModal()}>Oyunu bırak</button>
        </div>
        <h1 key={items[index]}>{findItem(items[index]).name}</h1>
        <div className="pricing">
          {!sale && (
            <button type="button" aria-label="Fiyatı 1 TL düşür" disabled={price === 1} onClick={() => onPrice(-1)}>−</button>
          )}
          <output aria-live="polite">{price} TL</output>
          {!sale && (
            <button type="button" aria-label="Fiyatı 1 TL artır" disabled={price >= maxPrice(auction)} onClick={() => onPrice(1)}>+</button>
          )}
        </div>
      </section>
      <section className="buyers">
        <h2 aria-live="polite">{sale ? `${names[sale.winner]} aldı!` : 'Kim aldı? Oyuncuya dokun.'}</h2>
        <div className="buyer-grid">
          {auction.players.map((player, seat) => (
            <button
              type="button"
              key={seat}
              className={`buyer seat-${seat} ${sale?.winner === seat ? 'winner' : ''}`}
              disabled={!canBuy(auction, seat)}
              onClick={() => onSell(seat)}
            >
              <span className="player-name">{names[seat]}</span>
              <span className="buyer-money">{player.money} TL</span>
              <span>{buyerNote(auction, seat)}</span>
            </button>
          ))}
        </div>
        <div className="buttons row" hidden={!sale}>
          <button type="button" className="button" onClick={onUndo}>Geri al</button>
          <button type="button" className="button primary" onClick={onNext}>
            {index + 1 === items.length ? 'Ürünlere bak' : 'Sıradaki ürün'}
          </button>
        </div>
      </section>
      <dialog ref={dialog} aria-labelledby="leave-title">
        <h2 id="leave-title">Bu oyun bırakılsın mı?</h2>
        <p>Bu oyunda alınan ürünler silinir. Önceki oyunların puanları kalır.</p>
        <form method="dialog" className="buttons">
          <button className="button primary">Oyuna dön</button>
          <button type="button" className="button" onClick={onLeave}>Oyunu bırak</button>
        </form>
      </dialog>
    </main>
  )
}

function buyerNote(auction, seat) {
  const count = auction.players[seat].items.length
  if (count === SLOTS) return 'Listesi doldu'
  if (!auction.sale && !canBuy(auction, seat)) return 'Parası yetmiyor'
  return `${count} / ${SLOTS} ürün`
}
