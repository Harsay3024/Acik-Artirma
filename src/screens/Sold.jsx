import Paddle from '../components/Paddle.jsx'
import Players from '../components/Players.jsx'
import Stage from '../components/Stage.jsx'

export default function Sold({ match, onNext, onLeave }) {
  const { names, auction } = match
  const { winner, price } = auction.sale
  const isLast = auction.index + 1 === auction.items.length
  const others = auction.status.filter((_, seat) => seat !== winner)
  const reason = others.every((s) => s === 'full')
    ? 'Diğerlerinin listesi dolu, kalan ürünler 1 TL’ye gidiyor.'
    : auction.leader === null
      ? 'Kimse teklif vermedi, son kalan 1 TL’ye aldı.'
      : others.includes('broke') && 'Kalanların parası bu fiyatı geçmeye yetmedi.'
  return (
    <main className="page table">
      <Stage auction={auction} onLeave={onLeave}>
        <p className="stamp">Satıldı!</p>
      </Stage>
      <Players names={names} auction={auction} />
      <section className={`panel seat-${winner}`}>
        <h2 aria-live="polite"><Paddle seat={winner} size={34} /> {names[winner]}, {price} TL’ye aldı</h2>
        {reason && <p>{reason}</p>}
        <button type="button" className="button primary big" onClick={onNext}>
          {isLast ? 'Ürünlere bak' : 'Sıradaki ürün'}
        </button>
      </section>
    </main>
  )
}
