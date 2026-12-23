# Reklam kreatif seti (22 Aralık 2026)

Ozer'in onayıyla üretildi ("Kreatif setini üret"). Hepsi oyunun kendisinden: tohumlu kusursuz bot oynar, kareler tek tek çekilir, ses oyunun kendi sesidir.
Üretici: `scripts/reklam-set.js` (kare, ses, kur, gorsel). Karar ve gerekçe: `fikirler/12-sandful-reklam-otomasyonu.md`.
Bu set hazır malzemedir; bir kampanyaya eklenmesi ayrı karar (harcama ve kampanya değişikliği Ozer'in onayıyla).
22 Aralık kararı: Türkçe 9 görsel ve 4 dikey video yayındaki Google Ads Android Türkiye kampanyasına; "manzara" ve "yildiz" (9:16 + 4:5, Türkçe) yayındaki Meta reklam setine ekleniyor. Gerisi beklemede (`fikirler/12-sandful-reklam-otomasyonu.md` > 22 Aralık).
23 Aralık durumu (reklam oturumunun bildirimi): Google'a 9 görsel girdi, videolar girmedi (panel yalnızca YouTube videosu alıyor); Meta'da "manzara" ve "yildiz" reklamları yayında, incelemede.

## Kurallar

- İlk 3 saniyede oyun aksiyonu ve kanca yazısı; gerçek oynanış; ad ve logo yalnızca sondaki kartta.
- Ses kapalıyken anlaşılır; ekrandaki reklam yazısı en çok 6 kelime.
- 9:16'da reklam yazıları ve kapanış kartı Reels'in güvenli bandında: üst %14'ün altında, alt %35'in üstünde.
- Kartta "indir / download / install" yazmaz (düğme "Play now" / "Hemen oyna"). Google'ın bu yazıyı reddettiği bilgisi doğrulanmadı; riske gerek yok.
- Oyunda olmayan sahne yok. Alttaki ipucu satırı ve süs yerleştirme yönlendirmesi ("Yerine getir, parmağını kaldır") reklamda gizli; oyunun öbür bildirimleri ("Kusursuz katman!") duruyor.
- Türkçe arayüzlü video ve görsel yalnızca Türkçe hedefli reklamda; diğer ülkelere İngilizcesi.

## Videolar

28 dosya, her biri 15,0 sn (12,4 sn oyun + kapanış kartı), 30 kare/sn, H.264 + AAC 48 kHz, 2,0-6,3 MB, toplam ~107 MB. Ses -13,6 ile -17,4 LUFS arası.
Ad kalıbı: `sandful-<dil>-<fikir>-<kanca a|b>-<genişlik x yükseklik>.mp4`.
Dosyalar depoda değil (boyut): Drive'daki "Sandful Reklam" klasöründe "Kreatif seti 2026-12-22 / video" (22 Aralık'ta yüklendi; görseller aynı klasörde "gorsel" altında, Duet notu `duet-durum-2026-12-22.md`).
Yeniden üretince `magaza/reklam/video/set/` altına yazılır (git yok sayar). Göz atmak için: `kreatif-seti-ozet.jpg` (dört fikrin İngilizce 9:16 kanca A videosundan kareler).

| Fikir | Bölüm ve kurgu | Kanca A | Kanca B | Ara yazı |
|---|---|---|---|---|
| akis | 8 Gün batımı, gerçek hız: ilk 5,8 sn döküş, sonra son renk ve kapak | No timer. Just sand. / Süre yok. Sadece kum. | Watch it fall. / Akışı izle. | Soft sounds. Calm scenes. / Yumuşak sesler. Sakin sahneler. |
| manzara | 97 Uyumayan Şehir, bütün bölüm 3,7 kat hızlandırılmış; kapanış gerçek hızda | What will it become? / Sence ne olacak? | From sand to skyline. / Kumdan bir şehir kur. | Build it piece by piece. / Parça parça kur. |
| yildiz | 3 Koy, %75'ten %98'e, 3 yıldız ve sonuç kartı | So close… / Az kaldı… | Can you get 3 stars? / 3 yıldızı alabilir misin? | yok |
| dunyalar | 11 Mercan, 117 Yalnız Zirve, 73 Damalı Kek, 28 Karlı köy: her birinin son dökümü ve kapağı | 130 scenes. 8 worlds. / 130 sahne. 8 dünya. | Next stop: the mountains. / Sıradaki durak: dağlar. | dünya adları (Mountains, Dessert Jars, Four Seasons) |

