# 10 · Sandful Android

> Ozer (25 Kasım 2026): "Şimdi Sandful oyununu Android için de eklemek istiyorum."

Yeni bir oyun ya da mekanik değil: iPhone'da yayında olan 1.2'nin (130 bölüm, 8 dünya, seyrek reklam, Reklamsız satın alma, ölçüm) aynısı Google Play'e çıkar.
Oyunun kaynağı tek (`prototipler/01-kum-sisesi.html`); iki platform aynı dosyadan paketlenir. Android projesi baştan beri depoda duruyordu (`uygulamalar/sandful/android`), sadece güncel değildi.

## Değişmeyenler

- Bölümler, tohumlar, zorluk, yıldız kuralları iPhone ile birebir aynı. Yayınlanmış bölümlere dokunulmadı.
- Reklam kuralları aynı (`09-sandful-reklam-olcum.md`): ilk 10 bölümde reklam yok, banner yok, döküş sırasında hiçbir şey çıkmaz.
- Reklamsız: tek seferlik, aynı ürün kimliği (`com.investateknoloji.sandful.reklamsiz`), aynı fiyat hedefi (~3,99 $).
- Ölçüm aynı Firebase projesine (`sandful-47489`) gider; Android ayrı bir "akış" olarak görünür, olay adları ve parametreler aynıdır.
- Paket kimliği iPhone ile aynı: `com.investateknoloji.sandful`.

## Android'e özel kararlar (25 Kasım 2026)

| Konu | Karar | Neden |
|---|---|---|
| Geri tuşu / geri hareketi | Açık kartı kapatır → ayarları kapatır → bölümdeyken rafa döner → raftayken uygulamayı arka plana alır. Reklam ya da açılış animasyonu sırasında bir şey yapmaz | Android'de geri tuşu her uygulamada çalışmalı; varsayılan davranış oyunu bölümün ortasında kapatıyordu |
| Durum çubuğu | iPhone'daki gibi gizli; alttaki hareket çubuğu görünür kalır | Oyun tam ekran sakin bir sahne; hareket çubuğunu gizlemek geri hareketini zorlaştırır |
| Çentik ve kenar boşlukları | Capacitor'ın kendi çözümü (yeni WebView'da `env(safe-area-inset-*)`, eskisinde pencere dolgusu) | Oyun zaten `--safeT/--safeB` ile yerleşiyor; ek kod gerekmedi |
| Reklam birimleri | Android için AdMob'da ayrı uygulama ve iki ayrı birim açılır. Kimlikler girilene kadar oyun Android'de **hep deneme reklamı** ister (`BIRIM` boş → `REK.oto`) | iPhone birimleriyle Android'de reklam istemek AdMob kurallarına aykırı; boşken yanlışlıkla gerçek reklam isteği çıkamaz |
| Deneme ortamı | Hata ayıklama imzalı APK "sandbox" işareti yazar (`MainActivity`), oyun deneme reklamı ister. Play'den kurulan sürüm (iç test dahil) "magaza" yazar | Android'de iç test ile yayını ayırt eden güvenilir bir işaret yok (ikisi de Play'den kurulur). İç testte deneyen kişi tanı ekranından "Deneme reklamı"nı açar; ayrıca telefonlar AdMob'a test cihazı olarak eklenir |
| Bekleyen ödeme | Google Play'de ödeme "beklemede" kalabilir (nakit, banka onayı). Bekleyen satın alma reklamları **kaldırmaz**; ödeme tamamlanınca bir sonraki açılışta tanınır ve onaylanır | Onaylanmayan satın almayı Google 3 gün sonra iade eder; parası gelmemiş satın almaya da hak verilmez |
| Takip izni | iPhone'daki gibi sorulmaz; Android'de böyle bir pencere zaten yok. AB/İngiltere'de Google'ın onay penceresi (UMP) aynı şekilde çıkar | — |
| İmzalama | Yükleme anahtarını Ozer Mac'te Android Studio'da üretir; depoya girmez (`android/.gitignore`). Google Play uygulama imzalaması açık kalır | Anahtar kaybolursa Google'dan yenisi istenebilir; depoda anahtar durmaz |
| Sürüm | Android `versionName` 1.2, `versionCode` 7'den başlar; her Play yüklemesinden önce `versionCode` 1 artar | iPhone'daki derleme numarası kuralının aynısı |
| Mağaza fiyatı | Reklamsız 3,99 $; ülke fiyatları Play'in önerdiği karşılıklarla. Türkiye için App Store'daki ₺199,99 hedefi | İki mağazada aynı fiyat |

## Yapılanlar

- Oyun: `ANDROID` ayrımı, platforma göre reklam birimleri, bekleyen/onaysız satın alma, geri tuşu, durum çubuğu (hepsi `window.Capacitor.getPlatform()==='android'` arkasında; iPhone davranışı değişmedi).
- Android projesi: yedi eklenti senkron (AdMob, Firebase Analytics, Reklamsız, değerlendirme, uygulama, titreşim, tercihler); `MainActivity` deneme işaretini yazar.
- `scripts/configure-native.py`: Android için AdMob uygulama kimliğini `admob.json`'dan yazar, `resources/firebase/google-services.json` varsa uygulamaya kopyalar.
- `scripts/android-hazirla.sh`: Mac'te oyunu kopyalar ve Android Studio'yu açar (iOS'taki `ios-hazirla.sh`'ın karşılığı).
- Testler: `testler/sandful-para.js`'e Android bölümü (6b) eklendi; para 63/63, uçtan uca 32/32 (prototip ve uygulama paketi).
- Bulut ortamında deneme APK'sı ve imzasız mağaza paketi (AAB) derlenebiliyor (iPhone'un aksine).

