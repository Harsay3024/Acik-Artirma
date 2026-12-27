import { standings } from '../game/scoring.js'
import Paddle from './Paddle.jsx'

export default function ScoreTable({ names, points }) {
  return (
    <ol className="scores">
      {standings(points).map((row) => (
        <li key={row.seat}>
          <span className="rank">{row.rank}.</span>
          <Paddle seat={row.seat} size={26} />
          <span className="player-name">{names[row.seat]}</span>
          <strong>{row.points} puan</strong>
        </li>
      ))}
    </ol>
  )
}
