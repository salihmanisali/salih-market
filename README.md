# salihefe.info — Uygulama Marketi & CV

`salihefe.info` için geliştirilmiş, veritabanı gerektirmeyen, SEO uyumlu uygulama marketi ve CV/iletişim sitesi. Coolify üzerinde Docker ile self-hosted olarak çalışmak üzere yapılandırılmıştır.

## Özellikler

- **Uygulama Marketi (`/`):** Arama, kategori filtreleme, öne çıkan metrikler ve doğrudan uygulama bağlantıları.
- **Uygulama Detay Sayfaları (`/uygulamalar/[slug]`):** Her uygulama için dinamik meta etiketleri ve `SoftwareApplication` JSON-LD yapısal verisi.
- **İletişim & CV Sayfası (`/iletisim`):** Yazdırılabilir (`CV Yazdır / PDF`) modern özgeçmiş, kurumsal projeler, yetkinlikler ve iletişim kanalları (`Person` / `ProfilePage` JSON-LD).
- **Tam SEO Desteği:** Dinamik `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, dinamik Open Graph görseli (`opengraph-image`), canonical URL'ler ve semantik HTML.
- **Coolify Hazır:** Next.js `output: "standalone"`, multi-stage `Dockerfile` ve `/api/health` sağlık kontrolü.

## Yeni Uygulama Ekleme

Veritabanı gerekmeden yeni uygulama eklemek için `src/data/apps.ts` dosyasındaki `APPS` dizisine yeni bir kayıt eklemeniz yeterlidir. Ana sayfa, kategori filtreleri, `/uygulamalar/[slug]` detay sayfası ve `sitemap.xml` otomatik olarak güncellenir.

## CV Bilgilerini Güncelleme

CV ve iletişim bilgilerinizi `src/data/profile.ts` dosyasından dilediğiniz gibi düzenleyebilirsiniz.

## Yerel Geliştirme

```bash
npm install
npm run dev
```

Uygulama `http://localhost:3000` adresinde çalışır.

## Coolify ile Yayına Alma (Self-Hosted)

1. Bu projeyi GitHub/GitLab deponuza gönderin.
2. Coolify panelinde **New Resource → Public/Private Repository** seçin.
3. **Build Pack** olarak **Dockerfile** seçin.
4. **Domains** alanına `https://salihefe.info` yazın.
5. **Ports Exposes** değerini `3000` olarak bırakın.
6. **Healthcheck** yolunu `/api/health` (Port `3000`) olarak yapılandırın.
7. **Deploy** butonuna tıklayın.
