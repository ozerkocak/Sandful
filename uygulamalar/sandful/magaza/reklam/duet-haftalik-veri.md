# Claude Duet için görev: Sandful haftalık veri toplama (salt okunur)

Bu metin Claude Duet'e yapıştırılmak üzere hazırlandı (14 Aralık 2026). İlk devir bilerek salt okunur: Duet'in panellerde çalışıp çalışmadığını parasız ve risksiz dener.
Duet'in arayüzü buradan görülmedi; metin "ne yapılacağını" söyler, hangi menüden yapılacağını Duet kendisi bulur.
İlk aşama yalnızca Google panelleri (Firebase, AdMob, Play Console, Google Ads): tek bir ikinci Google hesabı ve salt okunur rollerle kurulur. Apple tarafı (App Store Connect, Apple Ads) ayrı Apple kimliği ister; şimdilik ayda bir elle dışa aktarım.
Aynı metin Drive'da `Sandful Reklam` klasöründe de duruyor.

```
Görev: Sandful (com.investateknoloji.sandful) için haftalık rapor dosyalarını topla.

Kurallar
- Yalnızca oku ve dışa aktar. Hiçbir ayarı, bütçeyi, teklifi, kampanyayı, ödeme bilgisini,
  mağaza sayfasını ya da yayın durumunu değiştirme. Bir düğmenin ne yapacağından emin değilsen basma, bana sor.
- Bir panel giriş ya da doğrulama isterse dur ve bana haber ver; şifre tahmin etme, hesap ayarlarına girme.
- Tarih aralığı: son tamamlanmış hafta (pazartesi-pazar). Para birimi ve saat dilimini olduğu gibi bırak.

Toplanacaklar (CSV varsa CSV, yoksa ekranın tam sayfa görüntüsü)
1. Firebase Analytics, Sandful projesi: genel bakış; olay listesi (olay adı, sayı, kullanıcı);
   platforma göre (iOS / Android) etkin kullanıcı; ülkeye göre kullanıcı; elde tutma (retention).
2. AdMob: uygulamaya ve güne göre rapor (tahmini kazanç, gösterim, eşleşme oranı, tıklama);
   iki uygulamanın (iOS, Android) onay ve app-ads.txt durumu.
3. Google Play Console, Sandful: istatistiklerde ülkeye göre yüklemeler; mağaza sayfası ziyaretleri ve dönüşüm;
   Yayın özeti sayfasının görüntüsü.
4. Google Ads: yalnızca etkin kampanya varsa kampanya, anahtar kelime ve arama terimi raporları.

Teslim
- Google Drive'da "Sandful Reklam" klasörü; içinde haftanın pazartesi tarihiyle bir alt klasör (ör. 2026-12-07).
- Dosya adları: kaynak-konu.csv (ör. firebase-olaylar.csv, admob-gunluk.csv, play-ulkeler.csv).
- Sonunda kısa bir not dosyası (not.txt): hangi dosyalar alındı, hangisi alınamadı ve neden.
```

Sonraki adım (bu çalışırsa): kampanya kurulumunu da Duet'e vermek; o görevde bütçe ve teklif değerleri depodaki plandan (`fikirler/09-sandful-reklam-olcum.md`) gelir,
para içeren her adım Ozer'in onayıyla yapılır ve panelde kampanya düzeyinde harcama tavanı önce girilir.
