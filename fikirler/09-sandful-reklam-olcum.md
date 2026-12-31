# 09 · Sandful 1.2: reklam, Reklamsız satın alma ve ölçüm (uygulanan kurallar)

> Ozer (11 Kasım 2026): "130 bölümle devam edelim, Firebase ve reklama geç. Reklamlar insanları bunaltmasın ama."

Önceki kararlar (`08-sandful-1-2.md`): takip izni (ATT) penceresi yok, reklamlar kişiselleştirilmemiş; satın alma sadece **Reklamsız** (tek seferlik, ~3,99 $).
Değişmeyen kural (`03-sandful-gelir.md`): para kazanma rahatlamayı bozmaz. Banner yok, döküş sırasında hiçbir şey çıkmaz, yıldız satılmaz.

## Geçiş reklamı (tam ekran): seyrek ve sadece bölüm arasında

| Kural | Değer | Neden |
|---|---|---|
| İlk reklamsız bölümler | **İlk 10 bölümde hiç yok** (ilk dünya) | Oyuncu önce oyunu sever. Önceki plan 6. bölümdü; "bunaltmasın" için 10'a çekildi |
| Ne zaman | Sadece bölüm bitip **Sonraki**'ye basılınca | "Tekrar"da, açılışta, rafa dönerken, bölüm içinde asla |
| Sıklık | **3 bölümde bir**; iki reklam arasında en az **90 saniye** | Art arda iki bölümde reklam çıkmaz; ödüllü reklam izleyen oyuncuya hemen geçiş reklamı gelmez |
| Günlük sınır | **En fazla 12** | Uzun oynayan oyuncu yorulmaz |
| Hazır değilse | Hiç gösterilmez | Reklam yüklensin diye bekletme, dönen simge yok |
| Reklamsız alındıysa | Hiç yok | |

Bir bölüm 30-40 saniye sürdüğü için bu yaklaşık 2 dakikada bir reklam demek; 15 dakikalık oturumda 6-7 (türdeki oyunların çoğu her bölümde ya da 30-45 saniyede bir gösteriyor).
Sayılar oyun dosyasında tek satırda (`REKLAM`); ölçüm sonuçlarına göre değiştirilebilir.

> **Ozer (11 Kasım 2026, ilk sürümden sonra):** "Geri alma bence bu oyunda gitmez… Belki 2-3 bölümde bir reklam çıkabilir. Geri almalık bir durum olmayabilir burada."
> İlk ayar 4 dakika ve 3 bölümdü (pratikte 5 bölümde bir), günlük 8. Ozer haklı: bu oyunda hata tek bir hamle değil, yüzde düşüyor; ücretsiz geri alma çoğu durumu karşılıyor,
> ödüllü geri almayı az kişi ister. Gelirin asıl kaynağı geçiş reklamı olacağı için sıklık **3 bölümde bir**e çekildi (4 dakika şartı kalktı, 90 saniye taban kaldı), günlük sınır 12 oldu.
> İlk 10 bölüm yine reklamsız. Ödüllü haklar duruyor (kimseyi rahatsız etmiyor, kaç kişinin istediği ölçümde görünecek); gelir beklentisi onlardan değil.
> 2 bölümde bire inmek tek sayı değişikliği; önce 3 ile geri dönüş (D1/D7) ve bölüm hunisi ölçülecek.

## Ödüllü reklam: sadece oyuncu isterse

| Hak | Ne zaman | Sınır |
|---|---|---|
| **+1 geri alma** | Bölümdeki ücretsiz geri alma kullanıldıktan sonra ↶ düğmesi "+1" olur | Bölüm başına 3 |
| **+1 üfleme** | Üflemeli bölümde haklar bitince 💨 düğmesi "+1" olur | Bölüm başına 2 |
| **Bölümü geç** | Bölüm 0 yıldızla bittiğinde (sonraki bölüm açılmıyor) sonuç ekranında | Yıldız vermez, sadece sonraki bölümü açar |

- Düğmeye basınca önce küçük bir onay kartı çıkar ("Kısa bir reklam izle, +1 geri alma kazan" · İzle / Vazgeç): reklam yanlışlıkla başlamaz.
- Reklam hazır değilse ya da yüklenemezse hak **yine verilir** ("Reklam yok, bu seferlik bizden"). Oyuncu bizim sorunumuz yüzünden cezalanmaz.
- Reklam yarıda kapatılırsa hak verilmez.
- Reklamsız alan oyuncu bu hakları reklamsız, aynı sınırlarla alır.

## Reklamsız (tek seferlik satın alma)

- Ürün kimliği: `com.investateknoloji.sandful.reklamsiz` (Non-Consumable). Ad ve fiyat mağazadan okunur, oyunda sabit fiyat yazmaz.
- Yeri: Ayarlar > **Reklamsız oyna** ve **Satın alımları geri yükle**. Üçüncü geçiş reklamından sonra bir kez kısa bir hatırlatma ("Reklamları Ayarlar'dan kaldırabilirsin").
- Açılışta mağazadaki satın alma kontrol edilir; telefon değişince ya da oyun silinip kurulunca kendiliğinden geri gelir.

## Avrupa onayı (Google UMP) ve gizlilik

- Onay penceresi açılışta değil, reklamların başlamasına yakın (8 bölüm bitince) ve sakin bir anda (ana ekranda) gösterilir. Onay verilmeden reklam istenmez.
- Onay gereken bölgelerde Ayarlar'da **Gizlilik seçenekleri** satırı çıkar (seçimi değiştirme). Herkes için **Gizlilik politikası** bağlantısı var.
- Firebase ölçümü reklam kimliği (IDFA) olmadan kurulur.

## Ölçüm (Firebase Analytics)

Kişisel veri yok: ad, e-posta, konum toplanmaz. Olaylar:

| Olay | Ne zaman | Bilgi |
|---|---|---|
| `level_start` | Bölümde ilk dokunuş | bölüm, dünya, mekanikler |
| `level_end` | Bölüm bitince | bölüm, dünya, yüzde, yıldız, süre, geri alma ve üfleme sayısı |
| `level_retry`, `level_quit` | Tekrar başlatma; bölüm ortasında rafa dönme | bölüm, ne kadarı dökülmüştü |
| `level_skip` | Bölüm geçilince | bölüm |
| `mechanic_intro` | "Yeni" kartı görülünce | mekanik |
| `ad_interstitial`, `ad_offer`, `ad_rewarded`, `ad_free` | Geçiş reklamı; ödül kartı açıldı; ödül kazanıldı; reklam yokken verildi | bölüm, hangi hak |
| `noads_buy`, `noads_restore` | Satın alma ve geri yükleme | sonuç |
| `setting_change` | Ses, müzik, kum sesi, titreşim, dil | ayar, değer |

Bununla cevaplanacak sorular: oyuncular hangi bölümde bırakıyor, hangi bölüm çok tekrar ediliyor, reklam geri dönüşü düşürüyor mu, kaç kişi ödüllü hakları kullanıyor.

## Puan isteme

Apple'ın kendi penceresi; ilk kez 12. bölümden sonra üç yıldızlı bir bitişte, reklam gösterilmeyen bir anda. Apple yılda en fazla üç kez gösterir.

## Deneme

- TestFlight'ta ve Apple incelemesinde Google'ın **test reklamları** çıkar; gerçek reklam sadece App Store sürümünde. Oyun deneme ortamını iki kaynaktan anlar, biri "deneme" derse deneme sayar:
  uygulamanın açılışta yazdığı işaret (`AppDelegate.swift`: mağaza makbuzunun adı `sandboxReceipt` ise deneme; oyun `sandful_ortam` anahtarından okur) ve StoreKit'in uygulama kaydı.
  İlk yüklemede (1.2 (5)) sadece StoreKit kaydına bakılıyordu; TestFlight'ta okunamadı ve oyun **gerçek** reklam istedi. İşaret 1.2 (6) ile geldi.
