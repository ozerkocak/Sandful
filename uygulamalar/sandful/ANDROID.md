# Sandful · Android (Google Play) rehberi

iPhone rehberi `TESTFLIGHT.md`; bu dosya aynı uygulamanın Android yolu. Kararlar ve nedenleri `fikirler/10-sandful-android.md`'de.
Oyunun kaynağı tek: `prototipler/01-kum-sisesi.html`. `npm run build` onu `www/` altına kopyalar, `npx cap sync android` Android projesine taşır.

| Ayar | Değer |
|---|---|
| Uygulama adı | Sandful |
| Paket kimliği (applicationId) | `com.investateknoloji.sandful` (iPhone ile aynı) |
| Sürüm | **Play'de yayında: `8 (1.2.1)`** (4 Aralık 2026 güncellemesi; 15 Aralık'ta mağaza sayfasından doğrulandı). Depoda `versionName` **1.2.1**, `versionCode` **8** (şehir binaları ve düzeltmeler; imzalı paket MacBook'ta üretilip güncelleme olarak yüklenecek). Her Play yüklemesinden önce `versionCode` 1 artar |
| En düşük Android | 7.0 (API 24); hedef API 36 |
| Ekran | Sadece dikey, durum çubuğu gizli |
| Reklam | AdMob, Android uygulaması `ca-app-pub-2387022770405877~1080974226`; geçiş `…/8576320865`, ödüllü `…/2010912519` (25 Kasım). Deneme APK'sı hep deneme reklamı ister; gerçek birimler sadece Play'den kurulan sürümde |
| Ölçüm | Firebase Analytics (proje `sandful-47489`, Android uygulaması 25 Kasım'da eklendi); reklam kimliği toplamaz |
| Satın alma | Google Play Faturalandırma, ürün `com.investateknoloji.sandful.reklamsiz` (tek seferlik) |

## Durum (25 Kasım 2026)

- [x] Oyun kodu Android'e hazır (geri tuşu, bekleyen ödeme, deneme reklamı, durum çubuğu); testler geçiyor.
- [x] Deneme APK'sı bulut ortamında derleniyor (hata ayıklama imzalı; sadece deneme reklamı gösterir).
- [ ] Gerçek telefonda ilk deneme (aşağıdaki liste).
- [x] Google Play Console hesabı var (Ozer, 25 Kasım).
- [x] Play Console'da uygulama oluşturuldu (25 Kasım; `Sandful: Relaxing Sand Art`, paket `com.investateknoloji.sandful`, Oyun, Ücretsiz).
- [x] Uygulama içeriği beyanları tamamlandı (25 Kasım): gizlilik politikası, oturum açma (kısıtlı bölüm yok), reklam (var), içerik derecelendirmesi (ESRB Everyone, PEGI 3, USK 0, IARC 3+, Brezilya 14), hedef kitle 13+, veri güvenliği, reklam kimliği (Reklam + Analiz), resmi kurum/finans/sağlık (yok), tüccar durumu (satıcı; hizmet şartları adresi boş).
- [x] Firebase Android uygulaması eklendi (25 Kasım): `resources/firebase/google-services.json`. Ölçüm reklam kimliği toplamaz (iPhone'daki ayarın karşılığı).
- [x] AdMob Android uygulaması ve iki reklam birimi açıldı (25 Kasım): `admob.json`, oyun dosyasındaki `BIRIM`, manifest.
- [x] Mac'te Android Studio kuruldu, yükleme anahtarı üretildi (`~/Anahtarlar/sandful-yukleme.jks`, alias `sandful`; depoda değil), imzalı AAB üretildi (26 Kasım).
- [x] Dahili test: `7 (1.2)` 26 Kasım 14:45'te test kullanıcılarına sunuldu (liste: `Sandful Test`).
- [x] Satıcı (ödeme) profili açıldı; Reklamsız ürünü oluşturuldu ve etkinleştirildi (satın alma seçeneği `satin-al`, 3,99 USD, Türkiye ₺199,99).
- [x] Lisans testi: `Sandful Test` listesi eklendi (Hesabı yönetme → Google Play uygulama ayarları → Lisans testi).
- [x] **İncelemeye gönderildi (26 Kasım 2026, 15:49):** üretim sürümü `7 (1.2)` (dahili testteki paket, kitaplıktan eklendi), 177 ülke + dünyanın geri kalanı, mağaza girişleri, beyanlar. **Yönetilen yayınlama açık:** onay gelince kendiliğinden yayınlanmaz, Yayın özeti'nden elle yayınlanır.
- [x] 3 Aralık 2026: AdMob'da Android uygulaması mağaza kaydına bağlandı. `app-ads.txt` doğrulaması AdMob'un taramasını bekliyor (dosya yayında, satır doğru; iPhone'da altı gün sürmüştü).
- [x] **3 Aralık 2026: Google Play'de yayında.** Ozer "18 değişikliği yayınla"ya bastı; mağaza sayfası açılıyor (`play.google.com/store/apps/details?id=com.investateknoloji.sandful`, PEGI 3, "Reklam içerir · Uygulama içi satın alma", Türkçe ekran görüntüleri). Yayındaki paket 7 (1.2).
- [x] **Google 2 Aralık 2026'da onayladı** (bildirim: "Son uygulama güncellemeniz onaylandı ve yayınlanmaya hazır"). 3 Aralık'ta Yayın özeti'nde "Yayınlanmaya hazır olan değişiklikler: 18 değişikliği yayınla" düğmesi bekliyor (yönetilen yayınlama).
  Ders: onay "Okunmamış bildirimler"de ve "Yayınlanmaya hazır olan değişiklikler" bölümünde görünür; Kontrol panelindeki "İncelemede" yazısına bakmak yetmez.
- [x] Önceki not, 2 Aralık öğlen: Google incelemesi yedinci gününde, hâlâ "İncelenmekte olan değişiklikler" (7 (1.2), ülkeler, mağaza girişleri, beyanlar). Yönetilen yayınlama açık. Dokunulmuyor; hafta sonuna kadar sonuç gelmezse Play desteğine yazılacak.
- [ ] Telefonda deneme (inceleme sürerken): dahili test bağlantısı ilk gün "uygulama bulunamadı" verdi (yeni uygulamada mağaza kaydının yayılması bekleniyor); beklerken deneme APK'sı ile 1–7. maddeler.
- [x] **1.2.1 (8) paketi**: 4 Aralık 2026'da MacBook'ta imzalandı, Play Console'da üretim sürümü olarak yüklendi ve incelemeye gönderildi (tek uyarı: kod gösterme dosyası yok, zararsız).
- [x] **1.2.1 (8) Play'de yayında** (15 Aralık 2026'da herkese açık mağaza sayfasından doğrulandı: sürüm 1.2.1, "Updated on Dec 4, 2026", sürüm notu yeni binalar).
- [x] Play mağaza girişine geliştirici web sitesi eklendi (`https://www.investa.com.tr`, 15 Aralık 2026; mağaza sayfasında görünüyor). AdMob `app-ads.txt` dosyasını bu adresten bulur; eksik olduğu için Android doğrulaması 12 gün geçmemişti.
- [ ] AdMob'da Android uygulamasının doğrulaması ("Güncellemeleri kontrol edin" basıldıktan sonra tarama bekleniyor).
  Önceki not (30 Kasım, Ozer: "bunu Android paketine de ekleyelim"): Mac'te imzalı AAB üretilip Üretim'e yeni sürüm olarak yüklenecek. `7 (1.2)` henüz yayınlanmadıysa onun yerini alır (inceleme yeniden başlar).
- [ ] Telefonda satın alma ve geri yükleme denemesi (Play'den kurulan sürümle).
- [ ] **Açık soru (26 Kasım): Android telefonda titreşim gelmedi.** Dahili test bağlantısı açıldı ve oyun telefonda çalışıyor. Henüz ayrılmadı: telefon ayarı mı (Medya/Dokunma titreşimi, pil tasarrufu, Rahatsız etmeyin), oyun mu.
  Bakılacak: Ayarlar → Titreşim kapat-aç (açarken bir kez titremeli); telefon modeli ve Android sürümü; kapak ve yıldızlarda titriyor mu.
  Not: Capacitor Haptics Android'de `selectionChanged`'i 100 ms, `impact`'i 43–60 ms dalga olarak verir (iPhone'daki kısa tıklar gibi değil). Ayarlar açıkken de sorun varsa Android'de `Haptics.vibrate({duration})` ile tarayıcı sürümündeki süreler (5–60 ms) kullanılacak ve yeni paket yüklenecek.
- [ ] Onaydan sonra: Yayın özeti → yayınla; AdMob'da Android uygulamasını mağaza kaydına bağla.
- [x] Mağaza metinleri ve görselleri hazır (`magaza/play-metinleri.md`, `magaza/play/`); mağaza girişi EN ve TR olarak Play Console'a girildi (25 Kasım).
- [x] Gizlilik ve destek sayfaları siteye yüklendi (26 Kasım; cPanel → Dosya Yöneticisi → `public_html/sandful/`). Dikkat: dosyalar `public_html` köküne değil **`sandful` klasörüne** yüklenir (kökteki `index.html` şirketin ana sayfası; 26 Kasım'da yanlışlıkla üzerine yazıldı, Ozer geri aldı). Kaynak: Mac'te içteki kopya, `…/Sandful/Sandful/uygulamalar/sandful/magaza/site/`.
- [ ] Mağaza sayfasını ve beyan formlarını doldurma, incelemeye gönderme.

## 1 · Deneme APK'sını telefona kurmak

Deneme APK'sı mağazadan bağımsızdır; bir Android telefona doğrudan kurulur.

1. APK dosyasını Android telefona indir (sohbetten ya da e-postayla kendine gönder).
2. Dosyaya dokun. Telefon "bilinmeyen kaynaktan yükleme" izni isterse sadece o uygulama için (Dosyalar ya da Chrome) izin ver.
3. Play Protect uyarırsa "Yine de yükle". Uygulama hata ayıklama imzalı olduğu için bu uyarı olağandır.

Bakılacaklar:

| # | Ne | Beklenen |
|---|---|---|
| 1 | Açılış | Çökmeden 1. bölüm açılır. Birkaç bölüm oynadıktan sonra Firebase → Realtime'da Android kullanıcısı görünür |
| 2 | Üst ve alt boşluk | Durum çubuğu görünmez; çentik ya da kamera deliği düğmelerin üstüne binmez; alttaki hareket çubuğu düğmeleri kapatmaz |
| 3 | Ses | İlk dokunuşta kum sesi ve müzik gelir |
| 4 | Titreşim | Kum akarken hafif tıklar, kapakta güçlü vuruş |
| 5 | Geri tuşu / geri hareketi | Bölümde: rafa döner. Ayarlar açıkken: ayarları kapatır. Raftayken: uygulama arka plana gider (kapanmaz) |
| 6 | Kayıt | Bir bölüm bitir, uygulamayı kapat-aç: yıldız duruyor |
| 7 | Dil | Telefon Türkçeyse Türkçe; Ayarlar > Dil ile değişiyor |
| 8 | Tanı ekranı | Ayarlar'da sürüm yazısına 5 kez dokun: ilk satırda "uygulama: android" ve dört eklentide ✓, ikinci satırda "reklam: test · ortam Sandbox", altta "Deneme reklamı: açık (otomatik)" düğmesi |
| 9 | Deneme reklamı | Geri al hakkın bitince çıkan karttan reklam izle: üstünde "Test Ad" yazan Google reklamı gelir, bitince hak verilir. Geçiş reklamı 10. bölümden sonra bölüm aralarında seyrek çıkar |
| 10 | Satın alma | Bu APK'da çalışmaz (Play'den kurulmadığı için "ürün bulunamadı" der); 5. adımda denenir |

Bir şey beklenenden farklıysa ekran görüntüsünü gönder.

## 2 · Google Play Console hesabı

- Adres: play.google.com/console. Kayıt ücreti tek seferlik 25 $.
- Hesap türü **Kuruluş** (İnvesta Teknoloji). Google kuruluş hesabında D-U-N-S numarası ve kuruluş doğrulaması ister; Apple geliştirici hesabı için alınan D-U-N-S burada da geçer.
- Kişisel hesap açma: yeni kişisel hesaplarda yayından önce en az 12 kişiyle 14 gün kapalı test şartı var.
- Doğrulama birkaç gün sürebilir; beklerken 3. ve 4. adımlar yapılabilir.
- Ödeme profili doğrulaması (24 Aralık 2026): "Hesabı yönetme > Ödeme profili > Kimliğinizi doğrulama" şirket e-postasını ve telefonunu "kuruluşunuzla ilişkili olduğunu doğrulayamadık" diye reddetti; aynı bilgileri yeniden denemek sonuç vermedi.
  Yetkilinin kimlik belgesi yüklenince durum "doğrulama işlemi devam ediyor, birkaç gün sürebilir" oldu. Google'ın yardım asistanına göre bu, geliştirici hesabının değil ödeme profilinin doğrulaması:
  oyun yayında kalır, çözülmezse yalnızca Google'dan gelecek ödemeler bekletilebilir. Kimlikteki ad, sicildeki ya da imza sirkülerindeki yetkiliyle aynı olmalı; reddedilirse vergi levhasıyla belge yükleme ya da destek kaydı (yalnızca İngilizce yanıtlanıyor).
  Aynı sayfada "%15 hizmet ücreti programına kaydolun" çağrısı var (hesap grubu + koşulların kabulü); henüz yapılmadı.

## 3 · Firebase'e Android uygulaması eklemek

1. console.firebase.google.com → **sandful-47489** → Proje ayarları (dişli) → **Uygulama ekle** → Android.
2. Android paket adı: `com.investateknoloji.sandful`. Takma ad: `Sandful Android`. SHA-1 boş kalabilir.
3. **google-services.json** dosyasını indir ve buraya gönder. Sihirbazın "SDK ekle" adımlarını geç (proje zaten hazır).

Dosya gizli değildir (iPhone'daki `GoogleService-Info.plist` gibi uygulamaya gömülür). `resources/firebase/google-services.json` olarak depoya girer;
`python3 scripts/configure-native.py` onu `android/app/` altına kopyalar.

## 4 · AdMob'da Android uygulaması ve reklam birimleri

1. admob.google.com → Uygulamalar → **Uygulama ekle** → Platform: Android → "Uygulama desteklenen bir mağazada listeleniyor mu?" **Hayır** → ad: `Sandful`.
2. Reklam birimi ekle → **Geçiş reklamı** → ad: `Bölüm sonu geçiş`.
3. Reklam birimi ekle → **Ödüllü** → ad: `Ödüllü` (ödül miktarı 1, öğe "ödül"; oyun ödülü kendi belirler).
4. Üç kimliği gönder: uygulama kimliği (`ca-app-pub-…~…`) ve iki birim kimliği (`ca-app-pub-…/…`).
5. Uygulama Play'de yayınlanınca AdMob'da uygulamayı mağaza kaydına bağla; `app-ads.txt` iPhone için zaten yayında, aynı dosya Android için de geçer.

Kimlikler 25 Kasım'da geldi ve yazıldı: `admob.json` → `android`, oyun dosyasında `BIRIM` (Android satırı), manifest (`scripts/configure-native.py`).
Yeni birimlerin reklam göstermeye başlaması bir saat kadar sürebilir; uygulama Play'de yayınlanıp AdMob'da mağazaya bağlanana kadar reklam sunumu sınırlı kalır (iPhone'da da böyle olmuştu).

## Mac'teki durum (26 Kasım 2026)

- **İki ayrı bilgisayar var** (30 Kasım'da anlaşıldı; önce "iki kopya" sanılmıştı):
  - **MacBook** (26 Kasım'da kullanılan): yükleme anahtarı burada, `~/Anahtarlar/sandful-yukleme.jks`; Android Studio ve SDK kurulu; depo `~/Documents/GitHub/Sandful/Sandful`.
  - **Öbür Mac** (30 Kasım): depo `~/Developer/Sandful`, Android SDK `~/Library/Android/sdk`, Xcode ile iPhone 1.2.1 buradan yüklendi. **Anahtar bu Mac'te yok.**
  - Anahtar olmadan imzalı paket üretilemez; yeni anahtar oluşturulmaz (Play ilk yükleme anahtarını bekler). Ya paket MacBook'ta üretilir ya da anahtar AirDrop/USB ile taşınır (e-posta, sohbet ya da depo ile değil).
  - Komutlar GitHub Desktop → Repository → Open in Terminal ile açılan pencereden verilir; paket `ls -la android/app/release/ && open android/app/release` ile bulunur, elle yol yazılmaz.
- Depo Mac'te `~/Documents/GitHub/Sandful/Sandful` altında (iCloud'la eşitlenen Belgeler klasörü; Android Studio "Project in Protected Folder" uyarısı verir, derleme çalışıyor). İzin sorunu çıkarsa `~/Developer/Sandful`'a taşınır.
- **`' ' is not a valid file-based resource name character` hatası (21 Aralık 2026, 1.2.2 paketi):** iCloud, Belgeler klasöründeki depoda çakışma kopyası üretmiş (`android/app/src/main/res/xml/config 2.xml`); Android dosya adında boşluk kabul etmez.
  Çözüm: kopyayı sil (`rm "android/app/src/main/res/xml/config 2.xml"`), başka kopya var mı bak (`find . \( -name "* [2-9].*" -o -name "* [2-9]" \) -not -path "./node_modules/*"`), paketi yeniden üret. Kalıcı çözüm depoyu iCloud dışına (`~/Developer/Sandful`) taşımak.
  Aynı gün ikinci belirti: derleme başarılı ama paketin içine eski bir oyun kopyası girmiş (`base/assets/public/index 2.html`; iCloud kopyayı `android/app/build/intermediates` içinde üretmiş). Zararsız ama gereksiz.
  Çözüm: `rm -rf android/app/build`, sonra `find www android -name "* [2-9].*" -print -delete`, paketi yeniden üret.
  **Her Play yüklemesinden önce paketi denetle** (`uygulamalar/sandful` içinde): `unzip -p android/app/release/app-release.aab base/assets/public/index.html | grep -o "Sandful 1\.[0-9.]*" | head -1` doğru sürümü yazmalı;
  `unzip -l android/app/release/app-release.aab | grep " [2-9]\."` boş dönmeli. 21 Aralık'ta ikinci üretimde ikisi de doğru çıktı.
- Android Studio Gradle için JVM 25 önerir; proje **JVM 21** ile derlenir ("Use JVM 21").
- İmzalı paket: Build → **Generate Signed App Bundle or APK…** (Build menüsünde doğrudan duran satır; 21 Aralık'ta MacBook'ta böyle) → Android App Bundle → anahtar → listede **release** satırına tıkla → Create.
  Üstündeki "Generate App Bundles or APKs → Generate Bundles" imzasız paket üretir, Play kabul etmez.
  Çıktı: `android/app/release/app-release.aab`.
- Play Console (21 Aralık 2026): yeni sürüm Test edin ve yayınlayın → Üretim; beyanlar İzleyin ve geliştirin → Politika ve programlar → Uygulama içeriği. **Yönetilen yayınlama açık:** onaydan sonra Yayın özeti'nde elle yayınlanır.
  Sürüm önizlemesindeki "kod gösterme dosyası mevcut değil" uyarısı zararsız (karartma kapalı).
- Play Console'da ürün sayfası: sol menüyü genişlet → Google Play ile para kazanın → Ürünler → Tek seferlik ürünler (dar menüde simgeye basmak tanıtım sayfasına götürür).

## 5 · Mac'te imzalı paket (AAB) ve Play'e yükleme

Bir kerelik kurulum:

1. developer.android.com/studio adresinden **Android Studio**'yu indir, kur, ilk açılışta önerilen bileşenleri (SDK) yüklet.

Her yüklemede:

1. GitHub Desktop → Sandful → dalı çek (Fetch / Pull).
2. Terminal: `cd ~/Developer/Sandful/uygulamalar/sandful && sh scripts/android-hazirla.sh` (oyunu kopyalar, Android Studio'yu açar).
3. Android Studio alt çubukta "Gradle sync" bitene kadar bekle.
4. Menü: **Build → Generate Signed App Bundle or APK… → Android App Bundle → Next**.
5. İlk seferde **Create new…**: anahtar dosyasını deponun **dışına** kaydet (örn. `~/Documents/Anahtarlar/sandful-yukleme.jks`), iki şifre belirle, alias `sandful`, geçerlilik 25 yıl, ad ve kuruluş bilgisi.
   Dosyayı ve şifreleri güvenli bir yere yedekle. Sonraki seferlerde **Choose existing…** ile aynı dosya seçilir.
6. **release** seç → **Create**. Çıktı: `android/app/release/app-release.aab`.
7. Play Console → uygulama → **Test → Dahili test → Yeni sürüm oluştur** → AAB'yi yükle. İlk yüklemede "Google Play uygulama imzalaması"nı kabul et.
8. Test kullanıcıları listesine kendi Google hesabını ekle; verilen bağlantıdan telefona kur.

Anahtar ve şifreler depoya girmez (`android/.gitignore`: `*.jks`, `*.keystore`, `keystore.properties`).
Yükleme anahtarı kaybolursa Play Console'dan sıfırlanabilir (uygulama imzalaması açık olduğu sürece).

## 6 · Reklamsız ürünü ve satın alma denemesi

Ürün ancak faturalandırma izni olan bir sürüm yüklendikten sonra açılabilir (5. adım).

1. Play Console → **Para kazanma → Ürünler → Uygulama içi ürünler → Ürün oluştur**.
2. Ürün kimliği: `com.investateknoloji.sandful.reklamsiz` (sonradan değiştirilemez). Ad ve açıklama `magaza/app-store-metinleri.md`'deki Reklamsız metinleri.
3. Fiyat: 3,99 ABD doları; Türkiye ₺199,99. **Etkinleştir**.
4. Play Console → **Ayarlar → Lisans testi**: kendi Google hesabını ekle (bu hesapla yapılan satın almalar ücretsiz deneme kartıyla geçer).
5. Dahili test bağlantısından kurulan uygulamada: Ayarlar → Reklamsız oyna → "Test kartı, her zaman onaylanır" ile satın al → reklamlar kalkar.
6. Uygulamayı silip yeniden kur → Ayarlar → Satın alımları geri yükle → ✓.
7. "Test kartı, her zaman reddedilir" ile dene: satın alma olmaz, oyun hata vermez.

Dahili testte reklamlar: Play'den kurulan sürüm kendini mağaza sürümü sayar. Reklam birimleri girildikten sonra dahili testte
tanı ekranından **Deneme reklamı**nı aç ve telefonu AdMob → Ayarlar → Test cihazları'na ekle; kendi gerçek reklamına dokunma.

## 7 · Mağaza sayfası ve beyanlar

Bütün metinler, görsellerin yerleri ve beyan cevapları `magaza/play-metinleri.md`'de (App Store'da yayında olan 1.2'nin karşılığı):

- Ana mağaza girişi: ad, kısa açıklama, tam açıklama (EN ana dil, TR çeviri).
- Görseller: `magaza/play/simge-512.png`, `magaza/play/one-cikan-1024x500.png`, `magaza/play/ekran-goruntuleri/en|tr/01–08.jpg` (1080×1920).
- Uygulama içeriği: gizlilik politikası, reklam, içerik derecelendirmesi, hedef kitle (13+), veri güvenliği, reklam kimliği.
- Gizlilik ve destek sayfaları Android'i de kapsayacak şekilde güncellendi (`magaza/site/privacy.html`, `index.html`); siteye yeniden yüklenmeleri gerekir.

Üretime göndermeden önce: dahili testte 1. bölümdeki liste ve 6. bölümdeki satın alma denemesi tamamlanmış olmalı.

## 8 · Meta SDK (1.2.2): kimlikler ve telefonda bakılacaklar

Kurallar: `fikirler/09-sandful-reklam-olcum.md` → "Meta SDK" (iPhone tarafı: `TESTFLIGHT.md` 8. bölüm). Bulutta derlendi ve sahte köprüyle sınandı; **telefonda hiç çalıştırılmadı**.

1. Kimlikler: Meta for Developers'ta Sandful uygulaması açılınca App ID ve Client token `android/app/src/main/res/values/meta.xml`'e yazılır (App Secret değil). Boşken SDK açılmaz.
2. Deneme APK'sı ya da iç test sürümü telefona kurulur, oyun açılır (internet açık, Türkiye'de).
   **Ozer'in Android telefonu yok (21 Aralık 2026).** Deneme için yol: Mac'teki Android Studio'da sanal telefon (Google Play'li sistem görüntüsü) açıp APK'yı üstüne sürüklemek, ya da birinin telefonunu ödünç almak.
3. Bakılacaklar:
   - Oyun eskisi gibi açılıyor, çökme yok (en önemli madde; SDK açılışta devreye giriyor).
   - Tanı ekranında (Ayarlar'da sürüm yazısına 5 kez dokun) `meta: eklenti ✓ · açık · kimlik ✓` yazıyor; 3. bölüm ilk kez bitince `son olay fb_mobile_tutorial_completion`.
   - Meta Events Manager'da Sandful'un Android uygulamasında birkaç dakika içinde yükleme (Install) ve uygulama açılışı görünüyor.
   - 3. bölüm ilk kez bitince "Complete tutorial", 10. bölümde "Achieve level" görünüyor; aynı bölüm yeniden oynanınca yeni olay gelmiyor.
   - Uygulama kapatılıp yeniden açılınca yine açılış olayı geliyor.
   **21 Aralık 2026, sanal telefon (Android Studio, Medium Phone API 37.0; Ozer'in Mac'inde derlendi):** oyun çökmeden açıldı; tanıda `reklam: test · ortam Sandbox · onay NOT_REQUIRED` ve `meta: eklenti ✓ · açık · kimlik ✓ · son olay -`.
   Gerçek telefonda denenmedi. Meta panelinde olayların göründüğü ayrıca doğrulanacak.
4. Yüklemeden önce: gizlilik sayfası siteye yüklenir (`magaza/site/privacy.html`, 1.2.2 metni hazır), Play'de veri güvenliği formunda tek satır değişir (`magaza/play-metinleri.md` → 1.2.2). Eski not: Play'de veri güvenliği formuna bakılır (veri türleri aynı; alıcılara Meta eklendi), `versionCode` 1 artırılır.

## 9 · 1.2.3: ilk bölümler ve rehber (27 Aralık 2026'da hazırlandı)

Kararlar: `fikirler/11-sandful-1-3.md` → 27 Aralık. Yalnızca oyun dosyası değişti; Java köprüsü, izinler ve kimlikler aynı. `versionCode` 10, `versionName` 1.2.3 projede hazır. 30 Aralık: Ozer gönderime hazırlanmasını istedi; bulutta deneme paketi derlendi (`10 (1.2.3)`), imzalı paket MacBook'ta üretilecek (adımlar `OZER-YAPILACAKLAR.md`).
Telefonda bakılacaklar iPhone ile aynı: `TESTFLIGHT.md` 9. bölüm (rehber yalnızca ilk kurulumda çıkar). Android'e özel bakılacak tek şey: rehber cümlesi ve ok, alttaki hareket çubuğunun üstünde kalıyor mu.
Gerçek Android telefonda denenmedi (Ozer'in Android telefonu yok); sanal telefonda ya da bir tanıdığın telefonunda iç test sürümüyle bakılır.

## Sanal telefonda sahnenin arkasında siyah üçgen (21 Aralık 2026): gerçek telefonda yok

> Ozer: "androidde şişenin arkasında siyahlık var arka planda o neden bozukluk mu var"

- Görülen: Android Studio sanal telefonunda (Medium Phone API 37.0, Mac) 3. bölümde sahnenin üst yarısında köşegenle kesilmiş siyah bir üçgen; huninin bir kısmını da kapatıyor, masa ve şişenin alt yarısı düzgün.
  Şişenin ön camı siyahı kırarak gösteriyor, yani siyahlık ilk geçişte (sahnenin dokuya çizildiği çoklu örneklemeli ara doku) oluşuyor.
- Meta SDK ile ilgisi yok; çizim kodu Play'deki 1.2.1 ile aynı. Sanal iPhone'da ve buluttaki yazılım çiziminde (SwiftShader) görülmedi.
- **Bilinmeyen:** yalnızca sanal telefonun grafik çevirisine mi özgü, yoksa bazı gerçek Android telefonlarda da var mı. Gerçek telefonda varsa Android kampanyasındaki erken kaybı açıklayabilir; bu yüzden kapatılmadan geçilmeyecek.
- Bakılacaklar: (1) Play Console'daki yayın öncesi raporun gerçek cihaz ekran görüntüleri, (2) Play sürümü kurulu herhangi bir gerçek Android telefon, (3) sanal telefonda başka sistem görüntüsü ya da yazılım grafiği.
  Gerçek cihazda da çıkarsa ilk şüpheli: çoklu örneklemeli ara doku (`WebGLMultisampleRenderTarget`); Android'de onu kapatıp yedek cam yoluna düşmek denenecek.
- **Sonuç (21 Aralık, Ozer: "telefonda çıkmıyormuş"):** Ozer'in bir tanıdığı gerçek Android telefonda denedi, siyahlık yok. Sanal telefonun grafik çevirisine özgü sayılıyor; kod değiştirilmedi.
  Sınır: tek telefon (modeli bilinmiyor). Başka bir gerçek cihazdan aynı görüntü gelirse yukarıdaki ilk şüpheliyle yeniden açılır. Sanal telefon görüntü denemesi için güvenilir değil; Meta ve açılış denemesi için yeterli.
