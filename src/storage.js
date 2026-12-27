import { deserialize, serialize } from './game/match.js'

const KEY = 'acik-artirma-oyun'

// Gizli sekmede veya kısıtlı çerçevede localStorage hata verebilir; oyun kayıtsız da oynanır.
export function loadMatch() {
  try {
    return deserialize(localStorage.getItem(KEY))
  } catch {
    return null
  }
}

export function saveMatch(match) {
  try {
    localStorage.setItem(KEY, serialize(match))
  } catch {
    // Kayıt yapılamadı, oyun devam eder.
  }
}
