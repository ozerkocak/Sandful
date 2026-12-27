# CLAUDE.md

Sandful oyununun deposu (`ozerkocak/Sandful`, önceki adı Game-Ideas); rahatlatan, akışı olan, kısa düşündüren mobil oyun fikirleri ve prototipleri de burada. Sahibi: Ozer (İnvesta Teknoloji).
İlk oyun Domino Chase ayrı bir repoda (`ozerkocak/Domino-Game-`); oradan çıkan dersler bu repoya taşındı.

## Önce oku

- `TASARIM-ILKELERI.md`: Bütün oyunlar için değişmeyen şartlar, Domino'dan çıkan dersler, reddedilmiş yönler, ses ve titreşim rehberi.
  Yeni fikir önermeden önce mutlaka oku; reddedilmiş yönleri tekrar önerme.
- `TRENDLER.md`: Referans alınan güncel oyunlar ve her birinden ne alınıp ne alınmayacağı.
- `fikirler/`: Fikir turları ve Ozer'in seçimleri.

## Çalışma şekli

- Konuşma dili Türkçe. Oyunlar ise global: uygulama adı ve mağaza İngilizce, arayüz İngilizce + Türkçe (telefon diline göre).
- Yeni bir oyun fikrini koda dökmeden önce tek sayfalık bir açıklama yaz (`fikirler/`) ve Ozer'in onayını al.
  Onaylanmış bir fikri geliştirirken sıfırdan yazmak yerine mevcut dosyayı adım adım iyileştir.
- Her geri bildirimi ve verilen kararı ilgili fikir dosyasına ve gerekirse `TASARIM-ILKELERI.md`'ye işle.
- Prototipler `prototipler/NN-isim.html` altında tek dosyalık HTML'dir (numara bütün oyunlar arasında sıralı); telefonda tarayıcıda açılarak oynanır.
- 3D prototipler three.js r128 kullanır (`https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`).
- Ses Web Audio ile sentezlenir. Titreşim tarayıcıda `navigator.vibrate`, uygulamada Capacitor Haptics ile yapılır (iOS Safari `vibrate` desteklemez).
  iPhone'da Web Audio ilk dokunuşta sessiz kalabilir: Domino Chase'teki `htmlAudioUnlock` gibi kısa bir sessiz WAV çal, sesi her dokunma aşamasında (pointerup/touchend/click) açmayı dene.
- Sandful'da 31. bölümden sonrası üretilir: tarifler `araclar/uretici.js`'te, botların seçtiği tohumlar `araclar/yol.json`'da; ikisi `node araclar/yol-gom.js` ile oyun dosyasına gömülür
  (oyun dosyasındaki `<uretici>` ve `<yol>` bölümlerini elle değiştirme). Yeni bölüm seçmek için `araclar/uretici-sec.js`, 3D önizleme için `araclar/uretici-onizleme.js`.
  Yayınlanmış bir bölümün tarifini ya da tohumunu değiştirme (oyuncunun oynadığı bölüm değişir); yeni içerik yeni tarif ya da yeni tohumla eklenir.
- Sandful'da ilk bölümler (1.2.3): ilk 10 bölüm kapısız (`KAPISIZ`), yıldız eşikleri bölüme göre (`TH_ILK`), ilk üç bölümde rehber (`REH`; yalnızca bölüm ilk kez oynanırken, botlarda yok).
  Rehbere dokununca oku izleyen deneme oyuncusuyla ölç (uçtan uca testin 6. bölümü); ok düz katmanda çıkmaz (`fikirler/11-sandful-1-3.md`, 27 Aralık).