## Sınanamayanlar (gerçek telefonda bakılacak)

Bulut ortamında Android öykünücüsü çalışmıyor; aşağıdakiler ancak telefonda görülür. Liste ve adımlar `uygulamalar/sandful/ANDROID.md`'de.

- Açılış (Firebase ayar dosyası yokken çökmemeli), ses ve titreşim, çentikli ekranda üst/alt boşluk, durum çubuğunun gizlenmesi, geri tuşu.
- Deneme reklamlarının gelmesi, AB onay penceresi.
- Satın alma: ancak Play Console'da ürün açılıp iç test sürümü yüklenince denenebilir.

## Ozer'den gerekenler

1. Google Play Console hesabı (kuruluş hesabı; yeni kişisel hesaplarda yayın öncesi 12 kişiyle 14 günlük kapalı test şartı var, kuruluş hesabında yok).
2. Firebase'de aynı projeye Android uygulaması ekleyip `google-services.json` dosyasını göndermek.
3. AdMob'da Android uygulaması ve iki reklam birimi (geçiş, ödüllü) açıp kimlikleri göndermek.
4. Mac'e Android Studio kurmak; imzalı paketi (AAB) üretip Play Console'a yüklemek.
5. Play Console'da Reklamsız ürününü, mağaza sayfasını ve beyan formlarını (veri güvenliği, içerik derecelendirmesi, reklam, hedef kitle) doldurmak; metinler ve görseller buradan hazırlanır.

## Sonra bakılacaklar

- Android ekran görüntüleri ve 1024×500 öne çıkan görsel (iPhone görüntülerinden üretilecek).
- Play mağaza metinleri (başlık 30, kısa açıklama 80 karakter) `magaza/` altına.
- Yayın sonrası: Android ve iPhone'u Firebase'de platforma göre ayrı izlemek.

## 25 Kasım 2026 (devam)

> Ozer: "Play Console var, Android telefon da buluruz. App Store'da canlıda olduğu şekilde olsun her şey Android tarafında da."

- Karar: Android, App Store'daki 1.2'nin birebir karşılığı olarak çıkar (aynı ad, açıklama, sekiz ekran görüntüsü, fiyat, beyanlar).
- Hazırlananlar: `magaza/play-metinleri.md` (ad, kısa ve tam açıklama, ürün metinleri, beyan cevapları, veri güvenliği tablosu),
  `magaza/play/` (512 simge, 1024×500 öne çıkan görsel, 1080×1920 ekran görüntüleri EN/TR).