| Oran | Ölçü | Nerede | Adet |
|---|---|---|---|
| 9:16 | 1080×1920 | Reels, Stories, Shorts, Google dikey | 16 (4 fikir × 2 kanca × 2 dil) |
| 4:5 | 1080×1350 | Meta akış | 8 (4 fikir × 2 dil, kanca A) |
| 16:9 | 1920×1080 | YouTube yatay, Google | 4 (İngilizce, kanca A) |

4:5 ve 16:9'da oyun görüntüsü kırpılmaz: marka zemini üstünde dikey durur (16:9'da kanca solda, ardından ad ve slogan).

## Statik görseller

36 dosya `gorsel/` altında (depoda): 6 fikir × 3 oran × 2 dil, JPG, 56-257 KB. Ad kalıbı: `sandful-<dil>-<fikir>-<genişlik x yükseklik>.jpg`.
Oranlar: 1200×628 (1,91:1), 1200×1200 (1:1), 1200×1500 (4:5).

| Fikir | Sahne | İngilizce | Türkçe |
|---|---|---|---|
| dokus | Gün batımı, döküş sürerken | Pour sand. Make art. | Kumu dök, manzara olsun. |
| sakin | Gün batımı, biten şişe | No timer. No rush. | Süre yok. Acele yok. |
| dunyalar | Dört dünyadan dört şişe | 130 scenes. 8 worlds. | 130 sahne. 8 dünya. |
| sehir | Uyumayan Şehir (koyu zemin) | Light up the city. | Şehri ışıklandır. |
| yildiz | Koy, 3 yıldızlı sonuç kartı | Can you get 3 stars? | 3 yıldızı alabilir misin? |
| dag | Yalnız Zirve | A mountain, grain by grain. | Tane tane bir dağ. |

## Metinler

Google: `google-ads-metinler.md`. Meta: `meta-metinler.md` (her ana metin bir videoya bağlı).

## Ölçülenler ve bakılmayanlar

- Ölçüldü: 28 videonun süresi (15,000 sn, 450 kare), çözünürlüğü, ses izi ve düzeyi; ses koşusunun görüntüyle aynı sonucu verdiği (parça başına kare sayısı, sonuç karesi, yüzde).
  Her fikirden kareler çıkarılıp gözle bakıldı (kanca, ara yazı, etiket, sonuç yıldızları, kapanış kartı; Türkçe harfler).
- Bakılmadı: ses kulakla dinlenmedi (bu ortamda dinlenemiyor); telefonda Reels ve Shorts arayüzünün altında nasıl durduğu; reklam panellerinin dosyaları kabul edip etmediği (23 Aralık: Google görselleri ve Meta videoları yüklendi, incelemede; Google video için YouTube istiyor).

## Yeniden üretmek

Depo kökünden; `THREE` (three@0.128.0 `build/three.min.js`), `NUNITO` (`@fontsource/nunito/files`), `NODE_PATH=$(npm root -g)`, `CALISMA` (ara dosyalar, ~1 GB):

```
node uygulamalar/sandful/scripts/reklam-set.js kare <akis|manzara|yildiz|dunyalar> <en|tr>   # fikir ve dil başına 5-8 dakika; dördü yan yana koşabilir
node uygulamalar/sandful/scripts/reklam-set.js ses <fikir>
node uygulamalar/sandful/scripts/reklam-set.js kur
node uygulamalar/sandful/scripts/reklam-set.js gorsel
```

Yeni fikir ya da kanca için betiğin başındaki `FIKIR` tablosuna satır eklenir. Bölüm ortasından başlayan parça için önce durum geçiş adımları ölçülür (hangi adımda döküş bitiyor, kapak geliyor).
