# İklimistan

Çocuklara ve gençlere iklim değişikliğini anlatan mobil eğitim uygulaması prototipi. Karbon ayak izi hesabı, içerik kütüphanesi ve bilgi yarışması içerir.

*A React Native prototype that teaches young people about climate change through a footprint calculator, a content library and quizzes.*

| Ana sayfa | İklim ve Biz | Karbon ayak izi |
|---|---|---|
| <img src="docs/screenshots/anasayfa.png" width="220"> | <img src="docs/screenshots/iklim-ve-biz.png" width="220"> | <img src="docs/screenshots/karbon-ayak-izi.png" width="220"> |

| Sonuç | Kütüphane | Quiz |
|---|---|---|
| <img src="docs/screenshots/karbon-sonuc.png" width="220"> | <img src="docs/screenshots/kutuphane.png" width="220"> | <img src="docs/screenshots/quiz.png" width="220"> |

## Özellikler

- **Ayak izi:** Üç soruda karbon ayak izi tahmini ve "kaç dünya gerekir" sonucu
- **Bilgi yarışması:** Üç kategori, anında doğru/yanlış geri bildirimi
- **Kütüphane:** Kitap, öykü ve film önerileri
- **İklim ve Canlılar:** Risk altındaki türler
- **Günlük görevler:** Tamamlandıkça puan kazandıran küçük alışkanlıklar

## Kurulum

```bash
npm ci
npx expo start
```

Teknolojiler: Expo SDK 54, React Native, React Native Paper, React Navigation. Fotoğraflar Unsplash'ten yüklendiği için internet bağlantısı gerekir.

## Durum

Bu bir prototiptir:

- Seviye, başlangıç puanı ve hava kalitesi örnek değerlerdir. İlerleme kaydedilmez.
- Oyun ekranı tasarım aşamasındadır, oyunların kendisi henüz yoktur.
- Ayak izi sonucu farkındalık amaçlı basit bir tahmindir, bilimsel hesap değildir.

## Sonraki adımlar

- İlerlemeyi cihazda saklamak
- Atık Ayrıştırıcı oyununu geliştirmek
- Hava kalitesini gerçek bir servisten almak
