# 12 · Sandful reklam ve ölçüm otomasyonu

> Ozer (15 Aralık 2026): "Kendi otelimizde bütün reklamları AI ile yapıyoruz... bütçe ayarlama... otomatik olarak yapılıyor. Aynı mantıkla bu düzeni Sandful için de oluşturmak istiyorum.
> Benim giriş yapıp sen tarif ettikten sonra ayarlamam hem uzun sürüyor hem de optimizasyonu sağlamakta zorlanırız. Bu zamana kadar açtığımız Firebase Analytics, Meta vs. hepsini senin yönetmeni istiyorum."

Karar: ölçüm ve reklam panellerini Ozer değil bu oturum yönetir. Ozer her platformda **bir kez** bağlantıyı kurar; sonrası otomatik. Ekran görüntüsüyle adım adım tarif yolu yalnızca kurulumda ve takılınca.
14 Aralık'taki "Duet rapor toplasın" önerisi yedek yola düştü; asıl yol aşağıdaki doğrudan bağlantılar.

## Nasıl çalışır

| Parça | Bağlantı | Gizli anahtar nerede |
|---|---|---|
| Firebase Analytics (iPhone + Android; AdMob geliri ve satın alma dahil) | Ozer'in Google hesabında çalışan küçük bir Apps Script her sabah raporları Drive'daki `Sandful Reklam` klasörüne yazar; oturum Drive bağlantısıyla okur | Hiçbir yerde: betik Google'ın içinde, Ozer'in izniyle çalışır; yalnızca okur |
| Google Ads (Android uygulama kampanyası) | Google Ads hesabının içinde çalışan betik: raporu Drive'a yazar, Drive'daki komut dosyasını (bütçe, teklif, aç/kapat) uygular | Hiçbir yerde; betikte sabit günlük tavan |
| Meta (Facebook, Instagram) | Meta'nın reklam API'si; sistem kullanıcısı anahtarı bu oturumun ortamına **güvenli formla** kaydedilir (sohbete yazılmaz, oturum değeri göremez) | Ortamın ağ sırlarında; yalnızca `graph.facebook.com` isteklerine eklenir |
| Karar ve kayıt | Zamanlanmış görev her gün veriyi okur, kurallara göre değişiklik yapar, depoya günlük yazar, haftada bir özet bildirir | — |

Bulut ortamındaki bu oturum sürekli açık değildir; zamanlanmış görev uyandırır. Ozer'in bilgisayarının açık olması gerekmez.

## Aşamalar

1. **Veri (şimdi).** `araclar/reklam/ga4-aktarim.gs`: günlük kullanıcı, olaylar, bölüm hunisi, reklam olayları, elde tutma, kaynak, sürüm. Ozer'in işi ~5 dk: betiği yapıştırıp bir kez çalıştırmak.
   Bu aşama reklamdan bağımsız değerli: 1.3 kararları (ilk bölümlerdeki kayıp, ertesi gün dönüşü) artık her gün güncel veriyle verilir.
