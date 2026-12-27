import { useRef } from 'react'
import { findItem } from '../data/categories.js'

/** Perdeli sahne: kürsüde satılan ürün, altında fiyat. */
export default function Stage({ auction, children, onLeave }) {
  const item = findItem(auction.items[auction.index])
  const dialog = useRef(null)
  return (
    <section className="stage">
      <Valance />
      <div className="stage-top">
        <span>{auction.index + 1}. ürün, toplam {auction.items.length}</span>
        <button type="button" className="link" onClick={() => dialog.current.showModal()}>Oyunu bırak</button>
      </div>
      <div className="lot" key={item.id}>
        <span className="lot-emoji" aria-hidden="true">{item.emoji}</span>
        <Pedestal />
      </div>
      <h1>{item.name}</h1>
      {children}
      <dialog ref={dialog} aria-labelledby="leave-title">
        <h2 id="leave-title">Bu oyun bırakılsın mı?</h2>
        <p>Bu oyunda alınan ürünler silinir. Önceki oyunların puanları kalır.</p>
        <form method="dialog" className="buttons">
          <button className="button primary">Oyuna dön</button>
          <button type="button" className="button" onClick={onLeave}>Oyunu bırak</button>
        </form>
      </dialog>
    </section>
  )
}

export function Valance() {
  return (
    <svg className="valance" viewBox="0 0 400 44" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0H400V22Q375 48 350 22Q325 48 300 22Q275 48 250 22Q225 48 200 22Q175 48 150 22Q125 48 100 22Q75 48 50 22Q25 48 0 22Z" fill="#5c0718" />
      <path d="M0 0H400V15Q375 41 350 15Q325 41 300 15Q275 41 250 15Q225 41 200 15Q175 41 150 15Q125 41 100 15Q75 41 50 15Q25 41 0 15Z" fill="#c41c3b" />
    </svg>
  )
}

function Pedestal() {
  return (
    <svg className="pedestal" viewBox="0 0 220 56" aria-hidden="true">
      <path d="M32 16H188L180 56H40Z" fill="#e9dcd8" />
      <path d="M124 16H188L180 56H122Z" fill="#cbb5b1" />
      <ellipse cx="110" cy="15" rx="94" ry="14" fill="#fff" />
      <ellipse cx="110" cy="15" rx="46" ry="6" fill="#d9c5c1" />
    </svg>
  )
}
