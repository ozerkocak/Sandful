# 08 · Sandful 1.2: çok bölüm, çeşitlilik ve gelir modeli (öneri, Ozer'in onayına)

> Ozer (4 Kasım 2026): "Şimdilik paylaşım tarafını yapmayalım, üçüncü aşamada olabilir belki. İkinci aşamada bölüm sayısını çok artıralım.
> Ama sürekli aynı şeyler olmasa daha iyi olur; kumu dolduruyorsun, içine bir şey atıyorsun, sonra çubukla dokunuyorsun… Daha güzel şeyler de ekleyelim.
> İkinci aşamadan sonra oyunu reklamlamaya başlayacağız; o yüzden oyun içi gelir modelini de bu aşamada yapalım."

## Kararlar

- Paylaşım ve topluluk (`07-sandful-atolye-paylasim.md`) şimdilik yok; belki 3. aşamada.
- 1.2 = çok bölüm + yeni mekanikler + ölçüm (Firebase) + gelir modeli. 1.2'den sonra tanıtım (reklam kampanyası) başlar.

## 1. Hata: süsün üstünde kum kulesi (Ozer'in gördüğü, 1.1'de var)

"Kum içine obje atıp devamını kumla doldurunca objenin üstünde farklı renk kum oluyor, daha fazla kum dökünce düzeliyor; bazen objenin bir kısmı kayboluyor."
Sebep: süsün düz tepesine düşen kum kaymıyor, tepede dar bir kule olarak birikiyordu (tekne yelkeninin, ağacın, balinanın üstünde); kule ve süsün üstüne
örtülen kum süsün bir kısmını kapatıyordu. Düzeltme: süsün üstüne düşen kum en yakın kenardan aşağı kayar; çevredeki kum süsün tepesine ulaşınca süsü örter,
üstünde kalan boşluk yandan akan kumla dolar. Bot tablosu değişmedi (kusursuz 3 yıldız, dokunmayan 0). Derleme 1.1 (3) olarak hazır.

## 2. Çeşitlilik: yeni mekanikler

Her yeni mekanik bir el yapımı bölümle tanıtılır, sonra üretilen bölümlerde ara ara çıkar. Hepsi tasarım ilkelerine uyuyor: akış hiç durmuyor,
kararlar birkaç saniyelik ve oyuncunun yaptığı şey resmin kendisini belirliyor.

| Mekanik | Nasıl oynanır | Neden güzel | İş |
|---|---|---|---|
| **Ayırıcı kart** | Kavanozun içinde ince bir kart var. Solu bir renkle, sağı başka renkle doldurursun; sonunda kart çekilir | Gerçek kum sanatı tekniği; kart çekilince iki yarının buluştuğu keskin çizgi büyük bir "ortaya çıkma" anı | Orta |
| **Rüzgâr** | Esintiler akan kumu yana savurur; yapraklar ve kar taneleri yönü gösterir, huniyi karşı tarafa tutarsın | Dinamik, el hiç boşta kalmıyor; fırtına, sonbahar, kış bölümlerine çok uyuyor | Az |
| **Islak kum / kum kalesi** | Su damlatınca kum koyulaşır ve dik durur; kule, kale, sivri kaya yaparsın | Normal kum 34°'de kayar, ıslak kum dik durur: yeni şekiller, yeni his | Orta |
| **İnce ve geniş uç** | Bir dokunuşla huni ucunu değiştirirsin: geniş uç hızlı doldurur, ince uç ince çizgi ve sivri tepe yapar | Kısa ve sürekli bir karar: ne zaman hız, ne zaman ayrıntı | Az |
| **İki renkli huni / ritim** | Huni iki rengi sırayla döker, ritimle değiştirirsin; çizgili desenler (zebra, gökkuşağı) çıkar | Müziğe bağlı, haz üçlüsünün ses ayağı | Orta |
| **Kavanozu sen eğ** | İkinci parmakla (ya da düğmeyle) kavanozu kendin eğersin; çapraz katmanları sen kurarsın | Sallanan kavanozun oyuncunun elinde olanı | Orta |
| **Kayalar ve raflar** | Kavanozun içinde baştan duran taş ya da dal; kum üstünden kayıp şelale gibi akar | Akış görsel olarak zenginleşir, mağara ve çıkıntılar oluşur | Orta |
| **Kum saati (özel bölüm)** | İki odalı cam: üste döktüğün kum boyundan alta akar, altta tersine katmanlar oluşur | Hiç görülmemiş, büyüleyici; dünya finali için | Çok |

Mekanik dışında çeşitlilik:
- **Yeni temalar, yeni görünüm:** her temanın kendi masası ve ışığı (sabah penceresi, akşam ışığı, gece lambası), cam rengi (amber, yeşil, buzlu), kapağı (mantar, metal) ve finali
  (balık yüzer, kar yağar, yaprak düşer, havai fişek). Örnek yeni temalar: Çöl ve Vaha, Dağlar, Gece Gökyüzü, Bahçe ve Çiçekler, Şehir Silüetleri, **Tatlı Kavanozları**
  (katmanlı tatlı bardakları: krema, çikolata, çilek; meyve süsleri; aynı oyun, bambaşka bir dünya).
- **10'luk düzen:** her 10 bölümde 6 normal, 2 o temanın mekaniği, 1 kısa ve rahat bölüm, 1 özel bölüm (büyük kavanoz ya da çift kavanoz, uzun final).
- **Üretici kuralları:** art arda aynı mekanik ve aynı tarif yok; her temada bütün kalıplar görünür; gökyüzü kavanozun en fazla %40'ı (ilk denemede fazlaydı).

## 3. Bölüm sayısı

Hedef ~200 bölüm (10 tema). Mevcut 30 el yapımı bölüm omurga olarak kalır, yeni el yapımı imza sahneler her 5. bölümde, aradakiler üreticiden.
Ana ekran uzun yola göre değişir: bitmiş temalar katlanır, açık tema ve sıradaki bölüm öne çıkar.

## 4. Gelir modeli

Kural (`03-sandful-gelir.md`): rahatlatmayı bozmaz. Döküş sırasında reklam yok, banner yok, yıldız satılmaz, bölüm zorlaştırılıp "geç" satılmaz, ilk bölümlerde reklam yok.

| Kaynak | Ne | Ne zaman |
|---|---|---|
| **Ödüllü reklam** (oyuncu ister) | +1 geri alma (ilk hak bedava), +1 üfleme, bölümü atla (takılan için, yıldızsız), sonuç ekranında "kusursuz şişeyi duvar kâğıdı olarak kaydet" | Oyuncu düğmeye basınca |
| **Geçiş reklamı** | Tam ekran, kapatılabilir | 6. bölümden sonra, sadece bölüm bitince "Sonraki"ye basınca; en az 3 dakika arayla, en fazla iki bölümde bir |
| **Reklamları kaldır** | Tek seferlik satın alma (yaklaşık 3,99 $) | Ayarlarda ve birkaç geçiş reklamından sonra küçük bir teklif |
| **Sandful+** (isteğe bağlı) | Reklamsız + özel cam şekilleri, kapaklar, masa temaları + yeni temalara erken erişim | Tek seferlik (yaklaşık 6,99 $); abonelik yok |
| **Kozmetikler** | Kapak, masa, huni, cam rengi; bir kısmı bölümle, bir kısmı ödüllü reklamla ya da satın alarak açılır | Rafta "Koleksiyon" |

Kaba hesap (ülkeye göre çok değişir): 2026 kaynaklarında ABD iOS ödüllü reklam bin gösterimde ~10-25 $, geçiş reklamı ~5-15 $; Türkiye'de birkaç kat düşük.
Günlük oyuncu başına 2-3 geçiş + 1 ödüllü reklam gösterimi ABD'de oyuncu başına günde birkaç sent eder. Tanıtıma para harcamanın kârlı olup olmadığını
oyuncunun ömür boyu getirdiği gelir (LTV) ile bir yükleme maliyetinin (CPI) karşılaştırması söyler; bunu 1.2'deki ölçümle göreceğiz (`06-sandful-olcum-pazarlama.md`).

Teknik ve hesap işleri:

