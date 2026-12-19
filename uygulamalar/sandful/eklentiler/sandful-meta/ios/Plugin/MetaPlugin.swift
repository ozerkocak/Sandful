import Foundation
import Capacitor
import FacebookCore

// Meta (Facebook) SDK köprüsü: yükleme ve oyun olaylarını Meta'ya bildirir ki Meta reklamları yüklemeyi sayabilsin.
// Kurallar (fikirler/09-sandful-reklam-olcum.md), Android'deki MetaPlugin.java ile aynı:
// - SDK kendiliğinden açılmaz. Oyun, rıza gerekmeyen ülkede olduğunu öğrenince "ayarla({acik:true})" der; o zaman açılır
//   ve tercih saklanır. Sonraki açılışlarda eklenti yüklenirken saklanan tercihe bakıp SDK'yı hemen açar.
// - Rıza gereken ülkede hiç açılmaz: Meta'ya hiçbir istek gitmez.
// - Info.plist'te FacebookAppID ya da FacebookClientToken boşsa hiçbir şey yapmaz.
// - Takip izni (ATT) istenmez; reklam kimliği (IDFA) toplanmaz.
@objc(MetaPlugin)
public class MetaPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "MetaPlugin"
    public let jsName = "Meta"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "ayarla", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "olay", returnType: CAPPluginReturnPromise)
    ]

    private static let tercih = "sandful_meta_acik"
    private var acik = false

    private func plist(_ anahtar: String) -> String {
        let deger = Bundle.main.object(forInfoDictionaryKey: anahtar) as? String ?? ""
        return deger.trimmingCharacters(in: .whitespacesAndNewlines)
    }

    private func kimlikVar() -> Bool {
        return !plist("FacebookAppID").isEmpty && !plist("FacebookClientToken").isEmpty
    }

    // Ana iş parçacığında çağrılır.
    private func baslat() {
        ApplicationDelegate.shared.initializeSDK()
        Settings.shared.isAutoLogAppEventsEnabled = true
        Settings.shared.isAdvertiserIDCollectionEnabled = false
        AppEvents.shared.activateApp() // yüklemeyi bir kez bildirir
        acik = true
    }

    override public func load() {
        // Önceki oturumda izin verilmişse SDK'yı hemen aç (oturum olayları ancak böyle sayılır).
        if kimlikVar() && UserDefaults.standard.bool(forKey: MetaPlugin.tercih) {
            DispatchQueue.main.async { self.baslat() }
        }
    }

    // ayarla({acik}): oyun rıza durumunu öğrenince çağırır. Dönen: {acik, kimlik}
    @objc func ayarla(_ call: CAPPluginCall) {
        let istenen = call.getBool("acik") ?? false
        let kimlik = kimlikVar()
        DispatchQueue.main.async {
            if kimlik && istenen {
                self.baslat()
                UserDefaults.standard.set(true, forKey: MetaPlugin.tercih)
            } else {
                UserDefaults.standard.set(false, forKey: MetaPlugin.tercih)
                if self.acik {
                    Settings.shared.isAutoLogAppEventsEnabled = false
                }
                self.acik = false
            }
            call.resolve(["acik": self.acik, "kimlik": kimlik])
        }
    }

    // olay({ad, p}): Meta'nın standart olay adıyla (ör. fb_mobile_level_achieved) olay gönderir. Kapalıyken hiçbir şey yapmaz.
    @objc func olay(_ call: CAPPluginCall) {
        let ad = call.getString("ad") ?? ""
        let p = call.getObject("p") ?? [:]
        DispatchQueue.main.async {
            if self.acik && !ad.isEmpty {
                var parametreler: [AppEvents.ParameterName: Any] = [:]
                for (anahtar, deger) in p {
                    parametreler[AppEvents.ParameterName(rawValue: anahtar)] = deger
                }
                AppEvents.shared.logEvent(AppEvents.Name(rawValue: ad), parameters: parametreler)
            }
            call.resolve()
        }
    }
}
