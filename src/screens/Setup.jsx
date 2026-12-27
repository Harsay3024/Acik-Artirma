import { useState } from 'react'
import Paddle from '../components/Paddle.jsx'
import ScoreTable from '../components/ScoreTable.jsx'
import { Valance } from '../components/Stage.jsx'
import { CATEGORIES } from '../data/categories.js'
import { MAX_PLAYERS, MIN_PLAYERS } from '../game/auction.js'
import { hasDuplicate } from '../game/match.js'

export default function Setup({ match, onStart, onFinish }) {
  const [names, setNames] = useState(match.names)
  const [categoryId, setCategoryId] = useState(match.categoryId)
  const isFirst = match.gamesPlayed === 0
  const duplicate = isFirst && hasDuplicate(names)

  const submit = (event) => {
    event.preventDefault()
    if (!duplicate) onStart({ names, categoryId })
  }

  return (
    <main className="page">
      <header className="poster">
        <Valance />
        <div className="poster-paddles" aria-hidden="true">
          {names.map((_, seat) => <Paddle key={seat} seat={seat} size={54} />)}
        </div>
        <h1>{isFirst ? '20 TL Açık Artırma' : 'Yeni oyun'}</h1>
        <p>
          {isFirst
            ? 'Herkesin 20 TL’si var. 5 ürün topla, en iyi koleksiyonu kur.'
            : 'Herkes yine 20 TL ile başlar. Puanlar kaldığı yerden devam eder.'}
        </p>
      </header>
      <form className="content" onSubmit={submit}>
        {isFirst ? (
          <fieldset>
            <legend>Kimler oynuyor?</legend>
            {names.map((name, seat) => (
              <div className="name-row" key={seat}>
                <Paddle seat={seat} size={30} />
                <input
                  id={`oyuncu-${seat + 1}`}
                  aria-label={`${seat + 1}. oyuncunun adı`}
                  placeholder={`Oyuncu ${seat + 1}`}
                  value={name}
                  maxLength={14}
                  autoComplete="off"
                  enterKeyHint="done"
                  onChange={(e) => setNames(names.map((n, i) => (i === seat ? e.target.value : n)))}
                />
                {names.length > MIN_PLAYERS && (
                  <button
                    type="button"
                    className="link"
                    aria-label={`${seat + 1}. oyuncuyu çıkar`}
                    onClick={() => setNames(names.filter((_, i) => i !== seat))}
                  >
                    Çıkar
                  </button>
                )}
              </div>
            ))}
            {names.length < MAX_PLAYERS && (
              <button type="button" className="button" onClick={() => setNames([...names, ''])}>
                Oyuncu ekle
              </button>
            )}
            {duplicate && <p className="error" role="alert">İki oyuncunun adı aynı olamaz.</p>}
          </fieldset>
        ) : (
          <section>
            <h2>Puan tablosu</h2>
            <ScoreTable names={match.names} points={match.points} />
          </section>
        )}
        <fieldset>
          <legend>Kategori</legend>
          <div className="categories">
            {CATEGORIES.map((c) => (
              <label key={c.id}>
                <input
                  type="radio"
                  name="kategori"
                  value={c.id}
                  checked={categoryId === c.id}
                  onChange={() => setCategoryId(c.id)}
                />
                <span aria-hidden="true">{c.emoji}</span>
                {c.name}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="buttons sticky">
          <button className="button primary" disabled={duplicate}>Artırmayı başlat</button>
          {!isFirst && <button type="button" className="button" onClick={onFinish}>Bitir</button>}
        </div>
      </form>
    </main>
  )
}
