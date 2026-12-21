# Durum notu, 21 Aralık 2026: Sandful 1.2.2 ve Meta SDK

Bu not Claude Duet içindir; kılavuzun ("Duet kılavuzu: Sandful reklam ve ölçüm yönetimi") 3a bölümündeki ölçüm satırını günceller. Kılavuzdaki kurallar aynen geçerli.

## Ne oldu

- Sandful 1.2.2 iki mağazada da incelemeye gönderildi (21 Aralık 2026): iPhone build 8, Android sürüm kodu 9. Henüz yayında değil.
- Bu sürümün tek yeniliği Meta SDK'dır. Oyuncunun göreceği bir değişiklik yok.
- Google Play'de "yönetilen yayınlama" açık: Google onaylayınca sürümü Ozer elle yayınlar. App Store'da da onaydan sonra Ozer'in yayınlaması gerekebilir.
- Yayın durumuna, mağaza sayfalarına ve beyanlara dokunma (kılavuz, 4. bölüm). Bunlar Ozer'in işi.

## Meta tarafında hazır olanlar

- Meta for Developers'ta "Sandful" uygulaması açık ve yayında (App ID 1830929674687573). Android ve iOS platformları ekli, Sandful reklam hesabı uygulamaya yetkili.
- Events Manager'da "Sandful" veri kümesi etkin.
- Oyunun Meta'ya gönderdiği olaylar:
  - Yükleme (App install) ve açılış (Activate app)
  - Complete tutorial = 3. bölümün ilk bitirilişi
  - Achieve level = 10. bölümün ilk bitirilişi
  - Unlock achievement = 20. bölümün ilk bitirilişi
  - Satın alma (Reklamsız), SDK'nın kendi kaydıyla
- 21 Aralık'ta Events Manager'da görünen sayılar (3 yükleme, 2 açılış, 1 Complete tutorial) deneme cihazlarından geldi; gerçek oyuncu değildir, rapora oyuncu verisi diye yazma.

## Bilmen gereken kural

- Meta SDK yalnızca rıza penceresi gerekmeyen ülkelerde çalışır. AB, Birleşik Krallık ve İsviçre'deki oyuncuların telefonunda hiç açılmaz.
- Bu, reklam vermeyi kısıtlamaz. Tek sonucu: o ülkelere yükleme sayan bir Meta kampanyası kurulursa Meta yüklemeyi göremez.
- Bu yüzden Meta'da ölçümlü "uygulama tanıtımı" kampanyası AB dışı ülkelere kurulur. Türkiye bu kuralın dışındadır (SDK orada çalışır).
- Google Ads bu kuraldan etkilenmez; ölçümü Firebase yapar.
- iPhone'da takip izni penceresi yok, reklam kimliği toplanmıyor. Meta iPhone yüklemelerini Apple'ın toplu bildirimiyle sayar; iPhone'da kişi düzeyinde eşleşme bekleme.

## Senden beklenen

1. 1.2.2 yayınlanana ve Ozer "yayında" diyene kadar Meta'da "uygulama tanıtımı" kampanyası kurma. Mevcut kurallar değişmedi: yeni kampanya duraklatılmış kurulur, özeti Ozer'e gösterilir, o yayınlar.
2. Ozer "yayında" dedikten sonraki ilk haftalık raporda Events Manager'dan şunları yaz: olay adlarına göre sayılar, platforma göre (Android / iOS) ayrım, aynı haftadaki Firebase `first_open` sayısıyla karşılaştırma, panelde SDK ile ilgili bir uyarı duruyor mu.
3. Sıradaki haftalık rapora ülke karşılaştırması ekle (yalnızca okuma; Ozer ABD'yi hedef ülke olarak değerlendiriyor, karar verilmedi):
   - Google Play Console: ülkeye göre yüklemeler, ABD ve Türkiye ayrı ayrı; reklamdan gelen ve organik ayrımı görünüyorsa o da.
   - App Store Connect: ülkeye göre ilk kez indirme, ABD ve Türkiye.
   - Firebase: ABD ve Türkiye için ayrı ayrı yeni kullanıcı, ilk bölümü bitiren, `level_3` ve `level_10`'a ulaşan kullanıcı sayısı, ertesi gün geri dönüş.
   - AdMob: ülkeye göre gösterim, tahmini kazanç ve eCPM; ABD ve Türkiye.
4. ABD'ye ya da başka bir ülkeye kampanya açma, mevcut kampanyaların hedef ülkesini değiştirme. Bu karar verilince Ozer ayrıca yazacak.

## Beyanlarda değişenler (bilgi için)

- Gizlilik politikası güncellendi (Meta paragrafı): `https://www.investa.com.tr/sandful/privacy.html`.
- App Store gizlilik beyanı: cihaz kimliği, ürün etkileşimi ve satın alma geçmişine "geliştiricinin reklamı veya pazarlaması" amacı eklendi; takip: hayır.
- Google Play veri güvenliği: işlem geçmişi artık "paylaşılıyor" (analiz, reklam veya pazarlama).
