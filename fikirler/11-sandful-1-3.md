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

(Ozer'in cevapları buraya işlenecek.)
