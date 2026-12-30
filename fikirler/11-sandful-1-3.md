# 11 · Sandful 1.3: oyuncu geri gelsin, gelen oyuncu değer bıraksın

> Ozer (2 Aralık 2026): "Tamam, bildirimi 1.3'e ekleyelim. Ama sadece bildirim ile mi ilerleyeceğiz? Başka reklam vs. ne yapmak lazım?"

## Neye göre karar veriyoruz (20 Kasım - 2 Aralık)

| Ölçü | Değer | Anlamı |
|---|---|---|
| Başlanan bölümün bitmesi | %86 | Oyunun kendisi tutuyor |
| Kullanıcı başına bölüm | ~12 | Çoğu oyuncu reklamın başladığı 10. bölüme zor geliyor |
| Ertesi gün geri dönüş | ~%16 | Zayıf halka (küçük örneklem) |
| İlk üç bölüm | Başlayan 52 kullanıcının 25'i 4. bölüme geldi | Oyuncuların ~%40'ı ilk üç bölümde bırakıyor (inceleme cihazları çıkınca) |
| Ödüllü reklam | 27 ödülün 20'si reklamsız verildi, ama yalnızca 5 kullanıcıdan | Büyük ihtimalle AdMob'un reklam sunmadığı ülkeler (Rusya, İran, Suriye); öncelik düşük |
| Oyuncu başına gelir | reklam ~0,01 $; Reklamsız satışı ~0,07 $ (ABD'de ~38 indirmede ilk yabancı satış) | Aramayla edinme maliyeti 6,50 $: ücretli reklam şimdilik dönmüyor. Satın alma reklamdan değerli; ikisi de oyuncu 10. bölümü geçince başlıyor |
| ABD'de organik indirme | günde 2-3 | Parasız akış var, büyütülebilir |

Sıra buradan çıkıyor: önce **geri dönüş**, sonra **gelen oyuncudan kaçan gelir**, bunlarla birlikte **parasız tanıtım**. Ücretli reklam, oyuncu başına değer büyüyene kadar bekler.

## A. Hatırlatma bildirimi (onaylandı; ayrıntılar onay bekliyor)

Rahatlatan bir oyunun bildirimi de sakin olur: dürtmez, suçlamaz, seyrek gelir.

| Konu | Öneri |
|---|---|
| Tür | Telefonun kendi kurduğu **yerel** bildirim. Sunucu, hesap, bildirim kimliği yok; veri toplanmaz, gizlilik beyanı değişmez |
| İzin ne zaman sorulur | İlk açılışta değil. **3. bölümün sonuç ekranında** oyunun kendi kartı: "Yarın sıradaki şişeyi hatırlatayım mı?" **Evet** / **Şimdi değil**. Sistem izni yalnızca Evet'e basınca çıkar |
| Hayır denirse | 15. bölümden sonra bir kez daha sorulur, sonra hiç. Ayarlar'da "Hatırlatmalar" aç/kapa her zaman durur |
| Ne zaman gelir | Oyundan çıkınca kurulur: **ertesi gün**, oyuncunun en son oynadığı saatte (10:00-21:00 arasına çekilir). Sonra **3. gün** ve **7. gün**. Oyun açılınca hepsi iptal edilir |
| En fazla | Günde 1, son oyundan sonra toplam 3. Yedinci günden sonra susar; oynayan oyuncuya o gün bildirim gitmez |
| Metin | Sıradaki bölümün adıyla, tek cümle. "Sıradaki şişen hazır: Gün Batımı." / "Your next jar is ready: Sunset." Üçüncü gün: "Beş dakikan var mı? Kum seni bekliyor." Yedinci gün: "Rafında yarım kalan bir dünya var." |
| Olmayacaklar | Gece bildirimi, "serini kaybedeceksin" baskısı, sahte aciliyet, indirim/reklam bildirimi |
| Ölçüm | `notif_ask` (evet/hayır), `notif_open`. Hedef: ertesi gün dönüşü %16'dan %25'e |
| Teknik | `@capacitor/local-notifications`. iPhone'da ek izin dosyası gerekmez; Android 13+'ta bildirim izni. İki mağazada inceleme notuna bir satır |

## B. Ödüllü reklam hazır olsun (düzeltme)

- Yükleme başarısız olunca aralıklı yeniden dene (şimdi bir kez deniyor).
- Oyuncu "reklam izle"ye basınca reklam yoksa hemen bedava verme: birkaç saniye "hazırlanıyor" göster, yine gelmezse bedava ver (oyuncu cezalandırılmaz).
- `ad_free` olayına neden eklenir (yüklenmedi / dolmadı / bağlantı yok).

## C. Geri dönüş için oyunun içinde

| Fikir | Ne | İş | Önerim |
|---|---|---|---|
| **Günün şişesi** | Her gün bir özel bölüm (üreticiden, tarihe bağlı tohum; botlarla önceden seçilmiş). Bildirimin de konusu olur | Büyük: seçim, arayüz, takvim | **1.4**. En güçlü geri dönüş sebebi, ama önce bildirimin tek başına etkisini görelim |
| Dönüşte karşılama | Oyun açılınca rafta "Kaldığın yer" kartı öne gelir (şimdi de var), üstünde dünün yıldızları | Küçük | 1.3'e girer |
| **İlk üç bölüm** | Oyuncuların ~%40'ı 4. bölüme gelmeden bırakıyor. Bölümlerin kendisi değişmez (yayınlanmış bölüm kuralı); bakılacaklar: ilk bölümün süresi, el ipucunun anlaşılırlığı, sonuç ekranından sonraki bölüme geçişin hızı | Orta; önce botlarla ve kayıtla süre ölçümü | **1.3'e girer** (bildirimle aynı ağırlıkta) |

Reklam sıklığına dokunulmuyor: ilk 10 bölüm reklamsız kalır ("bunaltmasın" kararı). Gelir, oyuncu daha çok gün oynadıkça artar.

## D. Tanıtım: parasız olanlar (kod gerektirmez)

| İş | Ne | Kim |
|---|---|---|
| Anahtar kelimeler | Arama reklamı hangi kelimelerin indirmeye döndüğünü gösterdi: sand art, sand painting, colored sand, asmr. `painting` ve `colored` anahtar kelime alanında yok; zayıf kelimelerin (glass, landscape) yerine girer | Ben hazırlarım, 1.3 ile gider |
| Apple'a öne çıkarma başvurusu | App Store Connect → Featuring → Nominations. 1.3 için "yeni özellik" başvurusu; metni ben yazarım | Ozer formu gönderir |
| Mağaza görselleri | İlk üç ekran görüntüsü yeni binalarla ve gündüz şehirle yenilenir | Ben |
| Kısa videolar | Kayıt beklemeden burada oyundan üretilen 15 saniyelik dikey videolar (ses: oyunun kendi sesi mümkün olmazsa telifsiz müzik) | Ben denerim, Ozer paylaşır |
| Puan ve yorum | Mağaza puanı dönüşümü etkiler. Oyunun puan isteği zaten var; tanıdıklardan dürüst yorum istemek | Ozer |
| Android | Yayınlanınca ikinci mağazadan organik akış | Bekliyor (Google incelemesi) |
| Kendi oyunların | Domino Chase ve diğer oyunlarla karşılıklı "Diğer oyunlarımız" satırı | 1.4, istenirse |

Ücretli reklam: oyuncu başına gelir ~0,50 $'ı geçmeden yeniden denenmez. O zaman da önce en ucuz çıkan iki kelimeyle (sand painting, colored sand) ve küçük bütçeyle.

## 1.3'ün içeriği (öneri)

1. Hatırlatma bildirimi (A).
2. Ödüllü reklam düzeltmesi (B).
3. Dönüşte karşılama (C, küçük).
4. Yeni anahtar kelimeler ve ekran görüntüleri (D).
5. Android titreşimi (telefonda bakılınca).

Yeni bölüm yok; içerik 1.4'te "Günün şişesi" ile gelir.

## Ozer'e sorular

1. Bildirim ayrıntıları uygun mu: izin 3. bölümden sonra, ertesi gün + 3. gün + 7. gün, metinler?
2. "Günün şişesi" 1.4'e kalsın mı, yoksa 1.3'e alıp sürümü geciktirelim mi?
3. App Store Connect satış raporu: son iki haftada gerçek Reklamsız satışı var mı (Firebase 3 kullanıcıda `noads_buy` gösteriyor)?
   (Bölüm bölüm huni Firebase konsolunda görünmedi; kullanıcı sayılarından ilk üç bölümdeki kayıp okundu.)

## Kararlar

### 2 Aralık 2026

> Ozer: "Bence hepsini tek pakette çıkalım, tekrar tekrar uğraşmayalım. Hatta acaba orada ünlü tabloları kumla yapmak gibi şeyler mi eklesek. Veya serbest mod, kişiler paylaşsın, birbiriyle etkileşim olsun, ne dersin?"

- **Tek paket:** Günün şişesi 1.4'e kalmıyor, 1.3'e giriyor. Bildirim ayrıntıları yukarıdaki haliyle kabul edilmiş sayıldı (itiraz gelirse değişir).
- **İlk ölçüm (botlar, ilk 12 bölüm, 5 tohum):** bölümler kısa (döküş 20-30 sn). Dikkatli oynayan (insan botu) 2-3 yıldız alıyor; dağınık oynayan 1., 2. ve 3. bölümde ortalama 1,8 / 1,4 / 1,4, 4. bölümde 0,8 yıldız.
  Yani yeni ve özensiz oynayan biri daha ilk bölümlerde "kötü yaptım" hissi alıyor olabilir; `level_retry` oyuncuların yarısında var. Süre sorun değil, **ilk bölümlerin hoşgörüsü** aday sorun. Öneri ayrıca getirilecek (yıldız eşiği yalnızca ilk bölümlerde, bölümün kendisi değişmeden).

## E. Yeni fikir: Galeri, ünlü tablolar kumla (öneri: 1.3'e girsin)

Ozer'in fikri; veriye de oturuyor: arama reklamında indirmeye dönen kelimeler "sand art" ve "sand painting" idi. Paylaşılacak video için de en iyi malzeme ("Yıldızlı Gece'yi kumla yaptım").

| Konu | Öneri |
|---|---|
| Ne | Ana ekranda ayrı bir raf: **Galeri**. Her şişe, katmanlara oturan ünlü bir tablonun kumla yorumu ("... tablosundan esinlenildi", ressamın adı ve yılıyla) |
| Hangi tablolar | Yatay katmanlı manzaralar oyunun mekaniğine uyar. İlk on aday: Hokusai *Büyük Dalga* ve *Kızıl Fuji*; Van Gogh *Yıldızlı Gece*, *Buğday Tarlası* ve *Ayçiçekleri*; Monet *İzlenim: Gün Doğumu*; Munch *Çığlık* (gökyüzü ve fiyort); Turner *Savaşçı Temeraire*; Friedrich *Sis Denizi Üzerindeki Gezgin*; Hiroshige *Köprüde Ani Sağanak* |
| Uymayanlar | Portreler (Mona Lisa, İnci Küpeli Kız): kum katmanıyla tanınır hale gelmez; denenmeyecek |
| Mekanik | Yeni mekanik yok: dalga, zirve (ıslak kum), ışıldayan kum, geçişli kum, çubuk (yıldız girdapları, yağmur), süsler. Birkaç yeni süs gerekir (selvi, kayık, köprü, gezgin) |
| Hak | Yalnızca ressamı 70 yıldan uzun süre önce ölmüş ve 1929'dan önce yayımlanmış eserler. Rothko, Mondrian gibi hakları süren ya da tartışmalı isimler yok. Müze adı ve logosu kullanılmaz |
| Ne zaman açılır | Oyuncuların çoğu 10. bölüme gelmediği için sona konmaz: ilk tablo **5. bölümden sonra** açılır, sonra her 10 yıldızda bir yenisi |
| Günün şişesiyle | Günün şişesi havuzu üreticiden gelir; hafta sonları Galeri'den bir tablo "günün tablosu" olabilir |
| Mağaza | Açıklamaya ve ekran görüntülerine girer; anahtar kelimeye `painting`, `gallery` |

## F. Serbest mod ve paylaşım (Ozer yeniden açtı; 4 Kasım'da ertelenmişti, `07-sandful-atolye-paylasim.md`)

Üç ayrı şey, üç ayrı boy:

| Aşama | Ne | Sunucu | Önerim |
|---|---|---|---|
| Paylaş düğmesi | Biten şişenin görüntüsü (altında küçük "Sandful" yazısı) telefonun paylaşım menüsüne: WhatsApp, Instagram, TikTok | Yok | **1.3'e girer.** Küçük iş; her paylaşım parasız tanıtım |
| Serbest atölye | Kendi şişeni tasarla: cam, renkler, süsler; hedef çizgi yok, puan yok | Yok | **1.3'e girebilir ama paketi büyütür.** Karar Ozer'in |
| Oyun içi topluluk | Başkalarının şişelerini görme, beğenme, etkileşim | Var (hesap, sunucu, şikâyet ve engelleme, gizlilik beyanı değişir, Apple'ın kullanıcı içeriği kuralları) | **Şimdi değil.** Günde ~5 etkin oyuncuyla topluluk boş görünür; boş bir akış oyunu olduğundan küçük gösterir. Oyuncu sayısı büyüyünce (günde birkaç yüz) yeniden bakılır |

## 1.3'ün yeni içeriği (öneri, tek paket)

1. Hatırlatma bildirimi.
2. İlk bölümlerin hoşgörüsü (ölçüm ve öneriyle).
3. Günün şişesi.
4. Galeri: ilk 8-10 tablo.
5. Paylaş düğmesi.
6. Ödüllü reklam düzeltmesi, Android titreşimi, yeni anahtar kelimeler ve ekran görüntüleri.

Serbest atölye: Ozer'in kararına göre 1.3'e ya da sonrasına. Topluluk: oyuncu sayısı büyüyünce.

## Ozer'e yeni sorular

1. Galeri fikri ve tablo listesi uygun mu? Eklemek ya da çıkarmak istediğin tablo var mı?
2. Serbest atölye 1.3'e girsin mi (paket büyür), yoksa paylaş düğmesiyle yetinip atölyeyi sonraya mı bırakalım?
3. Topluluğu oyuncu sayısı büyüyene kadar beklemek uygun mu?

### 2 Aralık 2026 (devam)

> Ozer: "Tablolar ve atölye olsun, topluluk sonrakine kalsın dediğin gibi. Tablolarda örnekler atar mısın bana."

- **Karar:** Galeri ve serbest atölye 1.3'e giriyor. Oyun içi topluluk sonraki sürüme (oyuncu sayısı büyüyünce).
- **İlk beş taslak yapıldı ve gösterildi** (oyun dosyasına girmedi; `araclar/galeri-taslak/`: `galeri.js` taslak bölümler ve süsler, `yama.py` oyunun bir kopyasına ekler):
  Büyük Dalga, Kızıl Fuji (Hokusai), Yıldızlı Gece (Van Gogh), Çığlık (Munch), Gün Doğumu (Monet). Yeni mekanik yok; yeni süsler: Fuji, kayık, selvi, köy, haleli ay ve yıldız, çığlık figürü, sandal, kızıl güneş.
  Botlar beşini de oynuyor (kusursuz %90-97, insan %78-90). Dağınık bot Büyük Dalga, Kızıl Fuji ve Çığlık'ta 0-1 yıldız: Galeri bölümleri ilk bölümlerden zor; ayar gerekecek.
- **Taslaklardan çıkan notlar:** Kızıl Fuji, Çığlık ve Yıldızlı Gece ilk bakışta tanınıyor. Büyük Dalga en zayıfı (dalga hâlâ dağa benziyor; kum devrilen dalga yapamıyor): ya köpük ve "parmaklar" güçlendirilir ya da listeden çıkar.
  Teknik sınır: bir bölümde en çok 16 renk kodu (geçişli katman 5 kod sayılır); Gün Doğumu'nda iki geçişle sınırlandı.
- Sıradaki: Ozer'in taslaklara bakışı (hangileri kalsın, hangisi değişsin), sonra kalan tablolar ve Galeri rafı.

> Ozer (2 Aralık): "Hepsi kalsın, Büyük Dalga'yı bir kez daha dene."

- **Karar:** beş tablo da kalıyor.
- **Büyük Dalga yeniden kuruldu** (üç deneme): dalga artık kat kat (açık mavi çekirdek, beyaz çizgi, koyu mavi kabuk, köpük), sağ yüzü dik ve çubukla çekilen beş köpük parmağı var; Fuji dalgadan sonra çukura bırakılıyor; gökyüzü düz çizgiyle kapanıyor.
  Kayık çıkarıldı (dik yüzde süs bloğu katmanları bozuyordu). Sınır: kum, öne devrilen dalga kıvrımını yapamaz; tanınırlık çizgilerden, köpükten ve küçük Fuji'den geliyor.
  Botlar: kusursuz %93, insan %77 (1 yıldız), dağınık %48: bu haliyle zor; Galeri'nin zorluk ayarı ayrıca yapılacak.


## 17 Aralık: reklam videosu çekerken görülen yerleşim hatası (1.3'te düzeltilecek)

- 360 nokta genişlikte (yaygın Android genişliği) İngilizce uzun ipuçları 3 satıra taşıyor ve geri al / üfle düğmelerinin alt kenarının altına giriyor (8. bölüm Sunset'te görüldü; Türkçesi 2 satır, sığıyor).
  `#hint` ekranın altına sabit, düğmelerle arasında pay yok. Çözüm adayı: ipucu 2 satırı geçince yazıyı küçült ya da düğmeleri ipucunun yüksekliği kadar yukarı al. Diğer dillerde ve bölümlerde de taranacak.

## 19 Aralık: Meta SDK 1.3'e girdi (Android ve iPhone)

Ozer onayladı ("meta sdk ekle 1.3e"). Kurallar ve ayrıntı: `09-sandful-reklam-olcum.md` → "Meta SDK (1.3, yalnızca Android)". Kod oyun dosyasında, Android paketinde ve iPhone için yerel eklentide hazır; kimlikler girilince ve telefonda denenince tamamlanır. iPhone tarafı Mac'te hiç derlenmedi; App Store gizlilik beyanı kararı açık.

## 21 Aralık: Meta SDK 1.3'ten ayrıldı, 1.2.2 olarak çıkıyor

> Ozer: "1.2.2 olarak çıksın"

- Neden: 1.2.1'den beri oyunda değişen tek şey Meta SDK; 1.3'ün diğer parçaları henüz yazılmadı. Ocak'taki Meta uygulama kampanyası yükleme sayabilsin diye SDK'nın mağazada olması gerekiyor.
- 1.2.2'nin içeriği: yalnızca Meta SDK (iki platform) ve tanı ekranındaki `meta:` satırı. Oyuncunun göreceği değişiklik yok. Android `versionCode` 9, iPhone build 8.
- "Hepsi tek pakette" kararı 1.3'ün özellikleri için aynen duruyor (bildirim, ilk bölümlerde kolaylık, Günün şişesi, Galeri, atölye, paylaş düğmesi, ödüllü yeniden deneme, 360 genişlikte ipucu düzeltmesi...).
- Deneme durumu ve kalan adımlar: `09-sandful-reklam-olcum.md` (21 Aralık bölümleri), `uygulamalar/sandful/OZER-YAPILACAKLAR.md`.

### 25 Aralık 2026: ilk bölümlerde kayıp, ölçüm ve öneri (karar bekliyor)

Duet'in Analytics'ten aktardığı (burada doğrulanmadı): 22-23 Aralık'ta oyunu ilk kez açan 115 kişiden 107'si bir bölüme başladı, 101'i en az bir bölüm bitirdi, 43'ü 3. bölümü, 14'ü 10. bölümü bitirdi.
Aynı grupta 68 kişi bölüm tekrarladı, 24'ü bölümden çıktı, 21'i bölüm atladı, 45'i yeni mekanik kartını gördü. En büyük kayıp 3. bölüm bitmeden.

Koddan (1.2.2):

- İlk beş bölüm kısa: Kumsal, Tepe, Koy, Tekne, Dağlar; dikkatli insan botuyla 22-31 sn (kapanış dahil). İlk mekanik kartı 4. bölümde (Süsler).
- Yıldız eşikleri 1. bölümden itibaren %72 / %79 / %86. Bölüm yıldızsız biterse "Sonraki" çıkmıyor: tekrar ya da "Bölümü geç" (ödüllü reklam teklifi). Bu kapı ilk bölümlerde de geçerli.
- İlk oturumda başka izin ya da reklam ekranı yok: rıza formu 8 bölümden sonra, geçiş reklamı 10. bölümden sonra, puan isteği 12. bölümden sonra.

Botlar (8 tohum, yıldızsız bitirme sayısı): dikkatli insan hiç takılmıyor. Dağınık oynayan 1-5. bölümde 0, 1, 2, 2, 3 kez yıldızsız. Düşünmeden süpüren 3. bölümden itibaren her seferinde yıldızsız.
Eşikler 1-5. bölümde %55 / %68 / %80, 6. bölümde %62 / %72 / %82 olsaydı: dağınık oynayan hiç yıldızsız kalmıyor (ortalama 1,8-2,8 yıldız), süpüren 1-2 yıldız alıyor; dikkatli oynayan ilk beş bölümde hep 3 yıldız.

Öneri (Duet üzerinden Ozer'e gitti; onay yok, kod değişmedi):

1. İlk 10 bölümde kapı kalksın: "Sonraki" yıldızsız da çıksın; o bölümlerde "Bölümü geç" ve reklam teklifi görünmesin.
2. Yıldız eşikleri ilk bölümlerde yumuşasın (1-5: %55 / %68 / %80; 6-10: %62 / %72 / %82). Bölümlerin tarifi değişmez; eski oyuncunun yıldızı eksilmez.
3. Düşük sonuçta sonuç ekranı metni cesaretlendirsin.
4. Bölüm süresine, içeriğine ve ilk mekanik kartının yerine dokunulmasın (kayıp karttan önce oluyor).

Açık sorular: bunun 1.3'ten ayrı, küçük bir 1.2.3 olarak öne alınması Ozer'in kararı (2 Aralık kararı "tek paket"ti). Google kampanyasının bitişine kadar yalnızca kaba bir ilk okuma yetişir;
karşılaştırma tarihe göre değil uygulama sürümüne göre yapılmalı. Önce bugünkü veriden bakılacaklar: `level_end` içindeki `stars` (1-3. bölümde yıldızsız oranı), `ad_offer` (`reward`: gec), `level_skip`, `level_retry`, `level_quit` bölüm dağılımı.
Sınır: botlar gerçek oyuncu değil; reklamdan yanlışlıkla gelenler bu değişiklikle kalmaz.

### 27 Aralık 2026: 1.2.3, ilk bölümler kolaylaşıyor ve ilk üç bölüme rehber (kod hazır, gönderilmedi)

> Ozer (Duet üzerinden): "İkisini de yapalım. Bence oyuncuları ilk 3 bölümde biraz daha guide olacak bir şeyler hazırlayalım. Oyunu öğrensin anlasınlar. Mesela o çizgilere göre ilerlemesi gerektiğini bilsinler vs ne dersin"

Duet'in aktardığına göre 25 Aralık önerisi (kapı, eşikler, cümle) küçük bir 1.2.3 olarak öne alınıyor; "tek paket 1.3" kararının geri kalanı duruyor. Mağazaya gönderim Ozer rehberi gördükten sonra, onun kararıyla.

**Kolaylaştırma (oyun dosyasında `TH_ILK`, `KAPISIZ`):**

- İlk 10 bölümde kapı yok: bölüm yıldızsız bitse de "Sonraki" çıkar, sonraki bölüm açılır. O bölümlerde "Bölümü geç" ve reklam teklifi görünmez. 11. bölümden sonra kural eskisi gibi.
- Yıldız eşikleri: 1-4. bölüm %55 / %68 / %80, 5. bölüm %67 / %73 / %82, 6-10. bölüm %62 / %72 / %82, sonrası %72 / %79 / %86 (değişmedi).
  5. bölüm öneriden farklı: huniyi hiç gezdirmeden ortada tutan orada %65-66 alıyor; %55 eşiğiyle yıldız alırdı ("hiç dokunmayan yıldız almaz" şartı).
- Bölümlerin tarifleri ve tohumları değişmedi. Kayıtlı yıldız eksilmez; eski oyuncu bölümü yeniden oynarsa yeni eşikle daha çok yıldız alabilir.
- Yıldızsız sonuçta cümle: "Şişen rafta. Kumu kesikli çizgilere biraz daha yakın dök, yıldız gelsin (%55)."

Botlar (yeni eşiklerle, 3 tohum, ortalama yıldız): dikkatli insan ilk beş bölümde 3,0; dağınık oynayan 2,3 / 2,3 / 2,3 / 1,3 / 1,3 (eskiden 1,8 / 1,4 / 1,4 / 0,8 / 1,2);
düşünmeden süpüren 3 / 2 / 2 / 1 / 1 (eskiden 3. bölümden itibaren 0); hiç gezdirmeyen 1-12. bölümün hepsinde 0.
Bilerek verilen ödün: ilk bölümlerde düşünmeden süpüren de yıldız alıyor. Zorluk 11. bölümden sonra eski eşiklerle açılıyor.

**Rehber (oyun dosyasında `REH`):** ilk üç bölüm ilk kez oynanırken çıkar; bitirilmiş bölümde çıkmaz, eski oyuncu görmez. Okutmaz, yaptırır: altta tek kısa cümle, şimdiki kesikli çizgi daha belirgin, gerektiğinde kavanozda bir ok. Oyuncu yapınca adım geçer; uzun ipucu satırı o sırada gizlenir.

| Bölüm | Adımlar |
|---|---|
| 1 Kumsal | "Basılı tut: kum akar" (el basar) → "Sürükle: kumu yay" (el sağa sola gider) → "Kesikli çizgiye kadar doldur" → çizginin bir kısmı altın olunca "Altın çizgi: orası tamam" → renk değişince "Yeni renk, yeni çizgi" |
| 2 Tepe | "Kesikli çizgiye kadar doldur" → "Tepe için burada bekle: kum yığılır" (ok tepenin yerinde) → "Tepe oldu! Kalanı yanlara yay" → son katmanda "Boş kalan yerleri doldur" (ok en boş yerde) |
| 3 Koy | "Çizgi eğik: yüksek yere daha çok kum" (ok) → denizde "Derin yere daha çok dök" (ok) → "Artık sende: çizgileri izle", rehber kapanır |

Ölçülenler ve onlardan çıkan kararlar:

- **Ok düz katmanda çıkmıyor.** İlk taslakta ok her katmanda en eksik yeri gösteriyordu. Oku izleyen deneme oyuncusu düz katmanı sağa sola süpürenden kötü doldurdu (katman benzerliği %80-90'a karşı %90-98): düz katmanda eksik her yerde aynı, ok iki uç arasında zıplıyor.
  Tepede ve eğik çizgide ise ok katman benzerliğini %52'den %93-98'e çıkardı. Bu yüzden ok yalnızca biçimli çizgide, düz katmanda "sürükle, yay" öğretiliyor.
- Oku bir yerde en az 1 saniye bekletmek sonucu düşürdü (3. bölüm %85'ten %77'ye); ok hemen tepki veriyor, yer değiştirirken kayarak gidiyor.
- Ok kesikli çizginin üstünde durur (kumun varacağı yer). Kum yüzeyinde durması da denendi; tepe adımında ok aşağıda, çizgi yukarıda kalıp kopuk göründü.
- Duet'in önerisindeki "çizgiye gelince bırak" adımı konmadı: oyunda her rengin kumu sınırlı ve renk kendiliğinden değişiyor; öğretilecek şey bırakmak değil, kumu nereye dağıtacağı.
- Rehberi izleyen deneme oyuncusu (rehber yokken sağa sola süpürür, ok çıkınca oraya gider; 6-8 tohum, iki el hızı): 1. bölüm %89-96, 2. bölüm %86-96, 3. bölüm %76-97; hep en az 2 yıldız.
  Bu bir deneme oyuncusu, insan değil: cümlelerin anlaşılır olup olmadığını ölçmez.
- Ölçüm: `tutorial_begin` (1. bölüm rehberi başlayınca), `guide_step` (`step`: tut, sur, ciz, altin, renk, tepe, yan, bos, egik, derin, sende), `tutorial_complete` (3. bölüm rehberi bitince). Hangi adımda bırakıldığı buradan okunur.

Test sonuçları (27 Aralık, oyun dosyası ve uygulama kopyası ayrı ayrı): uçtan uca 42/42, reklam-satın alma-ölçüm kuralları 78/78.
Önizleme: oyunun 1.2.3 hali Ozer'e özel bir önizleme sayfası olarak açıldı (tarayıcıda oynanır, kayıt sıfırdan başlar, rehber görünür); sayfanın görüntüleyicide açıldığına bakıldı, telefonda denenmedi.

Testler: uçtan uca teste rehber bölümü eklendi (`testler/sandful-e2e.js`, 6. bölüm); atlama testi yeni kurala göre güncellendi (`testler/sandful-para.js`: ilk 10 bölümde "Sonraki" açık, 10. bölümden sonra "Bölümü geç").

Sürüm numaraları: 1.2.3, iPhone build 9, Android sürüm kodu 10 (projede hazır). Gerçek telefonda denenmedi; bakılacaklar `TESTFLIGHT.md` 9. bölüm ve `ANDROID.md` 9. bölümde.

## 30 Aralık 2026: gönderime hazırlık

> Ozer: "1.2.3 gönderime hazırla"

- Rehberde değişiklik istemedi; 27 Aralık'taki hâliyle gidiyor.
  Duet'in aktardığına göre (Ozer'in bana yazdığı söz değil) Ozer rehberi 27 Aralık'ta önizlemede denedi ve "Tamam güzel olmuş öğreten kısım" dedi.
- İş bölümü (Ozer, 30 Aralık, Duet'e: "claude code ile iletiimde olalim o da ilerletyiro beraber ilerleyelim cift is veya karisiklik olmasin"):
  1.2.3 paket hazırlığı ve Mac adımları bu oturumda yürür; reklam ve ölçüm Duet'te. Paket için Mac'e uzaktan bağlanma denenmiyor, 1.2.2'deki elle yol kullanılıyor (GitHub Desktop, Terminal, Android Studio/Xcode).
- Bulutta yeniden denendi: oyun uygulamaya kopyalandı (`npm run build`, `cap sync android`), Android deneme paketi derlendi (`assembleDebug`): paket `10 (1.2.3)`, içindeki oyun dosyası uygulama kopyasıyla bayt bayt aynı, boşluklu kopya yok.
  Uçtan uca test uygulama kopyasında yeniden koşuldu: 42/42.
- Yapılamayan: imzalı Android paketi (anahtar MacBook'ta), iPhone paketi (Xcode). Gerçek telefonda ve gerçek oyuncuyla denenmedi.
- Gönderim adımları: `uygulamalar/sandful/OZER-YAPILACAKLAR.md` → 1.2.3. Mağazaya gönderen Ozer.
- **Android 1.2.3 (10) 30 Aralık'ta incelemeye gönderildi** (Ozer yazdı). Yönetilen yayınlama açık: onaydan sonra Yayın özeti'nde elle yayınlanır. iPhone paketi sırada.
- Play'de son yayınlanma tarihi 22 Aralık 2026 (Yayın özeti ekranı) ve bekleyen değişiklik yoktu; 1.2.2'nin o gün yayına girdiği çıkarımı buradan, sürüm numarası ekranda görülmedi.
- **iPhone 1.2.3 (9) 30 Aralık'ta incelemeye gönderildi.** Ozer TestFlight'ta denedi: "denedim sorun yok, incelemeye gönderdim". Paket MacBook-Pro-2'de üretildi.
  Denerken 1. bölümde rehber çıkmadığını sordu: beklenen davranış (bölümü daha önce bitirmiş; rehber yalnızca ilk oynayışta).

## Yeni ikon (30 Aralık 2026: taslak, karar bekliyor; sonraki sürüm)

> Ozer: "orada sise etrafinda bosluk renk var. o siseyi tam kaplayan ikon gibi mi yapsak"
> Ozer (A ve B taslağına): "cok yayiliyor o zaman sise. ve sise icinde dikey iki tane beyaz cizgi cikiyor daha guzel bir sey yapmaya calisalim"
> Ozer: "sise tam kaplayinca cok mu yatay oluyor ?"

- Reddedilen: kumun kenardan kenara yayıldığı ikon (B) ve camda dikey beyaz çizgiler.
- Yeni taslaklar (`araclar/ikon-taslak.py`): C dalgalı, D manzaralı (deniz, tepe, güneş), E manzaralı ve turkuaz zemin. Şişe dik kalır (boyun yaklaşık %80'i); en fazla %10 kadar büyütülebilir, fazlası Android'in daire ikonunda kapağı keser.
- Öneri E, %10 büyütülmüş. 1.2.3'e girmedi: ilk bölümlerin etkisi ikonunkiyle karışmasın. Seçilince iki mağazada aynı sürümde değişir; Play mağaza sayfasının ikonu ayrıca yüklenir.
