import { checkVerdict } from './contract.js'
import { fakeVerdict } from './offline.js'

const TIMEOUT_MS = 30_000

/** Kararı sunucudan ister. Cevap gelmezse veya bozuksa hata verir. */
export async function askJudge(request) {
  // Sunucusuz tek dosyalık sürümde hakem tarayıcıda çalışır (bkz. vite.config.js).
  if (__DEMO__) return fakeVerdict(request)
  const response = await fetch('/api/judge', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(request),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!response.ok) throw new Error(`Hakem ${response.status} döndü`)
  const verdict = checkVerdict(await response.json(), request)
  if (!verdict) throw new Error('Hakemin cevabı anlaşılamadı')
  return verdict
}