- Gizlilik politikası ve destek sayfası Android'i de kapsar: satın alma "indirdiğiniz mağaza (App Store ya da Google Play)" tarafından işlenir. Sayfalar siteye yeniden yüklenecek.
- Play Console'da satıcı (tacir) beyanı: "Bu bir satıcı hesabı" (şirket, gelir elde ediyor). Mağaza sayfasında şirket iletişim bilgileri görünür.
- Firebase'e Android uygulaması eklendi (`google-services.json` depoda). Ölçüm Android'de de reklam kimliği toplamaz
  (`google_analytics_adid_collection_enabled=false`): gizlilik politikasındaki "uygulamaya özel kimlik" cümlesi iki platformda da doğru kalır.
- AdMob'da Android uygulaması ve iki birim açıldı (kimlikler `admob.json`'da). Artık Android de iPhone gibi davranır: deneme APK'sında deneme reklamı,
  Play'den kurulan sürümde Android'in kendi birimleri. Dahili testte tanı ekranından "Deneme reklamı" açılır.

## 26 Kasım 2026

- Play Console beyanları, mağaza girişi (EN/TR), dahili test sürümü `7 (1.2)` ve Reklamsız ürünü tamam. Fiyat App Store ile aynı: 3,99 USD, Türkiye ₺199,99 (Google ₺244,99 önermişti, elle eşitlendi).
- Mağaza görselleri için yapay zekâ beyanı: görseller oyunun gerçek ekran görüntüleri, dizilimi betikle yapıldı; karar Ozer'e bırakıldı.
- Üretim (herkese açık) sürümü henüz oluşturulmadı: önce telefonda deneme ve satın alma testi.
- Ozer: "Denemeden direkt çıksak ne olur ki?" Karar: beklemeden incelemeye gönderildi ama **yönetilen yayınlama** açık; inceleme sürerken telefonda denenecek, sorun çıkarsa yayınlamadan düzeltilmiş paket yüklenecek.
  Gerekçe: Android sürümü hiçbir gerçek cihazda çalışmadı; en pahalı risk satın almanın bozuk çıkması ve ilk yorumlar. Google'ın ilk incelemesi zaten günler sürdüğü için test beklemek gün kaybettirmiyor.
- Play Console'un yeni düzeni bildiğim menü adlarıyla uyuşmuyor; yönlendirme artık yalnızca Ozer'in gönderdiği ekranda görünenlere göre yapılıyor (Ozer: "söylediklerinin çoğunu bulamıyorum").

## 3 Aralık 2026

> Ozer: "Google Play tarafında bence biz yanlış şeylere bakıyoruz, hiç göndermemiş de olabiliriz."

- Haklı çıktı: gönderim yapılmıştı ama **Google 2 Aralık'ta onaylamış**; onay bildirimlerde ve Yayın özeti'ndeki "Yayınlanmaya hazır olan değişiklikler" bölümünde duruyordu (18 değişiklik, "yayınla" düğmesi). İnceleme 26 Kasım - 2 Aralık, altı gün sürdü.
- Öneri: 7 (1.2) şimdi yayınlansın (bir haftadır bekliyor; eksikleri görsel), satın alma Play'den kurulan sürümde lisans test hesabıyla hemen denensin, 1.2.1 (8) güncelleme olarak arkadan gelsin.
- Yayından sonra: AdMob'da Android uygulamasını mağaza kaydına bağlamak; %15 hizmet ücreti programına kaydolmak (26 Kasım bildirimi); banka hesabı doğrulaması.
- **3 Aralık 2026, 14:58: Sandful Google Play'de yayında** (1.2, paket 7). Android fikri 25 Kasım'da açıldı; dokuz günde mağazada.
  Sıradakiler: Play'den kurulan sürümde satın alma ve geri yükleme denemesi, AdMob'da mağaza bağlantısı, 1.2.1 (8) güncellemesi, %15 hizmet ücreti programı, titreşim.
