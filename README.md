# Kokpit web sitesi

Kokpit'in tanıtım sitesi. Astro ile üretilen statik bir site: sunucu kodu yok, veritabanı yok.

Bu repo yalnızca tanıtım sitesidir. Kokpit ürününün kodu ayrı bir repodadır ve müşteri kurulumlarıyla hiçbir bağı yoktur (bkz. `docs/YAYIN.md`, "Site ile ürün arasındaki sınır").

## Yerelde çalıştırma

```bash
npm ci
cp .env.example .env   # gerekirse değerleri doldurun
npm run dev            # http://localhost:4321
npm run build          # çıktı: dist/
```

Node 22 kullanılır (`.nvmrc`).

## Yapı

| Yol | Ne |
| --- | --- |
| `src/pages/` | Sayfalar: ana sayfa, modüller, nasıl çalışır, demo, KVKK, 404, robots.txt |
| `src/layouts/Base.astro` | Ortak kabuk: üst menü, alt bilgi, meta etiketleri, fontlar |
| `src/components/` | Tekrar eden bölümler (demo çağrısı bandı) |
| `src/data/moduller.ts` | Modül kataloğu. Ana sayfa ve modüller sayfası buradan okur |
| `src/data/site.ts` | Menü, hazır bağlantılar listesi, ortam değişkenlerinden gelen ayarlar |
| `src/styles/global.css` | Renk, yazı ve boşluk değişkenleri ile ortak sınıflar |
| `render.yaml` | Render Blueprint: proje, servis, ortam değişkenleri, güvenlik başlıkları |
| `docs/YAYIN.md` | Yayın, alan adı, form, KVKK ve bakım notları |

## İçerik güncelleme kuralları

- Bir modülün durumu (`Hazır`, `Yakında`, `Planlanıyor`) yalnızca `src/data/moduller.ts` içinde değişir ve ürünün gerçek durumunu yansıtmalıdır.
- Sitede gerçek müşteri verisi, gerçek müşteri adı ya da doğrulanmamış rakam kullanılmaz. Örnek ekranlar "Örnek görünüm" etiketi taşır.
- Metinlerde uzun çizgi (em-dash) kullanılmaz.
