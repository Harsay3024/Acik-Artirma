import { useEffect, useRef, useState } from 'react'
import { CATEGORIES, findItem } from '../data/categories.js'
import {
  SLOTS, canBuy, canTrade, changePrice, maxPrice, nextItem, ownerOf, sellTo, trade, undoLast,
} from '../game/auction.js'

/**
 * Yarışma ekranı: yanlarda oyuncular, ortada ürün, altında satış paneli.
 * onPrice fiyatı, onAct satış gibi tek seferlik hamleleri uygular.
 */
export default function Auction({ match, onPrice, onAct, onStart, onMenu }) {
  const { names, auction, categoryId } = match
  const { items, players, index, price, sale, history } = auction
  const [buyer, setBuyer] = useState(null)
  // Karşıya satış: null, 'pick' (listeden ürün seçiliyor) veya { from, itemId, price }
  const [offer, setOffer] = useState(null)
  const [question, setQuestion] = useState(null)
  const dialog = useRef(null)
  const panel = useRef(null)

  const item = findItem(items[index])
  const isLast = index + 1 === items.length
  const soldCount = players.reduce((sum, p) => sum + p.items.length, 0)

  const clear = () => {
    setBuyer(null)
    setOffer(null)
  }
  const act = (change) => {
    onAct(change)
    clear()
  }
  /** Satış yapıldıysa önce sorar, yapılmadıysa hemen uygular. */
  const confirm = (title, run) => {
    if (history.length === 0) return run()
    setQuestion({ title, run })
    dialog.current.showModal()
  }
  const openMenu = () => confirm('Menüye dönülsün mü?', onMenu)
  const next = () => act(nextItem)

  useEffect(() => {
    const onKey = (event) => {
      if (dialog.current.open || event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key === 'Escape') {
        if (offer) clear()
        else openMenu()
      } else if (event.key.toLowerCase() === 'n' && sale) next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  // Telefonda oyuncular panelin altında kalır; ⇄ seçilince satış paneli görünür olsun.
  const tradedId = offer?.itemId
  useEffect(() => {
    if (tradedId) panel.current.scrollIntoView({ block: 'nearest' })
  }, [tradedId])

  return (
    <main className="show">
      <header className="show-top">
        <strong className="brand">20 TL <span>Açık Artırma</span></strong>
        <nav className="tabs" aria-label="Kategoriler">
          {CATEGORIES.map((c) => (
            <button
              type="button"
              key={c.id}
              aria-pressed={c.id === categoryId}
              onClick={() => c.id !== categoryId && confirm(`${c.name} ile yeniden başlansın mı?`, () => onStart(c.id))}
            >
              {c.name}
            </button>
          ))}
        </nav>
      </header>
      <div className="show-title">
        <div>
          <h1>{CATEGORIES.find((c) => c.id === categoryId).name}</h1>
          <p>Herkes {SLOTS} ürün toplar</p>
        </div>
        <strong>Satılan {soldCount} / {items.length}</strong>
      </div>

      <div className="board">
        {players.map((player, seat) => (
          <section key={seat} className={`player seat-${seat} ${sale?.winner === seat ? 'winner' : ''}`}>
            <h2>{names[seat]}</h2>
            <p className="purse">{player.money} TL</p>
            <p>{player.items.length} / {SLOTS} ürün</p>
            <ul>
              {player.items.map(({ id, price: paid }) => (
                <li key={id} className={offer?.itemId === id ? 'offered' : ''}>
                  <span>{findItem(id).name}</span>
                  <span className="paid">{paid} TL</span>
                  <button
                    type="button"
                    className={offer === 'pick' ? 'ready' : ''}
                    aria-label={`${findItem(id).name}: karşıya sat`}
                    onClick={() => {
                      setBuyer(null)
                      setOffer({ from: seat, itemId: id, price: paid })
                    }}
                  >
                    ⇄
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="center">
          <div className="card" key={item.id}>
            <span>{index + 1}. ürün</span>
            <strong>{item.name}</strong>
            {sale && <em>Satıldı</em>}
          </div>
          <ol className="dots" aria-label={`${items.length} üründen ${soldCount} tanesi satıldı`}>
            {items.map((id, i) => {
              const owner = ownerOf(auction, id)
              return <li key={id} className={`${owner >= 0 ? `sold seat-${owner}` : ''} ${i === index ? 'now' : ''}`} />
            })}
          </ol>
          <div ref={panel}>
            <SellPanel
              names={names}
              auction={auction}
              offer={offer}
              buyer={buyer}
              onBuyer={setBuyer}
              onPrice={(delta) =>
                offer ? setOffer({ ...offer, price: offer.price + delta }) : onPrice((a) => changePrice(a, delta))
              }
              onSell={() => act((a) => (offer ? trade(a, { ...offer, to: buyer }) : sellTo(a, buyer)))}
              onCancel={() => {
                if (!offer) onPrice((a) => changePrice(a, 1 - price))
                clear()
              }}
            />
          </div>
        </div>
      </div>

      <footer className="actions">
        <button type="button" onClick={openMenu}>Menü</button>
        <button type="button" className="primary" disabled={!sale} onClick={next}>
          {isLast ? 'Ürünlere bak' : 'Sıradaki ürün'}
        </button>
        <button type="button" disabled={history.length === 0} onClick={() => act(undoLast)}>
          <span className="wide">Son satışı geri al</span><span className="narrow">Geri al</span>
        </button>
        <button type="button" disabled={soldCount === 0} aria-pressed={offer !== null} onClick={() => (offer ? clear() : setOffer('pick'))}>
          Karşıya sat
        </button>
        <button type="button" onClick={() => confirm('Bu oyun sıfırlansın mı?', () => onStart(categoryId))}>Sıfırla</button>
      </footer>

      <dialog ref={dialog} aria-labelledby="question">
        <h2 id="question">{question?.title}</h2>
        <p>Bu oyundaki satışlar silinir. Önceki oyunların puanları kalır.</p>
        <form method="dialog" className="buttons row">
          <button className="button">Vazgeç</button>
          <button
            className="button primary"
            onClick={() => {
              clear()
              question.run()
            }}
          >
            Evet
          </button>
        </form>
      </dialog>
    </main>
  )
}

function SellPanel({ names, auction, offer, buyer, onBuyer, onPrice, onSell, onCancel }) {
  if (offer === 'pick') {
    return (
      <section className="sell" aria-live="polite">
        <p>Karşıya satılacak ürünün yanındaki ⇄ düğmesine bas.</p>
        <button type="button" onClick={onCancel}>Vazgeç</button>
      </section>
    )
  }
  if (!offer && auction.sale) {
    const { winner, price } = auction.sale
    return (
      <section className="sell" aria-live="polite">
        <p><strong className={`owner seat-${winner}`}>{names[winner]}</strong> {price} TL verdi ve aldı.</p>
      </section>
    )
  }

  const price = offer ? offer.price : auction.price
  const canTake = (seat, amount = price) =>
    offer ? canTrade(auction, { ...offer, to: seat, price: amount }) : canBuy(auction, seat)
  const seats = names.map((_, seat) => seat).filter((seat) => seat !== offer?.from)
  const canRaise = offer ? seats.some((seat) => canTake(seat, price + 1)) : price < maxPrice(auction)
  return (
    <section className="sell">
      <h2>
        {findItem(offer ? offer.itemId : auction.items[auction.index]).name}
        {offer && <small>{names[offer.from]} satıyor</small>}
      </h2>
      <div className="sell-row" role="group" aria-label="Alan oyuncu">
        {seats.map((seat) => (
          <button
            type="button"
            key={seat}
            className={`pick seat-${seat}`}
            aria-pressed={buyer === seat}
            disabled={!canTake(seat)}
            onClick={() => onBuyer(seat)}
          >
            {names[seat]}
            <small className="narrow">{auction.players[seat].money} TL</small>
          </button>
        ))}
      </div>
      <div className="sell-row">
        <button type="button" className="step" aria-label="Fiyatı 1 TL düşür" disabled={price === 1} onClick={() => onPrice(-1)}>−</button>
        <output aria-live="polite">{price} TL</output>
        <button type="button" className="step" aria-label="Fiyatı 1 TL artır" disabled={!canRaise} onClick={() => onPrice(1)}>+</button>
      </div>
      <div className="sell-row">
        <button type="button" className="primary" disabled={buyer === null || !canTake(buyer)} onClick={onSell}>Sat</button>
        <button type="button" onClick={onCancel}>Vazgeç</button>
      </div>
    </section>
  )
}
