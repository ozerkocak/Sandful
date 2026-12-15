// Sandful: Firebase Analytics (GA4) verisini her gün Drive'daki "Sandful Reklam" klasörüne CSV olarak yazar.
// Google Apps Script. Yalnızca okur; Analytics'te hiçbir şeyi değiştirmez.
// Kurulum: bir kez "kur" işlevini çalıştır (izin ister, günlük tetikleyiciyi kurar, ilk aktarımı yapar).
// Gerekli hizmetler (appsscript.json): AnalyticsData v1beta, AnalyticsAdmin v1beta.

const KLASOR_ID = '1FfLuNZnnIe-EH90KtvCd-5IO2wgibvED';
const GUN = 60; // her çalışmada son 60 gün baştan yazılır (dosyalar hep günceldir)

const RAPORLAR = [
  { ad: 'ga4-gunluk', boyut: ['date', 'platform', 'country'],
    olcu: ['activeUsers', 'newUsers', 'sessions', 'userEngagementDuration', 'eventCount', 'totalAdRevenue', 'purchaseRevenue'] },
  { ad: 'ga4-olaylar', boyut: ['date', 'platform', 'eventName'], olcu: ['eventCount', 'totalUsers'] },
  { ad: 'ga4-bolumler', boyut: ['platform', 'eventName', 'customEvent:level'], olcu: ['eventCount', 'totalUsers'],
    olay: ['level_start', 'level_end', 'level_quit', 'level_skip', 'level_retry'] },
  { ad: 'ga4-bolum-sonuc', boyut: ['platform', 'customEvent:level', 'customEvent:stars'], olcu: ['eventCount', 'totalUsers'],
    olay: ['level_end'] },
  { ad: 'ga4-reklam', boyut: ['date', 'platform', 'eventName', 'customEvent:where'], olcu: ['eventCount', 'totalUsers'],
    olay: ['ad_offer', 'ad_rewarded', 'ad_free', 'ad_interstitial', 'ad_impression', 'ad_click', 'noads_buy', 'noads_restore'] },
  { ad: 'ga4-elde-tutma', boyut: ['firstSessionDate', 'date', 'platform'], olcu: ['activeUsers'] },
  { ad: 'ga4-kaynak', boyut: ['date', 'platform', 'firstUserSource', 'firstUserMedium', 'firstUserCampaignName'], olcu: ['newUsers', 'activeUsers'] },
  { ad: 'ga4-surum', boyut: ['date', 'platform', 'appVersion'], olcu: ['activeUsers', 'newUsers'] },
];

function kur() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('gunluk').timeBased().everyDays(1).atHour(7).create();
  gunluk();
}

function gunluk() {
  const klasor = DriveApp.getFolderById(KLASOR_ID);
  const durum = { calisti: new Date().toISOString(), surum: 1, mulk: null, mulkler: [], raporlar: {} };
  try {
    const m = mulkBul(durum);
    durum.mulk = m;
    RAPORLAR.forEach(function (r) {
      try {
        const satir = rapor(m, r);
        yaz(klasor, r.ad + '.csv', csv(r.boyut.concat(r.olcu), satir));
        durum.raporlar[r.ad] = { satir: satir.length };
      } catch (e) {
        durum.raporlar[r.ad] = { hata: String(e && e.message || e) };
      }
    });
  } catch (e) {
    durum.hata = String(e && e.message || e);
  }
  yaz(klasor, 'ga4-durum.json', JSON.stringify(durum, null, 1));
}

// Adında "sandful" geçen Analytics mülkünü bulur; bulunanı betik özelliklerinde saklar.
function mulkBul(durum) {
  const oz = PropertiesService.getScriptProperties();
  const liste = [];
  let sayfa = null;
  do {
    const y = AnalyticsAdmin.AccountSummaries.list({ pageSize: 200, pageToken: sayfa });
    (y.accountSummaries || []).forEach(function (h) {
      (h.propertySummaries || []).forEach(function (p) { liste.push({ id: p.property, ad: p.displayName }); });
    });
    sayfa = y.nextPageToken;
  } while (sayfa);
  durum.mulkler = liste.map(function (p) { return p.ad; });
  const kayitli = oz.getProperty('MULK');
  if (kayitli) return kayitli;
  const uyan = liste.filter(function (p) { return /sandful/i.test(p.ad); });
  if (uyan.length !== 1) throw new Error('Sandful mülkü tek olarak bulunamadı (' + uyan.length + ' eşleşme). Betik özelliklerine MULK = properties/NUMARA yaz.');
  oz.setProperty('MULK', uyan[0].id);
  return uyan[0].id;
}

function rapor(mulk, r) {
  const satirlar = [];
  let bas = 0;
  const adet = 100000;
  while (true) {
    const istek = {
      dateRanges: [{ startDate: GUN + 'daysAgo', endDate: 'today' }],
      dimensions: r.boyut.map(function (n) { return { name: n }; }),
      metrics: r.olcu.map(function (n) { return { name: n }; }),
      limit: adet, offset: bas, keepEmptyRows: false,
    };
    if (r.olay) istek.dimensionFilter = { filter: { fieldName: 'eventName', inListFilter: { values: r.olay } } };
    const y = AnalyticsData.Properties.runReport(istek, mulk);
    (y.rows || []).forEach(function (s) {
      satirlar.push((s.dimensionValues || []).map(function (d) { return d.value; })
        .concat((s.metricValues || []).map(function (d) { return d.value; })));
    });
    bas += adet;
    if (!y.rowCount || bas >= y.rowCount) break;
  }
  return satirlar;
}

function csv(baslik, satirlar) {
  const h = function (v) { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  return [baslik].concat(satirlar).map(function (s) { return s.map(h).join(','); }).join('\n') + '\n';
}

function yaz(klasor, ad, icerik) {
  const d = klasor.getFilesByName(ad);
  if (d.hasNext()) d.next().setContent(icerik);
  else klasor.createFile(ad, icerik, 'text/plain');
}
