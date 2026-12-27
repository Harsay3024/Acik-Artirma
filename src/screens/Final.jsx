import Paddle from '../components/Paddle.jsx'
import ScoreTable from '../components/ScoreTable.jsx'
import { Valance } from '../components/Stage.jsx'
import { standings } from '../game/scoring.js'

const list = new Intl.ListFormat('tr')

export default function Final({ match, onRestart }) {
  const { names, points, gamesPlayed } = match
  const winners = standings(points).filter((row) => row.rank === 1)
  return (
    <main className="page">
      <header className="poster tall">
        <Valance />
        <div className="poster-paddles" aria-hidden="true">
          {winners.map(({ seat }) => <Paddle key={seat} seat={seat} size={84} />)}
        </div>
        <h1>{list.format(winners.map(({ seat }) => names[seat]))}</h1>
        <p>{winners.length === 1 ? '1. oldu' : 'birinciliği paylaştı'}, {gamesPlayed} oyunda {winners[0].points} puan.</p>
      </header>
      <div className="content">
        <section>
          <h2>Son puan tablosu</h2>
          <ScoreTable names={names} points={points} />
        </section>
        <div className="buttons sticky">
          <button type="button" className="button primary" onClick={onRestart}>Baştan başla</button>
        </div>
      </div>
    </main>
  )
}
