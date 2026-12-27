import { useEffect, useRef, useState } from 'react'
import Paddle from '../components/Paddle.jsx'
import { Valance } from '../components/Stage.jsx'
import { findItem } from '../data/categories.js'
import { askJudge } from '../judge/client.js'
import { buildRequest } from '../judge/contract.js'
import { fallbackVerdict } from '../judge/offline.js'

export default function Collected({ match, onVerdict }) {
  const { names, auction } = match
  const [state, setState] = useState('idle')
  const isMounted = useRef(true)
  useEffect(() => {
    isMounted.current = true
    return () => { isMounted.current = false }
  }, [])

  const ask = async () => {
    setState('asking')
    try {
      const verdict = await askJudge(buildRequest(match))
      if (isMounted.current) onVerdict(verdict)
    } catch {
      if (isMounted.current) setState('failed')
    }
  }

  return (
    <main className="page">
      <header className="poster short">
        <Valance />
        <h1>Ürünler bitti</h1>
        <p>Hakem yalnızca ürünlere bakar, kimin ne harcadığını bilmez.</p>
      </header>
      <div className="content">
        <div className="collections">
          {auction.players.map((player, seat) => (
            <section key={seat}>
              <h2><Paddle seat={seat} size={28} /> {names[seat]} <span className="money">{player.money} TL kaldı</span></h2>
              <ul>
                {player.items.map(({ id, price }) => (
                  <li key={id}>
                    <span aria-hidden="true">{findItem(id).emoji}</span> {findItem(id).name}
                    <span className="money">{price} TL</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="buttons sticky" aria-live="polite">
          {state === 'failed' ? (
            <>
              <p className="error">Hakeme ulaşılamadı. Ürünler duruyor, bir şey kaybolmadı.</p>
              <button type="button" className="button primary" onClick={ask}>Tekrar dene</button>
              <button type="button" className="button" onClick={() => onVerdict(fallbackVerdict(buildRequest(match)))}>
                Yedek puanlarla bitir
              </button>
            </>
          ) : (
            <button type="button" className="button primary" disabled={state === 'asking'} onClick={ask}>
              {state === 'asking' ? 'Hakem düşünüyor…' : 'Hakeme sor'}
            </button>
          )}
        </div>
      </div>
    </main>
  )
}
