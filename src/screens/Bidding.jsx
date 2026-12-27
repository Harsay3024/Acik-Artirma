import { useState } from 'react'
import Players from '../components/Players.jsx'
import Paddle from '../components/Paddle.jsx'
import Stage from '../components/Stage.jsx'
import { maxBid, minBid } from '../game/auction.js'

export default function Bidding({ match, onBid, onWithdraw, onLeave }) {
  const { names, auction } = match
  const { price, leader, turn } = auction
  return (
    <main className="page table">
      <Stage auction={auction} onLeave={onLeave}>
        <p className="price">
          {leader === null ? 'Henüz teklif yok' : <><strong>{price} TL</strong> {names[leader]} verdi</>}
        </p>
      </Stage>
      <Players names={names} auction={auction} />
      <BidPanel
        key={`${auction.index}-${turn}-${price}`}
        seat={turn}
        name={names[turn]}
        min={minBid(auction)}
        max={maxBid(auction.players[turn])}
        onBid={onBid}
        onWithdraw={onWithdraw}
      />
    </main>
  )
}

function BidPanel({ seat, name, min, max, onBid, onWithdraw }) {
  const [isPicking, setIsPicking] = useState(false)
  const [amount, setAmount] = useState(null)
  const amounts = Array.from({ length: max - min }, (_, i) => min + 1 + i)
  return (
    <section className={`panel seat-${seat}`}>
      <h2 aria-live="polite"><Paddle seat={seat} size={34} /> Sıra: {name}</h2>
      {isPicking ? (
        <>
          <div className="amounts" role="group" aria-label="Teklifin kaç TL olsun?">
            {amounts.map((value) => (
              <button type="button" key={value} aria-pressed={value === amount} onClick={() => setAmount(value)}>
                {value}
              </button>
            ))}
          </div>
          <div className="buttons row">
            <button type="button" className="button" onClick={() => setIsPicking(false)}>Vazgeç</button>
            <button type="button" className="button primary" disabled={amount === null} onClick={() => onBid(amount)}>
              {amount === null ? 'Tutar seç' : `${amount} TL ver`}
            </button>
          </div>
        </>
      ) : (
        <>
          <button type="button" className="button primary big" onClick={() => onBid(min)}>
            +1 TL <small>{min} TL olur</small>
          </button>
          <div className="buttons row">
            <button type="button" className="button" disabled={amounts.length === 0} onClick={() => setIsPicking(true)}>
              Daha fazla ver
            </button>
            <button type="button" className="button" onClick={onWithdraw}>Çekil</button>
          </div>
          <p>En fazla {max} TL verebilirsin.</p>
        </>
      )}
    </section>
  )
}
