# Ozer'in yapılacakları (tek liste)

Sandful için Ozer'in elinden geçmesi gereken her şey burada, önem sırasıyla. Yeni iş çıkınca buraya eklenir, biten işaretlenir. Son güncelleme: 27 Aralık 2026.

## 1.2.3 (ilk bölümler ve rehber): önce bak, sonra karar ver (27 Aralık 2026'da hazırlandı)

Kod, sürüm numaraları (1.2.3; iPhone build 9, Android sürüm kodu 10) ve mağaza metinleri dalda hazır. Mağazaya hiçbir şey gönderilmedi.

- [ ] **1. Rehbere bak:** önizleme bağlantısından telefonda ilk üç bölümü oyna (ya da Xcode'da sanal telefonda; rehber yalnızca ilk kurulumda çıkar). Bakılacaklar: `TESTFLIGHT.md` 9. bölüm. Değişmesini istediğin cümle, ok ya da adım varsa yaz.
- [ ] **2. Karar:** 1.2.3 mağazalara gitsin mi? Evet dersen sıra 1.2.2 ile aynı: MacBook'ta imzalı Android paketi → Play Console'da Üretim; Xcode'lu Mac'te `sh scripts/ios-hazirla.sh` → Archive → App Store Connect.
  Yenilikler metinleri: `magaza/app-store-metinleri.md` ve `magaza/play-metinleri.md` → 1.2.3. Gizlilik sayfası, veri güvenliği formu ve App Privacy değişmez.
- [ ] **3. Yayından sonra:** Analytics'te 1.2.2 ile 1.2.3'ü sürüme göre karşılaştır (3. bölümü bitirenlerin oranı, `guide_step` adımları).

## 1.2.2 (Meta SDK): gönderim sırası (21 Aralık 2026'da hazırlandı)

Kod, sürüm numaraları ve metinler dalda hazır (`claude/clever-wright-10sbmw`). Sırayla:

- [x] **1. Gizlilik sayfası:** 21 Aralık'ta yüklendi (cPanel girişi: `investa.com.tr/cpanel` → Dosya Yöneticisi → `public_html/sandful/`). Canlı sayfa depodaki `magaza/site/privacy.html` ile bayt bayt aynı; tarih 21 Aralık 2026 · 1.2.2.
- [x] **2. Android (anahtarın olduğu MacBook):** 21 Aralık'ta imzalı paket üretildi (iCloud kopyaları temizlendikten sonra; paket denetlendi), Play Console'da Üretim'e `9 (1.2.2)` yüklendi, sürüm notu girildi,
  Veri güvenliği formunda İşlem geçmişi "Paylaşıldı" + Reklam veya pazarlama yapıldı ve ikisi birlikte **incelemeye gönderildi**.
- [ ] **2b. Android onayından sonra elle yayınla:** Play Console'da "Yönetilen yayınlama" açık. Google onaylayınca değişiklikler Yayın özeti → "Yayınlanmaya hazır olan değişiklikler" altında bekler; orada yayınlama düğmesine basman gerekir.
- [x] **3. iPhone (Xcode'lu Mac):** Pull → `sh scripts/ios-hazirla.sh` → Archive → Distribute. App Store Connect'te 1.2.2: What's New, App Review notuna ek paragraf, App Privacy'de üç satıra "Developer's Advertising or Marketing" (`magaza/app-store-metinleri.md` → 1.2.2).
  Durum (21 Aralık): paket 1.2.2 (8) Apple'a yüklendi (üç dSYM uyarısı, zararsız); 1.2.2 sayfasına metinler ve inceleme notu girildi; App Privacy'de üç satıra amaç eklendi ve yayınlandı (üçü de "Linked to the user's identity"). **İncelemeye gönderildi (21 Aralık, build 8).** Yayın şekli gönderirken "Manually release" seçiliydi; Ozer değiştirdiyse kendiliğinden çıkar, değiştirmediyse onaydan sonra "Release this version" düğmesine basması gerekir.
- [ ] **3b. iPhone onayından sonra:** yayın şekli "Manually release" kaldıysa App Store Connect'te 1.2.2 sayfasında "Release this version"a bas.
- [ ] **4. Yayından sonra:** Events Manager'da gerçek oyunculardan yükleme geldiğine bak; Duet'e Meta uygulama kampanyasının artık kurulabileceğini yaz (kampanya duraklatılmış kurulur, sen yayınlarsın).

## A. Reklam ve ölçüm yönetiminin devri (plan: `fikirler/12-sandful-reklam-otomasyonu.md`)

Karar (15 Aralık): panelleri Claude kendi tarayıcısından yönetsin; bilgisayar açık kalmasın, araya başka şirket girmesin. Bunun yolu Claude Duet (Anthropic'in kendi bulut tarayıcısı olan uygulaması).

### 1. Duet'i aç ve kılavuzu ver (~10 dk, şimdi)

- [ ] Claude Duet'i aç (Claude hesabınla; ayrı bir uygulama). Hesabında görünmüyorsa ya da Türkiye'de açılmıyorsa ekranı gönder, 3. maddeye geçeriz.
- [ ] Bağlayıcılardan Google Drive'ı bağla (kılavuzu ve raporları oradan okuyup yazacak).
- [ ] Şunu yaz: "Drive'daki Sandful Reklam klasöründe 'Duet kılavuzu: Sandful reklam ve ölçüm yönetimi' belgesini oku ve 6. bölümdeki ilk görevlerden başla. Aylık reklam tavanı: … dolar."
- [ ] Bir panel giriş isteyince Duet'in tarayıcısında kendin giriş yap (Firebase, AdMob, Play Console, Google Ads hepsi aynı Google hesabı; sonra App Store Connect ve Apple Ads). Şifreyi sohbete yazma, tarayıcı penceresine yaz.
- [ ] İlk rapor Drive'a düşünce bu oturuma "rapor geldi" yaz; gerisini buradan okurum.

### 2. Karar: aylık reklam tavanı

- [ ] Ayda en çok kaç dolar? (Öneri: 1.3 çıkana kadar 100.) Söylenmeden hiçbir harcama başlamaz. Ayrıca Google Ads'te hesap düzeyinde aylık harcama sınırı girilir (yazılım yanılırsa platform durdurur).

### 3. Duet açılmazsa: aynı iş bu oturumdan, Mac açıkken

- [ ] Mac'te Claude masaüstü uygulaması → Ayarlar → Claude Code → Remote Control'ü aç, bir klasör paylaş. Bu oturum Mac'e bağlanıp uygulamanın tarayıcısından panelleri yönetir (ortağının düzeninin aynısı; fark: Mac açıkken çalışır). Denenmedi.

### 4. Meta

- [x] İşletme portföyü, Sandful reklam hesabı (TL), Sandful sayfası, Instagram `sandfulgame`, Duet'in kısıtlı girişi (15 Aralık).
- [x] **Meta SDK için uygulama kaydı (1.3), 21 Aralık:** developers.facebook.com'da Sandful uygulaması açıldı (kullanım amacı: Meta Ads Manager ile uygulama reklamı), Android ve iOS platformları eklendi,
  App ID ile Client token alındı ve koda girildi. **App Secret hiçbir yere yazılmaz.**
- [x] Meta uygulamasında reklam hesabı (1042713595547844) yetkili (Ozer: "zaten ekli yapmıştık"); uygulama 21 Aralık'ta yayınlandı (Publish).
- [ ] Kimlikler girildi (21 Aralık); sırada: Android deneme sürümünü telefonda aç (`ANDROID.md` 8. bölüm); Mac'te iPhone'u derle (`TESTFLIGHT.md` 8. bölüm, Swift kodu ilk kez orada derlenecek).
- [x] Karar (21 Aralık): Meta SDK iPhone'da da kalır; App Store beyanı "takip: hayır". 1.3 gönderilmeden önce App Privacy'de amaç eklemesi var (`magaza/app-store-metinleri.md`).
- [ ] 1.3 yüklenmeden önce: gizlilik politikasının yeni halini siteye koy (taslak `magaza/gizlilik-politikasi.md` sonunda).

Yedek (şimdilik gerekmiyor): `araclar/reklam/ga4-aktarim.gs` (Analytics'i her gün Drive'a yazan betik). Duet panelleri okuyamazsa kurulur.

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
