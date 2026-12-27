import Paddle from '../components/Paddle.jsx'
import ScoreTable from '../components/ScoreTable.jsx'
import { Valance } from '../components/Stage.jsx'
import { findItem } from '../data/categories.js'
import { compareAll, pointsFrom, standings } from '../game/scoring.js'

const SOURCES = {
  deneme: 'Bu karar deneme hakeminden. Gerçek yapay zeka henüz bağlı değil.',
  yedek: 'Hakeme ulaşılamadı, sonuç yedek puanlarla belirlendi.',
}

export default function Verdict({ match, onNewGame, onFinish }) {
  const { names, verdict, points } = match
  const scores = verdict.results.map((r) => r.score)
  const matches = compareAll(scores)
  const winners = standings(pointsFrom(matches, names.length)).filter((row) => row.rank === 1)
  const byScore = scores.map((_, seat) => seat).sort((a, b) => scores[b] - scores[a])
  return (
    <main className="page">
      <header className="poster short">
        <Valance />
        <div className="poster-paddles" aria-hidden="true">
          {winners.map(({ seat }) => <Paddle key={seat} seat={seat} size={54} />)}
        </div>
        <h1>{winners.length === 1 ? `${names[winners[0].seat]} kazandı` : 'Berabere!'}</h1>
        {SOURCES[verdict.source] && <p>{SOURCES[verdict.source]}</p>}
      </header>
      <div className="content">
        <div className="verdicts">
          {byScore.map((seat) => {
            const { score, comment, best, worst } = verdict.results[seat]
            return (
              <section key={seat} className={`seat-${seat}`}>
                <h2><Paddle seat={seat} size={28} /> {names[seat]} <strong>{score}</strong></h2>
                <div className="bar" aria-hidden="true"><span style={{ width: `${score}%` }} /></div>
                <p>{comment}</p>
                <dl>
                  <div><dt>En iyi</dt><dd>{findItem(best).emoji} {findItem(best).name}</dd></div>
                  <div><dt>En zayıf</dt><dd>{findItem(worst).emoji} {findItem(worst).name}</dd></div>
                </dl>
              </section>
            )
          })}
        </div>
        <section>
          <h2>Karşılaşmalar</h2>
          <ul className="matches">
            {matches.map(({ a, b, winner }) => (
              <li key={`${a}-${b}`}>
                <span>{names[a]} {scores[a]} - {scores[b]} {names[b]}</span>
                <strong>{winner === null ? 'Berabere, 1’er puan' : `${names[winner]} +3`}</strong>
              </li>
            ))}
          </ul>
          <p className="hint">Notlar arasında 3 veya daha az fark varsa berabere sayılır.</p>
        </section>
        <section>
          <h2>Puan tablosu</h2>
          <ScoreTable names={names} points={points} />
        </section>
        <div className="buttons row sticky">
          <button type="button" className="button primary" onClick={onNewGame}>Yeni oyun</button>
          <button type="button" className="button" onClick={onFinish}>Bitir</button>
        </div>
      </div>
    </main>
  )
}