| İş | Kim | Not |
|---|---|---|
| Google AdMob hesabı, uygulamayı ekleme | Ozer (şirketin Google hesabı) | Reklam birimlerini ben tarif ederim |
| `app-ads.txt` dosyasını `investa.com.tr`'ye yükleme | Ozer (cPanel), içeriği ben hazırlarım | AdMob reklam göstermek için bunu ister |
| App Store Connect > Business > **Paid Apps Agreement**, banka ve vergi formları | Ozer | Satın alma için şart; onayı birkaç gün sürebilir, erken başlanmalı |
| Satın alma ürünlerini App Store Connect'te açma | Ozer, ürün kimliklerini ben veririm | "Reklamları kaldır", varsa "Sandful+" |
| Firebase projesi (ölçüm, reklam geliri, uzaktan ayar) | Ozer | AdMob ile aynı Google hesabı |
| AdMob + Firebase + satın alma eklentileri, onay penceresi (AB: Google UMP), iPhone takip izni (ATT), "Satın alımları geri yükle" | Ben | ATT: kişiselleştirilmiş reklam daha çok kazandırır ama her oyuncuya bir izin penceresi çıkar; karar Ozer'in |
| Gizlilik sayfası, App Privacy beyanı, yaş anketi ("reklam var") | Ben metin, Ozer yayın | Derece 4+ kalır |

## 5. Sıra

1. Hata düzeltmesi (yapıldı; 1.1 (3) hazır).
2. Yeni mekanikler ve imza sahneleri (Ozer'in seçtikleri).
3. Üretici iyileştirmesi ve yeni temalar → ~200 bölüm; uzun yol için ana ekran.
4. Ölçüm (Firebase) ve puan isteme.
5. Gelir modeli: reklamlar, satın alma, onay ve gizlilik.
6. Botlar, uçtan uca test, mağaza metinleri ve ekran görüntüleri, TestFlight.

## Ozer'e sorular

1. Hangi mekanikler? Önerim ilk tur için: **ayırıcı kart, rüzgâr, ıslak kum, ince/geniş uç** (kum saati sonra).
2. Yeni temalardan hangileri? (Çöl ve Vaha, Dağlar, Gece Gökyüzü, Bahçe ve Çiçekler, Şehir Silüetleri, Tatlı Kavanozları, ya da senin önerdiklerin)
3. Gelir: tablo uygun mu? Sandful+ olsun mu? Takip izni (ATT) penceresi gösterelim mi?
4. 1.1 (3): incelemedeki 1.1'i çekip düzeltilmiş derlemeyi koyalım mı, yoksa düzeltme 1.2 ile mi gelsin?
5. Hesap işlerine (AdMob, Paid Apps Agreement, Firebase) şimdi başlayabilir misin? Apple'ın sözleşme onayı birkaç gün sürebiliyor.

## Hesap işleri: ilerleme

- **5 Kasım 2026:** Paid Apps Agreement için banka hesabı eklendi (Garanti BBVA, TRY, durum "Processing"), vergi formları gönderildi:
  - U.S. Certificate of Foreign Status of Beneficial Owner: Corporation; ABD'de çalışan ve varlık yok beyanı.
  - U.S. Substitute Form W-8BEN-E: Corporation, Türkiye vergi numarası, ABD vergi numarası yok; Türkiye mukimi, ownership and base erosion test,
    Madde 12(2)(b), %10, "Income from the sale of applications". İmzalayan: Özer Koçak, Vice Chairman of the Board.
  - Not: Apple'ın adres doğrulaması Türkiye adresini tanımadı, adres olduğu gibi onaylandı (kritik değil).
- **5 Kasım 2026, aynı gün:** Paid Apps Agreement, banka hesabı ve iki vergi formu **Active**. Satın alma ürünleri açılabilir.
- Sırada: AdMob hesabı, Firebase projesi; satın alma ürünleri 1.2 geliştirilirken açılacak (kimlikleri ben veririm).
- **5 Kasım 2026:** AdMob'a uygulama eklendi (iOS, App Store'daki Sandful). Yayıncı kimliği `pub-2387022770405877`.
  Doğrulama için `app-ads.txt` (`uygulamalar/sandful/magaza/site/app-ads.txt`) sitenin **kökünde** olmalı: `https://www.investa.com.tr/app-ads.txt`
  (sandful klasöründe değil). AdMob iOS'ta dosyayı App Store sayfasındaki **Marketing URL**'nin alan adında arıyor; Marketing URL boştu,
  `https://www.investa.com.tr` olarak girilecek (sürüm bilgisi; düzenlenebilir bir sürümde: 1.1 (3) değişikliği ya da 1.2). Doğrulama bir haftaya kadar sürebilir.
- **9 Kasım 2026:** `app-ads.txt` sitenin kökünde yayında (Ozer tarayıcıda doğruladı). Kalan: Marketing URL (`https://www.investa.com.tr`), AdMob ödeme profili, sonra AdMob'da "Check for updates".
- **9 Kasım 2026:** 1.1.1 (4) incelemeye gönderildi (süs düzeltmesi + Marketing URL).

### AdMob kurulumu (Ozer'in yapacakları, sırayla)

| Adım | Nerede | Ne |
|---|---|---|
| 1. Ödeme profili | Üstteki kırmızı uyarı > "Sorunu giderin" (ya da Ödemeler) | İşletme hesabı, Investa Teknoloji A.Ş., adres, iletişim. ABD vergi bilgisi sorulursa: ABD'de faaliyet yok |
| 2. Reklam birimleri | Uygulamalar > Sandful > Reklam birimleri > Reklam birimi ekle | **Geçiş** (Interstitial): `Sandful Bolum Sonu`; **Ödüllü** (Rewarded): `Sandful Odullu`, ödül 1 / `hak`. Banner ve uygulama açılış reklamı yok |
| 3. Avrupa onay mesajı | Gizlilik ve mesajlaşma > Avrupa düzenlemeleri | Sandful için mesaj oluştur; diller İngilizce + Türkçe; gizlilik politikası `https://www.investa.com.tr/sandful/privacy.html`; yayınla |
| 4. Reklam içeriği | Engelleme kontrolleri > İçerik / Hassas kategoriler | En yüksek reklam içerik derecesi **G** (uygulama 4+; Apple reklamların yaş derecesine uygun olmasını istiyor); kumar, flört, alkol gibi hassas kategoriler engelli |
| 5. Kimlikleri gönder | Uygulama ayarları ve reklam birimleri | Uygulama kimliği (`ca-app-pub-…~…`) ve iki reklam biriminin kimliği (`ca-app-pub-…/…`) Claude'a |

Uygulama çocuklara yönelik olarak işaretlenmez (Kids kategorisinde değil). iPhone takip izni (ATT) kararı açık; onay mesajında "IDFA açıklama mesajı" ATT gösterilecekse eklenir.
- **9 Kasım 2026:** AdMob reklam birimleri açıldı: geçiş `Sandful Bolum Sonu` ve ödüllü `Sandful Odullu`. Kimlikler `uygulamalar/sandful/admob.json`'da. Ödeme profili tamam (uyarı kalktı), hesap onayı bekleniyor. Sırada: Avrupa onay mesajı, engelleme kontrolleri (G).
- **9 Kasım 2026:** Avrupa onay mesajı (GDPR) yayınlandı: Sandful, İngilizce + Türkçe, İzin / Seçenekleri yönetin / İzin vermeyin (bütün ülkelerde açık). Oyuna Google UMP kodu 1.2'de eklenecek.
- **9 Kasım 2026:** Firebase projesi `sandful-47489` açıldı, iOS uygulaması eklendi; `GoogleService-Info.plist` `uygulamalar/sandful/resources/firebase/`'da. Kontrol edilecek: Google Analytics bağlı mı, AdMob bağlantısı, veri saklama 14 ay.
- **9 Kasım 2026:** Firebase'de Google Analytics etkin; AdMob uygulaması Firebase'e bağlandı (Sandful iOS), gösterim düzeyinde reklam geliri açılıyor. Engelleme: hassas kategoriler (cinsellik, flört, kolay zengin olma, sosyal kumar, alkol, kumar) kapalı, içerik derecesi G.

