import { useEffect, useRef, useState } from 'react'
import { changePrice, nextItem, sellTo, undoSale } from './game/auction.js'
import {
  abandonGame, chooseNextGame, finish, newMatch, recordVerdict, restart, startGame, updateAuction,
} from './game/match.js'
import { loadMatch, saveMatch } from './storage.js'
import Auction from './screens/Auction.jsx'
import Collected from './screens/Collected.jsx'
import Final from './screens/Final.jsx'
import Setup from './screens/Setup.jsx'
import Verdict from './screens/Verdict.jsx'

// Çift dokunuş, satıştan sonra beliren düğmelere de basmış sayılmasın.
const TAP_GUARD_MS = 350

export default function App() {
  const [match, setMatch] = useState(() => loadMatch() ?? newMatch())
  const lastTap = useRef(-Infinity)

  useEffect(() => {
    saveMatch(match)
  }, [match])

  const { screen, auction } = match
  const view = screen !== 'play' ? screen : auction.phase === 'done' ? 'done' : 'auction'

  // Süslü parantez şart: yeni tarayıcılarda scrollTo bir Promise döner, React onu temizlik fonksiyonu sanır.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view])

  const updateOnce = (change) => {
    const now = performance.now()
    if (now - lastTap.current < TAP_GUARD_MS) return
    lastTap.current = now
    setMatch(updateAuction(match, change))
  }

  switch (view) {
    case 'auction':
      return (
        <Auction
          match={match}
          onPrice={(delta) => setMatch((current) => updateAuction(current, (a) => changePrice(a, delta)))}
          onSell={(seat) => updateOnce((a) => sellTo(a, seat))}
          onUndo={() => updateOnce(undoSale)}
          onNext={() => updateOnce(nextItem)}
          onLeave={() => setMatch(abandonGame(match))}
        />
      )
    case 'done':
      return (
        <Collected
          match={match}
          onVerdict={(verdict) => setMatch((current) => recordVerdict(current, verdict))}
        />
      )
    case 'verdict':
      return (
        <Verdict
          match={match}
          onNewGame={() => setMatch(chooseNextGame(match))}
          onFinish={() => setMatch(finish(match))}
        />
      )
    case 'final':
      return <Final match={match} onRestart={() => setMatch(restart(match))} />
    default:
      return (
        <Setup
          match={match}
          onStart={(choice) => setMatch(startGame(match, choice))}
          onFinish={() => setMatch(finish(match))}
        />
      )
  }
}
