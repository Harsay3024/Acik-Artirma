import { standings } from '../game/scoring.js'

export default function ScoreTable({ names, points }) {
  return (
    <ol className="scores">
      {standings(points).map((row) => (
        <li key={row.seat}>
          <span className="rank">{row.rank}.</span>
          <span className="player-name">{names[row.seat]}</span>
          <strong>{row.points} puan</strong>
        </li>
      ))}
    </ol>
  )
}
