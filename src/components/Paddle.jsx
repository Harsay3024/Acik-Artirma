/** Oyuncunun numaralı teklif raketi. Rengi oyuncunun sırasından gelir. */
export default function Paddle({ seat, size = 36 }) {
  return (
    <svg className={`paddle seat-${seat}`} width={size} height={size * 1.3} viewBox="0 0 40 52" aria-hidden="true">
      <rect x="16.5" y="30" width="7" height="21" rx="3" fill="#8a5a34" />
      <circle cx="20" cy="19" r="18" fill="var(--seat)" />
      <circle cx="20" cy="19" r="14.5" fill="none" stroke="var(--on-seat)" strokeOpacity=".45" />
      <text x="20" y="26" textAnchor="middle" fontSize="19" fill="var(--on-seat)">{seat + 1}</text>
    </svg>
  )
}
