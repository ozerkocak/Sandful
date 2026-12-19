package com.investateknoloji.sandful;

import android.app.Application;
import android.content.Context;
import android.content.SharedPreferences;
import android.os.Bundle;
import com.facebook.FacebookSdk;
import com.facebook.appevents.AppEventsLogger;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Iterator;

// Meta (Facebook) SDK köprüsü: yükleme ve oyun olaylarını Meta'ya bildirir ki Meta reklamları yüklemeyi sayabilsin.
// Kurallar (fikirler/09-sandful-reklam-olcum.md):
// - SDK kendiliğinden açılmaz (AndroidManifest'te FacebookInitProvider kaldırıldı). Oyun, rıza gerekmeyen ülkede olduğunu
//   öğrenince "ayarla({acik:true})" der; o zaman açılır ve tercih saklanır. Sonraki açılışlarda MainActivity saklanan tercihe
//   bakıp SDK'yı etkinlik başlamadan açar (oturum olayları ancak böyle sayılır).
// - Rıza gereken ülkede (AB, Birleşik Krallık vb.) hiç açılmaz: Meta'ya hiçbir istek gitmez.
// - res/values/meta.xml'de uygulama kimliği boşsa hiçbir şey yapmaz.
@CapacitorPlugin(name = "Meta")
public class MetaPlugin extends Plugin {

    private static final String TERCIH = "sandful_meta";
    private static boolean acik = false;

    static boolean kimlikVar(Context c) {
        return c.getString(R.string.facebook_app_id).trim().length() > 0 && c.getString(R.string.facebook_client_token).trim().length() > 0;
    }

    private static SharedPreferences tercih(Context c) {
        return c.getSharedPreferences(TERCIH, Context.MODE_PRIVATE);
    }

    // Açılışta (MainActivity.onCreate, super'den önce): önceki oturumda izin verilmişse SDK'yı hemen aç.
    static void erkenBaslat(Application app) {
        try {
            if (kimlikVar(app) && tercih(app).getBoolean("acik", false)) baslat(app);
        } catch (Throwable e) {
            acik = false;
        }
    }

    @SuppressWarnings("deprecation")
    private static void baslat(Application app) {
        if (!FacebookSdk.isInitialized()) FacebookSdk.sdkInitialize(app);
        FacebookSdk.setAutoLogAppEventsEnabled(true);
        FacebookSdk.setAdvertiserIDCollectionEnabled(app.getResources().getBoolean(R.bool.meta_reklam_kimligi));
        AppEventsLogger.activateApp(app); // yüklemeyi bir kez bildirir, oturum takibini başlatır
        acik = true;
    }

    // ayarla({acik}): oyun rıza durumunu öğrenince çağırır. Dönen: {acik, kimlik}
    @PluginMethod
    public void ayarla(PluginCall call) {
        boolean istenen = Boolean.TRUE.equals(call.getBoolean("acik", false));
        Context c = getContext();
        JSObject r = new JSObject();
        boolean kimlik = kimlikVar(c);
        r.put("kimlik", kimlik);
        try {
            if (kimlik && istenen) {
                baslat(getActivity().getApplication());
                tercih(c).edit().putBoolean("acik", true).apply();
            } else {
                tercih(c).edit().putBoolean("acik", false).apply();
                if (acik && FacebookSdk.isInitialized()) {
                    FacebookSdk.setAutoLogAppEventsEnabled(false);
                    FacebookSdk.setAdvertiserIDCollectionEnabled(false);
                }
                acik = false;
            }
        } catch (Throwable e) {
            acik = false;
            r.put("hata", String.valueOf(e.getMessage()));
        }
        r.put("acik", acik);
        call.resolve(r);
    }

    // olay({ad, p}): Meta'nın standart olay adıyla (ör. fb_mobile_level_achieved) olay gönderir. Kapalıyken hiçbir şey yapmaz.
    @PluginMethod
    public void olay(PluginCall call) {
        String ad = call.getString("ad");
        if (!acik || ad == null || ad.isEmpty()) {
            call.resolve();
            return;
        }
        try {
            Bundle b = new Bundle();
            JSObject p = call.getObject("p", new JSObject());
            for (Iterator<String> it = p.keys(); it.hasNext();) {
                String k = it.next();
                Object v = p.opt(k);
                if (v instanceof Number) b.putDouble(k, ((Number) v).doubleValue());
                else if (v != null) b.putString(k, String.valueOf(v));
            }
            AppEventsLogger.newLogger(getContext()).logEvent(ad, b);
        } catch (Throwable e) {
            // ölçüm oyunu durdurmaz
        }
        call.resolve();
    }
}
