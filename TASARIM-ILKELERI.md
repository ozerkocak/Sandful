# Tasarım ilkeleri

Bu dosya bütün oyunlar için ortak kuralları toplar. Kaynağı Domino Chase'in 14 prototipi ve Ozer'in her birine verdiği geri bildirim
(ayrıntı: `Domino-Game-` reposunda `TASARIM-NOTLARI.md`). Yeni bir oyun ya da geri bildirim geldikçe güncellenir.

## Hedef his

> Oynarken rahatlıyorsun ama beynin boşta kalmıyor. Ekranda hep bir şey akıyor, sen küçük kararlarla o akışı yönlendiriyorsun.
> Her hamle kulağa ve ele güzel geliyor; bölüm sonunda emeğin büyük bir gösteriyle ortaya çıkıyor.

## Değişmeyen şartlar

1. **Dinamik akış.** Ekranda hep bir şey oluyor, el hiç boşta kalmıyor. Tek dokunuşla biten ya da durup bekleyen yapı olmaz.
2. **Gerçek ama kısa düşünme.** Birkaç saniyelik kararlar. Durup uzun uzun düşündüren bulmaca olmaz (Domino 02).
3. **Oyuncunun girdisini asla durdurma.** Gerilim engelle değil, kovalayan ya da akan bir şeyle yaratılır (Domino Chase sürüm 3).
4. **Yorma, cezalandırma.** Hata birikir ama her hata oyunu bitirmez. Kötü oyun "kaybettin" değil, "daha az güzel sonuç" demek.
5. **Kararın kendisi sonucu belirler.** Bulmacayı ana mekaniğin üstüne eklenmiş kural (renk kapısı, makas) gibi kurma;
   oyuncunun yaptığı şey ortaya çıkan desenin, resmin, melodinin şeklini belirlesin.