## Ozer'in kararları (10 Kasım 2026)

- **Takip izni (ATT): gösterilmez.** Reklamlar kişiselleştirilmemiş gider; gelir görülünce yeniden düşünülür.
- **Satın alma: sadece "Reklamsız"** (tek seferlik, yaklaşık 3,99 $): geçiş reklamları kalkar, ödüllü reklamla açılan haklar (geri al, üfleme) reklamsız gelir. Sandful+ sonraki bir sürümde (önce satılacak özel içerik gerekir).
- 1.2'ye başlandı. Mekanikler için Ozer'in ayrıca seçimi olmadığından önerilen ilk dört: ayırıcı kart, rüzgâr, ıslak kum, ince/geniş uç.
- 1.1.1 onaylandı (10 Kasım). AdMob doğrulaması: "Güncellemeleri kontrol edin" basıldı, sonuç bekleniyor.
- **11 Kasım 2026, AdMob kontrolü:** Durum "İnceleme gerekli / Sınırlı reklam sunumu", doğrulama hatası "app-ads.txt dosyası var ama bilgiler eşleşmiyor".
  Bizim tarafımız kontrol edildi, sorun yok: `https://investa.com.tr/app-ads.txt` ve `https://www.investa.com.tr/app-ads.txt` Google robotu kimliğiyle de
  200, `text/plain`, yönlendirme yok, içerik bayt bayt doğru (tek satır, gizli karakter yok); site LiteSpeed, robot koruması yok; robots.txt gerçek 404 (engel yok);
  App Store'da geliştirici web sitesi bağlantısı çalışıyor; AdMob'daki mağaza kimliği `6822243071` doğru. AdMob'un app-ads.txt sayfası boş ("henüz reklam isteği yok",
  uygulamada reklam kodu 1.2'de gelecek) ve "değişikliklerin algılanması 7 günü bulabilir" diyor. Muhtemel sebep: AdMob'un mağaza bilgisini (Marketing URL 10 Kasım'da yayında)
  ve dosyayı henüz yeniden taramaması. Yapılacak: "Güncellemeleri kontrol edin"e bir kez basıp ~18 Kasım'a kadar beklemek; düzelmezse AdMob desteğine bu bulgularla yazmak.
- **17 Kasım 2026, AdMob doğrulandı** (Ozer: "doğrulanmış admob", ekran görüntüleri). Beklendiği gibi AdMob'un yeniden taramasıyla çözüldü; bizim tarafta bir şey değişmedi, desteğe yazmaya gerek kalmadı.
  Şimdiki durum: uygulamanın onay durumu **"Hazırlanıyor"**, ayrıntı "Sınırlı reklam sunumu · İnceleme sürüyor" (doğrulama geçti, Google uygulamayı inceliyor); ana sayfada **"Hesabınız doğrulanıyor"**
  (genelde 24 saat, nadiren iki hafta). İkisi de Google'da bekliyor, yapılacak bir şey yok. TestFlight'ı etkilemez (deneme reklamları çıkar). Mağaza sürümünde durum "Hazır" olana kadar
  gerçek reklam az gelir ya da hiç gelmez; oyun reklam hazır değilse göstermeden devam ettiği için oyuncu bir şey fark etmez. 1.2'yi yayına almadan önce durumun "Hazır" olduğuna bakılacak.


## 6. Yeni mekanikler: ilk sürüm (10 Kasım 2026)

Dördü de prototipte (`prototipler/01-kum-sisesi.html`), her biri bir tanıtım bölümüyle. Bölümler şimdilik geçici bir 4. dünyada (**Yeni Bölümler**, 31-34);
uzun yol kurulunca yerlerine (her temanın mekanik bölümleri) taşınacak.

| Bölüm | Mekanik | Nasıl çalışıyor |
|---|---|---|
| 31 Kum fırtınası | **Rüzgâr** | İki dalganın toplamı olan esinti akan kumu yana iter; yönü ve gücü yavaşça değişir. Üstte 🍃 ve ok yönü ve gücü gösterir, akış da görünür şekilde eğilir. Huniyi rüzgârın geldiği yana kaydırırsın. |
| 32 Üç tepe | **İnce ve geniş uç** | Sağ alttaki düğme. Geniş uç 1,4 kat hızlı ve düşerken açılan düz bir perde gibi döker (iz ~22 sütun); ince uç 0,6 kat hızla ince bir çizgi döker. Tepeler iki renkli; tepeleri ince uçla yapmak fark ediyor. |
| 33 Kum kulesi | **Islak kum** | Islak kum koyu renkli (`islakKum`), sırada 💧 işareti var. Taneleri su tuttuğu için yamacı ~60-65°'ye kadar dik durur (kuru kum ~36°). Kuru kumla yapılamayan sivri bir kule. Üstüne dökülen kuru kum kuleden kayar. |
| 34 Gece ve gündüz | **Ayırıcı kart** | Kavanozun ortasında ince bir kart: kum karttan geçmez. Sola gündüz, sağa gece; sıra gelince kart yukarı çekilir (ses, titreşim, "Kart çekildi"), üstüne alacakaranlık dökülür. İki yarının buluştuğu çizgi dimdik kalır. |

Botlar (3'er koşu):

| Bölüm | Kusursuz | İnsan | Dağınık | Süpürücü | Dokunmayan |
|---|---|---|---|---|---|
| 31 Kum fırtınası | %95 ★3 | %87 ★3 | ★1 | ★0 | ★0 |
| 32 Üç tepe | %94 ★3 | %87 ★2,7 | ★0 | ★0 | ★0 |
| 33 Kum kulesi | %96 ★3 | %87 ★2,7 | ★0,3 | ★0 | ★0 |
| 34 Gece ve gündüz | %97 ★3 | %89 ★3 | ★0 | ★0 | ★0 |

Kontroller: kart olmadan kusursuz bot Gece ve gündüz'de %73'te kalıyor (keskin dikey sınır kartsız yapılamıyor); kule kuru kumla dökülünce kusursuz %85 ★2.
Eski bölümlerin bot sonuçları değişmedi. Uçtan uca test 30/30.

Tasarım notları:
- **Uç seçiminde hile yok:** ince uç her yerde daha hassas, geniş uç daha hızlı. Sabırlı oyuncu hep ince uçla 3 yıldız alabilir; bu rahatlatan oyunda doğru.
  Geniş uç ilk denemede (dağınık iz) hem yavaş hem kötüydü; düz perdeye çevrilince geniş düz alanları gerçekten çabuk ve düzgün dolduruyor.
- **Islak kum şimdilik hazır malzeme:** sırada ıslak bir renk geliyor. Fikirdeki "su damlat, kum koyulaşsın" (önce kuru dök, sonra ıslat) ikinci adım olarak eklenebilir.
- Bot "insan" yeni mekaniklerde gerçek bir oyuncu gibi davranacak şekilde genişletildi: rüzgârı kısmen telafi ediyor, hedefte sivri yer varsa ince uca geçiyor,
  kart dururken iki yanın hedefi farklıysa bir yana odaklanıyor.
- Uygulama derlemesi (`npm run build`) prototipten yapıldığı için 1.2 bitene kadar bu daldan TestFlight'a yükleme yapılmamalı.

### Yeni mekanik kartı (Ozer, 10 Kasım 2026)

> "Yeni bir şey geldiğinde, örneğin rüzgâr, onu bölüme başlarken belli eden bir şey olmalı, bir uyarı vs. gibi."

- Oyuncu bir mekaniği **ilk kez** gördüğü bölümün başında ortada bir kart çıkar: "YENİ" etiketi, hareketli ikon (yaprak sallanır, damla düşer, kart kalkar),
  mekaniğin adı, tek cümlelik açıklama ve **Başla** düğmesi. Kart açıkken kavanoza dokunulmaz; Başla'ya (ya da kartın dışına) basınca kapanır, bölüm adı afişi gelir.
- Bütün mekaniklerde var: süsler, üfleme, çubuk, renk geçişi, sallanan kavanoz, ışıldayan kum, rüzgâr, ince/geniş uç, ıslak kum, ayırıcı kart.
  Bir bölümde iki yeni mekanik varsa ikisi aynı kartta.
- Bir kez görülen mekanik için kart bir daha çıkmaz (kayıtta `mek`). 1.1'de o mekaniğin bölümünü oynamış oyuncu da kartı görmez.
- Sonraki bölümlerde bölüm adı afişinin altında mekaniğin adı yazar ("BÖLÜM 31 · RÜZGÂR"); ana ekrandaki bölüm rozetlerine yeni mekanikler eklendi.
- Uçtan uca teste eklendi: kart ilk kez çıkar, dokunmayı tutar, Başla ile kapanır, aynı mekanik için tekrar çıkmaz; kart metinlerinin İngilizcesi var (31/31).

### Süsler kuma gömülü görünsün (Ozer, 11 Kasım 2026)

> "Kumun içine obje attığımızda o obje sanki 2 boyutlu gibi duruyor, cama yapışık gibi duruyor. Daha iyi olmalı."

Sebep: yerleşen süs ışıksız, düz bir resimdi; kenarı keskin, gölgesi yoktu, kumla hiç karışmıyordu. Düzeltme (yerleşen süslerde, kendi gölgelendiricisiyle):
- **Kabartma:** süsün biçiminden bir yükseklik haritası çıkarılıyor; kenarlar yuvarlak ve sol üstten ışık alıyor, kenara yakın yerler biraz koyu (kum arasında kalmış gibi).
- **Kenarda kum taneleri:** süsün arkasındaki kumun rengi okunuyor, kenarına o renkte taneler biniyor (altta daha çok). Kum henüz yetişmemişse (süs kumun üstünde duruyorsa) tane yok.
- **Yumuşak gölge:** süsün çevresindeki kumda, ışığın tersine (sağ alta) hafif kaymış, kumun koyu tonunda bir gölge.
- Gece bölümlerinde süsler kumla birlikte kararıyor; ay, yıldız, güneş, fener parlak kalıyor.

## 7. Üretici ikinci deneme: üç yeni tema (11 Kasım 2026)

İlk denemedeki sorunlar (gökyüzü kavanozun yarısı, süs az, hep yatay bantlar) için üretici geliştirildi (`araclar/uretici.js`):
- **Gökyüzü en fazla %40:** yer alçak kalınca tek renk koca bir gök yerine 2-3 bant: gündüz mavi gök ve beyaz bulut şeridi, gün batımı (sarı-turuncu-pembe-mor), gece (mor-gece mavisi-lacivert).
- **Yeni sahne kalıpları:** kubbe (gökkuşağı, dondurma topları), mercek (vahanın suyu), şekli izleyen katmanlar, iki yana ayrılmış katmanlar (kart).
- **Yeni mekanikler üretilen bölümlerde:** rüzgâr (kum fırtınası), ıslak kum (piramitler), ince/geniş uç (sivri çiçekler), ayırıcı kart (iki tatlı kup). Mekanikli bölüm her 10 bölümde en fazla 2, art arda değil.
- **Adlar:** sıfat ve isim aynı kökten olmuyor ("Rüzgârlı Rüzgâr" gibi adlar elenir).
- Oyuna 7 yeni süs (deve, lale, arı, çilek, kiraz, nane, limon dilimi) ve tatlı renkleri (krema, çikolata, sütlü çikolata, çilek, karamel, nane, yaban mersini, limon, bisküvi) eklendi.

| Tema | Tarifler | Mekanikler |
|---|---|---|
| **Çöl ve Vaha** | kumullar, vaha (palmiyeli su), çöl gecesi, kum fırtınası, piramitler | rüzgâr, ıslak kum |
| **Bahçe ve Çiçekler** | çiçek tarlası, bahçe tepesi, gökkuşağı, sivri çiçekler, iki bahçe | ince/geniş uç, kart |
| **Tatlı Kavanozları** | katmanlı kup, çikolatalı puding, dondurma, mermer kek, iki tatlı kup | çubuk, kart. Gökyüzü yok, en üstte krema |

İlk sonuç: 32 bölüm (her temadan 10-12), hepsi bot elemesinden geçti (kusursuz 3 yıldız, dokunmayan 0, insan botu 2-3 yıldız).

### Uzun yol önerisi

| Bölüm | Dünya | El yapımı imza bölümler |
|---|---|---|
| 1-30 | Kıyı ve Kara, Okyanus, Dört Mevsim | mevcut 30 bölüm |
| 31-50 | Çöl ve Vaha | 31 Kum fırtınası (rüzgâr), 40 ıslak kum tanıtımı, 50 dünya finali |
| 51-70 | Bahçe ve Çiçekler | 51 Üç tepe (ince/geniş uç), 60, 70 |
| 71-90 | Tatlı Kavanozları | 71 kart tanıtımı (iki tatlı), 80, 90 |
| 91-200 | 5-6 tema daha (öneri: Dağlar, Gece Gökyüzü, Şehir Silüetleri, Kıyı II, Kış II, Sonbahar) | her 10 bölümde bir |

Her 10 bölümde 1 el yapımı imza bölüm ve 9 üretilmiş bölüm (en fazla 2'si mekanikli).

## 8. "Hep benzer olmasın": dama, Şehir Silüetleri, Dağlar (11 Kasım 2026)

> Ozer: "82. bölüm güzel görünmüyor, sadece iç içe geçmiş gibi." ve "Biraz benzer şeyler çıkıyor gibi görünüyor bölümler. Belki daha farklı bir şeyler mi
> eklenmeli? Hep aynı olmasın. Şehir silüetleri demiştin mesela, o olabilir."

Kendi değerlendirmem de aynı: ilk üç temanın bölümlerinin çoğu yatay bantlar ve küçük bir süs. Farklı görünmesi için bölümün **yapısı** değişmeli, sadece rengi değil.

- **82 (iki tat yan yana) düzeltildi.** İki düz blok farklı boydaydı ve taban iki yanda eşit dolmadığı için renk karşıya taşıyordu.
  Kart artık taban döküldükten sonra yukarıdan iner (`kart.gir`; sırada ⇣ işareti, "Kart girdi"), taban düz kalır.
  Tarif **dama** oldu: iki yana iki renk, üst sırada çapraz renkler (dört kare), kart kalkınca ince bir bant ve krema.
- **Şehir Silüetleri (yeni tema).** Zemine yan yana 3-4 büyük bina bırakılır (gökdelen, sivri kule, blok, basamaklı bina, saat kulesi, kubbeli bina;
  koyu silüet, ışıklı pencereler), gökyüzü bantları aralarına dolar. Tarifler: gün batımı silüeti, gece şehri (binaların arasında ışıldayan "şehir ışığı" kumu,
  finalde ışıklar sönünce pencereler parlak kalır), rıhtım (önde su), yağmurlu şehir (çubukla yağmur). Oynanışta ağırlık yerleştirmede: art arda birkaç süs.
- **Dağlar (yeni tema).** Kuru kumla sırtlar yumuşak tepe gibi kalıyordu (34° sınırı), mevcut bölümlere benziyordu. Sırtlar **ıslak kumdan**: sivri, zikzak zirveler,
  öndeki koyu, arkadaki açık. Tarifler: sırtlar, karlı doruk, dağ gölü (arkada sivri sırt), rüzgârlı geçit (rüzgârda kuru kum), gece dorukları (kuzey ışığı).
- Yeni süsler: 6 bina, sıcak hava balonu. Yeni renkler: asfalt, şehir ışığı (ışıldar), orman, sis.
- Gökyüzü süsleri (güneş, balon, martı) artık cama sığacak yüksekliğe ve binaların üstüne gelmeyecek yere konuyor.
- Islak kum "mekanikli bölüm" sayısına dahil değil (ayrı bir hareket gerektirmiyor); rüzgâr, uç, kart, sallanan kavanoz 10 bölümde en fazla 2.

Yapı çeşitleri (üretici artık bunlardan seçiyor): yatay bantlar, dalgalar, kubbeler (gökkuşağı, dondurma), mercek (vaha, göl), dama (kart), büyük nesneler (şehir),
sivri zirveler (ıslak kum), eğik katmanlar (sallanan kavanoz), çubuk desenleri (mermer, yağmur), ışıldayan gece sahneleri.

Sonuç (11 Kasım): Şehir Silüetleri 10 ve Dağlar 10 bölüm bot elemesinden geçti; önizlemede beş temadan 52 bölüm var. Notlar:
- Kusursuz bot, en eksik sütun cam kenarında olunca huniyle oraya uzanamayıp takılıyordu (canlı oynatmada bölüm bitmiyordu); hedef artık huninin ulaşabildiği yere çekiliyor. 34 bölümde kusursuz yine 3 yıldız.
- Açık iş: 15. bölümde (Gün doğumu) hiç dokunmayan bot %74 ile 1 yıldız alıyor (1.1'de %70, 0 yıldızdı). 1.1.1'deki süs düzeltmesinden beri ortaya dökülen kum
  güneşin üstünden iki yana kayıp daha düzgün yayılıyor. 1.2'de güneş ortadan biraz kaydırılarak düzeltilecek.
- Önizleme aracı görüntüyü beklemeden alıyordu; bekleme süresi `BEKLE` ile ayarlanabiliyor.

## 9. Uzun yol oyunun içinde: 130 bölüm (11 Kasım 2026)

Ozer: "Tamam, 1.2'ye devam edelim." Beş tema oyuna yerleştirildi; "Yeni Bölümler" geçici dünyası kalktı.

| Bölüm | Dünya | İçerik |
|---|---|---|
| 1-30 | Kıyı ve Kara, Okyanus, Dört Mevsim | 1.1'deki el yapımı bölümler (aynen) |
| 31-50 | Çöl ve Vaha | Dört yeni mekaniğin el yapımı tanıtımı: **31 Kum fırtınası** (rüzgâr), **36 Üç tepe** (ince/geniş uç), **41 Kum kulesi** (ıslak kum), **46 Gece ve gündüz** (kart); 50 piramitler; 15 üretilmiş bölüm |
| 51-70 | Bahçe ve Çiçekler | 20 üretilmiş bölüm (60 gökkuşağı, 70 bahçe tepesi) |
| 71-90 | Tatlı Kavanozları | 20 üretilmiş bölüm (80 dondurma, 90 dama) |
| 91-110 | Şehir Silüetleri | 20 üretilmiş bölüm (100 rıhtım, 110 gece şehri) |
| 111-130 | Dağlar | 20 üretilmiş bölüm (120 karlı doruk, 130 gece dorukları) |

- **Nasıl saklanıyor:** bölümler dosyada tek tek durmuyor. Üretici (`araclar/uretici.js`) oyun dosyasına gömülü; yol tablosu (`araclar/yol.json`: tema, sıra, tohum)
  açılışta 96 bölümü kurar (`yolKur`). Tohumları botlar seçti (`araclar/uretici-sec.js`). Gömme: `node araclar/yol-gom.js`.
  **Yayınlanan bir bölümün tarifi değiştirilmez** (oyuncunun oynadığı bölüm değişir); yeni içerik yeni tarif ya da yeni tohumla gelir.
- **Kontrol:** oyunun kurduğu 100 yeni bölümün adı seçimdekiyle aynı; hepsinde kusursuz bot 3 yıldız, dokunmayan 0 yıldız. Tanıtım bölümleri yeni yerlerinde:
  31 insan ★3, 36 ★2,7, 41 ★2,7, 46 ★3 (Gece ve gündüz'de kart artık kum tabandan sonra giriyor).
- **Ana ekran:** sıradaki bölümün dünyası açık, diğer dünyalar katlı (başlık, yıldız, ilerleme çubuğu; dokununca açılır ve kavanozlar o zaman çizilir).
  Kilitli dünyalar birer satır; ilk kilitlide ne zaman açılacağı yazar. Başlıkta bölüm aralığı var ("DÜNYA 4 · 31–50").
- **Açık işler:** imza bölümlerin çoğu şimdilik üreticiden (sadece dört tanıtım bölümü el yapımı); 200'e ulaşmak için 2-3 tema daha (öneri: Gece Gökyüzü, Kıyı II, Kış II);
  küçük resimler kayıtta duruyor (130 bölümde ~1 MB), 200'de dosyaya taşınması gerekebilir (`05-sandful-uzun-yol.md`). (15. bölümde dokunmayan botun 1 yıldızı: düzeltildi, bölüm 11.)

## 10. Reklam, Reklamsız ve ölçüm (11 Kasım 2026)

> Ozer: "130 bölümle devam edelim, Firebase ve reklama geç. Reklamlar insanları bunaltmasın ama."

Karar: 1.2 **130 bölümle** çıkar; kalan temalar 1.3'e. Reklam kuralları, ödüllü haklar, satın alma ve ölçüm olayları `09-sandful-reklam-olcum.md`'de.
Özet: geçiş reklamı ilk 10 bölümde yok, sonra 3 bölümde bir (Ozer'in isteğiyle 5'ten 3'e çekildi), günde en fazla 12, sadece "Sonraki"de; ödüllü reklam sadece oyuncu isterse
(+1 geri alma, +1 üfleme, bölümü geç) ve reklam yoksa hak yine verilir; Reklamsız tek seferlik satın alma.

- Oyun tarafı yazıldı ve sahte eklentilerle sınandı: `testler/sandful-para.js` 47/47 (oyun dosyası ve uygulama derlemesi), ana uçtan uca test 31/31.
- Uygulama paketi: `@capacitor-community/admob` 8.2.1, `@capacitor-firebase/analytics` 8.5.2 (reklam kimliği desteği olmadan), `@capgo/native-purchases` 8.9.6,
  `@capawesome/capacitor-app-review` 8.1.0; Info.plist'te AdMob uygulama kimliği ve reklam ağı kimlikleri, Firebase ayar dosyası Xcode projesinde; sürüm 1.2 (5).
- **Denenmedi:** iPhone derlemesi (bulut ortamında Xcode yok). İlk derleme Ozer'in Mac'inde; adımlar ve kontrol listesi `uygulamalar/sandful/TESTFLIGHT.md` bölüm 7.
- Reklam ağı kimlik listesi (SKAdNetwork) Google'ın rehberine buradan ulaşılamadığı için karşılaştırılamadı; Google'ın kendi kimliği kesin, diğerleri doğrulanmalı (yanlış kimlik zararsız).
- Ozer'in yapacakları: satın alma ürünü (`com.investateknoloji.sandful.reklamsiz`), gizlilik sayfasını siteye yükleme, App Privacy ve yaş anketi, TestFlight kontrolü.

## 11. Son hazırlık: 15. bölüm ve mağaza malzemeleri (17 Kasım 2026)

> Ozer: "Tamam, ilerleyelim."

- **15. bölüm (Gün doğumu):** kadeh dar olduğu için gök sınırı düzken huniye hiç dokunmayan oyuncu da %74 ile 1 yıldız alıyordu (130 bölümde tek istisna).
  Gök sınırı hafif yay oldu (kenarlar yüksek), ipucu "kenarlara biraz daha çok dök". Botlar: kusursuz %96 ★3, insan ★3, dağınık ★2,3, süpürücü ★2, dokunmayan %68 ★0.
  Bu bölüm yayında olan bir bölüm; değişiklik küçük (sınırın biçimi), oyuncunun kayıtlı yıldızı ve küçük resmi yerinde kalır. Üretilmiş bölümlere dokunulmadı.
  Bot koşusu artık depoda: `NODE_PATH=$(npm root -g) node araclar/bot-kos.js '[14]'`.
- **Komşusuna taşan bina (yeni bulundu):** uçtan uca testte 101. bölüm (Pembe Şehir) bir kez %60 ile 0 yıldız verdi. Neden: şehir bölümlerinde binalar yan yana (aralarında ~0,1 boşluk);
  bir bina komşusuna birkaç milim taşarak bırakılınca yere değil komşunun **çatısına** konuyordu ve bölüm kurtarılamıyordu. İnsan botunda 101'de 250 oyunun 9'u, beş şehir bölümünde 600 oyunun 8'i böyle bitiyordu.
  Düzeltme: açıkta duran bir süsün çatısına denk gelen süs en yakın boş yana **kayar** (yan taraf da doluysa ya da süs kuma gömülüyse eskisi gibi konar; güneş, balon gibi gök süsleri etkilenmez).
  Süs asılıyken kesikli çizgi kayacağı yeri gösterir. Sonra: 101'de 250 oyunda 0, beş şehir bölümünde 600 oyunda 0 düşük sonuç. 130 bölümde kusursuz ve insan botlarının (3 tohum) sonuçları birebir aynı;
  dağınık oyuncu şehir bölümlerinde biraz daha iyi (ortalama 1,06 → 1,11 yıldız). Uçtan uca teste kontrol eklendi.
  Bilinen küçük kusurlar (dokunulmadı): 35. bölümde hiç dokunmayan bot üç tohumdan birinde 1 yıldız alıyor (%71-72, sınırda); 107. bölümde kusursuz bot üç tohumdan birinde bir gök süsünü kaçırıyor.
- **Mağaza ekran görüntüleri:** 8 kare, İngilizce ve Türkçe, 1206×2622 (`uygulamalar/sandful/magaza/ekran-goruntuleri/`). Sıra: gün batımı dökülürken, gece şehri,
  karlı zirve (ıslak kum), ana ekran (sekiz dünya), dama (kart), rüzgâr, silüet kurma, gökkuşağı. İlk üçü arama sonuçlarında göründüğü için en çarpıcı üç sahne başta.
- **Mağaza metinleri:** tanıtım metni, 1.2 açıklaması (EN/TR), "What's New", satın alma ürünü alanları ve inceleme görüntüsü (`magaza/satin-alma-inceleme.png`),
  App Privacy cevapları: hepsi `uygulamalar/sandful/magaza/app-store-metinleri.md`'de.
- **Kontrol (17 Kasım):** uçtan uca test 32/32, reklam ve satın alma testi 48/48 (oyun dosyası ve uygulama derlemesi). 130 bölümün hepsi insan botuyla 40'ar kez oynatıldı (5200 oyun):
  tek 0 yıldız 19. bölümde (%68, zor bölüm, felaket değil); en zor bölümler 7, 19, 117, 124, 127, 130 (ortalama 1,4-1,6 yıldız).

## 12. Yayın adımları (Ozer ile adım adım, 18 Kasım 2026'dan)

- **18 Kasım:** satın alma ürünü App Store Connect'te oluşturuldu: `com.investateknoloji.sandful.reklamsiz`, Reference Name `Reklamsiz`, Apple ID `6836297731`, durum "Prepare for Submission".
  Sırada: ülkeler, fiyat (3,99 $), adlar (EN/TR), inceleme görüntüsü ve notu. Family Sharing şimdilik kapalı (açılınca kapatılamıyor; eklentiyle denenmedi).
- **18 Kasım:** ürün sayfası dolduruldu ve kaydedildi (ülkeler, 3,99 $, EN/TR adlar, inceleme görüntüsü ve notu). Durum "Prepare for Submission" olarak kalıyor (bu arayüzde "Ready to Submit" yazmıyor);
  "Add for Review" 1.2 sürümüyle birlikte basılacak. Ürünün mağazadan okunabildiği TestFlight tanı satırında (`ürün: … 3,99 $`) doğrulanacak.
- **18 Kasım:** yeni gizlilik sayfası siteye yüklendi (Ozer; `investa.com.tr` bulut ortamından açılamadığı için buradan kontrol edilemedi). Sırada: Mac'te ilk 1.2 derlemesi.
- **18 Kasım:** Sandful deposu Mac'te yoktu (GitHub Desktop eski `Documents/GitHub/Sandful` yolunu arıyordu); `~/Developer/Sandful`'a yeniden klonlandı.
- **18 Kasım, 16:00: 1.2 (5) ilk denemede derlendi ve TestFlight'a yüklendi.** Dört yeni eklenti (AdMob, Firebase Analytics, satın alma, puan isteme), paket ayarları ve proje dosyası değişikliği Mac'te sorunsuz derlendi.
  Yüklemede üç "Upload Symbols Failed" uyarısı çıktı (Google paketlerinin dSYM dosyası yok): zararsız. Projede derleme numarası 6'ya çıkarıldı (sonraki yükleme için). Sırada: TestFlight'ta telefonda deneme.
- **18 Kasım, TestFlight'ta ilk kontrol (1.2 (5)):** dört eklenti yüklü, ürün mağazadan okunuyor ("Play Without Ads $3.99"), satın alma penceresi açılıyor (deneme, ücret alınmıyor), onay gerekmiyor (Türkiye), reklamlar yükleniyor.
  **Sorun:** tanı satırında `reklam: gerçek · ortam -`. Oyun TestFlight'ta olduğunu StoreKit'in uygulama kaydından anlayacaktı; kayıt okunamadı, oyun gerçek reklam istedi. Ozer'e reklamlara dokunmaması söylendi.
  **Düzeltme (1.2 (6)):** uygulama açılışta kendi işaretini yazıyor (`AppDelegate.swift`: makbuz adı `sandboxReceipt` ise deneme), oyun önce onu okuyor, StoreKit ikinci kaynak. Tanı ekranına iki deneme düğmesi eklendi
  (Deneme reklamı; Satın almayı yok say), tanıya ortam hatası ve mağaza ülkesi yazılıyor. `AppDelegate.swift` değişikliği burada derlenemedi; Mac'te denenecek.
  **Bakılacak:** Ayarlar'da fiyat "$3.99", satın alma penceresinde "199,99 TL" çıktı. Ürün bilgisi ile satın alma hesabı farklı mağaza ülkesinden gelmiş görünüyor (TestFlight'a özgü olabilir); 1.2 (6)'nın tanı satırındaki "mağaza" bilgisiyle anlaşılacak.
  Kontrol: reklam ve satın alma testi 53/53 (beş yeni kontrol), uçtan uca 32/32; ikisi de oyun dosyasında ve uygulama derlemesinde.
- **18 Kasım, 16:50: 1.2 (6) yüklendi.** `AppDelegate.swift` değişikliği Mac'te derlendi. Xcode'un yazdığı `Package.resolved` (paket sürümleri: Google Mobile Ads 13.11.0, Firebase 12.19.3, UMP 3.1.0)
  Ozer tarafından depoya eklendi; sonraki derlemeler aynı sürümleri kullanır. Projede derleme numarası 7'ye çıkarıldı. Sırada: TestFlight'ta tanı ekranı (`reklam: test · ortam Sandbox` bekleniyor), sonra reklam ve satın alma denemeleri.
- **18 Kasım, 1.2 (6) TestFlight'ta:** tanı satırı `reklam: test · ortam Sandbox`, deneme düğmesi "açık (otomatik)": işaret çalışıyor. Ürün artık "Reklamsız Oyna ₺199,99 · mağaza TUR" olarak okunuyor
  (ilk derlemedeki "$3.99" mağazanın ilk okumasına özgüymüş; ikinci açılışta hesap ülkesiyle aynı). Sırada: geçiş ve ödüllü reklam denemesi, sonra satın alma ve geri yükleme, Firebase'de olaylar.
- **18 Kasım, reklam denemesi (1.2 (6), TestFlight):** Ozer: "Ödül reklamı da geçiş reklamı da çalışıyor." Sırada: satın alma ve geri yükleme, Firebase'de olaylar.
- **18 Kasım, satın alma ve geri yükleme (1.2 (6), TestFlight):** satın alma çalıştı (Apple hesap şifresini sordu: iPhone'un kendi penceresi, olağan), "Satın almayı yok say" ile geri yükleme denendi:
  "Purchase restored" ve ✓. İki küçük kusur görüldü, depoda düzeltildi (yeni yükleme gerektirmez, bir sonraki derlemeye girer): geri yüklemeden sonra tanı satırı eski durumu gösteriyordu
  ("yok sayılıyor"); mesaj yazıldıktan sonra dil değiştirilince mesaj eski dilde kalıyordu. Para testi 54/54. Sırada: Firebase'de olaylar.
- **18 Kasım, Firebase:** Analytics panosunda "son 30 dakikada 2 etkin kullanıcı" (Türkiye), son sürüm iOS Sandful 1.2 "Successful". Ölçüm TestFlight derlemesinden geliyor. Olay adları (level_start vb.) Realtime sayfasında ayrıca bakılacak.
- **18 Kasım, Firebase olayları:** Realtime'da bizim olaylarımız görünüyor (`ad_interstitial`, `level_quit`, `noads_buy`, `setting_change`; toplam 10 farklı olay). **TestFlight denemeleri tamam:** eklentiler, deneme reklamları (geçiş ve ödüllü),
  satın alma, geri yükleme ve ölçüm çalışıyor. Mağazaya **1.2 (6)** gönderilecek; depodaki iki küçük düzeltme (tanı satırının yenilenmesi, dil değişince mesajın silinmesi) bir sonraki sürüme kalır.
- **18 Kasım, mağaza sayfası:** App Store Connect'te 1.2 sürümü açıldı; İngilizce ve Türkçe sayfalar dolduruldu (8'er ekran görüntüsü, tanıtım metni, açıklama, What's New). Sırada: derleme (6) ve satın alma ürününün sürüme eklenmesi, inceleme notu, App Privacy, yaş anketi, gönderim.
- **18 Kasım, App Privacy yayımlandı:** 8 veri türü (Coarse Location, Device ID, Purchase History, Product Interaction, Advertising Data, Crash Data, Performance Data, Other Diagnostic Data); hepsi "kimliğe bağlı: Evet", takip yok
  ("Data Used to Track You" bölümü yok). Karar ve gerekçe `uygulamalar/sandful/magaza/app-store-metinleri.md`'de. Sürüm sayfasında derleme 6 seçili, inceleme notu yenilendi, yayın elle. Sırada: yaş anketi, sonra sürüm ve satın alma ürününün incelemeye eklenmesi.
- **18 Kasım, yaş anketi:** "Advertising: Yes" yapıldı, diğer cevaplar aynı. Sonuç: 172 ülkede 4+; Apple'ın bölgesel hesabında Brezilya A12, Kore ALL, Vietnam 00+ (Apple'ın kendi tablosu, yapılacak bir şey yok).
  Sırada: sürümün ve satın alma ürününün incelemeye eklenmesi.
- **18 Kasım, mağaza sayıları (1.2 öncesi başlangıç çizgisi; hiç tanıtım yapılmadan, 2-18 Kasım):** 43 ilk indirme (ABD 22, Türkiye 11, Kanada 3, Rusya 3, Birleşik Krallık 2, Almanya 1, BAE 1), 3 yeniden indirme,
  5,27 bin gösterim, 98 ürün sayfası görüntüleme, dönüşüm %1,06 (günlük ortalama), 34 güncelleme. Apple'ın elde tutma grafiği sadece izin veren kullanıcıları sayıyor ve bu sayıda okunamıyor.
  Okuma: karar verdirecek kadar veri yok. Mağaza oyunu aramada gösteriyor ve ABD'den tanımadığımız kişiler indiriyor (iyi); gösterimden sayfaya geçiş düşük, yani zayıf halka arama sonucundaki görünüm
  (simge, ad, ilk üç ekran görüntüsü). 1.2 ile ilk üç görüntü değişiyor; yayından sonra dönüşüm bu sayıyla karşılaştırılacak. Asıl ölçü (ilk gün ve yedinci gün geri dönüş, bölüm hunisi) 1.2'deki Firebase ile gelecek.
- **18 Kasım, 1.2 incelemeye gönderildi:** sürüm 1.2 (6) ve satın alma ürünü `Reklamsiz` aynı gönderimde; durum "Waiting for Review". Yayın elle: onaydan sonra AdMob'da durum "Hazır" mı diye bakılıp yayın düğmesine basılacak.
- **18 Kasım, tanıtım için ajans teklifi (Ozer sordu; teklif başka bir oyun, Disk Clash için, 30 Ekim tarihli):** aylık 34.750-37.750 TL + KDV yönetim ücreti (6 ya da 12 ay taahhüt), reklam görselleri ayrıca aylık 25.000 TL + KDV,
  reklam harcaması hariç; TikTok ve Apple'ın arama reklamları kapsamda yok. Değerlendirme: genel bir dijital reklam danışmanlığı paketi; Sandful için şimdi erken ve pahalı (sabit ücret, deneme bütçesinden büyük; listedeki kurulumların çoğu
  1.2'de zaten yapıldı ya da oyunla ilgisiz). Öneri: önce 1.2'nin ölçümüyle geri dönüşü ve oyuncu başına geliri görmek; gerekirse küçük bir deneme bütçesiyle (Apple'ın arama reklamları) kendimiz ölçmek. Karar Ozer'de.
- **20 Kasım 2026: Apple 1.2'yi onayladı.** Durum "Pending Developer Release" (yayın elle). App Store Connect'te üç bilgi notu: yaş anketine yeni sorular (Location Sharing, Dating; 15 Ocak 2027'ye kadar),
  Çin ana karası için güvenlik değerlendirmesi ve yapay zekâ içeriği beyanı (31 Ocak 2027'ye kadar). Hiçbiri yayını engellemiyor; Çin için en basit yol ülkeyi satış listesinden çıkarmak (yayından sonra bakılacak).
- **20 Kasım 2026: 1.2 yayında.** Ozer "Release This Version"a bastı; AdMob'da uygulama durumu **"Hazır"**. Bundan sonra 31-130. bölümler yayınlanmış sayılır: tarifleri ve tohumları değiştirilmez.
  Yayından sonra bakılacaklar: Ozer'in kendi telefonunda "Deneme reklamı" (elle) açık olsun; bir hafta sonra Firebase (ertesi gün ve yedinci gün geri dönüş, bölüm hunisi), AdMob (gösterim, gelir) ve mağaza dönüşümü
  (başlangıç çizgisi: %1,06) okunacak. Açık küçük işler: Çin ana karasını satış ülkelerinden çıkarmak (31 Ocak 2027'den önce), yaş anketindeki iki yeni soru (15 Ocak 2027'den önce), reklam ağı kimlik listesinin doğrulanması,
  3 Aralık'tan sonra Türkiye fiyatına bakmak, depoda bekleyen iki küçük düzeltme (bir sonraki sürümle).
- **20 Kasım, tanıtım: önce parasız yollar** (Ozer: "videolarla başlayalım"). Kısa dikey videolar (TikTok, Reels, Shorts): telefonda ekran kaydı, 12-20 saniye, ilk saniyede kum akıyor, sonda kapak ve konfeti, oyunun kendi sesiyle.
  İlk altı video: 8 Gün batımı, 29 Kuzey ışıkları, 13 Balina, 25 Yağmur, 28 Karlı köy, 31 Kum fırtınası; ilerledikçe 46 Gece ve gündüz, 55 Büyük Gökkuşağı, 73 Damalı Kek, 97 Uyumayan Şehir, 117 Yalnız Zirve.
  Sırada bekleyenler: Apple'a öne çıkarma başvurusu (Featuring > Nominations), bir hafta sonra ölçüme göre küçük bir arama reklamı denemesi.
- **23 Kasım, ilk tanıtım videosu:** Ozer 8. bölümün (Gün batımı) ekran kaydını iki parça gönderdi (yükleme sınırı 30 MB; QuickTime'da 1080p HEVC dışa aktarma). Parçalar kare karşılaştırmasıyla birleştirildi (0,43 sn üst üste biniyordu),
  dökme 1,5 kat hızlandı, 1080×1920'ye getirildi, başlık ve "Sandful · App Store'da ücretsiz" eklendi: 18,3 sn. Araç: `araclar/video/` (`kur.sh`, `yazi.js`). Kayıt oyunun dili Türkçeyken alındığı için bu Türkçe sürüm;
  İngilizce sürüm için oyun İngilizceyken yeniden kayıt gerekir. Videoların kendisi depoya konmuyor.

## 13. Yayın sonrası geri bildirim: şehir binaları hep aynı (28 Kasım 2026)

> Ozer: "Şehir Silüetleri bölümünde hep aynı evler var. Birinin üstü kubbe gibi, onu ne diye düşündün? Evlerin hep aynı olması güzel değil bence."

- **Durum:** Şehir Silüetleri'nde (91-110. bölümler) altı bina tipi vardı (gökdelen, sivri kule, geniş blok, basamaklı bina, saat kulesi, kubbeli yapı). Her bölüm bunlardan 3-4'ünü seçiyordu ama
  her tip her bölümde aynı çizim, aynı lacivert-mor ton ve aynı pencere düzeniyle çıkıyordu; yirmi bölüm boyunca aynı altı siluet tekrar ediyordu.
- **Kubbeli yapı neydi:** müze ya da belediye sarayı gibi alçak, geniş bir kamu binası olarak düşünülmüştü. İnce direğiyle ne olduğu okunmuyordu; haklı bir soru.
- **Yapılan:** binanın kapladığı kutu aynı kaldı, görünüşü bölüme göre değişiyor (`BINA`, `BINA_RENK`, `drawBina`, `binaSec`):
  - Çatılar: gökdelen (düz, antenli, kademeli taç, eğik), kule (sivri, iğne, yuvarlak), blok (düz, su depolu, testere dişli atölye, tabelalı ve tenteli dükkân),
    bina (basamaklı, kırma çatı, su kuleli, mansart), saat kulesi (sivri, kubbeli ve bayraklı, çan kulesi), kamu yapısı (fenerli kubbe ve kapı, sütunlu alınlık, üç tonozlu çarşı, kemerli gar).
  - On koyu renk (lacivert, mor, tuğla, petrol, gri-mavi, yeşil, toprak); aynı bölümde iki bina aynı renkte olmaz. Üç pencere düzeni (kare, dikey cam şerit, yatay bant), bazı binalarda soğuk beyaz ışık.
  - Çeşit, bölüm numarası ve binanın sırasından türeyen sabit bir sayıdır: aynı bölüm her açılışta aynı görünür.
- **Dokunulmayan:** bölümlerin tarifleri ve tohumları, binaların boyutu ve yeri, puanlama. Beş bot profili, üç tohum, 20 şehir bölümü: değişiklikten önce ve sonra sonuçlar birebir aynı.
  Gece finalinde binalar karartılmadığı için bütün renkler koyu tonda tutuldu (gerçek sahnede 97 ve 104. bölümlerde bakıldı).
- **Yayın:** oyun dosyasında; bir sonraki derlemelerle çıkar (iPhone 1.3, Android'de incelemedeki paketten sonraki ilk yükleme). Eski biten şişelerin raftaki küçük resimleri kayıtlı resim olduğu için eski binalarla kalır.

> Ozer (28 Kasım, yeni binaları görünce): "Gündüz olanlarda da binaların ışığı yanıyor gibi, o mantıklı değil."

- **Karar: pencere ışığı sadece gece bölümlerinde.** Gece bölümü = ışıldayan kumlu ya da gece ortamlı bölüm (91, 97, 104, 107, 110): koyu cepheler, ışıklı pencereler, final gece olur (eskisi gibi).
- **Gündüz, akşam ve yağmur bölümleri** (diğer on beş bölüm): açık, güneş almış cepheler (`BINA_GUN`: krem, kiremit, açık gri, hardal, mavi, gül kurusu, adaçayı, leylak, arduvaz, kirli beyaz),
  pencereler gökyüzünü yansıtan mavi-gri cam; kapılar, tabela, sütun araları ve kemer camları ışıksız. Çeşit sayısının en üst biti geceyi taşır (`binaSec`).
- Akşam bölümlerinde "birkaç ışık yanabilir" seçeneği bilerek alınmadı: sarı-turuncu gök gündüz gibi okunuyor, kural tek ve net kalsın.
- Botlar yine birebir aynı (5 profil, 3 tohum, 20 bölüm); gerçek sahnede 92, 93, 94, 97, 99 ve 105. bölümlerin finaline bakıldı.

> Ozer (30 Kasım): "Güzel oldu, bunu Android paketine de ekleyelim. İki farklı paket olarak güncelleme çıkalım. Şehirlerde binayı bırakınca binanın üstünde ilk başta farklı renkte bir kum oluyor,
> sonra dökünce döktüğüm kumun rengine gidiyor yavaş yavaş; o bir hata herhalde."

- **Hata doğrulandı ve düzeltildi.** Binanın kapladığı kutu fizikte dolu bir bloktur; kum çevresinde yükselirken oyun binanın üstünü "çevredeki kum seviyesinde" çiziyordu ama rengini
  binanın **altındaki** kumdan (koyu zemin) alıyordu. Sonuç: sarı kum yükselirken binanın arkasında ve üstünde zemin renginde koyu bir yama; kum binayı tamamen örtünce kayboluyordu.
  Düzeltme (`komKod`, `komSec`, `fillIdx`, `updateSurf`): süslü sütun, hem cam arkasındaki dolguda hem üst yüzeyde yanındaki süssüz sütunda o yükseklikte gerçekten duran kumun rengini alır.
  Elle döküş taklidiyle (93. bölüm, kum binaların çevresinde yükselirken 12 kare) önce ve sonra bakıldı; tekne, balina, kiraz ağacı ve mantarlı bölümlerin finali değişmedi. Sadece çizim: botlar birebir aynı.
- **Sürüm: 1.2.1**, iki mağazada ayrı paket: iPhone 1.2.1 (7), Android 1.2.1 (8). İçerik: şehir binaları (çeşit, gündüz/gece), bu düzeltme, depoda bekleyen iki küçük düzeltme (tanı ekranı, dil değişince eski mesaj).
- **Yeni bölüm bu sürümde yok** (öneri; Ozer sordu: "başka bölümler de mi eklesek?"). Gerekçe: ilk ölçümde oyuncular günde ~6 bölüm oynuyor, 130'un sonuna yaklaşan yok; yeni bölüm seçmek (tarif, tohum, bot) günler alır ve bu düzeltmeleri bekletir.
  İçerik 1.3'e: sayı yerine ölçümde bırakılan yerlere bakarak. 1.3 adayları: ödüllü reklamı ihtiyaç anında yüklemek (gösterim oranı %21), yerel hatırlatma bildirimi (tek sayfa ve onay ister), Android titreşimi (telefonda bakılacak).
- **30 Kasım, 1.2.1 yüklemeleri:** iPhone 1.2.1 (7) Mac'te arşivlendi ve App Store Connect'e yüklendi. Android'de 7 (1.2) hâlâ Google'ın incelemesinde (dördüncü gün);
  incelemedeki gönderime dokunulmuyor, 1.2.1 (8) önce dahili teste yüklenecek, 1.2 onaylanınca aynı paket üretime taşınacak.
- **30 Kasım: iPhone 1.2.1 (7) Apple incelemesine gönderildi** ("Waiting for Review"). Onaydan sonra yayın elle. Sırada Android 1.2.1 (8): imzalı paket ve dahili test.
- **30 Kasım, doğrulama:** Ozer TestFlight'ta 1.2.1 (7)'yi kurdu; ayarlarda "Sandful 1.2.1" yazıyor ve şehir binaları değişmiş. Apple'a giden paket doğru.
  Düzeltme: "iki kopya" değil, iki ayrı bilgisayar. Android yükleme anahtarı MacBook'ta; 30 Kasım'da kullanılan Mac'te yok. Android 1.2.1 (8) paketi bu yüzden akşama kaldı (ayrıntı `uygulamalar/sandful/ANDROID.md`).
- **1 Aralık 2026: Apple 1.2.1'i onayladı** (gönderimden bir gün sonra). Yayın elle; Ozer'e "Release This Version" önerildi (TestFlight'ta doğrulanmıştı).
- **1.2.1 App Store'da yayında** (Ozer 1-2 Aralık'ta "Release This Version"a bastı; kendi telefonunda güncelleme geldi). Sırada: Android 1.2.1 (8) paketi (anahtar MacBook'ta), arama reklamı denemesinin son okuması, Firebase'de ABD'li oyuncular.
