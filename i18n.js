/* Presentation-only localization. Router values and stored records are unchanged. */
(() => {
const rows = `
شبكتك تحت سيطرتك|Your network, under control|Ihr Netzwerk unter Kontrolle|Tora we di bin kontrola we de
تابع الأجهزة، نظّم أوقات الاتصال وراجع نشاط الشبكة من مكان واحد.|Monitor devices, manage access times and review network activity in one place.|Geräte überwachen, Zugriffszeiten verwalten und Netzwerkaktivität zentral prüfen.|Amûran bişopîne, demên girêdanê birêve bibe û çalakiya torê bibîne.
الاتصال بالراوتر|Connect to router|Mit Router verbinden|Bi routerê ve girê bide
أدخل بيانات حساب الراوتر على شبكتك المحلية.|Enter your router account details on your local network.|Geben Sie die Router-Zugangsdaten im lokalen Netzwerk ein.|Agahiyên hesabê routera xwe binivîse.
عنوان الراوتر|Router address|Router-Adresse|Navnîşana routerê
اسم المستخدم|Username|Benutzername|Navê bikarhêner
كلمة المرور|Password|Passwort|Şîfre
إظهار كلمة المرور|Show password|Passwort anzeigen|Şîfreyê nîşan bide
فتح لوحة التحكم|Open dashboard|Übersicht öffnen|Panele veke
استعراض التصميم ببيانات تجريبية|Preview with sample data|Vorschau mit Beispieldaten|Pêşdîtin bi daneyên nimûne
كلمة المرور تبقى في الذاكرة أثناء الجلسة فقط.|Password stays in memory during the session only.|Das Passwort bleibt nur während der Sitzung im Speicher.|Şîfre tenê di dema danişînê de di bîrê de dimîne.
الرئيسية|Home|Startseite|Destpêk
لوحة التحكم|Dashboard|Übersicht|Panela kontrolê
الأجهزة|Devices|Geräte|Amûr
حجب المواقع|Website blocking|Webseiten sperren|Malperan asteng bike
خريطة الشبكة|Network map|Netzwerkkarte|Nexşeya torê
المراقبة والتحليل|Monitoring & analysis|Überwachung und Analyse|Şopandin û analîz
الإحصائيات|Statistics|Statistiken|Îstatîstîk
سجل الأحداث|Event log|Ereignisprotokoll|Tomara bûyeran
إدارة الشبكات|Manage networks|Netzwerke verwalten|Birêvebirina toran
التحكم والإعدادات|Control & settings|Steuerung und Einstellungen|Kontrol û mîheng
الرقابة الأبوية|Parental controls|Kindersicherung|Kontrola dê û bav
شبكة الضيوف|Guest network|Gastnetz|Tora mêvanan
توقيت الواي فاي|Wi-Fi schedule|WLAN-Zeitplan|Bernameya Wi-Fi
تشخيص الشبكة|Network diagnostics|Netzwerkdiagnose|Teşxîsa torê
الإشعارات|Notifications|Benachrichtigungen|Agahdarî
إعدادات الراوتر|Router settings|Router-Einstellungen|Mîhengên routerê
أمان الجلسة|Session security|Sitzungssicherheit|Ewlehiya danişînê
النسخ الاحتياطي|Backup|Datensicherung|Paşvekopî
تخصيص المظهر|Appearance|Erscheinungsbild|Xuyabûn
التحديثات|Updates|Updates|Nûvekirin
اتصال محلي|Local connection|Lokale Verbindung|Girêdana herêmî
تحديث|Refresh|Aktualisieren|Nû bike
خروج|Sign out|Abmelden|Derkeve
الكل|All|Alle|Hemû
كل الأجهزة|All devices|Alle Geräte|Hemû amûr
متصل|Online|Online|Girêdayî
غير متصل|Offline|Offline|Negirêdayî
محجوب|Blocked|Gesperrt|Astengkirî
مسموح|Allowed|Erlaubt|Destûrdayî
غير معروف|Unknown|Unbekannt|Nenas
المثبّتة|Pinned|Angeheftet|Sabîtkirî
مجموعة الأطفال|Children's group|Kindergruppe|Koma zarokan
المحذوفة محلياً|Locally removed|Lokal entfernt|Herêmî rakirî
المثبّتة أولاً|Pinned first|Angeheftete zuerst|Sabîtkirî pêşî
الأعلى سحباً الآن|Highest current usage|Höchste aktuelle Nutzung|Bikaranîna herî zêde niha
الأعلى استهلاكاً خلال ٧ أيام|Highest usage over 7 days|Höchster Verbrauch in 7 Tagen|Bikaranîna herî zêde di 7 rojan de
بطاقات|Cards|Karten|Kart
جدول|Table|Tabelle|Tablo
اسم الجهاز أو IP أو MAC|Device name, IP or MAC|Gerätename, IP oder MAC|Navê amûrê, IP an MAC
ترتيب الأجهزة|Sort devices|Geräte sortieren|Amûran rêz bike
حذف كل غير المتصلين|Remove all offline devices|Alle Offline-Geräte entfernen|Amûrên negirêdayî rake
استعادة الكل|Restore all|Alle wiederherstellen|Hemû vegerîne
تغيير الاسم|Rename|Umbenennen|Nav biguherîne
إزالة التثبيت|Unpin|Nicht mehr anheften|Ji sabîtê derxe
تثبيت في الأعلى|Pin to top|Oben anheften|Li jor sabît bike
إضافة لمجموعة الأطفال|Add to children's group|Zur Kindergruppe hinzufügen|Li koma zarokan zêde bike
إزالة من الأطفال|Remove from children's group|Aus Kindergruppe entfernen|Ji koma zarokan rake
إعداد فلتر مواقع لهذا الجهاز|Set website filter for this device|Webfilter für dieses Gerät einrichten|Parzûna malperê ji bo vê amûrê saz bike
آخر نشاط مسجّل|Latest recorded activity|Letzte protokollierte Aktivität|Çalakiya dawî
تعيين ملف وصول من الراوتر|Assign router access profile|Router-Zugangsprofil zuweisen|Profîla gihîştinê tayîn bike
للحجب الفعلي، أضف المواقع إلى قائمة الراوتر ثم اربط الجهاز بملف الوصول المناسب. حفظ المسودة هنا لا يغيّر الراوتر.|For actual blocking, add sites to the router list and assign an access profile. Saving a draft here does not change the router.|Für eine wirksame Sperre Webseiten zur Routerliste hinzufügen und ein Zugangsprofil zuweisen. Ein Entwurf ändert den Router nicht.|Ji bo astengkirinê, malperan li lîsteya routerê zêde bike û profîla gihîştinê tayîn bike. Tomarkirina pêşnivîsê routerê naguherîne.
فتح إعدادات الفلاتر ↗|Open filter settings ↗|Filtereinstellungen öffnen ↗|Mîhengên parzûnê veke ↗
١ · الموقع والسياسة|Website & policy|Webseite und Regel|Malper û rêgez
اسم الموقع|Website domain|Domain|Navê malperê
الإجراء|Action|Aktion|Çalakî
حجب الموقع|Block website|Webseite sperren|Malperê asteng bike
السماح بالموقع|Allow website|Webseite erlauben|Malperê destûr bide
التصنيف|Category|Kategorie|Kategorî
محتوى عام|General content|Allgemeine Inhalte|Naveroka giştî
فيديو وترفيه|Video & entertainment|Video und Unterhaltung|Vîdyo û şahî
تواصل اجتماعي|Social media|Soziale Medien|Medya civakî
ألعاب إلكترونية|Gaming|Spiele|Lîstik
الفترة المقترحة|Suggested period|Vorgeschlagener Zeitraum|Dema pêşniyazkirî
طوال اليوم|All day|Ganztägig|Tevahiya rojê
أيام الدراسة (4م - 9م)|School days (16–21)|Schultage (16–21 Uhr)|Rojên dibistanê (16–21)
وقت النوم (10م - 6ص)|Bedtime (22–06)|Schlafenszeit (22–06 Uhr)|Dema razanê (22–06)
٢ · الأجهزة المشمولة|Target devices|Betroffene Geräte|Amûrên armanc
أجهزة محددة|Selected devices|Ausgewählte Geräte|Amûrên hilbijartî
مسح التحديد|Clear selection|Auswahl löschen|Hilbijartinê rake
حفظ المسودة|Save draft|Entwurf speichern|Pêşnivîsê tomar bike
إلغاء التعديل|Cancel edit|Bearbeitung abbrechen|Guhertinê betal bike
مسودات المواقع|Website drafts|Webseiten-Entwürfe|Pêşnivîsên malperan
ابحث باسم الجهاز أو عنوانه|Search by device name or address|Nach Gerätename oder Adresse suchen|Li nav an navnîşana amûrê bigere
البحث عن موقع|Search websites|Webseiten suchen|Li malperê bigere
الجلسة مقفلة|Session locked|Sitzung gesperrt|Danişîn girtî ye
أدخل الرمز أو أنهِ الجلسة وسجّل الدخول مجدداً.|Enter the code or end the session and sign in again.|Code eingeben oder Sitzung beenden und erneut anmelden.|Kodê binivîse an danişînê biqedîne û dîsa têkeve.
فتح|Unlock|Entsperren|Veke
إنهاء الجلسة|End session|Sitzung beenden|Danişînê biqedîne
إغلاق|Close|Schließen|Bigire
سرعة التحميل / الرفع|Download / upload speed|Download-/Upload-Geschwindigkeit|Leza daxistin / barkirin
ملخص الأجهزة|Device summary|Geräteübersicht|Kurtiya amûran
استهلاك الشبكة|Network usage|Netzwerkverbrauch|Bikaranîna torê
أمان الشبكة والفلترة|Network security & filtering|Netzwerksicherheit und Filter|Ewlehî û parzûna torê
استهلاك الإنترنت المباشر|Live internet usage|Live-Internetverbrauch|Bikaranîna înternetê zindî
خلال الجلسة|During session|Während der Sitzung|Di dema danişînê de
التحميل|Download|Download|Daxistin
الرفع|Upload|Upload|Barkirin
عرض التقارير الكاملة ←|View full reports →|Vollständige Berichte →|Raporan bibîne →
اختصارات سريعة وآخر الأحداث|Shortcuts & recent events|Schnellzugriffe und letzte Ereignisse|Kurte rê û bûyerên dawî
إدارة الأجهزة|Manage devices|Geräte verwalten|Amûran birêve bibe
حجب موقع|Block a website|Webseite sperren|Malperek asteng bike
تشخيص الاتصال|Connection diagnostics|Verbindungsdiagnose|Teşxîsa girêdanê
الأجهزة المتصلة|Connected devices|Verbundene Geräte|Amûrên girêdayî
عرض الكل ←|View all →|Alle anzeigen →|Hemû bibîne →
تخصيص الألوان والمظهر|Colors & appearance|Farben und Erscheinungsbild|Reng û xuyabûn
الهوية الافتراضية: كحلي وذهبي|Default: navy and gold|Standard: Marineblau und Gold|Standard: şîn û zêr
كحلي وذهبي (الافتراضي)|Navy & gold (default)|Marineblau und Gold (Standard)|Şîn û zêr (standard)
زمردي ليلي|Night emerald|Nacht-Smaragd|Zimrûda şevê
أزرق سماوي|Sky blue|Himmelblau|Şîna ezmên
أرجواني ملكي|Royal purple|Königsviolett|Morê qiralî
لون التمييز (الذهبي):|Accent color:|Akzentfarbe:|Rengê taybet:
لون البطاقات:|Card color:|Kartenfarbe:|Rengê kartan:
سجل الأحداث المستقل|Event history|Ereignisverlauf|Dîroka bûyeran
الحذف التلقائي: معطّل|Automatic cleanup: off|Automatische Bereinigung: aus|Paqijkirina xweber: girtî
حذف تلقائي أقدم من 7 أيام|Delete entries older than 7 days|Einträge älter als 7 Tage löschen|Tomarên ji 7 rojan kevintir jê bibe
حذف تلقائي أقدم من 30 يوماً|Delete entries older than 30 days|Einträge älter als 30 Tage löschen|Tomarên ji 30 rojan kevintir jê bibe
حذف تلقائي أقدم من 90 يوماً|Delete entries older than 90 days|Einträge älter als 90 Tage löschen|Tomarên ji 90 rojan kevintir jê bibe
تطبيق التنظيف|Run cleanup|Bereinigung ausführen|Paqij bike
مسح الكل|Clear all|Alles löschen|Hemû jê bibe
جميع الأحداث|All events|Alle Ereignisse|Hemû bûyer
اتصال|Connection|Verbindung|Girêdan
انقطاع|Disconnection|Trennung|Qutbûn
حجب إنترنت|Internet blocked|Internet gesperrt|Înternet astengkirî
إرجاع إنترنت|Internet restored|Internet freigegeben|Înternet vegerandî
حجب/تعديل موقع|Website blocked/edited|Webseite gesperrt/geändert|Malper astengkirî/guhertî
النظام|System|System|Pergal
الجهاز / المصدر|Device / source|Gerät / Quelle|Amûr / çavkanî
نوع الحدث|Event type|Ereignistyp|Cureya bûyerê
التفاصيل|Details|Details|Hûrgulî
التاريخ والوقت|Date and time|Datum und Uhrzeit|Dîrok û dem
إجراء|Action|Aktion|Çalakî
تقارير استهلاك الشبكة والأجهزة|Network and device usage reports|Netzwerk- und Geräteverbrauch|Raporên bikaranîna tor û amûran
يومي|Daily|Täglich|Rojane
أسبوعي|Weekly|Wöchentlich|Heftane
شهري|Monthly|Monatlich|Mehane
ترتيب الأجهزة حسب استهلاك الإنترنت|Devices ranked by internet usage|Geräte nach Internetverbrauch|Rêza amûran li gor bikaranîna înternetê
إضافة شبكة جديدة|Add network|Netzwerk hinzufügen|Tor zêde bike
اتصال محلي (LAN/Wi-Fi)|Local connection (LAN/Wi-Fi)|Lokale Verbindung (LAN/WLAN)|Girêdana herêmî (LAN/Wi-Fi)
عبر VPN متصل مسبقاً|Via existing VPN|Über bestehendes VPN|Bi VPN-a heyî
إضافة الشبكة|Add network|Netzwerk hinzufügen|Tor zêde bike
خريطة الشبكة التفاعلية (اضغط على أي جهاز للتحكم)|Interactive network map (select a device)|Interaktive Netzwerkkarte (Gerät auswählen)|Nexşeya torê (amûrek hilbijêre)
كابل LAN|LAN cable|LAN-Kabel|Kabloya LAN
لاسلكي Wi-Fi|Wireless Wi-Fi|Drahtloses WLAN|Wi-Fi bêkablo
الرقابة الأبوية وحماية العائلة|Parental controls & family|Kindersicherung und Familie|Kontrola dê û bav û malbat
إدارة ملفات الوصول والحدود الزمنية للأطفال|Manage access profiles and time limits for children|Zugangsprofile und Zeitlimits für Kinder verwalten|Profîl û sînorên demê ji bo zarokan
ملفات الوصول ووقت الأطفال|Access profiles and time limits|Zugangsprofile und Zeitlimits|Profîl û sînorên demê
اختر جهازاً من العائلة وملفاً من الراوتر. تعديل أوقات الملف يتم في الراوتر ويستمر تطبيقه بعد إغلاق البرنامج.|Select a family device and router profile. Time limits are managed by the router and remain active after closing the app.|Familiengerät und Routerprofil auswählen. Zeitlimits werden am Router verwaltet und bleiben nach Schließen der App aktiv.|Amûr û profîla routerê hilbijêre. Sînorên demê di routerê de dimînin.
مراجعة تعيين الجدول|Review schedule assignment|Zeitplanzuordnung prüfen|Tayînkirina bernameyê binirxîne
مركز الإشعارات|Notification center|Benachrichtigungszentrale|Navenda agahdariyan
تحديد الكل كمقروء|Mark all as read|Alle als gelesen markieren|Hemû wek xwendî nîşan bike
معاينة تجريبية|Demo preview|Demovorschau|Pêşdîtina nimûne
تعذّر التحديث|Refresh failed|Aktualisierung fehlgeschlagen|Nûvekirin bi ser neket
قراءة جزئية|Partial data|Teildaten|Daneyên beşî
تحديث تلقائي كل ٣٠ ثانية أثناء العرض|Refresh every 30 seconds while viewing|Aktualisierung alle 30 Sekunden bei Anzeige|Her 30 saniyeyan nû bike
اكتشاف عنوان الراوتر|Detect router address|Router-Adresse erkennen|Navnîşana routerê bibîne
شبكة محفوظة أو عنوان جديد|Saved network or new address|Gespeichertes Netzwerk oder neue Adresse|Tora tomarkirî an navnîşana nû
حذف|Delete|Löschen|Jê bibe
حفظ|Save|Speichern|Tomar bike
إلغاء|Cancel|Abbrechen|Betal bike
تعديل|Edit|Bearbeiten|Biguherîne
إيقاف الإنترنت|Block internet|Internet sperren|Înternetê asteng bike
إرجاع الإنترنت|Restore internet|Internet freigeben|Înternetê vegerîne
تحديث الحالة|Refresh status|Status aktualisieren|Rewşê nû bike
إصدار النظام|System version|Systemversion|Guhertoya pergalê
إعادة القياس|Measure again|Erneut messen|Dîsa bipîve
تشخيص القراءات|Data diagnostics|Messwertdiagnose|Teşxîsa daneyan
متاحة|Available|Verfügbar|Heyî
غير متاحة|Unavailable|Nicht verfügbar|Tune
جارٍ التحديث…|Refreshing…|Wird aktualisiert…|Tê nûkirin…
جارٍ قراءة الأجهزة…|Reading devices…|Geräte werden gelesen…|Amûr tên xwendin…
تجاهل تعديلات المسودة؟|Discard draft edits?|Entwurfsänderungen verwerfen?|Guhertinên pêşnivîsê betal bike?
التحقق من التحديثات|Check for updates|Auf Updates prüfen|Nûvekirinan kontrol bike
الإصدار الحالي|Current version|Aktuelle Version|Guhertoya heyî
جارٍ التحقق…|Checking…|Wird geprüft…|Tê kontrolkirin…
لا يوجد إصدار مستقر أحدث.|No newer stable release.|Keine neuere stabile Version.|Guhertoyeke stabîl a nû tune.
يتوفر إصدار جديد|A new release is available|Neue Version verfügbar|Guhertoyeke nû heye
فتح صفحة الإصدار الرسمية|Open official release|Offizielle Version öffnen|Rûpela fermî veke
تعذّر التحقق من التحديثات.|Unable to check for updates.|Updates konnten nicht geprüft werden.|Kontrola nûvekirinan bi ser neket.
التثبيت يحتاج موافقتك. لا يتم تنزيل أو تشغيل ملفات تلقائياً.|Installation requires your approval. No files are automatically downloaded or run.|Installation erfordert Ihre Zustimmung. Dateien werden nicht automatisch geladen oder ausgeführt.|Sazkirin destûra we dixwaze. Pel bixwe nayên daxistin an xebitandin.
التحقق متاح في البرنامج الحقيقي فقط.|Update check is only available in the real app.|Updateprüfung nur in der echten App verfügbar.|Kontrol tenê di bernameya rastîn de ye.
`.trim().split('\n').map(x=>x.split('|'));
const catalog=new Map(rows.map(([ar,...v])=>[ar,v]));
const original=new WeakMap(), attributes=new WeakMap();
let lang='ar';try{lang=localStorage.getItem('miroLanguage')||'ar'}catch{}
const langs=['ar','en','de','ku'];if(!langs.includes(lang))lang='ar';
function tr(value){
 const s=String(value??'');if(lang==='ar')return s;
 const trim=s.trim(), prefix=trim.match(/^[^\p{L}\p{N}]+\s*/u)?.[0]||'';
 const entry=catalog.get(trim)||catalog.get(trim.slice(prefix.length));
 if(!entry)return s;
 return s.replace(trim,(catalog.has(trim)?'':prefix)+entry[langs.indexOf(lang)-1]);
}
window.miroT=tr;window.miroLocale=()=>({ar:'ar-EG',en:'en-GB',de:'de-DE',ku:'ku-TR'})[lang];
const skip='script,style,textarea,bdi,[data-no-i18n],svg';
function translate(root){
 if(root.nodeType===3){const p=root.parentElement;if(!p||p.closest(skip))return;
  const prev=original.get(root), source=prev&&root.data===prev.last?prev.source:root.data;
  if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.value=p.value;
  const next=tr(source);original.set(root,{source,last:next});if(root.data!==next)root.data=next;return;
 }
 if(root.nodeType!==1||root.closest(skip))return;
 const prev=attributes.get(root)||{};
 for(const a of ['title','placeholder','aria-label']){
  if(!root.hasAttribute(a))continue;
  const v=root.getAttribute(a),s=prev[a]&&v===prev[a].last?prev[a].source:v,n=tr(s);
  prev[a]={source:s,last:n};if(n!==v)root.setAttribute(a,n);
 }
 attributes.set(root,prev);
 for(const child of root.childNodes)translate(child);
}
function setLanguage(v){if(!langs.includes(v))return;lang=v;try{localStorage.setItem('miroLanguage',v)}catch{}
 document.documentElement.lang=v;document.documentElement.dir=v==='ar'?'rtl':'ltr';
 for(const el of document.querySelectorAll('.language-choice'))el.value=v;
 translate(document.body);
}
function start(){setLanguage(lang);document.addEventListener('change',e=>{if(e.target.matches('.language-choice'))setLanguage(e.target.value)});
 new MutationObserver(records=>{for(const r of records){if(r.type==='characterData'||r.type==='attributes')translate(r.target);else for(const n of r.addedNodes)translate(n)}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','placeholder','aria-label']});
}
for(const type of ['alert','confirm','prompt']){const fn=window[type].bind(window);window[type]=(message,...args)=>fn(tr(message),...args)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