6. **Haz üçlüsü:** ses ve ritim, desen ortaya çıkması, büyük final. Her oyunda üçü de olmalı.
7. **Görsel stil:** 3D ya da 3D hissi veren, ışık ve gölgeli sahneler (Domino 07'den itibaren beğenilen stil).
8. **Kopya değil.** Trend oyunlardan hissi al, yapıyı alma. Özellikle Pixel Flow üçlüsü (resim temizleme + çevrede dönen pist + renkli birimleri gönderme) birlikte olmaz.
9. **Bilinen bir türün kaplaması olmaz** (Tetris, Puyo, blok bulmaca, 3'lü eşleştirme).
10. **Kısa bölüm:** 20-45 sn. İlk 3 bölüm herkes için kolay; zorluk sonra açılır ve strateji fark yaratır.
11. **Global oyun.** Domino Chase gibi her oyun dünyaya çıkar: uygulama adı ve mağaza başlığı İngilizce, Türkiye'ye özel ad ya da alt başlık olmaz (Sandful).
    Arayüz İngilizce ve Türkçe; telefonun diliyle açılır, oyun içinden değişir. Metinleri baştan `t()` ile yaz, oyunu kelime okutmadan anlaşılır kur.

## Domino'dan çıkan dersler

| Ne işe yaradı | Nerede |
|---|---|
| Akan bir şeyi parmakla kendin sürmek rahatlatıyor | Domino 05, 14 |
| Ekranın her yerinden sürükleme; parmağın 72 px altında tutma halkası, böylece parmak çizgiyi kapatmıyor | Domino Chase |
| Arkadan kovalayan bir şey: durursan yetişir, ama hiçbir zaman seni durdurmaz | Domino Chase sürüm 3 |
| Silik bir şekli izlemek ve hattın kendisinin desene dönüşmesi | Domino 14 |
| Her doğru hamlenin bir nota çalması, tanıdık melodiler, seriyle müziğe katman eklenmesi | Domino Chase sürüm 2 ve 4 |
| Büyüme ve sonda büyük yıkım | Domino 08 |
| Kıl payı kurtulmada kısa ağır çekim, yıldızların tek tek patlaması, şok dalgası, konfeti | Domino Chase |
| Risk-ödül sapmaları (3. yıldız için riskli bloklar, kenar tarlası) | Domino Chase |

## Prototiplerden çıkan dersler

| Ders | Nerede |
|---|---|
| Benzerlik puanını oyuncunun ekranda gördüğü şeye göre ölç. Büyük ve kolay bir bölge hücre sayımında hataları sulandırır, düşünmeden oynayan da yüksek puan alır | Kum Şişesi: gökyüzü katmanı yüzünden süpüren bot %94 alıyordu; çizgi uzaklığına geçince %70'e indi |
| Zorluk ayarında önce "hiç dokunmayan" ve "düşünmeden oynayan" botun yıldız alamadığını, kusursuz botun her bölümde tam puan alabildiğini doğrula | Kum Şişesi |
| 2D'de ışık-gölge taklidi yetmiyor; Ozer gerçek 3D sahne istiyor (cam, masa, ışık, yansıma). "3D hissi" yerine baştan 3D kur | Kum Şişesi sürüm 1 → 2 |
| Tanecik fiziğinde üç şart: hareket eden tane komşularını uyandırır, yüzeydeki taneler hiç uyumaz, düşen tane çarptığı anda saçılır. Biri eksikse dik yerler takılı kalır ya da akışın altında havada kule oluşur | Kum Şişesi sürüm 2 |
| Fizik değişince zorluk da değişir: daha gerçekçi yayılan kum, hiç dokunmayan oyuncuya bile yıldız kazandırdı. Fizik her değiştiğinde bot tablosunu yeniden çalıştır | Kum Şişesi sürüm 2 |
| Cam gerçekte neredeyse görünmez: yansıma sadece kenarlarda, bir-iki ince ışık çizgisi. Bütün yüzeye yansıma eklemek camı "lamba" yapar | Kum Şişesi sürüm 2 → 3 |
| Rahatlatan oyunda akışı oyuncu yönetsin (basılı tut = dök, bırak = dur). Baskıyı kaldırır, durup düşünmeye izin verir | Kum Şişesi sürüm 3 |
| Hücreden hücreye zıplayan tanecikler "dijital" görünür. Kum sanatı hissi için yumuşak, kesirli yükseklikli bir model ve ince doku daha iyi | Kum Şişesi sürüm 3 |
| Süs gibi eklemeler başarı puanını bozmamalı; kendi ölçütüyle (halka) ayrıca değerlendirilir | Kum Şişesi sürüm 3 |
| Katman sınırları tane ölçeğinde keskin olmalı. Renkleri karıştırarak (doğrusal süzme) çizmek sınırı kirli ve bulanık gösterir; her pikselde tane merkezinin hangi katmanda olduğuna bak | Kum Şişesi sürüm 3 → 4 |
| Boğuk ses = enerjinin çoğu 500 Hz altında. Kum ve tane sesi 1,5-6 kHz'de toplanmalı: binlerce kısa rezonans, hafif yankı. Sesi duyamıyorsan spektrumunu ölç | Kum Şişesi sürüm 3 → 4 |
| Camı gerçekçi gösteren yansıma değil kırılma: arkadaki görüntü kenarlara doğru hafifçe bükülür ve kalın yerde biraz kararır. Kırılmayı abartma, kenardaki kum uzayıp halka halka görünür | Kum Şişesi sürüm 4 |
| Akan ince bir şeyi (kum, su) sabit kalınlıkta düz şerit çizme: yuvarlak gölgele, dokusu düşüşle aynı hızda aksın, uçları akış hızıyla incelsin, kıvrılınca eğriyle doldur, çevresinden tane koparsın | Kum Şişesi sürüm 4 → 5 |
| Yüzeyde kayan taneler yüzeyle aynı renkteyse görünmez; bir ton açık yap. Çarpmayı küçük bir sıçrama tacıyla göster | Kum Şişesi sürüm 5 |
| Ses geri bildirimi belirsizse tahminle değiştirmeye devam etme: oyunun içine seçenek koy (rafta kum sesi, müzik ayrı kapatılır), Ozer hangisini seçtiğini söylesin | Kum Şişesi sürüm 5 |
| Sürekli çalan döngü sesin tekrarı duyulur; uzun tampon ve iki çalarla (farklı yer, farklı hız) tekrarı kır | Kum Şişesi sürüm 5 |
| "Cızırtı" = binlerce tık. Gürültüyle tetiklenen kısa tanelerle yapılan ses frekansı ne olursa olsun cızırdar. Sürekli sesleri tıksız yap: yumuşak zarflı sinüs taneleri, dar bantlı süzülmüş hışırtı, 4 kHz üstünü kes. Döngü dikişinde çıt olmasın | Kum Şişesi sürüm 5 → 6 |
| Zıtırtının ölçüsü basıklıktır (kurtosis): pürüzsüz hışırtıda ~3, 5'in üstü kulağa zıtırtı gelir. Kısa ve sert başlayan taneler basıklığı yükseltir. Sürekli sesleri yumuşak zarflı ya da süzülmüş gürültüyle yap, basıklığı ölç | Sandful 1.1 (Ozer: "çok zıtırtı gibi") |
| Doğal bir sesi (kum, su) sentezle beğendirmek zor: altı denemenin hiçbiri tutmadı. Ozer'e lisansı uygun kayıt sitelerinden (Pixabay, Mixkit) dinleyip seçtirmek en hızlı yol; seçilen kayıt temizlenip dikişsiz döngü yapılır ve oyuna bağlanır | Sandful 1.1 |
| Gerçekçilik için davranış da gerekir, sadece görüntü değil: kum yamacı dikleşip küçük kaymalarla yatmalı (tutun-kay) | Kum Şişesi sürüm 6 |
| Oyuncunun yerleştirdiği nesneler (süs) hacim kaplıyorsa malzeme miktarından düş; yoksa sonuç hedefin üstüne taşar ve kusursuz oyun bile cezalanır | Kum Şişesi sürüm 6 |
| Oyuncunun yerleştirdiği nesnenin üstüne düşen malzeme (kum) orada birikmemeli, kenardan kaymalı; yoksa nesnenin tepesinde kule oluşur ve nesneyi örter. Nesneyi önce boşlukta göster, çevresi dolunca göm | Sandful 1.1 (Ozer: "objenin üstünde farklı renk kum oluyor") |
| İki seçenekli bir araçta (ince/geniş uç) seçeneklerin farklı bir işi olmalı ve botla ölçülmeli. Geniş uç ilk denemede hem yavaş hem kötüydü (seçmek tuzaktı); düz bir perde gibi dökünce geniş alanı gerçekten hızlı ve düzgün dolduruyor. İnce uç her yerde daha hassas kalıyor; rahatlatan oyunda sabırlıyı ödüllendirmek doğru | Sandful 1.2 |
| Malzemenin içine konan nesne malzemeyle aynı ışığı almalı ve onunla karışmalı: kabartma ışığı, kenarına binen taneler, çevresinde yumuşak gölge. Işıksız, keskin kenarlı bir resim "cama yapışık" durur | Sandful 1.2 (Ozer: "obje 2 boyutlu gibi, cama yapışık gibi duruyor") |
| Reklam bunaltmamalı: ilk dünya reklamsız, geçiş reklamı sadece bölüm arasında (3 bölümde bir, günlük sınır), hazır değilse hiç; ödüllü reklamdan önce onay kartı, reklam yoksa hak yine verilir; tek seferlik "Reklamsız". Sayılar tek yerde durur, ölçümle ayarlanır. Ödüllü reklam, oyuncunun sık istediği bir şey varsa gelir getirir; bu oyunda geri alma öyle değil, asıl gelir geçiş reklamından | Sandful 1.2 (Ozer: "reklamlar insanları bunaltmasın", "geri alma bu oyunda gitmez") |
| Çok bölümde çeşitlilik renkten değil yapıdan gelir: bantlar, kubbeler, dama, büyük nesneler (binalar), sivri zirveler ayrı ayrı "resim türleri"dir. Sadece renk ve süs değişince bölümler "hep aynı" görünür | Sandful 1.2 (Ozer: "biraz benzer şeyler çıkıyor, hep aynı olmasın") |
| Yeni bir mekanik ilk kez çıkınca bölüm başında kısa bir kartla tanıt (ikon, ad, tek cümle, Başla). Alttaki ipucu yazısı tek başına fark edilmiyor; sonraki bölümlerde mekaniğin adı bölüm afişinde yazsın | Sandful 1.2 (Ozer: "yeni bir şey geldiğinde bölüme başlarken belli eden bir şey olmalı") |
| Yeni mekaniğin tanıtım bölümü, mekaniksiz oynanınca kusursuz bota bile zor gelmeli (kartsız keskin dikey sınır, kuru kumla sivri kule); yoksa mekanik süs olarak kalır | Sandful 1.2 |
| Küçük bir el kayması bölümü yakmamalı: yan yana duran nesnelerde (binalar) komşuya azıcık taşarak bırakılan nesne komşunun üstüne tünemez, yanına kayar. Tünediğinde tek hata bölümü 0 yıldıza düşürüyordu (%85'ten %58'e) | Sandful 1.2 (101. bölüm, uçtan uca testte bir kez görüldü) |
| Uygulama "deneme ortamındayım" bilgisini tek kaynağa bağlamasın ve anlayamadığında elle açılan bir anahtarı olsun. İlk TestFlight derlemesinde ortam okunamadı, oyun deneme yerine gerçek reklam istedi. Para ve reklamla ilgili her şeyin telefondaki durumu bir tanı ekranında yazsın: tek ekran görüntüsü sorunu gösterdi | Sandful 1.2 (5) |
| Nadir felaketleri (yüzde birkaç) üç tohumluk bot koşusu göstermez: ortalama iyi görünür. Bölümü insan botuyla 100+ kez oynatıp en kötü sonuçlara bak; 0 yıldıza düşen koşu varsa nedeni mekanikte ara | Sandful 1.2 |
| Uygulamaya çıkmadan önce: ikinci parmak ve dokunma iptali (sistem hareketleri) ayrı ele alınır, ekranda yazan sayı ile ödülü belirleyen sayı aynı yuvarlanır, kayıt iki kopya tutulur ve birleştirilirken en iyisi alınır, ağır hesap küçük parçalara bölünür, bölüm değişince grafik kaynakları temizlenir | Kum Şişesi sürüm 7 (bağımsız kod incelemesi) |
| İkinci platform ayrı bir oyun değil, aynı dosyanın birkaç ayrımıdır: Android'e özel her şey tek bir `ANDROID` sabitinin arkasında. Platformun kendi beklentileri atlanmaz: geri tuşu her ekranda anlamlı bir şey yapar (kart → ayarlar → raf → arka plan), ödemesi bekleyen satın alma hak vermez, sonradan tamamlanan ödeme açılışta onaylanır. Kimliği henüz olmayan şey (reklam birimi) boş bırakılır ve boşken güvenli tarafa düşer (deneme reklamı); başka platformun kimliği ödünç alınmaz | Sandful Android (`fikirler/10`) |
| Bir dünyada tekrar eden büyük süs (şehir binaları) her bölümde aynı çizimle çıkmamalı: oyuncu yirminci bölümde "hep aynı evler" der. Kutusu ve yeri aynı kalır (oynanış değişmez), görünüşü (çatı, renk, pencere) bölümden türeyen sabit bir sayıyla değişir. Ne olduğu sorulan siluet (ince direkli kubbe) başarısızdır: süs ilk bakışta tanınan bir şey olmalı (sütunlu müze, kemerli gar, çan kulesi). Süs sahnenin saatine uymalı: ışıklı pencere sadece gece bölümünde, gündüz bölümünde açık cephe ve cam | Sandful, Şehir Silüetleri (`fikirler/08`, bölüm 13) |
| Fizikte "dolu blok" olan ama ekranda başka türlü çizilen bir şey (süsün kapladığı kutu) varsa, yeri ve rengi aynı kaynaktan gelmeli. Bina üstündeki yüzey çevredeki kumun seviyesinde çiziliyor ama rengini binanın altındaki kumdan alıyordu: dökerken binanın üstünde zemin renginde yama. Bu tür hata final karesinde görünmez; ancak döküşün ortasındaki kareler elle döküş taklidiyle çekilince yakalanır | Sandful 1.2.1 (`fikirler/08`, bölüm 13) |
| Öğretirken okutma, yaptır; ama "buraya dök" oku her yerde işe yaramaz. Düz katmanda eksik her yerde aynıdır, ok zıplar ve oku kovalayan oyuncu sağa sola süpürenden kötü doldurur (%80-90'a karşı %90-98). Ok yalnızca biçimli hedefte (tepe, eğik çizgi) çıkar; orada benzerliği %52'den %93-98'e çıkardı. Rehber fikrini önce oku izleyen bir deneme oyuncusuyla ölç | Sandful 1.2.3 |
| İlk bölümlerde oyuncuyu hiçbir şey durdurmasın: yıldızsız biten bölüm de ilerletir, reklam teklifi çıkmaz, eşikler hoşgörülüdür. "Düşünmeden oynayan yıldız alamaz" şartı ilk bölümlerde gevşer (zorluk sonradan açılır); "hiç dokunmayan yıldız alamaz" şartı her bölümde kalır | Sandful 1.2.3 |

## Reddedilmiş yönler

| Yön | Neden |
|---|---|
| Önü açık parçaları dokunarak kaldırma (tap-away) | Dinamik değil (Domino 06) |
| Birleştir + bekle (merge/idle) | Beğenilmedi (Domino 10) |
| Düşen parçaları eşleştirme | Tetris'e döndü, ana haz kayboldu (Domino 13) |
| Akanları makaslarla doğru yere yönlendirme | Dinamik ama sıkıcı (Domino 07) |
| Sınırlı hamleyle gizli resmi açma | Fazla bulmaca, durup düşündürüyor (Domino 02) |
| Konveyörde dönen renkli birimlerle resmi temizleme | Pixel Flow'a çok benziyor (Domino 01, 11, 12) |
| Girdiyi durduran sınır ("Bekle") | Akışı kesiyor, kafa karıştırıyor (Domino Chase sürüm 2-3) |

## Ses ve titreşim rehberi

Telefonda "güzel his" üç katmanda verilir. Her oyun tasarımında bu tablo doldurulur.

| Katman | Sıklık | Ses | Titreşim |
|---|---|---|---|
| **Mikro** | Her hamle (saniyede birkaç kez) | Kısa, yumuşak, tonlu (nota, tık, tane) | Çok hafif (LIGHT), saniyede en fazla ~15-20 |
| **Orta** | Birkaç saniyede bir (seri, bölge tamamlama) | Akor, yükselen arpej, yeni müzik katmanı | Orta (MEDIUM), tek atım |
| **Makro** | Bölüm sonu, final | Melodinin tamamı, büyük çökme ya da açılma sesi | Güçlü (HEAVY) ve desenli dizi |

- Ses Web Audio ile çalınır. Sentez yetmediğinde gerçek kayıt kullanılır: Sandful 1.1'de müzik CC0 marimba/glockenspiel kayıtlarıyla, kum sesi gerçek kum kaydıyla (sentezle üç denemede beğenilmedi). Kayıtlar küçük tutulur (mono, düşük örnekleme, MP3) ve dosyaya gömülür; lisansı CC0 ya da kendi kaydımız olmalı.
  Pentatonik ya da tanıdık telifsiz melodiler; yanlış hamle sert bir ses değil, sadece "sessizlik" ya da kuru bir tık.
- Ortam sesi (rüzgâr, gece böcekleri, yağmur) çok düşük seviyede sürekli çalar; rahatlamayı o taşır.
- Sürekli sesler (akış, hışırtı) boğuk olmasın: alçak frekansı kes, parlak ama yumuşak tut (sert tiz de yorar). Müzik ve efektler hafif bir oda yankısından geçerse daha sakin duyulur.
- Titreşim seviyeleri: hafif < 14 ms, orta 14-50 ms, güçlü ≥ 50 ms (Domino Chase'teki `vib()` eşlemesi). Uygulamada Capacitor Haptics `impact` kullanılır.
- Titreşimi abartma: sürekli titreşim yorucu. Mikro katmanı sesle eşle, ama hızlı akışta seyrelt.
- Ayarlarda ses ve titreşim ayrı ayrı kapatılabilir.
- iPhone ses kilidi: ilk dokunuşta sessiz WAV + her dokunma aşamasında `AudioContext.resume()`.