2. **Google Ads, Android.** Uygulamaya kod gerekmez (Firebase zaten içinde). Gerekenler: Google Ads hesabı ve ödeme yöntemi (Ozer), Firebase-Google Ads bağlantısı (Ozer, bir kez), betik (buradan). Reklam metinleri ve videolar buradan.
3. **Meta.** Gerekenler: işletme hesabı, reklam hesabı, Sandful sayfası ve Instagram hesabı (`sandfulgame`, 15 Aralık'ta açılıyor), Meta uygulama kaydı, sistem kullanıcısı anahtarı.
   Yükleme için optimizasyon uygulamada Meta SDK ister: 1.3 ile eklenir ve iki mağazada gizlilik beyanları güncellenir. SDK'sız yalnızca "bağlantı tıklaması" kampanyası olur; para harcamaya değmez.
4. **Apple arama reklamları API'si.** Yalnızca Apple'da yeniden reklam kararı çıkarsa.

## Para ve güvenlik kuralları

- **Aylık tavanı Ozer belirler.** Tavanın içinde kampanya açma, bütçe ve teklif değiştirme, durdurma kararlarını oturum kendisi verir ve bildirir; tavanı aşan her şey Ozer'in onayıyla.
- **Tavan platformda da sabitlenir:** Meta'da hesap harcama sınırı, Google Ads'te betiğin içindeki sınır ve kampanya bütçesi. Oturum ya da betik hata yapsa bile sınır aşılamaz; bu sınırları yalnızca Ozer değiştirir.
- **En az yetki:** Meta anahtarı yalnızca Sandful reklam hesabına; Analytics betiği salt okunur.
- **Anahtarlar ayrı bir "Sandful" ortamında** saklanır (Ozer'in diğer projelerinin oturumları görmesin). Depoya, sohbete, Drive'a anahtar girmez.
- **Her değişiklik depoya yazılır** (`uygulamalar/sandful/magaza/reklam/gunluk.md`): ne değişti, neden, önceki değer.
- **Durdurma:** Ozer Meta'da anahtarı iptal eder ya da Google Ads'te betiği kapatır; ikisi de tek tık.
- Her denemenin başında bitiş tarihi ve durdurma koşulu yazılır.

## Dürüst sınırlar

- Otomasyon birim ekonomisini değiştirmez. Bugünkü sayılar: iPhone'da indirme 6,50 $, oyuncu başına gelir ~0,01-0,08 $. Otelde her rezervasyon büyük gelir; burada optimize edilecek değer henüz sentler düzeyinde.
  Küçük bütçeyle platformların öğrenme eşiği de (haftada onlarca dönüşüm) zor aşılır. Sistem şimdi ölçümü ve küçük denemeleri hızlandırır; asıl getirisi 1.3 geri dönüşü ve geliri yükselttiğinde gelir.
- App Store Connect ve Apple Ads için otomatik bağlantı şimdilik yok (anahtarın oturumun içinde durması gerekir); iPhone verisi Firebase'den gelir.
- Betikler burada sahte servislerle sınandı, gerçek hesapta ilk kez Ozer çalıştırınca görülecek; hata olursa `ga4-durum.json` dosyasına yazılır ve buradan okunur.

## Ozer'den bir kez gerekenler

Güncel liste: `uygulamalar/sandful/OZER-YAPILACAKLAR.md`.

## 15 Aralık (devam): doğrudan bağlayıcılar

> Ozer: "Senin direkt bu programlara girip devamlı analiz, iyileştirme yapacağın bir sistem daha iyi olmaz mı?"

Evet; mümkün olan yerde betik köprüsü yerine **bağlayıcı** (Claude ayarlarından bir kez bağlanan hesap; oturum araç olarak okur ve değiştirir) tercih edilir. Bakıldı (Claude bağlayıcı dizini ve web; hiçbiri denenmedi):

| Platform | Doğrudan yol | Not |
|---|---|---|
| Meta reklamları | Meta'nın kendi sunucusu (`mcp.facebook.com/ads`; raporlama, kampanya oluşturma ve düzenleme; Nisan 2026'da çıktığı yazılıyor) | Araya üçüncü taraf girmez. Claude'a özel bağlayıcı olarak eklenir. Doğrulanacak |
| Google Ads | Google'ın kendi sunucusu var ama kendi makinende çalıştırılıyor ve yazma yetkisi çok sınırlı | Pratikte ya üçüncü taraf bağlayıcı ya da hesabın içindeki betik |
| Google Analytics (Firebase) | Google'ın kendi sunucusu var, salt okunur, yine kendi makinende çalışır | Pratikte ya üçüncü taraf bağlayıcı ya da yazılan Apps Script |
| Hepsi tek yerden | Claude dizinindeki üçüncü taraf köprüler: Supermetrics, Windsor.ai (köklü veri şirketleri), Adspirer, Opus Growth (tanınmıyor) | Okuma ve kampanya yönetimi. Ücretli (Windsor ~19 $/ay'dan, sınırlı ücretsiz katman; Supermetrics abonelik ya da deneme). Hesaplara erişimi o şirket tutar |

Değerlendirme: üçüncü taraf köprü en az uğraştıran ve en "doğrudan" yol, ama 11 Aralık'taki "başkasına yetki vermeyelim" kuralına değiyor (kişi değil yazılım, yine de erişim başka bir şirkette durur). Karar Ozer'in.
Öneri: Meta için resmî bağlayıcı; Google tarafı için otelde kullanılan araç neyse o (zaten ödeniyor ve deneniyorsa); otelde böyle bir araç yoksa önce ücretsiz ve üçüncü tarafsız yol (yazılan betik), Google Ads denemesi büyürse köprü.
Platform tarafındaki harcama sınırları hangi yol seçilirse seçilsin girilir.
Reklam metinleri hazır: `uygulamalar/sandful/magaza/reklam/google-ads-metinler.md`.

## 15 Aralık (karar): tarayıcıdan yöneten ajan, üçüncü şirket yok

> Ozer: "Ortağım Chrome'da açmış her şeyi, giriş yapmış; Claude oradan okuyor, yönetiyor, kampanya açıyor, rapor yazıyor. Ben de bu tarz bir şey olsun diyorum; sen her şeyi yönet. Onun yaptığında bilgisayar sürekli açık kalıyor; bunun daha gelişmiş halini yapalım. Araya ikinci, üçüncü şirket sokmaya gerek kalmadan."

Bu karar yukarıdaki iki yolu da değiştirir: üçüncü taraf köprüler (Supermetrics, Windsor vb.) elendi; betik köprüsü yedeğe düştü.

- Ortağın düzeni: Chrome'daki Claude eklentisi. Kendi tarayıcısında, kendi girişleriyle çalışır; bilgisayar açık kalmak zorunda.
- Bilgisayarsız karşılığı: **Claude Duet** (Anthropic'in; kendi bulut bilgisayarı ve tarayıcısı var, Ozer o tarayıcıda panellere bir kez giriş yapar, izleyip devralabilir; ödeme ve silme gibi işlerde onay ister). Araya Anthropic dışında şirket girmez.
  Denenmedi; Türkiye'de ve Ozer'in hesabında açık mı, girişler görevler arasında kalıyor mu bilinmiyor. İlk denemede bakılacak.
- Bu Claude Code oturumunun tarayıcısı yok (giriş yapılacak bir pencere açamaz). İş bölümü: Duet panellerde el; bu oturum oyun, strateji, reklam görselleri ve Duet'in raporlarının yorumu. İkisi Drive'daki `Sandful Reklam` klasöründen konuşur:
  kılavuz (`uygulamalar/sandful/magaza/reklam/duet-kilavuz.md`, Drive'da "Duet kılavuzu: Sandful reklam ve ölçüm yönetimi") bu oturumdan yazılır, raporlar (`rapor-YYYY-AA-GG`, `gunluk`) Duet'ten gelir.
- Duet açılmazsa: bu oturum Ozer'in Mac'ine Remote Control ile bağlanıp Claude masaüstü uygulamasının tarayıcısını kullanabilir (ortağın düzeninin aynısı, Mac açıkken). O da denenmedi.
- Para kuralları aynı: tavan söylenmeden harcama yok; yeni kampanya duraklatılmış kurulur, Ozer onaylar; platformda hesap düzeyinde harcama sınırı girilir.

## 15 Aralık: bütçe tavanı sabit değil, sonuca bağlı (öneri, Ozer'in onayı bekleniyor)

> Ozer: "Aylık limiti geri dönüşlere, reklam yapısına göre beraber dizayn etmeliyiz. En optimum şekilde."

Ölçü tek sayı: **geri dönüş oranı = yüklemenin ilk 7 günde getirdiği gelir (reklam + satın alma) / yükleme başına maliyet**, ülke ve platform bazında.
Bugün iPhone ABD'de bu oran ~%1 (0,08 $ / 6,50 $). Android'de hiç ölçülmedi.

| Aşama | Ne zaman | Bütçe | Soru |
|---|---|---|---|
| 1. Ölçüm | Şimdi | Tek seferlik 50 $ (Android, Türkiye, 5 $/gün, 10 gün) | Yükleme maliyeti, ertesi gün dönüş, ilk üç bölümdeki kayıp, yükleme başına gelir |
| 2. Sürüm denemesi | Her yeni sürümde (ilki 1.3) | Sürüm başına en çok 50 $, aynı kampanya | Sürüm dönüşü ve geliri iyileştirdi mi (önce/sonra) |
| 3. Ölçekleme | Bir ülkede oran %50'yi geçince | Günlük bütçe üç günde bir %20 artar, oran düşerse aynı hızla iner; ilk tavan ayda 300 $ | Oran büyürken korunuyor mu |
| 4. Kendini ödeyen | Oran %100'ü geçince | Tavanı Ozer yeniden belirler | - |

- Aşama 3'e kadar aylık toplam 100 $'ı geçmez. Aşama atlaması Ozer'in onayıyla olur.
- 50 $'ın gerekçesi: ertesi gün dönüşü ±4-6 puan hassasiyetle ölçmek için 170-300 yükleme gerekir; Türkiye'de Android yükleme maliyeti 0,15-0,30 $ tahmin ediliyor (tahmin; ilk üç günde ölçülecek). Üç gün sonunda 1 $'ın üstündeyse durur.
- Oranı reklam bütçesi değil oyun büyütür. Bugünkü yapı: geçiş reklamı 10. bölümden sonra, oyuncuların ~%40'ı ilk üç bölümde bırakıyor; çoğu oyuncu hiç reklam görmüyor. 1.3'teki kaldıraçlar: ilk bölümlerde hoşgörü, bildirim, Günün şişesi (dönüş), ödüllü yeniden deneme (gelir).
  Geçiş reklamını öne çekmek ya da sıklaştırmak önerilmiyor (sakin oyun; önce ödüllü reklamın etkisi ölçülür).
- Dürüst beklenti: oran bugün yüzde birkaç. %50 için oyuncu başına gelirin 10 kat civarı artması ya da çok ucuz bir ülke bulunması gerekir. O zamana kadar harcama kazanç değil ölçüm aracıdır.

## 15 Aralık: Duet çalışıyor; Meta girişi kişisel hesapla değil

- Duet önce Ozer'in Mac'indeki Chrome'u istedi (reddedildi), sonra kendi bulut tarayıcısında ilerledi. Girişler o tarayıcıda kalıyor (Anthropic'in yazısına göre; şifreyi ve çerezleri model görmüyor, tarayıcı ayrı bir bulut makinesinde; ürün araştırma önizlemesi).
- Ozer: otelde (Tiny Town Kuyucak) Meta tarafı kişisel Facebook ile değil, otelin Instagram hesabıyla yürüyor. Sandful'da da aynısı: Duet'in tarayıcısına yalnızca `sandfulgame` Instagram hesabıyla girilir; kişisel Facebook ve otelin hesabı o tarayıcıya girmez.
- Doğrulanacak: uygulama yükleme hedefli kampanya (yüklemeyi ölçen) Meta'da uygulamanın kaydını ve oyunda Meta SDK'sını ister; kayıt için Facebook hesabı gerekebilir. Yalnızca Instagram hesabıyla yapılabilen: paylaşım, öne çıkarma ve mağaza sayfasına trafik reklamı (yükleme Meta'da görünmez, mağaza sayılarından okunur).
- 15 Aralık: İnvesta Teknoloji A.Ş. portföyünde "Sandful" Facebook sayfası oluşturuldu (Disk Clash ve travolo.io ile aynı portföy). Kapak ve profil görseli: `uygulamalar/sandful/magaza/sosyal/` (`scripts/sosyal-gorsel.js` üretir).
  Plan: Sandful'a ayrı reklam hesabı ve harcama sınırı; Duet için yalnızca Sandful varlıklarını gören kısmi yetkili kullanıcı. Sırf bunun için ikinci kişisel Facebook profili açılmaz (Meta kuralı; kısıtlama portföye sıçrayabilir).
- 15 Aralık (devam): Instagram `sandfulgame` açıldı (kategori Oyunlar/Oyuncaklar) ve sayfaya bağlandı; kapak ve profil görseli yüklendi. Sırada: ayrı reklam hesabı, harcama sınırı, Duet kullanıcısı.
- 15 Aralık (Meta kurulumu): Instagram bağlanınca `sandfulgame` portföye **tam yetkili** kullanıcı olarak eklenmişti (portföyü silebilecek kadar); Ozer bunu kısmi erişime (Basic, Finance kapalı) indirdi.
  "Sandful" adlı ayrı reklam hesabı açıldı (Disk Clash'inkinden ayrı). `sandfulgame` kullanıcısına atananlar: Sandful reklam hesabı (kampanya yönetimi + performans görüntüleme; hesap yönetimi yok) ve Instagram hesabı.
  Duet Meta'ya yalnızca `sandfulgame` Instagram girişiyle girecek. Kart ve hesap harcama sınırı Ozer'in kendi girişinde kalır. Ders: Instagram'ı portföye bağladıktan sonra Users → People'da verilen yetkiye bakılır.
- 15 Aralık (karar, Ozer): Meta'daki Sandful reklam hesabı TL; hesap harcama sınırı aylık, 100 doların TL karşılığı ("50 az geliyor bana, 100 yapalım"). Sınırı yalnızca Ozer değiştirir. Duet kılavuzuna 3a bölümü (Meta) eklendi.
- 15 Aralık (düzeltme): Ozer Meta hesap harcama sınırını aylık 15.000 TL girdi (100 $ konuşulmuştu; kur bu oturumda bilinmiyor, bilinen kurlarla 100 $'ın epey üstünde). Emniyet sınırı olarak kayda geçti; kampanya bütçeleri ayrıca onaylanır.

## 16 Aralık: Duet'in ilk kampanyaları (Duet'in mesajından; panellerden doğrulanmadı)

- Duet iki kampanya açtığını bildirdi; ikisi de 28 Aralık'ta başlıyor, 6 Ocak'ta bitiyor, henüz harcama yok.
  Google Android Türkiye: günlük 250 TL, en çok 49 $. Apple Ads iOS Türkiye: günlük 2 $, en çok 18 $.
- Duet'in andığı aylık tavan 75 $; 8 $'ı Meta'ya ayrılmış, Meta ertelendi (açık iş).
- Kılavuzla fark: kılavuz "yeni kampanya duraklatılmış kurulur, Ozer onaylar" ve "Apple Ads yalnızca okuma" diyordu. Kampanyalar başlangıç tarihli ve açık. Ozer Duet'e doğrudan onay verdiyse kılavuz buna göre güncellenecek; teyit bekleniyor.
- Duet apple.com için ikinci kez giriş formu gösterdi; Apple Ads oturumu zaten açık olduğundan gerek yok ("Şimdi değil").

## 17 Aralık: Meta testi için oyun videosu

- Duet Meta testi için dikey oyun videosu istedi (1080×1920, 10-20 sn, ilk 2 saniyede renkli kum dökülsün, sessiz ya da ticari kullanıma açık müzik).
  Önerdiği test: toplam en çok 250 TL, Türkiye, 25 Aralık bitiş, duraklatılmış kurulur; "Yayınla"ya Ozer basar.
- Video bu oturumda oyunun kendisinden üretildi: `uygulamalar/sandful/magaza/reklam/video/sandful-tr-gunbatimi-1080x1920.mp4`
  (8. bölüm Gün batımı, tohum 8, kusursuz bot, 1,3 kat hız; 19,5 sn, 30 kare/sn, oyunun kendi sesiyle; %96 ve 3 yıldızla bitiyor, sonda kapanış kartı "Kumu dök, manzara olsun. / Ücretsiz indir").
  İngilizce eşi aynı klasörde (`sandful-en-…`; ipucu satırı gizli, `IPUCU=0`). Üretici: `uygulamalar/sandful/scripts/reklam-video.js` (başka bölüm, tohum ve dil için yeniden koşulur).
- Yöntem (ders): SwiftShader saniyede ~1 kare verdiği için gerçek zamanlı kayıt olmaz. Oyun `freeze` ile durdurulur, her video karesi için `__game.run(n)` ile adım atılır,
  CSS animasyonları (`document.getAnimations()`) video saatine çekilir, kare tek tek yakalanır, ffmpeg birleştirir. Tohum `seed=N` ile sabitlenince koşu birebir tekrarlanır.
- Arayüz Türkçe olan video yalnızca Türkiye hedefli reklamda kullanılır; diğer ülkelere İngilizcesi.
- Drive bağlayıcısı çağrı başına en çok ~7,5 MB dosya taşıyor; 8,7 MB'lık video Drive'a bu oturumdan yüklenemedi. Ozer'e dosya olarak gönderildi.
  18 Aralık (Ozer: "hafif kopyayı yükle"): Türkçe videonun 5,7 MB'lık kopyası (aynı çözünürlük ve süre, biraz daha sıkı kodlama) Drive'daki "Sandful Reklam" klasörüne aynı adla yüklendi. Depodaki 8,7 MB'lık dosya asıl kopya.
- Ses (18 Aralık; Ozer: "videolarda ses duyamadım"): ilk sürüm sessizdi. İki videoya oyunun kendi sesi eklendi: gerçek kum kaydı, marimba ezgisi, bitiş akoru, yıldız notaları; hepsi oyunun kendi kaydı ve sentezi, dışarıdan müzik yok.
  Yöntem: aynı tohumlu koşu 3D'siz ikinci kez oynatılır; oyunun `AudioContext`'i `OfflineAudioContext` ile değiştirilir ve her video karesinde `suspend` ile durdurulup adım atılır, böylece sesler görüntüyle aynı ana düşer
  (iki koşuda sonuç karesi aynı: 470; betik tutmazsa durur). Yıldız sesleri oyunda gerçek saatli zamanlayıcıyla çaldığı için sonuç karesinde elle sıralanır.
  Düzey +10 dB yükseltildi: -14 LUFS, tepe -3,8 dBFS (oyun içi düzey -25 LUFS). Kum 0,3. saniyede başlıyor, kapanış kartı sessiz. `YALNIZ_SES=1` kareleri yeniden çekmeden sesi yeniler.
  Bu oturumda ses dinlenemiyor; düzey ve spektrum ölçüldü, kulakla Ozer bakacak.
  Drive'a sesli hafif kopya ayrıca yüklendi (`sandful-tr-gunbatimi-sesli-1080x1920.mp4`, 6,1 MB); önceki sessiz kopya da klasörde duruyor.

## 18 Aralık: Meta testi taslağı (Duet'in mesajından; panelden doğrulanmadı)

- Duet taslağı kurdu, yayınlanmadı. Meta, mağaza bağlantısını "trafik" kampanyasında kabul etmedi (yalnızca "uygulama tanıtımı" amacında).
  Duet'in iki yolu: (1) bağlantısız video izlenme, 250 TL, Türkiye, Android; (2) uygulama tanıtımı: Sandful'un Meta for Developers'a kaydı gerekir, SDK olmadığı için yükleme yine sayılmaz.
- Taslaktaki farklar: bitiş 22 Aralık (Meta günde en az 51,42 TL istiyor), video 3,4 MB'a sıkıştırılmış, 19,5 sn (Meta en çok 15 sn öneriyor), Meta'nın yapay zekâ eklemeleri kapalı.
- Öneri (bu oturum): video izlenme. 250 TL ile yükleme ölçülmez; bu test yalnızca videonun ilgi tutup tutmadığını gösterir
  (3 saniye izlenme oranı, ortalama izlenme süresi, 15 saniyeyi gören oranı, izlenme başı maliyet). Play Console'daki Türkiye artışı bu bütçede gürültüden ayrılmaz, sonuç diye okunmaz.
  Uygulama tanıtımı Ocak'a, Meta SDK'lı sürüme kalır; bunun için 1.3'e Meta SDK kararı gerekiyor (hâlâ açık). Ocak için 15 saniyelik kurgu da hazırlanacak.
- Karar Ozer'in; "Yayınla"ya o basar.

## 21 Aralık 2026: ABD'ye reklam sorusu (karar verilmedi)

> Ozer: "şu anda reklam sadece türkiyede veriyoruz. oyun ilk çıktığında abdde hiç reklam vermeden oradan türkiyeden fazla indirme almıştık. acaba orayı da mı düşünsek"

Eldeki veriler (`09-sandful-reklam-olcum.md`):
- iPhone, 20-30 Kasım: 46 ilk indirmenin 38'i ABD, 1'i Türkiye; reklamsız günlerde ABD'den günde 2-3 organik indirme.
- ABD'de Apple arama reklamı: indirme başına 6,50 $. ABD'li oyuncu başına gelir ~0,08 $. Geri dönüş ~%1.
- Android, Türkiye, Google Ads (16-20 Aralık): 1.296 TL, 155 yükleme (yükleme başına ~8 TL), Firebase'de 75 `first_open`.
- Android'de ABD hiç ölçülmedi.

Öneri (Claude): ABD denenmeye değer ama geçiş olarak değil, küçük ve ölçülü bir deneme olarak.
1. Önce parasız veri: ülkeye göre organik yükleme, bölüm hunisi ve AdMob kazancı (ABD ve Türkiye). Duet'in sıradaki haftalık raporuna eklendi (`magaza/reklam/duet-durum-2026-12-21.md`).
2. Sonra Android'de yalnızca ABD'yi hedefleyen küçük bir Google Ads denemesi (öneri ~50 $, 7 gün, İngilizce video), Türkiye kampanyasıyla yan yana. Ölçülecek: yükleme maliyeti, 3. ve 10. bölüme ulaşma, oyuncu başına reklam geliri.
3. Ölçekleme 1.3'teki ilk bölüm iyileştirmelerinden sonra: oyuncuların çoğu ilk üç bölümde bırakırken pahalı oyuncu almak boşa gider.
Harcama Ozer'in onayı ve tavanı olmadan başlamaz; Duet'e ülke değiştirmemesi yazıldı.

## 22 Aralık 2026: reklam kreatif seti

> Ozer: "Kreatif setini üret"

Üretilen (ayrıntı ve tablolar `uygulamalar/sandful/magaza/reklam/kreatif-seti.md`):
- 4 video fikri × 2 kanca (ilk 3 saniyedeki yazı), 15 saniye, İngilizce ve Türkçe: akis (Gün batımı, gerçek hız), manzara (Uyumayan Şehir, hızlandırılmış),
  yildiz (Koy, 3 yıldız ve sonuç kartı), dunyalar (dört dünyadan dört şişe). 9:16'da iki kanca; 4:5 ve 16:9'da kanca A (16:9 yalnızca İngilizce). Toplam 28 video.
- 6 statik görsel fikri × 3 oran × 2 dil = 36 görsel.
- Meta ana metin ve başlıkları (`meta-metinler.md`); Google metinleri değişmedi.
- Üretici `uygulamalar/sandful/scripts/reklam-set.js`: tohumlu kusursuz bot oynar, kareler tek tek çekilir, ses oyunun kendi sesidir. Oyunda olmayan sahne yok.

Sandful için benimsenen kreatif kuralları:
- İlk 3 saniyede oyun aksiyonu ve kanca; gerçek oynanış; ad ve logo yalnızca sondaki kartta.
- Ses kapalıyken anlaşılır; ekrandaki reklam yazısı en çok 6 kelime.
- 9:16'da yazılar ve kapanış kartı Reels'in güvenli bandında (üst %14'ün altında, alt %35'in üstünde).
- Kartta "indir / download / install" yazmaz; düğme "Play now" / "Hemen oyna". (Bu yazının reddedildiği bilgisi doğrulanmadı; riske gerek görülmedi.)
- Türkçe arayüzlü malzeme yalnızca Türkçe hedefli reklamda.

Sandful'a uymadığı için alınmayanlar: meydan okuma ve rekabet dili (oyun sakin, süresiz); "100%" vaadi (bot %98'de bitiriyor, kanca "3 yıldız" oldu);
yalnızca yükleme sayısına bakan hedef (ölçü 3. ve 10. bölüme ulaşma ve oyuncu başına gelir olmayı sürdürüyor, bkz. 21 Aralık).

Önerilen kancalardan sapmalar (Claude'un kararı): şehir "manzara" fikrine taşındığı için "dunyalar" kanca B "Next stop: the mountains." oldu;
"manzara" kanca B "From sand to skyline."; "yildiz" kanca B "Can you get 3 stars?".

Dosyaların yeri: videolar (~107 MB) depoya girmedi, Drive'daki "Sandful Reklam / Kreatif seti 2026-12-22" klasöründe; görseller, betik ve metinler depoda.
Duet'e not: `magaza/reklam/duet-durum-2026-12-22.md` (Drive'da da duruyor).

Ölçülen: 28 videonun süresi (15,000 sn), ölçüsü, ses izi ve düzeyi; her fikirden kareler gözle bakıldı (kanca, ara yazı, etiket, yıldızlar, kart, Türkçe harfler).
Bakılmayan: ses kulakla dinlenmedi; telefonda Reels ve Shorts arayüzünün altında nasıl durduğu; reklam panellerinin dosyaları kabul edip etmediği.

Açık karar (Ozer): ABD ve İngilizce konuşulan ülkelerde küçük Android denemesi (21 Aralık'taki öneri duruyor).

### Aynı gün: set 28 Aralık kampanyalarına ekleniyor

> Ozer: "Kampanyalara ekle"

- Google Ads Android Türkiye kampanyasına yalnızca Türkçe malzeme: 9 görsel (dokus, sehir, yildiz × üç oran) ve 4 dikey video (dört fikir, kanca A).
  Az öğe seçimi Claude'un kararı: kampanyanın tavanı küçük (en çok 49 $), öğe çoğaldıkça öğe başına veri okunmaz olur. Kanca B ve öbür görseller sonraya.
- Yalnızca öğe eklenir; bütçe, teklif, tarih, ülke ve tavan değişmez, mevcut öğeler kalır.
- Google Ads video için YouTube bağlantısı isterse Duet videoları eklemez, kanal açmaz; yalnızca görseller girer ve YouTube kararı Ozer'e kalır (panelde hangisinin istendiği doğrulanmadı).
- Apple Ads iOS Türkiye: değişiklik yok (arama reklamı App Store sayfasının görsellerini kullanır). Meta: değişiklik yok, uygulama tanıtımı kampanyası "yayında" sözünü bekliyor.
- İşi Duet yapar; talimat `uygulamalar/sandful/magaza/reklam/duet-talimat-2026-12-22.md` (Drive'da da duruyor). Ozer'in Duet'e bu notu okumasını söylemesi gerekiyor.
- Henüz yapılmadı: panelde eklendiği ve öğelerin onaylandığı Duet'in özetiyle doğrulanacak.

### Aynı gün, akşam: "28 Aralık" kaydı eskiymiş; seçim yenilendi

Duet'in bildirdiği (panelden bu oturumda doğrulanmadı):
- Google ve Apple kampanyaları ilk kurulumda 28 Aralık-6 Ocak'tı; Ozer 16 Aralık'ta ikisini öne çektirdi (16-25 Aralık). Yukarıdaki "28 Aralık'ta başlıyor" satırları bu yüzden eski.
- Yayında olanlar: Google Ads "Sandful Android TR test" (Android, Türkiye, 250 TL/gün, 25 Aralık'ta bitiyor; dönüşüm hedefi 22 Aralık'ta `first_open` yapıldı; yüklemelerin ~%97'si Görüntülü Reklam Ağı'ndan),
  Meta "Sandful Android TR uygulama tanıtımı 22-31 Ara" (Android, Türkiye, toplam 1.000 TL, tek reklam: 17 Aralık'taki dikey gün batımı videosu), Apple Ads iOS TR (26 Aralık'ta bitiyor).
- Sabahki talimat var olmayan bir kampanyaya yazıldığı için Duet hiçbir şey eklemedi.

> Ozer (Duet'e): "Claude ile konuşup karar ver. Nasıl olsa yapmışız. Kullanacagimiz varsa kullanırız"

Seçim (Claude; Duet'e iletildi, bütçe ve tarihler aynı kalır):
- Google kampanyası: aynı 9 Türkçe görsel ve 4 Türkçe dikey video. Görüntülü ağ ağırlıklı olduğu için öncelik görsellerde. Video için YouTube bağlantısı istenirse yalnızca görseller.
  3 gün ve ~750 TL ile öğe başına yükleme okunmaz; öğe raporunda gösterim ve tıklama oranına bakılır. Hedef değişikliği aynı güne denk geldiği için önce/sonra karşılaştırması ikisini ayıramaz.
- Meta reklam seti: 2 yeni reklam, "manzara" ve "yildiz" (her biri 9:16 + 4:5 Türkçe kanca A; metinler `meta-metinler.md` 2 ve 3). Eski gün batımı reklamı karşılaştırma tabanı olarak kalır.
  Bütçe günde ~100 TL olduğu için ikiden fazla yeni reklam eklenmedi; "akis" eski reklamla aynı sahne, "dunyalar" ile birlikte sonraki tura kaldı. 4:5 dosyalarla Instagram ve Facebook akışı da açılır.
- Apple Ads: değişiklik yok.

Açık noktalar:
- Meta uygulama tanıtımı kampanyası 22 Aralık'ta yayına girmiş; bu oturumda onayının kaydı yok (Ozer Duet'e doğrudan vermiş olabilir).
- Meta yüklemeyi yalnızca 1.2.2'den sayar; Android 1.2.2'nin Play'de yayında olduğu ve Events Manager'a gerçek oyuncu olayı düştüğü doğrulanmadı. Duet'in özetinde istendi.
- Eklemelerin panelde yapıldığı Duet'in özetiyle doğrulanacak.

## 23 Aralık 2026: kreatifler kampanyalara eklendi (reklam oturumunun bildirimi; panelden bu oturumda doğrulanmadı)

- Google Ads "Sandful Android TR test" (25 Aralık'a kadar): 9 Türkçe görsel eklendi (dokus, sehir, yildiz × üç ölçü), Google incelemesinde.
  Dikey videolar eklenmedi: panel yalnızca YouTube videosu kabul ediyor, YouTube'a yükleme yapılmadı. (Sorunun cevabı böylece belli oldu: Google Ads uygulama kampanyası video için dosya almıyor.)
- Meta, Android Türkiye yükleme reklam seti: iki yeni reklam yayınlandı, Meta incelemesinde. "Manzara video TR" (manzara-a: 9:16 Reels ve Hikâye, 4:5 akış) ve "Yildiz video TR" (yildiz-a: 9:16 ve 4:5).
  Metin ve başlıklar `meta-metinler.md` 2 ve 3; düğme "Oyna" (panelde "Oyunu Oyna" seçeneği yok). Meta'nın yapay zekâ iyileştirmeleri, esnek medya ve mağaza slaytı kapalı.
- Eski gün batımı reklamı aynı sette etkin: o ana kadar 16 yükleme, yükleme başına 5,42 TL. Meta yükleme saydığına göre Android'de SDK'lı sürüm oyuncularda çalışıyor
  (Play'de 1.2.2'nin yayında olduğu bu oturumda ayrıca doğrulanmadı).
- akis-a ve dunyalar-a videoları kullanılmadı; Apple'a dokunulmadı; bütçe ve tarihler değişmedi.

Açık karar (Ozer): Google için videoların bir YouTube kanalına yüklenmesi (Sandful adına kanal, videolar "liste dışı" olabilir). Google kampanyası 25 Aralık'ta bittiği için bu tur için geç; sonraki Google kampanyasından önce karara bağlanır.
Sonuçlar: Google öğe raporu 25 Aralık'tan sonra (gösterim ve tıklama oranı), Meta reklam bazında 31 Aralık'ta (3 saniye izlenme, ortalama izlenme, tıklama, yükleme, maliyet; yerleşime göre).
