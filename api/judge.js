// Sunucu fonksiyonu: POST /api/judge
// Şimdilik deneme hakemi cevap verir. Gerçek yapay zeka buraya bağlanacak;
// API anahtarı yalnızca burada, ortam değişkeninden okunacak. Kullanım sınırı da o zaman eklenecek.

import { checkRequest } from '../src/judge/contract.js'
import { fakeVerdict } from '../src/judge/offline.js'

export async function POST(request) {
  const judgeRequest = checkRequest(await request.json().catch(() => null))
  if (!judgeRequest) return Response.json({ error: 'Geçersiz istek' }, { status: 400 })
  return Response.json(fakeVerdict(judgeRequest))
}
