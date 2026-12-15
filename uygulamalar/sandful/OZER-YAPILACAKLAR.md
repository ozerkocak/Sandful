# Ozer'in yapılacakları (tek liste)

Sandful için Ozer'in elinden geçmesi gereken her şey burada, önem sırasıyla. Yeni iş çıkınca buraya eklenir, biten işaretlenir. Son güncelleme: 15 Aralık 2026.

## A. Otomasyon kurulumu (plan: `fikirler/12-sandful-reklam-otomasyonu.md`)

### 1. Veri bağlantısı (~5 dk, şimdi)

- [ ] `script.google.com` → **Yeni proje**. Açılan kod alanındaki her şeyi silip `araclar/reklam/ga4-aktarim.gs` dosyasının tamamını yapıştır
      (kopyalamak için: https://raw.githubusercontent.com/ozerkocak/Sandful/claude/clever-wright-10sbmw/araclar/reklam/ga4-aktarim.gs).
- [ ] Soldaki **Hizmetler**'in yanındaki artıya bas; listeden **Google Analytics Data API**'yi ekle. Aynı yoldan **Google Analytics Admin API**'yi de ekle.
- [ ] Üstteki işlev listesinden **kur**'u seç, **Çalıştır**'a bas, izin penceresinde Firebase'i açtığın Google hesabını seçip izin ver.
- [ ] Bitti. Drive'daki `Sandful Reklam` klasörüne `ga4-…csv` dosyaları düşer; gerisi buradan okunur. Takılırsan ekranı gönder.

### 2. Karar: aylık reklam tavanı

- [ ] Ayda en çok kaç dolar? (Öneri: 1.3 çıkana kadar 100.) Tavanın içinde kararları oturum verir, aşan her şey sana sorulur.

### 3. Google Ads (Android) — veri bağlantısı çalışınca

- [ ] Google Ads hesabı ve ödeme yöntemi; Firebase-Google Ads bağlantısı; betiğin yapıştırılması. Adımlar o gün yazılacak.

### 4. Meta — 1.3 ile

- [ ] İşletme hesabı, reklam hesabı, Sandful sayfası, Instagram `sandfulgame`, sistem kullanıcısı anahtarı (güvenli formla). Otelde kullandığınız işletme hesabı ve kurulum biliniyorsa aynı düzen kopyalanır.

## B. Bekleyen kontroller (toplam ~10 dk)

- [x] ~~Play'de 1.2.1 (8) yayında mı?~~ Yayında (15 Aralık'ta mağaza sayfasından doğrulandı).
- [x] ~~Play Console'da mağaza girişine web sitesi~~ Eklendi; 15 Aralık'ta mağaza sayfasında görünüyor.
- [ ] **AdMob → Uygulamayı doğrula → "Güncellemeleri kontrol edin"** (Android). Sonuç birkaç gün sürebilir.
- [ ] **Firebase → Proje ayarları → Entegrasyonlar:** Google Play bağlı mı? (Android satışları gelir olarak görünsün.)

## C. Android'de açık işler

- [ ] Play'den kurulu sürümde **satın alma ve geri yükleme denemesi** (lisans test hesabı; ödeme penceresinde "Test kartı, her zaman onaylanır" yazmalı). ~10 dk.
- [ ] **Yükleme anahtarının yedeği:** MacBook'taki `~/Anahtarlar/sandful-yukleme.jks` dosyası USB ya da AirDrop ile ikinci bir yere; şifre bir şifre yöneticisine. ~5 dk.
- [ ] **%15 hizmet ücreti programı** (Play Console, 26 Kasım bildirimi). ~10 dk.
- [ ] Ödemeler profilinde **banka hesabı doğrulaması**.

## D. Tarihli işler (App Store Connect)

- [ ] **15 Ocak 2027'den önce:** yaş anketindeki iki yeni soru.
- [ ] **31 Ocak 2027'den önce:** Çin ana karasını satış ülkelerinden çıkarmak.

## Ozer'den bir şey gerektirmeyenler (bu oturumda)

Reklam metinleri ve videolar, Play mağaza sayfası deneyi tasarımı, haftalık okuma, 1.3 (bildirim, Galeri, Günün şişesi, atölye), Android titreşim araştırması.
