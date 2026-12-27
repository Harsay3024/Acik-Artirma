# 20 TL Açık Artırma

2-4 arkadaşın tek telefondan veya bilgisayardan oynadığı açık artırma oyunu. Herkesin 20 TL sanal parası var. Ürünler tek tek çıkar, teklifler sesli verilir. Oyunu yöneten kişi kazananı seçer, fiyatı + ve − ile ayarlar ve "Sat"a basar. Oyuncular aldıkları ürünü birbirine de satabilir ("Karşıya sat"). Klavyede N sıradaki ürüne geçer, Esc menüyü açar. Herkes 5 ürün toplar, sonunda hakem not verir.

## Çalıştırma

Node.js 22 gerekir.

```
npm install
npm run dev        # http://localhost:5173
npm test           # kural, puanlama ve hakem testleri
npm run build      # yayınlanacak site: dist/
npm run build:demo # sunucusuz, tek dosyalık sürüm: dist-demo/index.html
```

## Dosyalar

| Yer | İçinde ne var |
|---|---|
| `src/game/` | Kurallar, puanlama, oyunun durumu. Ekranlardan bağımsız. |
| `src/data/categories.js` | Kategoriler, ürünler ve gizli yedek puanları |
| `src/judge/` | Hakeme giden istek, gelen kararın kontrolü, deneme hakemi ve yedek sonuç |
| `api/judge.js` | Sunucu fonksiyonu |
| `src/screens/`, `src/components/` | Ekranlar |

## Hakem

Şu an deneme hakemi cevap veriyor, yapay zeka bağlı değil. Bağlanacağı yer `api/judge.js`. API anahtarı yalnızca sunucunun ortam değişkeninde durmalı; koda veya bu depoya yazılmamalı. Bağlanırken fonksiyona kullanım sınırı da eklenmeli.