- Uygulamaya dönüşen oyun `uygulamalar/<oyun-adi>/` altına Capacitor paketi olarak girer (Domino Chase'teki `uygulama/` yapısı örnek alınır).
  Ozer TestFlight'a Domino'daki gibi yükler: GitHub Desktop'tan dalı çeker, Mac'te `scripts/ios-hazirla.sh` ve Xcode Archive. Codemagic sadece yedek yol.
  Her yeni yüklemeden önce iOS projesindeki `CURRENT_PROJECT_VERSION`'ı 1 artır.
- Sandful Android (3 Aralık 2026'dan beri Google Play'de): aynı Capacitor paketi (`uygulamalar/sandful/android`), rehber `uygulamalar/sandful/ANDROID.md`, kararlar `fikirler/10-sandful-android.md`.
  Yükleme anahtarı Ozer'in MacBook'unda (`~/Anahtarlar/sandful-yukleme.jks`); imzalı paket ancak orada üretilir. Play Console'un menüleri sık değişiyor: Ozer'e yalnızca gönderdiği ekranda görünenleri tarif et.
  Oyundaki Android ayrımları `ANDROID` sabitinin arkasında; iPhone davranışını değiştirme. Her Play yüklemesinden önce `android/app/build.gradle`'daki `versionCode`'u 1 artır.
  Bulut ortamında derlenir: Android SDK `/opt/android-sdk` (yoksa `dl.google.com`'dan komut satırı araçları + `platforms;android-36` + `build-tools;36.0.0`),
  `ANDROID_HOME=/opt/android-sdk ./gradlew assembleDebug --max-workers=2`. Maven Central vekil üzerinden 429 verirse bekleyip yeniden dene. Öykünücü çalışmaz (KVM yok).
  Yükleme anahtarı ve şifreleri depoya girmez.
- Meta SDK (1.2.2'den beri): Android'de köprü `android/app/src/main/java/.../MetaPlugin.java`, kimlikler `android/app/src/main/res/values/meta.xml`;
  iPhone'da yerel eklenti `uygulamalar/sandful/eklentiler/sandful-meta`, kimlikler `ios/App/App/Info.plist`. Oyunda `META`. Kimlik boşken kapalı.
  Yalnızca rıza gerekmeyen ülkede açılır, kendiliğinden açılmaz; kurallar `fikirler/09-sandful-reklam-olcum.md`. App Secret depoya ve sohbete girmez.
  Ozer sormadan mağazaya yeni sürüm gönderilmez.

## Test

- Headless Chromium + Playwright çalışır, ama SwiftShader ile ~3 FPS verir; oyun saati yavaş akar.
  Bu yüzden prototiplerde `window.__game` test kancaları bulunur (`setTS(0)` ile gerçek zamanı durdur, `sim(ms)` ile mantığı ilerlet, `state()` ile durumu oku).
- CDN bulut ortamında engelli olabilir. three.js'i `npm install three@0.128.0` ile kurup Playwright'ta `page.route` ile yerel dosyaya yönlendir.
- WebGL'li ekran görüntüsü için Chromium'u `--use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist` ile aç. Botlar ve mantık testi için three.js isteğini `route.abort()` ile kes; oyun 3D'siz de çalışır.
- SwiftShader'da three.js PMREM ortam yansıması (`PMREMGenerator`) bütün PBR malzemeleri siyah yapıyor; bazı telefonlarda da olabilir. Yansıma için 6 tuvalden `CubeTexture` kullan.
- Sesi dinleyemediğin için spektrumunu ölç (sentez kodunu Node'da çalıştır, merkez frekans ve 500 Hz altı enerji). Gerekirse örnek WAV yaz.
- Uygulamaya göndermeden önce uçtan uca testi koş: `NODE_PATH=$(npm root -g) node testler/sandful-e2e.js` (uygulama derlemesi için sona `uygulamalar/sandful/www/index.html` ekle).
  Reklam, satın alma ve ölçüm kuralları sahte eklentilerle ayrı sınanır: `NODE_PATH=$(npm root -g) node testler/sandful-para.js` (kurallar `fikirler/09-sandful-reklam-olcum.md`).
  iPhone derlemesi bulut ortamında yapılamaz; eklenti ya da iOS ayarı değişince Ozer'e Mac'te ne deneyeceğini `uygulamalar/sandful/TESTFLIGHT.md`'ye yaz.
  Android'de telefonda bakılacakları `uygulamalar/sandful/ANDROID.md`'ye yaz.
- Zorluk ayarı için farklı oyuncu profilleriyle (hiç dokunmayan, kusursuz, insan gibi geç kalan, dağınık) bot simülasyonu çalıştır.
  Bölümler ilk başta kolay olmalı; zorluk ilerleyen bölümlerde açılmalı ve strateji fark yaratmalı.
  Sandful'da: `NODE_PATH=$(npm root -g) node araclar/bot-kos.js '[14,30]' 3` (beş profil, tohumlu). Nadir felaketler ortalamada görünmez;
  mekaniğe dokununca ilgili bölümleri `araclar/bot-kuyruk.js <bölüm> 200` ile çok kez oynat ve en kötü koşulara bak.