- Ayarlar'da sürüm yazısına 5 kez dokununca tanı satırları açılır (eklentiler, deneme ortamı, onay durumu, reklam hazır mı, ürün fiyatı, mağaza ülkesi); sorun olursa ekran görüntüsü yeter.
  Altında iki deneme düğmesi çıkar (oyuncu görmez): **Deneme reklamı** (ortam anlaşılamazsa reklamları elle deneme moduna alır, telefonda kalıcı) ve
  **Satın almayı yok say** (sadece o oturumda; TestFlight'ta yapılan satın alma geri alınamadığı için, satın aldıktan sonra da reklamları deneyebilmek için).
- Tarayıcı önizlemesinde gerçek reklam yok; yerine 2 saniyelik "Reklam (önizleme)" kartı çıkar, sıklığı böyle denenebilir.

## İlk sayılar (yayından sonra)

- **24 Kasım 2026, AdMob (1.2'nin ilk dört günü, uygulama toplamı):** 28 istek, eşleşme %100, 6 gösterim (gösterim oranı %21), 0 tıklama, tahmini kazanç 6,90 TL, gözlemlenen eBGBM 1.149 TL (6 gösterimle anlamlı değil).
  12 etkin kullanıcı, 6'sı reklam gördü; günlük ortalama 5 etkin kullanıcı, günlük kullanıcı başına 0,26 gösterim ve 0,26 TL.
  Okuma: reklamlar gerçek oyuncuda çalışıyor ve her istek karşılanıyor. Sayı karar verdirmez. İki not: (1) günlük kullanıcı başına gösterim çok düşük; oyuncuların çoğu henüz reklamsız ilk 10 bölümde olabilir, bölüm hunisine bakılacak.
  (2) Gösterim oranı düşük, çünkü oyun ödüllü reklamı her açılışta önceden yüklüyor ama çok az kişi istiyor; 1.3'te ödüllü reklam ancak "+1" düğmesi göründüğünde yüklenmeli (boşa istek azalır).
- **24 Kasım 2026, Firebase (17-23 Kasım; TestFlight denemeleri ve Apple incelemesi de içinde):** 20 kullanıcı (ABD 11, Türkiye 4, Rusya 2, Almanya, Birleşik Krallık, Singapur 1'er), günde 4-6 etkin kullanıcı, 31 oturum.
  `level_start` 174, `level_end` 149 (%86'sı bitiyor), `level_retry` 34, `level_quit` 8; etkin gün başına ~6 bölüm ve ~5 dakika. `ad_interstitial` 4, `ad_impression` 6, `ad_offer` 21, `ad_free` 10, `ad_rewarded` 2;
  `noads_buy` 6 ve `noads_restore` 5 (gerçek satın alma yok, gelir 0: denemeler ve inceleme). Çökme yok. Ertesi gün geri dönüş grafiği ~%10 gösteriyor ama 20 kişilik, içinde incelemeciler olan bir grup için okunamaz.
  Okuma: oynayan kişi oturumda kalıyor (başlanan bölümlerin çoğu bitiyor). Hangi bölümde bırakıldığı görünmüyor, çünkü olay parametreleri (level, world, stars, reward...) Firebase'de özel boyut olarak kayıtlı değil;
  kayıt geriye dönük işlemediği için hemen yapılmalı.
- **25 Kasım 2026, Firebase özel tanımları:** olay kapsamlı boyutlar `level`, `world`, `stars`, `reward`, `result`, `where`, `mech`; ölçüler `pct`, `sec` (Standard). Kayıt bu tarihten sonraki veriye işler.
  (`world` ilk girişte `word` parametresine bağlanmıştı; aynı gün düzeltildi.) Sırada: ABD'de Apple arama reklamlarıyla ~140 dolarlık deneme (Ozer onayladı).

## İlk ücretli deneme: Apple arama reklamları, ABD (25 Kasım - 2 Aralık 2026)

Amaç kazanmak değil, bir Amerikalı oyuncunun kaça geldiğini ve oyunda ne yaptığını görmek. Ozer'in kararı: "140 dolar riske edebiliriz."

- Hesap: Apple Ads Advanced, para birimi USD, saat dilimi Europe/Istanbul. Kampanya `US Search Test`: Search Results, sadece ABD, günlük bütçe 20 $, 25 Kasım 13:00 - 2 Aralık 13:00 (7 gün, ~140 $), teklifler elle (Manage Bids).
- Reklam grubu `Sand keywords`: varsayılan en yüksek dokunuş teklifi 1,00 $ (Apple'ın önerisi 1,65 $; bilerek altında başlandı), Search Match açık, kitle "Reach All Eligible Users", reklam varsayılan mağaza sayfası (ilk üç ekran görüntüsü).
- 18 anahtar kelime. Broad, 1,50 $: sand art, sand art game, sand painting, colored sand. Exact, 1,50 $: sand game, sand games. Exact, 1,00 $: sand, sand fill, sand block, relaxing games, calming games, calm games,
  satisfying games, asmr games, zen games, cozy games, stress relief games, anti stress games. Eklenmeyenler: sandbox (başka tür), sand sort, sand loop, sandcastles, disk clash, oyunun kendi adı (adıyla arayan zaten buluyor).
- Bakılacaklar: iki gün sonra harcama (günde 10 $'ın altındaysa teklif yükseltilir), arama terimleri raporu (ilgisiz terimler negatif kelime yapılır); sonunda indirme başına maliyet,
  Firebase'de bu oyuncuların bölüm hunisi, ertesi gün geri dönüşü ve oyuncu başına reklam geliri.
- 25 Kasım 2026: kampanya oluşturuldu, Apple'ın kontrolünden geçti ve aynı gün "Running" oldu. İlk bakış 27 Kasım'da (harcama ve Search Terms).
- **26 Kasım 2026, ilk bakış (yaklaşık bir gün; rapor saat dilimi UTC, üç saate kadar gecikmeli):** harcama **1,49 $**, **70 gösterim, 1 dokunuş, 0 indirme**.
  Gösterimlerin tamamı üç broad kelimeden: `sand art` 64 (1 dokunuş, 1,49 $), `sand art game` 5, `colored sand` 1. **On dört exact kelimenin hepsi ve Search Match 0 gösterim.**
  Okuma: günlük 20 $ bütçenin %7'si harcandı; teklifler açık artırmayı kazanamıyor (tek dokunuş 1,49 $'a, yani 1,50 $'lık tavanın dibinde geldi). Bu hızla deneme hiçbir şey öğretmez.
  Öneri (Ozer'e verildi): kum kelimeleri 2,50 $, genel rahatlama kelimeleri 2,00 $, reklam grubu varsayılanı (Search Match) 1,50 $; ertesi gün harcama ve arama terimlerine yeniden bakılır.
  Arama terimleri raporu: üç satırın hepsi "(Low volume terms)" (Apple az aranan terimleri gizliyor); negatif kelime eklenecek bir şey çıkmadı, Search Match'ten gösterim yok.
- **26 Kasım 2026, 16:59: teklifler yükseltildi (Ozer).** 2,50 $: sand art, sand art game, colored sand, sand painting, [sand], [sand fill], [sand block], [sand game], [sand games].
  2,00 $: [satisfying games], [relaxing games], [calming games], [calm games], [stress relief games], [asmr games], [zen games], [anti stress games], [cozy games]. Günlük bütçe 20 $ ve bitiş 2 Aralık aynı.
  Sırada: 27 Kasım'da harcama, gösterim ve arama terimleri; reklam grubu varsayılan teklifi (Search Match) 1,00 → 1,50 $.
- **30 Kasım 2026, beşinci gün (25-30 Kasım, UTC):** harcama **83,48 $**, 2.868 gösterim, 49 dokunuş, **12 indirme**. Dokunuş başına 1,70 $, **indirme başına 6,96 $**, dokunma oranı %1,71, dokunuştan indirmeye %24,5.

  | Kelime | Harcama | Gösterim | Dokunuş | İndirme | İndirme başına |
  |---|---|---|---|---|---|
  | sand art (broad) | 28,80 $ | 1.104 | 14 | 3 | 9,60 $ |
  | sand art game (broad) | 19,36 $ | 479 | 11 | 2 | 9,68 $ |
  | sand painting (broad) | 17,21 $ | 493 | 8 | 3 | 5,74 $ |
  | [asmr games] | 8,97 $ | 116 | 5 | 1 | 8,97 $ |
  | colored sand (broad) | 2,56 $ | 196 | 2 | 1 | 2,56 $ |
  | Search Match (kalan) | ~6,6 $ | ~457 | 9 | 2 | ~3,3 $ |

  [sand] 23 gösterim, dokunuş yok; diğer on iki exact kelime 2,00-2,50 $ teklifle bile 0-1 gösterim (genel "rahatlatıcı oyun" aramaları bu teklifle alınamıyor).
  Okuma: teklif yükseltmek işe yaradı (günde ~20 $ harcanıyor). Ama indirme başına ~7 $, reklamla ve 3,99 $'lık tek satın almayla geri dönecek bir rakam değil; bu kanal bu maliyetle büyütülmez.
  Kelime başına 1-3 indirme olduğu için kelimeler arası fark güvenilir değil. Öneri: değişiklik yapmadan 2 Aralık'a kadar bitsin (toplam ~125 $, onaylanan 140 $'ın altında),
  sonra Firebase'de ABD'li oyuncuların ne yaptığına bakılır (bölüm hunisi, ertesi gün dönüş). Deneme amacına ulaştı: bir ABD'li oyuncunun aramayla kaça geldiği belli.

- **2 Aralık 2026, son okuma (kampanya bugün 13:00'te bitiyor; veri 1 Aralık sonuna kadar):** harcama **90,99 $**, 3.745 gösterim, 57 dokunuş, **14 indirme**; dokunuş başına 1,60 $, **indirme başına 6,50 $**.
  Kelimeler: sand art 28,80 $ / 3 indirme (9,60 $), sand art game 23,36 $ / 4 (5,84 $), sand painting 17,21 $ / 3 (5,74 $), [asmr games] 8,97 $ / 1, colored sand 2,56 $ / 1; Search Match ~10,10 $ / 2 (~5 $).
  Genel "rahatlatıcı oyun" kelimeleri 2 $ teklifle gösterim almadı. Sonuç: aramayla bir ABD'li oyuncu ~6,5 $. Kampanya yenilenmeyecek (öneri).

## İkinci ölçüm okuması: 20 Kasım - 2 Aralık 2026 (Firebase dışa aktarımı)

| Ölçü | Değer | Not |
|---|---|---|
| Etkin kullanıcı (13 gün) | 57 | `first_open` 53. ABD 34, Türkiye 7, Rusya 4, Kanada 2 |
| Günlük etkin | 2-16 | en yüksek 26 ve 28 Kasım (16 ve 15) |
| Bölüm | `level_start` 688, `level_end` 594 | başlanan bölümlerin %86'sı bitiyor; kullanıcı başına ~12 bölüm; `level_retry` 126, `level_quit` 23, `level_skip` 5 |
| Süre | etkin gün başına ~2-11 dk, çoğu gün 5-6 dk | oturum/kullanıcı 1-1,8 |
| Geri dönüş | ertesi gün ~%16, 2-3. gün ~%11-12, 7. gün ~%13 | örneklem çok küçük; 15-21 Kasım'da gelen 12 kişiden 5'i ertesi hafta döndü (içinde deneyenler var) |
| Reklam | `ad_impression` 44, `ad_interstitial` 25, `ad_click` 7 | tıklama oranı ~%16: olağandan yüksek (aşağıda) |
| Ödüllü | `ad_offer` 52, `ad_rewarded` 7, **`ad_free` 20** | ödül 27 kez verildi; 20'sinde reklam hazır değildi ve bedava verildi |
| Reklam geliri | toplam ~0,53 (Firebase para birimi) | kullanıcı başına ~0,01; "120 günlük ortalama değer" 0,008 |
| Satın alma | `noads_buy` 3, `noads_restore` 1, satın alma geliri 0 | deneme ortamı satın almaları (TestFlight, inceleme); gerçek satış App Store Connect'ten doğrulanacak |
| Android | MainActivity 16 görüntüleme; IN2025 ×3, M2101K6G, Pixel 6 | test telefonu ve Google'ın inceleme cihazları |

Okuma:
- **Ücretli edinme bu oyunda dönmüyor:** oyuncu başına gelir ~1 sent, aramayla maliyet 6,5 $. Bu fark teklif ayarıyla kapanmaz; önce oyuncu başına değer (geri dönüş, reklam doluluğu) ve parasız kanallar.
- **Oyunun içi sağlam:** başlanan bölümlerin %86'sı bitiyor, kullanıcı başına ~12 bölüm. Zayıf halka ertesi gün geri dönüş (~%16).
- **Ödüllü reklam çoğu zaman hazır değil** (20/27 bedava). Hem gelir hem AdMob gösterim oranı kaybı. 1.3'ün ilk işi: yüklemeyi yeniden denemek, karta basınca kısa bekleme.
- **Kullanıcı sayılarıyla düzeltme (2 Aralık, olay listesi):** `level_start` 52 kullanıcı, `level_end` 43, `mechanic_intro` 25 (ilk tanıtım 4. bölümde: süsler), `ad_interstitial` 11, `ad_impression` 18,
  `ad_offer` 25, `ad_free` **5 kullanıcı / 20 olay**, `ad_rewarded` 4 / 7, `ad_click` 4 / 7, `level_quit` 14, `level_skip` 4, `noads_buy` **3 kullanıcı**.
  - **Erken kayıp:** başlayan 52 kullanıcının 43'ü en az bir bölüm bitirdi, yalnızca 25'i 4. bölüme geldi, 11'i geçiş reklamı görecek kadar ilerledi (10. bölüm sonrası). İnceleme ve test cihazları (~8) çıkınca bile oyuncuların ~%40'ı ilk üç bölümde bırakıyor. Ertesi gün dönüşünden önce gelen kayıp bu.
  - **"Ödüllü reklam hazır değil" yorumu yumuşadı:** 20 bedava ödül yalnızca 5 kullanıcıdan. Rusya (4), İran ve Suriye'deki kullanıcılara AdMob reklam sunmuyor olabilir; sorun yükleme hatasından çok bu olabilir. Düzeltme yine yapılır ama öncelik düştü.
  - **Tıklamalar 4 ayrı kullanıcıdan:** tek kişinin tekrar tekrar dokunması değil.
  - **3 kullanıcı Reklamsız satın almış görünüyor.** Deneme ortamı mı gerçek mi, App Store Connect satış raporundan doğrulanacak; gerçekse oyuncu başına değer hesabı tamamen değişir.
  - **Doğrulandı (App Store Connect, Sales, 30 Kasım'a kadar):** 2 gerçek Reklamsız satışı, gelir 5 $ (ABD 3 $, Türkiye 2 $). Ozer: "3 satışın 2'sini biz yapmıştık."
    Yani **ilk yabancı satış ABD'den geldi** (1 satış, ~2,8 $ net). ABD'de ~38 indirmede 1 satış (~%2,6); tek satışla oran söylenmez ama yön şu: satın alma, oyuncu başına reklamın (~0,01 $) birkaç katı değer bırakıyor (~0,07 $).
    Aramayla edinme (6,50 $) yine dönmüyor. Apple'ın "indirmeden ödemeye" grafiği 1. gün ~%1, 7. gün ~%1,5.
- **Tıklama oranı yüksek** (7/44). Geçiş reklamında kazara dokunma olabilir; kendi reklamına dokunulmamalı. AdMob raporunda tıklama oranı ve politika uyarısı kontrol edilecek.
- ABD'li 34 kullanıcının 14'ü reklamdan; kalanı organik, Apple/Google inceleme ve test cihazları. Bu dışa aktarımda ayrıştırılamıyor.
- **App Store Connect, ilk kez indirme, 20-30 Kasım:** toplam 46; ABD **38**, Kanada 3, Rusya 2, Birleşik Krallık 2, Türkiye 1.
  ABD günlük: 4, 1, 3, 3, 3 (20-24 Kasım, reklam yokken 14) ve 1, 6, 3, 8, 3, 3 (25-30 Kasım, 24). Reklamdan gelen ~12 çıkınca ABD'de **reklamsız günde 2-3 indirme** var:
  11 günde ~26 organik indirme, parasız. Yani 91 $'lık reklam ABD indirmesini yaklaşık yarı oranında artırdı; organik akış zaten onun iki katı.
  Karar önerisi: para aramaya değil, organik akışı büyüten şeylere (mağaza sayfası, anahtar kelimeler, öne çıkarma başvurusu, videolar) ve oyuncu başına değere (geri dönüş, ödüllü reklam).
- **AdMob kullanıcı raporu, 20 Kasım - 2 Aralık (USD):** toplam kazanç **0,53 $**, 38 gösterim (gösterim başına ~1,4 sent, bin gösterimde ~14 $), satın alma kazancı 0.
  Günlük etkin 4-14 kullanıcının %17-33'ü reklam görüyor (bir günde %67); etkin kullanıcı başına günlük reklam kazancı 0,002-0,023 $. Ödüllü etkinlik 9 (4 günde).
  Firebase'deki 0,53 ile aynı: para birimi dolar. Tıklama ve eşleşme oranı bu raporda yok; AdMob'da Politika merkezi ve ağ raporu ayrıca bakılacak.

## Android (25 Kasım 2026)

Kurallar aynı; sadece kimlikler ayrı. AdMob'da Android uygulaması ve iki birim (`uygulamalar/sandful/admob.json`), Firebase'de aynı projede Android uygulaması.
Android'e özel kararlar (bekleyen ödeme, deneme ortamı, geri tuşu): `10-sandful-android.md`.

## Ajansın yapacaklarını kendimiz yapmak (11 Aralık 2026, öneri; Ozer'in onayı bekleniyor)

> Ozer: "Disk Clash için yaptıklarımızı buradan da yapalım. Yani yetki vermeyelim başkasına ama orada uygulanacak şeyler belki burada da uygulayabiliriz."

Kaynak: 30 Ekim tarihli Disk Clash teklifindeki iş listesi (18 Kasım notu, `08-sandful-1-2.md`). Kural: hiçbir hesaba dışarıdan yetki verilmez; panellerde Ozer tıklar, gerisi buradan hazırlanır.
Ajansın Disk Clash için fiilen ne kurduğunu görmedim; gönderdikleri kurulum listesi ve haftalık raporlar gelirse işe yarayanlar buraya taşınır.

| Teklifteki iş | Sandful'da durum | Yapılacak |
|---|---|---|
| Firebase ve Analytics kurulumu | Var (iPhone ve Android) | Android verisinin geldiğini Realtime'da görmek; Firebase'i Google Play'e bağlamak (Android satışları gelir olarak görünsün) |
| Uygulama içi dönüşüm ölçümü | Olaylar var (`level_start`, `level_end`, reklam, satın alma) | Reklam panelinin hedef alabileceği iki "anahtar olay" (ör. 3. ve 10. bölümü bitirdi): küçük kod eki, 1.3 ile |
| SKAN kurulumu | Kimlikler uygulamada | Google'ın güncel listesiyle karşılaştırma hâlâ açık |
| Meta SDK ve Pixel | Yok | Şimdilik hayır: yeni veri toplama demek (gizlilik beyanları, politika, iki mağazada yeniden beyan). Meta'da reklam kararı çıkarsa eklenir |
| Google reklam yönetimi (uygulama yükleme) | Yok | Android artık yayında: Google Ads'te küçük, tavanlı bir uygulama kampanyası denemesi. Amaç kazanç değil veri (Android'de indirme maliyeti, ilk bölümlerdeki kayıp). Firebase-Google Ads bağlantısı ister, uygulamaya ek kod istemez |
| Meta reklam yönetimi | Yok | Google denemesinden sonra karar |
| Anahtar kelime çalışması | Apple'da kelime alanı var; arama reklamı denemesinden veri var (`sand art` gösterim aldı) | iPhone: `painting`, `colored` (1.3 ile). Play: kısa ve tam açıklamada kelimeler; Play Console'un parasız mağaza sayfası deneyi (simge ve ilk görseller A/B) |
| Reklam söylemi, başlık, açıklama | Yok | Google kampanyası için başlık ve açıklama setleri (EN/TR) buradan yazılır |
| Reklam görseli ve videosu (teklifte ayrı ücretli) | Yok | Oyundan kare kare üretilen kısa videolar (dikey, kare, yatay) buradan; Ozer telefonda ekran kaydı da ekleyebilir |
| Hedef kitle ve rakip analizi | Kısmen (`TRENDLER.md`) | Kum/ASMR/rahatlama oyunlarının mağaza sayfaları ve reklamları; 8 Aralık'ta aramada görülen "ünlü tablo" reklamı gibi örnekler toplanır |
| Strateji ve bütçe | Arama reklamı denemesi okundu (indirme 6,50 $, oyuncu başına gelir ~0,01-0,08 $) | Sıra: önce parasız olanlar ve 1.3 (geri dönüş), para yalnızca veri almak için ve tavanlı |
| Haftalık bakım ve rapor | Düzensiz | Haftada bir sabit okuma: Firebase, AdMob, Play Console, App Store Connect (ve varsa Google Ads) görüntüleri; okuma bu dosyaya yazılır |
| Tag Manager, Search Console, site içi form ve buton ölçümü | — | Yapılmaz: web sitesi işleri, oyuna etkisi yok |

Değerlendirme: listenin ölçüm, mağaza ve reklam malzemesi kısımları parasız ve şimdi yapılabilir. Reklam harcaması kısmı için sayılar değişmedi: oyuncu, getirdiğinden pahalıya geliyor; büyütülecek bir kanal yok.
Yeni olan tek şey Android: orada indirme maliyetini hiç ölçmedik, Google Ads'te ucuz ülkelerde maliyet çok daha düşük olabilir (tahmin, ölçülmedi); küçük bir deneme bunu ve ilk bölümlerdeki kaybı daha çok oyuncuyla gösterir.

Önerilen sıra: (1) ölçüm bağlantıları, (2) Play mağaza sayfası deneyi ve kelimeler, (3) videolar ve reklam metinleri, (4) 1.2.1 Play'de yayına girip AdMob doğrulaması geçtikten sonra tavanlı Google Ads denemesi (bütçeyi Ozer belirler), (5) haftalık okuma.

## Reklam işinin devri (14 Aralık 2026, çalışma şekli önerisi; Ozer'in iki kararı bekleniyor)

> Ozer: "Burada Sandful ile ilgili reklamlamaları komple sana devretmek istiyorum. Bunu nasıl ilerletiriz?"

Karar: reklam ve tanıtım işinin sorumlusu bu oturum. Dışarıdan kimseye yetki verilmez (11 Aralık).

- **Buradan yapılanlar (Ozer'den bir şey gerekmeden):** strateji ve bütçe planı, kampanya yapısı, anahtar kelimeler, teklif değerleri, reklam metinleri (EN/TR), videolar ve görseller, mağaza sayfası deneyleri, rakip takibi,
  haftalık okuma ve bir sonraki haftanın kararları. Hepsi bu dosyaya yazılır.
- **Buradan yapılamayanlar:** panellere giriş (Google Ads, Apple Ads, AdMob, Play Console, App Store Connect, Firebase), ödeme yöntemi, kampanyayı açıp kapatmak. Şifre istenmez, sohbete yazılmaz.
- **Para kuralları (öneri):** aylık tavanı Ozer belirler ve aşılmaz; yeni kampanya ve bütçe artışı her seferinde Ozer'in "evet"iyle; kısma ve durdurma önerisi onay beklemeden verilir, Ozer uygular.
  Her denemenin başında bitiş tarihi ve "şu olursa durdur" koşulu yazılır.
- **Verinin buraya gelmesi (öneri):** Google Drive'da tek bir `Sandful Reklam` klasörü; Ozer haftada bir dışa aktarımları (Firebase, AdMob, Google Ads, Apple Ads, Play Console, App Store Connect) oraya bırakır, oturum Drive bağlantısıyla okur.
  Haftalık zamanlanmış bir görev pazartesi günleri klasörü okuyup raporu yazar. Ekran görüntüsüyle sohbet yolu yedek olarak kalır.
- **Panellerde eller (seçenekler):** (a) bugünkü gibi Ozer tıklar, ama tek tek değer girmek yerine buradan hazırlanan toplu yükleme dosyaları kullanılır (Apple Ads ve Google Ads ikisi de toplu yüklemeyi destekler);
  (b) Ozer'in Mac'indeki Chrome'da Claude eklentisiyle panelleri bu oturumun kullanması: Ozer izler, para içeren her adımı o onaylar. (b) Ozer'in bilgisayarında kurulum ister ve bu oturumda çalışıp çalışmadığı denenmedi.
- Bekleyen kararlar: aylık tavan; (a) mı (b) mi.
- Önkoşullar: 1.2.1 (8) Play'de yayında mı (4 Aralık'ta gönderildi, yönetilen yayınlama açık: onaylandıysa "yayınla" bekliyor olabilir); AdMob'da Android `app-ads.txt` doğrulaması geçti mi.
- 14 Aralık (devam): Ozer (b)'yi istiyor ("ben panellere tek seferlik giriş yapsam sen ilerletebilirsin"). Kontrol edildi: bu oturuma bağlı bilgisayar ya da paylaşılan klasör yok, tarayıcı aracı da yok; yani şu an buradan panel kullanılamıyor.
  Bulut ortamındaki tarayıcıya giriş yapılmaz (şifre ve oturum buraya taşınmaz). Denenecek yol: Mac'te Claude masaüstü uygulaması → Ayarlar → Claude Code → Remote Control'den Sandful klasörünü paylaşmak, sonra buradan bağlantı istemek ve tarayıcı araçlarının gelip gelmediğine bakmak. Gelmezse (a) ile devam.
- 14 Aralık (devam): Ozer Claude Duet'i sordu ("bilgisayarım sürekli açık kalmadan kendi tarayıcından yapamaz mısın"). Bakıldı (haber ve yardım sayfaları; denenmedi): Duet ayrı bir Claude uygulaması, kendi bulut bilgisayarı ve tarayıcısı var,
  kullanıcı o tarayıcıda giriş yapıp izleyebiliyor, ödeme gibi riskli adımlarda onay istiyor; 10 Aralık'ta bekleme listesi kalktı. Bu oturumun (Claude Code) öyle bir tarayıcısı yok; yani paneller Duet'ten, plan ve dosyalar buradan.
  İş bölümü önerisi: Duet = panellerde eller ve haftalık veri (Drive'da `Sandful Reklam`); bu oturum = plan, metin, video, okuma. İlk görev salt okunur: `uygulamalar/sandful/magaza/reklam/duet-haftalik-veri.md`.
  Güvenlik önerisi: Duet'in tarayıcısına ana hesapla değil, Ozer'in açacağı ve panellerde sınırlı rol verilen ikinci bir kendi hesabıyla girmek; reklam panellerinde kampanya düzeyinde harcama tavanı. Aylık tavan Ozer başka bir şey diyene kadar 100 $ varsayılır; onaysız harcama yok.
- **14 Aralık, çalışma şekli kararı (öneri verildi; Ozer: "en doğru yol ile ilerleyelim... hangisi en güvenli ve düzgün yol"):**
  1. **Okuma otomatik, salt okunur:** Duet her pazartesi Google panellerinden (Firebase, AdMob, Play Console, varsa Google Ads) raporları indirip Drive'daki `Sandful Reklam` klasörüne koyar;
     Duet'in tarayıcısına Ozer'in açacağı ikinci bir Google hesabıyla girilir, o hesabın panellerde yalnızca görüntüleyici rolü olur. Bu oturum klasörü okuyup haftalık okumayı ve kararları yazar.
  2. **Para içeren değişiklikler otomatik değil:** kampanya, bütçe ve teklif değerleri buradan hazırlanır (toplu yükleme dosyası); uygulamayı ilk haftalarda Ozer yapar. Duet iki üç hafta salt okunur görevde sorunsuz çalışırsa bu adım da ona verilir,
     ama panelde harcama tavanı önce girilir ve başlatma Ozer'in onayıyla olur.
  3. **Tek kanal:** önce yalnızca Android için Google Ads denemesi. Meta yok, Apple arama reklamları kapalı kalır.
  4. **Ozer'le çalışma ritmi:** canlı adım adım yerine haftada tek liste (`uygulamalar/sandful/OZER-YAPILACAKLAR.md`); ekran görüntüsü yalnızca takılınca.
  Yapılanlar: Drive'da `Sandful Reklam` klasörü bu oturumdan oluşturuldu (Drive bağlantısı çalışıyor), içine Duet görev metni kondu. Haftalık zamanlanmış okuma, ilk Duet teslimi gelince kurulacak.
  Duet çalışmazsa (ülke, plan ya da Google'ın giriş engeli): Ozer haftada bir dışa aktarımları elle klasöre bırakır; gerisi aynı.
- **15 Aralık 2026:** Ozer ölçüm ve reklam panellerinin doğrudan bu oturumca yönetilmesini istedi (oteldeki düzen gibi). Plan ve kurallar: `12-sandful-reklam-otomasyonu.md`. İlk parça yazıldı: `araclar/reklam/ga4-aktarim.gs`.
  Ayrıca: Apple Ads anahtar kelime tablosundan ilk beş satır okundu (25 Kasım-2 Aralık): `sand art` 28,80 $ / 1.150 gösterim / 14 dokunuş / indirme başına 9,60 $; `sand art game` 23,36 $ / 620 / 13 / 5,84 $; `sand painting` 17,21 $ / 658 / 8 / 5,74 $; `[asmr games]` 8,97 $ / 116 / 5 / 8,97 $; `colored sand` 2,56 $ / 232 / 2 / 2,56 $.
  Instagram hesabı açılıyor: kullanıcı adı `sandfulgame`, ad "Sandful: Relaxing Sand Art" önerildi.


## Ajansın Disk Clash ölçüm kurulumundan Sandful'a alınacaklar (16 Aralık 2026)

> Ozer: "Disk Clash için bir firmayla reklam anlaşması yaptık. Bu şekilde ilerliyor. Sandful için buradan ilham alacağımız bir şey varsa alalım, fikir olarak uygulayalım."

Ajansın Disk Clash geliştiricilerine gönderdiği kurulum yazısı (15 Aralık) Sandful'un durumuyla karşılaştırıldı. Olay listesi tablosu okunamadı (erişim yok).

| Ajansın istediği | Sandful'da durum | Karar / öneri |
|---|---|---|
| Firebase SDK, iki platform | Var (1.2'den beri) | - |
| Bölüm olayları, standart adlarla | `level_start`, `level_end` var; Firebase'in önerdiği `level_name` ve `success` parametreleri yok | 1.3'te iki parametre eklenir (mevcut parametreler kalır) |
| Kilometre taşı olayları (`level_5/10/20`, bir kez) | Yok | **Şimdi, güncelleme gerekmeden:** Analytics'te `level_end`'den `level_3`, `level_10`, `level_20` türetilir; `level_10` önemli olay. Sandful'da 3 (erken kayıp eşiği), 10 (1. dünya bitti, reklam başlıyor), 20 (2. dünya bitti). Duet kılavuzu 6a. 1.3'te oyundan "ilk geçişte bir kez" olarak da gönderilir |
| Meta SDK, iki platform, otomatik olaylar | Yok | **Karar gerekli (1.3):** Meta'da yüklemeyi ölçen ve ona göre optimize eden kampanya bunsuz olmaz. Bedeli: Meta'da uygulama kaydı, gizlilik politikası ve mağaza veri beyanlarının güncellenmesi, uçtan uca test. Öneri: 1.3'te önce Android |
| Satın alma: sunucuda makbuz doğrulama + Meta CAPI | Sunucu yok; tek ürün (Reklamsız) | **Alınmıyor.** Tek ürün ve bu gelir düzeyi için sunucu kurmaya değmez; satın alma Firebase'in otomatik olayıyla ve (gelirse) Meta SDK olayıyla ölçülür |
| iOS'ta ATT penceresi (ilk bölümden sonra) | Yok; karar "ATT yok, kişiselleştirilmemiş reklam" (`08-sandful-1-2.md`) | Karar duruyor. Not: ATT'ye evet diyen oyuncuda reklam geliri artabilir; oyuncu başına gelir çok düşükken yeniden bakılabilir. Ozer isterse 1.3'te tartışılır |
| SKAdNetwork / AdAttributionKit | Info.plist'te reklam ağı kimlikleri var | Meta SDK gelirse onun kimlikleri eklenir |
| AB için rıza ekranı (UMP), sonucu Firebase ve Meta'ya iletme | UMP var (8. bölümden sonra, ana ekranda) | Meta SDK gelirse rıza sonucu ona da iletilir |
| Reklamdan önce: zor bölümlerin ve bozuk mekaniğin düzeltilmesi | İlk üç bölümde ~%40 kayıp biliniyor; düzeltme 1.3'te | Aynı mantık bütçe kademelerinde var: 28 Aralık denemesi taban ölçümü, asıl harcama 1.3'ten sonra |
| Ödüllü reklam, mutlu anda puan isteme, günlük ödül, harcanacak içerik | Ödüllü reklam ve puan isteme var (5. bölüm, 3 yıldız); günlük içerik 1.3'te (Günün şişesi); satılık tema yok | Tema satışı şimdilik yok (oyunda para birimi yok) |
| Test kanalı, DebugView, Events Manager erişimi | Ajans yok; Duet panellerde | Kampanyadan önce Android olaylarının geldiği doğrulanır (Duet kılavuzu 6a.1) |
| Video kurgusu için kreatif kütüphane (yazı tipi, logo, simge, varlıklar, sesler) | Dağınık (mağaza görselleri, `sosyal/`) | Bu oturumda tek klasörde toplanır; reklam videoları bunun üstüne üretilir |

### 19 Aralık: "level_3 herkeste tetiklenmiyor" notu (Duet) hata değil

- Duet: 108 kişi bölüm bitirmiş, `level_3` yalnızca 11 kişide. Kod kontrol edildi: oyun `level_3` göndermez; `level_end` her bölüm bitişinde (`saveResult`) `level` = bölüm numarası (1'den başlar) ile gider.
  `level_3` Analytics'te Duet'in 16 Aralık'tan sonra kurduğu türetme kuralından geliyor; türetilen olay geçmişe işlemez, ayrıca yalnızca 3. bölümü bitirenleri sayar. 108 (herhangi bir bölümü bitirenler, uzun aralık) ile kıyas yanlış.
- Sağlama Duet'e verildi: kuraldan sonraki aynı aralıkta `level_end` + `level` = 3 kullanıcıları ile `level_3` kullanıcıları eşit mi. Eşit değilse kuralın koşulu yanlıştır (kod değil).
- 1.3'te oyun kilometre taşlarını kendisi, ilk geçişte bir kez gönderecek; o zaman yeniden oynama sayımı şişirmez.

## Meta SDK (1.3, yalnızca Android): karar ve kurallar (19 Aralık 2026)

> Ozer (19 Aralık): "meta sdk ekle 1.3e"

Neden: Meta, SDK olmadan yüklemeyi sayamıyor; 18 Aralık'taki 250 TL'lik test bu yüzden yalnızca video izlenme olarak kurulabildi. Ocak'taki ölçümlü "uygulama tanıtımı" kampanyası SDK'lı sürüme bağlı.

- **Kapsam:** yalnızca Android. iPhone'da ATT penceresi yok kararı duruyor; ATT'siz Meta SDK'nın getirisi az, App Store gizlilik beyanını da değiştirir. iPhone sonraya.
- **Ne eklendi:** `com.facebook.android:facebook-core:19.0.1` (yalnız ölçüm çekirdeği; giriş ve paylaşım yok) ve uygulamanın içinde küçük bir köprü (`MetaPlugin.java`, oyunda `META`). Üçüncü bir Capacitor eklentisi yok.
- **Ne zaman açılır:** yalnızca Google'ın rıza hizmeti "rıza gerekmez" dediğinde (UMP durumu `NOT_REQUIRED`; Türkiye böyle).
  AB, Birleşik Krallık ve İsviçre'de (rıza penceresi çıkan yerlerde) 1.3'te **hiç açılmaz**, pencerede "kabul" dense bile: pencere Google'ın, Meta'ya verilen rızayı ondan okumak ayrı iş. Rıza bilgisi alınamazsa (internet yok) o oturumda açılmaz.
  Sonuç: Meta'da ölçümlü kampanya şimdilik AB dışına yapılır.
- **Kendiliğinden açılmaz:** SDK'nın açılış sağlayıcısı (`FacebookInitProvider`) manifestten çıkarıldı; oyun "aç" demeden Meta'ya tek istek gitmez. İzin bir kez verilince saklanır, sonraki açılışlarda SDK etkinlik başlamadan açılır (oturumlar ancak böyle sayılıyor). İlk açılışta yükleme bildirilir, o ilk oturum sayılmayabilir.
- **Reklam kimliği:** Meta'ya gider (`meta.xml`'de `meta_reklam_kimligi` = true). Firebase'de kapalıydı; burada açık, çünkü Meta reklam tıklamasını yüklemeyle bununla eşleştiriyor. Play'de reklam kimliği beyanı zaten "Reklam + Analiz". Kapatmak tek satır.
- **Olaylar:** yükleme ve oturum (SDK kendisi), artı üç kilometre taşı, bölüm **ilk kez** bitince bir kez; reklamda hedef seçilebilsin diye üçü ayrı standart olay:
  3. bölüm `fb_mobile_tutorial_completion`, 10. bölüm `fb_mobile_level_achieved` (`fb_level` 10), 20. bölüm `fb_mobile_achievement_unlocked` (`level_20`). Satın alma elle gönderilmiyor.
- **İzinler:** pakete yeni izin girmedi. SDK'nın eklediği `ACCESS_ADSERVICES_CUSTOM_AUDIENCE` (yeniden pazarlama kitlesi) çıkarıldı; diğer reklam izinleri AdMob'la zaten vardı (birleşmiş manifestte 12 izin, öncesiyle aynı).
- **Kimlikler:** `android/app/src/main/res/values/meta.xml` (App ID ve Client token; ikisi de uygulamaya gömülen, gizli olmayan değerler; App Secret hiçbir yere yazılmaz). Boşken SDK hiç açılmaz; şu an boş, Ozer Meta for Developers'a kaydedince girilecek.
- **Sınananlar:** `testler/sandful-para.js`'e sahte köprüyle 12 madde eklendi (Android'de açılır, AB'de açılmaz, kimlik yokken açılmaz, iPhone'da çağrı yok, kilometre taşları bir kez). Android paketi bulutta derlendi (SDK'nın gerçek sınıflarıyla).
  **Sınanamayan:** telefonda çalışması (öykünücü yok). Telefonda bakılacaklar `ANDROID.md`'de.
- **Firebase'deki `level_3/10/20`:** hâlâ Analytics'teki türetme kuralından geliyor; oyun Firebase'e ayrı kilometre taşı göndermiyor (çift sayım olmasın). Oyundan göndermeye geçilirse türetme kuralları kaldırılır.
- **Gizlilik politikası:** 1.3 Android yüklenmeden önce güncellenir; taslak `magaza/gizlilik-politikasi.md` sonunda.

### 19 Aralık (aynı gün, ek): iPhone tarafı da eklendi

> Ozer'in başka bir Claude sohbetinden onayıyla gelen istek: "Android ve iOS için Meta SDK'yı ekle... Mağazaya yeni sürüm göndermeden önce bana sor."

Yukarıdaki "yalnızca Android" kapsamı genişledi; kurallar iki platformda aynı (rıza gerekmeyen ülkede açılır, kendiliğinden açılmaz, kimlik boşken kapalı, üç kilometre taşı).

- **iPhone'da nasıl:** `uygulamalar/sandful/eklentiler/sandful-meta` adlı yerel Capacitor eklentisi (Swift, `facebook-ios-sdk` 19.0.1, yalnız `FacebookCore`). `npx cap sync ios` onu kendisi bağlıyor (`CapApp-SPM/Package.swift` ve eklenti sınıf listesi bulutta üretilip doğrulandı).
  Kimlikler `ios/App/App/Info.plist`'te (`FacebookAppID`, `FacebookClientToken`; şimdilik boş).
- **Takip izni (ATT) yine yok**, reklam kimliği (IDFA) toplanmıyor (`FacebookAdvertiserIDCollectionEnabled` = false). Meta iPhone'da yüklemeyi Apple'ın toplu bildirimiyle (SKAdNetwork) sayar; Meta'nın iki SKAdNetwork kimliği Info.plist'te zaten vardı.
- **Derlenemedi:** Swift kodu bulutta derlenemiyor. API adları SDK'nın 19.0.1 kaynağından tek tek doğrulandı, ama ilk gerçek derleme Ozer'in Mac'inde olacak (`TESTFLIGHT.md` 8. bölüm).
- **Açık karar (App Store gizlilik beyanı):** Meta'nın iPhone SDK'sı kendi gizlilik bildiriminde "takip için kullanılır" diyor (cihaz kimliği, `ep1.facebook.com`). Biz takip izni istemediğimiz için iPhone o adresi kendisi engelliyor ve fiilen takip olmuyor;
  yine de paket bu bildirimi taşıyor, mağazadaki beyanımız ise "takip: hayır". Çoğu uygulama böyle yayında, ama Apple incelemesinde soru çıkabilir. iPhone'a göndermeden önce Ozer'e sorulacak: beyan "takip: hayır" kalsın mı, iPhone'da Meta SDK'sı ertelensin mi.
  Ertelemek tek satır: `package.json`'dan `sandful-meta` çıkarılır, `cap sync ios` yeniden koşulur.
- **Yayın kuralı:** Ozer sormadan mağazaya (App Store, Play) yeni sürüm gönderilmez.

### 21 Aralık: Meta for Developers kaydı yapıldı, kimlikler girildi

Ozer ekran görüntüleriyle ilerledi; yapılanlar:

- Uygulama "Sandful", kullanım amacı yalnızca **Create & manage app ads with Meta Ads Manager**. İşletme: İnvesta Teknoloji A.Ş. Kategori Games / Puzzle.
  Gizlilik politikası ve veri silme adresi: `https://www.investa.com.tr/sandful/privacy.html`.
- Platformlar: Android (Google Play, paket `com.investateknoloji.sandful`, sınıf `...MainActivity`, key hash boş) ve iOS (Bundle ID aynı, App Store ID `6822243071`).
- Panelde otomatik kayıt anahtarları varsayılan hâlinde bırakıldı (iOS "Log in-app events automatically" açık, Android "Log in-app purchases automatically" açık, abonelik kapalı).
  Yani reklamsız satın alımını SDK kendiliğinden bildirir; gizlilik taslağı bunu kapsıyor ("satın alma yapılıp yapılmadığı"). Oyun ayrıca satın alma olayı göndermez (çift sayım olmasın).
- **App ID `1830929674687573` ve Client token koda girildi** (Android `res/values/meta.xml`, iPhone `Info.plist`). İkisi de uygulamaya gömülen, gizli olmayan değerler.
  Değerler ekran görüntüsünden okundu (büyütülerek); Ozer metin olarak yapıştırırsa karşılaştırılacak. Android paketi bu değerlerle bulutta derlendi, değerler paketin içinde doğrulandı.
  Bundan sonra bu daldan derlenen paketlerde SDK, rıza gerekmeyen ülkede açılır.
- Panelde gösterilen "Install Referrer decryption key" kullanılmıyor, depoya girmez. App Secret hiç görülmedi.
- Kalan (Ozer): reklam hesabını uygulamaya yetkilendirmek (Advanced → Authorised ad account IDs), Meta uygulamasını yayınlamak (Publish), telefonda deneme (Android `ANDROID.md` 8, iPhone `TESTFLIGHT.md` 8).
  Açık karar: iPhone'da App Store gizlilik beyanı. Mağazaya gönderim Ozer'e sorulmadan yapılmaz.

### 21 Aralık (devam): Meta uygulaması yayınlandı; iPhone kararı

> Ozer: "yayınladım, iphone'da da kalsın"

- Meta for Developers'taki Sandful uygulaması yayınlandı (Publish). Mağaza yayını değil; kayıt açıldı.
- **Karar: Meta SDK iPhone'da da kalır.** App Store beyanı "takip: hayır" olarak kalır; 1.3 gönderilmeden önce App Privacy'de üç satırın amacına "Developer's Advertising or Marketing" eklenir (`magaza/app-store-metinleri.md`).
  Apple incelemede SDK'nın takip bildirimini sorarsa: izin istenmiyor, IDFA toplanmıyor. Israr ederse iPhone'dan çıkarılır.
- Sırada: telefonda deneme (Android, sonra Mac'te iPhone derlemesi). Reklam hesabının uygulamaya yetkilendirildiği Ozer'den teyit edilmedi.

### 21 Aralık (akşama doğru): Meta olayları panelde göründü

- **iPhone (sanal iPhone 18 Pro Max, Mac'te derlendi):** Swift eklentisi ilk denemede derlendi ("Build Succeeded"), oyun çökmeden açıldı, tanıda `meta: eklenti ✓ · açık · kimlik ✓`; 3. bölümden sonra `son olay fb_mobile_tutorial_completion`.
- **Android (Android Studio sanal telefonu, Mac'te derlendi):** aynı tanı satırı, çökme yok. Ozer'in Android telefonu yok; gerçek telefonda deneme bir tanıdığından istendi.
- **Events Manager (13:35):** Sandful "Active", olaylar Facebook SDK'dan: **App installs 3, app activation 2, Complete tutorial 1**, hepsi "2 saat önce" (11:25 civarındaki sanal iPhone oturumu).
  Yani App ID ve Client token doğru, olaylar Meta'ya ulaşıyor. Panel yaklaşık 2 saat gecikmeyle gösterdi: 11:29'da adlar listede ama sayaç 0'dı.
  Android sanal telefon olayları (13:25 civarı) bu bakışta henüz yoktu; aynı gecikmeyle bekleniyor.
- Panelde "Update your apps to the latest Facebook SDK" uyarısı duruyor (SDK 19.0.1 kullanıyoruz); olaylar işlendikçe kalkıp kalkmadığına bakılacak.
- Oyunun tanı ekranına `meta:` satırı eklendi (eklenti, açık/kapalı, kimlik, son olay); telefonda doğrulama bununla yapılıyor.
- Kalan: Android olaylarının panelde görünmesi, gerçek Android telefonda deneme (ve siyah üçgen sorusu, `ANDROID.md`), mağazaya gönderim kararı (Ozer'e sorulacak).

### 21 Aralık: karar, Meta SDK 1.2.2 ile çıkar

> Ozer: "1.2.2 olarak çıksın"

Yukarıda "1.3" diye geçen Meta SDK kuralları 1.2.2 için geçerlidir. Hazırlananlar: sürüm numaraları (Android 9 / 1.2.2, iPhone build 8 / 1.2.2), gizlilik politikası (Meta paragrafı ana metne girdi, `site/privacy.html` güncellendi; siteye Ozer yükler),
mağaza metinleri (What's New, App Review notu, App Privacy amaç eklemesi, Play veri güvenliğinde tek satır). Mağazaya gönderim Ozer'in elinde; paketler onun Mac'inde üretilir.

### 21 Aralık: AB kuralı gözden geçirildi, 1.2.2 bu haliyle çıkıyor

> Ozer: "ölçüm çok önemli değil sanki şu anda. ama reklam çıkmamızı kısıtlamasın"

- Ozer App Review notundaki "The Meta SDK is not started in the EEA, the UK or Switzerland" cümlesini "AB'de reklam yapmayacağım" diye okudu. Öyle değil: kural yalnızca Meta'nın ölçüm paketinin o ülkelerdeki oyuncuların telefonunda açılmamasıdır.
  Reklam vermeyi hiçbir ülkede kısıtlamaz. Google Ads ölçümü (Firebase) ve oyunun içinde gösterilen AdMob reklamları bu kuralın dışındadır; onlar Google'ın rıza penceresiyle çalışır.
- Tek etkisi: Meta'da yükleme sayan "uygulama tanıtımı" kampanyası AB, Birleşik Krallık ve İsviçre'ye yapılırsa Meta yüklemeyi göremez. Ölçümlü Meta kampanyası bu yüzden AB dışına kurulur.
- **Karar: kural aynen kalır, 1.2.2 değişiklik yapılmadan çıkar.** AB'de Meta ölçümü (rıza sonucunu Meta için de okuyup yalnızca kabul edenlerde açmak) ayrı iştir; AB hedef pazar olursa 1.3 ya da sonrası için yeniden konuşulur.

### 21 Aralık: iPhone 1.2.2 (build 8) App Store incelemesine gönderildi

- Gizlilik sayfası siteye yüklendi ve doğrulandı; paket Xcode'dan yüklendi; App Store Connect'te yenilikler metni, inceleme notuna Meta paragrafı ve App Privacy'de üç satıra "Developer's Advertising or Marketing" girildi (üçü de kimliğe bağlı, takip: hayır).
- Android 1.2.2 (versionCode 9) sırada: anahtarın olduğu MacBook'ta imzalanıp Play'e yüklenecek.

### 21 Aralık: Android 1.2.2 (versionCode 9) Play incelemesine gönderildi

- MacBook'ta imzalı paket üretildi. iCloud, Belgeler klasöründeki depoda "… 2" adlı çakışma kopyaları üretmişti: biri derlemeyi durdurdu (`config 2.xml`), biri ilk pakete karıştı (`index 2.html`). Temizlenip yeniden üretildi; paketin içinde `Sandful 1.2.2` var, fazlalık dosya yok. Denetim komutları `ANDROID.md`'de.
- Play Console: Üretim'e `9 (1.2.2)`, sürüm notu, Veri güvenliği'nde İşlem geçmişi artık "Paylaşıldı" (Analiz + Reklam veya pazarlama). İkisi birlikte incelemeye gönderildi.
- Yönetilen yayınlama açık: Google onaylayınca Ozer Yayın özeti'nden elle yayınlar. iPhone tarafında da onaydan sonra elle yayınlama gerekebilir.
- İki mağaza da çıktıktan sonra: Events Manager'da gerçek oyunculardan yükleme geldiğine bakılır, Duet'e Meta uygulama kampanyasının duraklatılmış olarak kurulabileceği yazılır.

## Reklam akışı incelemesi (31 Aralık 2026; kod değişmedi, karar bekliyor)

> Ozer (Duet'e): "disk clash kullanici cok dusukken reklam geliri daha fazla olmasi iyi ama sandfulde kat kat oynayan var reklam geliri dusuk. belki de reklam optimizasyonu yapmaliyiz veya butce ulke vs. disk clashtan ornekler alabiliriz"

**Yanlışlıkla tıklama:** Duet iPhone'da ödüllü reklamın tıklama oranını olağan dışı buldu. Kodda (`prototipler/01-kum-sisesi.html`, `REK`; eklentide `AdRewardExecutor`) bakılanlar:

- Aynı reklamın iki kez gösterilmesi: yol bulunmadı. Onay kartı ("İzle" / "Vazgeç") reklamdan önce çıkıyor.
- **Risk 1, bekleme yolu (`odulGoster`):** reklam hazır değilse kart kapanıyor, oyun 5 saniyeye kadar donuyor, yalnızca "Reklam hazırlanıyor…" yazısı var; reklam yüklendiği an açılıyor. Donmuş ekrana dokunan oyuncunun parmağı reklama denk gelebilir.
- **Risk 2:** reklam hazırsa "İzle" (ve geçiş reklamında "Sonraki") dokunuşunun hemen ardından açılıyor; çift dokunuş reklama gidebilir.
- Küçük kusur: bekçi süresi (ödüllü 120 sn, geçiş 90 sn) dolarsa oyun, açık duran reklamın altında devam eder.
- iPhone ve Android aynı oyun kodunu kullanıyor; iPhone'a özgü bir neden bulunmadı. Tıklamaların nedeni koddan kanıtlanamadı.
- Öneri: beklemeyi kartın içinde "Hazırlanıyor" ve Vazgeç ile göstermek; reklamdan önce dokunuşları yok sayan ~0,7 sn'lik "Reklam başlıyor" anı; bekçinin reklam ekrandayken oyunu başlatmaması.

**Gelir:** geçiş reklamı ilk kez 11. bölüm bitince çıkar (sonra 14, 17, 20…). Duet'in 22-23 Aralık rakamında 115 yeni oyuncunun 14'ü (%12) 10. bölümü bitirdi; geri kalanı hiç geçiş reklamı görmüyor.
Öneri sırası: önce 1.2.3'ün etkisi (10. bölüme varan oranı), sonra ilk reklamı 6. bölümün sonuna çekmek (`ilkBolum` 10 → 5), sıklık (3 bölümde bir) aynı kalır. Ülke kararı ülke kırılımlı AdMob verisiyle verilir.