- 3 Aralık 16:52, AdMob: Android uygulaması mağaza kaydına bağlandı ("mağaza bilgilerini başarıyla güncellediniz"), ama doğrulama "app-ads.txt bilgileri eşleşmiyor" dedi.
  iPhone'da 11 Kasım'da aynı ileti çıkmış, AdMob'un yeniden taramasıyla 17 Kasım'da kendiliğinden geçmişti (`08-sandful-1-2.md`). Play sayfası iki saat önce yayınlandı; en olası sebep yine tarama gecikmesi.
  Bakılacak tek şey: 26 Kasım'da site kökü yanlışlıkla ezilip geri yüklendiği için `https://www.investa.com.tr/app-ads.txt` hâlâ açılıyor mu (bulut ortamından siteye erişim yok, Ozer tarayıcıda bakacak).
  Ozer baktı: dosya yayında, satır doğru; "Güncellemeleri kontrol edin"e basıldı. Bizim tarafta yapılacak bir şey yok, AdMob'un taraması bekleniyor (~10 Aralık'a kadar geçmezse desteğe yazılır).

## 4 Aralık 2026

- Ozer MacBook'ta: depo 26 Kasım'daki kayıtta kalmıştı (`fe3f9bd`, `versionCode 7`); ilk denemede çekme olmamış, terminalde `git stash; git pull` ile güncellendi (`1cd2f43`, `versionCode 8`).
  Ders: paket üretmeden önce terminalde `versionCode` ve son kayıt birlikte kontrol edilir; "8 yazıyor" sözü yetmez, çıktı görülür.
- **1.2.1 (8) imzalı paketi MacBook'ta üretildi** (anahtar şifresi sorun çıkarmadı). Sırada: Play Console'da üretime güncelleme olarak yüklemek, anahtarı ve şifreyi yedeklemek.
- 4 Aralık 12:10 civarı: paket Play Console'a üretim sürümü olarak yüklendi (Play "8 sürüm kodu" olarak okudu), sürüm notları girildi, **incelemeye gönderildi**. Yönetilen yayınlama açık: onaydan sonra Ozer Yayın özeti'nden yayınlayacak.
  Kalanlar: anahtarın ve şifrenin yedeği, Play'den kurulan sürümde satın alma ve geri yükleme denemesi, %15 hizmet ücreti programı, banka hesabı doğrulaması, titreşim.

## 15 Aralık 2026

> Ozer (AdMob "Uygulamayı doğrula" ekranı): "Bu kısım hâlâ böyle bekliyor."

- Bu sefer beklemekle geçmeyecek; sebep bulundu. Bulut ortamına `play.google.com` ve şirket sitesi için erişim izni alındı (Ozer onayladı) ve iki taraf buradan okundu:
  - `app-ads.txt` doğru: `https://www.investa.com.tr/app-ads.txt` ve `https://investa.com.tr/app-ads.txt` Google robotu kimliğiyle 200, `text/plain`, 59 bayt, satır AdMob'un gösterdiğiyle bayt bayt aynı.
  - **Play mağaza sayfasında geliştirici web sitesi yok.** "App support" bölümünde yalnızca destek e-postası ve gizlilik politikası var. AdMob dosyayı mağaza girişindeki web sitesinin alan adında arar; adres olmayınca bulamıyor.
    iPhone'da aynı iş Marketing URL ile çözülmüştü (9-17 Kasım). `play-metinleri.md`'de web sitesi yazılıydı ama Play Console'a girilmemiş.
- Yapılacak: Play Console'da mağaza girişi iletişim bilgilerine web sitesi `https://www.investa.com.tr` (iPhone'daki Marketing URL ile aynı, kök adres). Mağaza sayfasında göründükten sonra AdMob'da "Güncellemeleri kontrol edin".
- Aynı okumada görüldü: **1.2.1 (8) Play'de yayında** (sayfada sürüm 1.2.1, "Updated on Dec 4, 2026", yeni sürüm notu).
- Ders: "beklemekle geçer" demeden önce mağaza sayfasının kendisi okunur. 3 Aralık'ta iPhone'daki gecikmeyle aynı sanıldı, 12 gün boşa beklendi.
- 15 Aralık 11:15 civarı: Ozer web sitesini ekleyip yayınladı. Mağaza sayfasında doğrulandı: "Website" satırı `https://www.investa.com.tr` olarak görünüyor. Kalan: AdMob'da "Güncellemeleri kontrol edin" ve taramayı beklemek.

