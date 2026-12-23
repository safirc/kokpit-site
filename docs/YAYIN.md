# Yayın ve işletim

## Nerede yayınlanıyor

- **Render, ayrı proje:** `kokpit` projesi, `production` ortamı, `kokpit-site` adlı statik site. Tanımı `render.yaml` içindedir.
- **Léone ile bağ yok:** Render'daki Léone servislerine ve projesine dokunulmaz. Kokpit için yapılan her şey `kokpit` projesinin içinde kalır.
- **Kurulum:** Render'da bir Blueprint olarak bu repoya bağlanır. `main` dalına yapılan her push siteyi yeniden derleyip yayınlar. `render.yaml` değişiklikleri Blueprint senkronu ile uygulanır.

## Ortam değişkenleri

| Değişken | Nerede | Ne işe yarar |
| --- | --- | --- |
| `NODE_VERSION` | `render.yaml` | Derlemede kullanılan Node sürümü (22). |
| `ALLOW_INDEXING` | `render.yaml` | `true` olursa `robots.txt` arama motorlarına izin verir. Gerçek alan adı canlıya çıkana kadar `false` kalır, test adresi aramada çıkmaz. |
| `SITE_URL` | `render.yaml` | Sitenin adresi (şimdilik Render adresi). Kanonik bağlantılar için. |
| `PUBLIC_DEMO_URL` | `render.yaml` | Demo platformunun adresi. Doluysa sitedeki sarı düğmeler (üst menü, ana sayfa, sayfa sonu bandı) "Demo platformu" olur ve demoyu yeni sekmede açar; alt bilgide de bağlantısı görünür. Boşsa düğmeler "Demo iste" olarak talep formuna gider. |
| `PUBLIC_FORM_ENDPOINT` | Render paneli | Demo formunun POST edildiği adres. Boşsa form gönderim yapmaz ve ziyaretçiye e-posta ya da telefonla ulaşmasını söyler. |
| `PUBLIC_CONTACT_EMAIL` | Render paneli | Demo sayfasında ve alt bilgide gösterilen e-posta. Boşsa gösterilmez. |
| `PUBLIC_CONTACT_PHONE` | Render paneli | Aynı şekilde telefon. |

`PUBLIC_` ile başlayan değerler derleme anında sayfaya gömülür ve herkes tarafından görülebilir. Bu değişkenlere gizli bilgi (anahtar, parola) yazılmaz. Bir değeri değiştirdikten sonra siteyi yeniden derlemek (Manual Deploy) gerekir.

## Demo formu

- Form, alanları `FormData` olarak `PUBLIC_FORM_ENDPOINT` adresine POST eder ve `Accept: application/json` gönderir. 2xx cevap başarı sayılır.
- Gönderilen alanlar: `ad`, `isletme`, `eposta`, `telefon`, `sube_sayisi`, `sistemler`, `mesaj`, `kvkk`. `website` alanı spam tuzağıdır, doluysa gönderim yapılmaz.
- **Hedef seçimi:** Form verisi hiçbir müşteri kurulumuna gitmez (aşağıdaki sınıra bakın). Seçenekler:
  1. **Form servisi** (Formspree ve benzeri): en hızlısı. Hesap açılıp verilen adres `PUBLIC_FORM_ENDPOINT` olarak girilir.
  2. **Kokpit'in kendi küçük satış servisi**, aynı `kokpit` projesinde: talepleri kendi veritabanınızda tutar. Gerekince eklenir.
- İçerik Güvenlik Politikası (CSP) dış adrese gönderime izin verecek şekilde (`connect-src 'self' https:`) ayarlıdır.

## Alan adı

**Karar (21.12.2026):** Şimdilik kendi alan adı alınmıyor. Site Render'ın verdiği adreste yayında: https://kokpit-site-uqbc.onrender.com. `SITE_URL` bu adrese `render.yaml` içinde ayarlı. Aşağıdaki adımlar ileride alan adı alınırsa geçerlidir.

1. Alan adı alınır (örn. `kokpit.com.tr`, TRABİS kayıt kuruluşu üzerinden). Alınmadan önce marka çakışması kontrol edilir.
2. Render'da `kokpit-site` servisinin **Custom Domains** bölümüne eklenir, verilen DNS kayıtları alan adı sağlayıcısına girilir. HTTPS sertifikası Render tarafından otomatik verilir.
3. `render.yaml` içindeki `SITE_URL` gerçek adrese çekilir, `ALLOW_INDEXING` `render.yaml` içinde `true` yapılır, push edilir.

## Güvenlik ve gizlilik

- Güvenlik başlıkları (`render.yaml`): HSTS, CSP, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`.
- Fontlar Google'dan değil sitenin kendi dosyalarından sunulur (`@fontsource` paketleri). Ziyaretçi IP'si üçüncü tarafa gitmez.
- Sitede çerez ve izleme kodu yok, bu yüzden çerez banner'ı yok. İstatistik eklenecekse çerezsiz bir araç (örn. Plausible) seçilmeli ve CSP'ye adresi eklenmeli.
- KVKK: Demo formu kişisel veri toplar. `/kvkk/` sayfasındaki yer tutucu, hukuk danışmanının onayladığı aydınlatma metniyle değiştirilmeden site tanıtıma açılmamalı. Form verisi yurt dışındaki bir servise gidecekse yurt dışına aktarım kuralları ayrıca değerlendirilmeli.

## Site ile ürün arasındaki sınır

Kokpit ürünü her işletme için ayrı kurulur: ayrı uygulama, veritabanı, dosya alanı, kimlik bilgileri, bağlantılar ve ayarlar; tek ve ortak ürün kodu. Bu site bu modelin dışındadır:

- Site hiçbir müşteri kurulumuna bağlanmaz, müşteri verisi okumaz, müşteri kimlik bilgisi taşımaz.
- Demo talepleri bir müşteri kurulumuna değil, Kokpit'in kendi satış tarafına (form servisi ya da ileride kendi satış servisi) gider.
- Müşteri kurulumları kendi Render projelerinde ya da ortamlarında yaşar. Bu sitenin `kokpit` projesi yalnızca tanıtım ve satış içindir.

## Bakım

- Bağımlılık güncellemesi: `npm outdated`, ardından `npm update` ve `npm run build` ile kontrol.
- Modül durumu değiştiğinde yalnızca `src/data/moduller.ts` güncellenir.
- Tasarım kaynağı: claude.ai üzerindeki "Kokpit web sitesi" tasarım tuvali. Site kodu artık asıl kaynaktır. Tuvalde yapılan bir değişiklik buraya elle taşınır.
