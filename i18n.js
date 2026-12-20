/* Presentation-only localization. Router values and stored records are unchanged. */
(() => {
const rows = `
قواعد فردية|Individual rules|Einzelregeln|Rêzikên takekesî
تعديل المجموعات|Edit groups|Gruppen bearbeiten|Koman biguherîne
إضافة لمجموعة|Add to group|Zu Gruppe hinzufügen|Li komê zêde bike
لا توجد مجموعات|No groups|Keine Gruppen|Kom tune ne
تشمل المجموعة كل الأجهزة الحالية والجديدة.|The group includes current and new devices.|Die Gruppe umfasst aktuelle und neue Geräte.|Kom hemû amûrên heyî û nû dihewîne.
استيراد ملف|Import file|Datei importieren|Pelê bîne
تعذّر قراءة الملف|Could not read the file|Datei konnte nicht gelesen werden|Pel nehat xwendin
لم يتأكد اتصال الكابل|Wired connection unconfirmed|Kabelverbindung nicht bestätigt|Girêdana bi kabloyê nehat piştrastkirin
إذا أوقف الكمبيوتر الواي فاي، رح يفقد الاتصال بالراوتر وما بيقدر يشغّله من جديد. للجدولة بدون كابل، افتح صفحة الراوتر واختر WLAN ← Zeitschaltung.|Turning off Wi-Fi could disconnect this computer and prevent it from restoring Wi-Fi. For scheduling without a cable, open the router and choose WLAN → Zeitschaltung.|Beim Abschalten des WLAN könnte dieser Computer die Verbindung verlieren und das WLAN nicht wieder einschalten. Ohne Kabel direkt im Router WLAN → Zeitschaltung wählen.|Heke Wi-Fi were vemirandin, dibe ku girêdan qut bibe û komputer nikaribe Wi-Fi dîsa veke. Bê kablo di routerê de WLAN → Zeitschaltung hilbijêre.
فتح صفحة الراوتر|Open router page|Router öffnen|Rûpela routerê veke
إعادة فحص الكابل|Check cable again|Kabel erneut prüfen|Kabloyê dîsa kontrol bike
اختر رمزاً مؤقتاً من ٦ إلى ١٢ رقماً. ينتهي الرمز عند الخروج.|Choose a temporary 6–12 digit PIN. It expires on sign-out.|Temporäre PIN mit 6–12 Ziffern wählen. Sie verfällt beim Abmelden.|PINeke demkî ya 6–12 hejmaran hilbijêre. Dema derketinê bi dawî dibe.
قفل الشاشة لا يشفّر البيانات المحلية.|Screen lock does not encrypt local data.|Die Bildschirmsperre verschlüsselt lokale Daten nicht.|Qefla ekranê daneyên herêmî şîfre nake.
ستحتاج إلى تسجيل الدخول مجدداً.|You will need to sign in again.|Sie müssen sich erneut anmelden.|Divê dîsa têkevî.
مجموعات الحجب|Blocking groups|Sperrgruppen|Komên astengkirinê
مجموعة جديدة|New group|Neue Gruppe|Koma nû
إدارة المجموعة|Manage group|Gruppe verwalten|Komê bi rêve bibe
إضافة أجهزة للمجموعة|Add devices to group|Geräte zur Gruppe hinzufügen|Amûran li komê zêde bike
إضافة مواقع أو استيراد ملف|Add websites or import file|Webseiten hinzufügen oder Datei importieren|Malperan zêde bike an pelê bîne
وقت الحجب|Blocking time|Sperrzeit|Dema astengkirinê
حفظ المجموعة|Save group|Gruppe speichern|Komê tomar bike
تطبيق الحجب|Apply blocking|Sperre anwenden|Astengkirinê bicîh bîne
غير مكتملة|Incomplete|Unvollständig|Ne temam
بانتظار التطبيق|Pending application|Anwendung ausstehend|Li benda bicîh anînê
تعذر حفظ البيانات. أعد المحاولة.|Could not save data. Try again.|Daten konnten nicht gespeichert werden. Erneut versuchen.|Daneyên tomar nebûn. Dîsa biceribîne.
حفظ المجموعة محلياً لا يغيّر الراوتر.|Saving a group locally does not change the router.|Lokales Speichern einer Gruppe ändert den Router nicht.|Tomarkirina komê herêmî routerê naguherîne.
تحديد النص|Select text|Text auswählen|Nivîsê hilbijêre
اختر مجموعة، أضف المواقع والأجهزة، ثم تابع إعداد الحجب في الراوتر.|Choose a group, add websites and devices, then configure blocking on the router.|Gruppe auswählen, Webseiten und Geräte hinzufügen, dann Sperre am Router einrichten.|Komê hilbijêre, malper û amûran zêde bike, paşê astengkirinê li routerê saz bike.
الراوتر يستخدم قائمة حجب مشتركة بين ملفات الوصول. لا يمكن للبرنامج تأكيد حجب مواقع مختلفة لكل مجموعة أو تطبيق توقيتها تلقائياً.|The router shares one blocklist across access profiles. The app cannot verify different site lists per group or apply their schedules automatically.|Der Router nutzt eine gemeinsame Sperrliste für Zugangsprofile. Die App kann unterschiedliche Listen je Gruppe nicht bestätigen oder deren Zeitplan automatisch anwenden.|Router lîsteyeke hevpar bi kar tîne. Bername nikare lîsteyên cuda an demên wan bixwe piştrast bike.
فعّل حجب المواقع في ملف الوصول واضبط الوقت فيه أولاً. تعيين الملف يستبدل القيود السابقة للجهاز.|Enable website blocking and set the time in the access profile first. Assigning the profile replaces the device's previous restrictions.|Webseitensperre und Zeit im Zugangsprofil zuerst einstellen. Die Zuweisung ersetzt bisherige Gerätebeschränkungen.|Pêşî astengkirin û demê li profîla gihîştinê saz bike. Profîl sînorên berê diguherîne.
تحقق من الحجب على الجهاز نفسه بعد التطبيق.|Verify blocking on the device after applying.|Sperre nach der Anwendung am Gerät prüfen.|Piştî bicîh anînê li ser amûrê kontrol bike.
فعّل قائمة الحجب والوقت في ملف الوصول أولاً. هذا الإجراء لا يؤكد حجب المواقع.|Enable the blocklist and time in the access profile first. This action does not confirm website blocking.|Sperrliste und Zeit zuerst im Zugangsprofil aktivieren. Diese Aktion bestätigt keine Webseitensperre.|Pêşî lîste û demê li profîlê çalak bike. Ev kar astengkirinê piştrast nake.
قائمة FRITZ!Box تقبل 500 موقع فقط. قلّل حجم المجموعة قبل التطبيق.|FRITZ!Box supports only 500 sites per list. Reduce the group size before applying.|FRITZ!Box erlaubt nur 500 Webseiten pro Liste. Gruppe vor der Anwendung verkleinern.|FRITZ!Box tenê 500 malper di lîsteyê de qebûl dike. Komê biçûk bike.
أدخل من 1 إلى 500 اسم موقع صحيح|Enter 1 to 500 valid domains|1 bis 500 gültige Domains eingeben|1 heta 500 navên malperan binivîse
اختر حتى 500 موقع في القاعدة الواحدة|Choose up to 500 sites per rule|Bis zu 500 Websites pro Regel auswählen|Heta 500 malper ji bo her rêzikê hilbijêre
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
الإعدادات|Settings|Einstellungen|Mîheng
اللغة|Language|Sprache|Ziman
العودة إلى الإعدادات|Back to settings|Zurück zu Einstellungen|Vegere mîhengan
تحديث الأجهزة|Refresh devices|Geräte aktualisieren|Amûran nû bike
عنوان الراوتر الداخلي|Internal router address|Interne Router-Adresse|Navnîşana hundirîn
اسم الشبكة|Network name|Netzwerkname|Navê torê
موديل الراوتر|Router model|Router-Modell|Modela routerê
طريقة الاتصال|Connection method|Verbindungsart|Awayê girêdanê
رابط الراوتر الخارجي (اختياري)|External router link (optional)|Externer Router-Link (optional)|Girêdana derveyî (bijarte)
فتح صفحة الراوتر الخارجية ↗|Open external router page ↗|Externe Router-Seite öffnen ↗|Rûpela derveyî veke ↗
تعديل الرابط الخارجي|Edit external link|Externen Link bearbeiten|Girêdana derveyî biguherîne
شبكة الضيوف غير مؤكدة|Guest network not confirmed|Gastnetz nicht bestätigt|Tora mêvanan nehat piştrastkirin
نوع غير مؤكد|Unconfirmed type|Unbestätigter Typ|Cure nepiştrastkirî
القراءات المتاحة للتشخيص|Available diagnostic readings|Verfügbare Diagnosedaten|Daneyên teşxîsê
اتصال بعنوان IP|Connect by IP|Per IP verbinden|Bi IP ve girê bide
دخول عبر رابط HTTPS|Open HTTPS link|HTTPS-Link öffnen|Girêdana HTTPS veke
رابط الراوتر الخارجي|External router link|Externer Router-Link|Girêdana derveyî
حالة الاتصال|Connection status|Verbindungsstatus|Rewşa girêdanê
القراءة متاحة|Reading available|Messung verfügbar|Daneyên heyî
الأجهزة المتصلة|Connected devices|Verbundene Geräte|Amûrên girêdayî
اختبار سرعة الإنترنت|Internet speed test|Internet-Geschwindigkeitstest|Testa leza înternetê
بدء اختبار السرعة ↗|Start speed test ↗|Geschwindigkeitstest starten ↗|Testa lezê dest pê bike ↗
تفاصيل التشخيص|Diagnostic details|Diagnosedetails|Hûrguliyên teşxîsê
مراجعة التنبيهات والأحداث الجديدة|Review alerts and recent events|Hinweise und neue Ereignisse|Agahdarî û bûyerên nû
تفاصيل الاتصال وشبكات Wi-Fi|Connection and Wi-Fi details|Verbindung und WLAN-Details|Hûrguliyên girêdan û Wi-Fi
إدارة قفل الجلسة|Manage session lock|Sitzungssperre verwalten|Qufla danişînê
حفظ واستعادة إعدادات اللوحة|Save and restore dashboard settings|Dashboard-Einstellungen sichern und wiederherstellen|Mîhengan tomar û vegerîne
الألوان ومظهر الواجهة|Colors and interface appearance|Farben und Oberfläche|Reng û xuyabûna rûkarê
التحقق من إصدار البرنامج|Check program version|Programmversion prüfen|Guhertoya bernameyê kontrol bike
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

القواعد المحلية|Local rules|Lokale Regeln|Qaîdeyên herêmî
التصنيفات|Categories|Kategorien|Kategorî
استثناءات|Exceptions|Ausnahmen|Îstîsna
تطبيق الحجب مؤكد|Verified blocking|Bestätigte Sperren|Astengkirina piştrastkirî
غير متاح للتحقق|Verification unavailable|Überprüfung nicht verfügbar|Piştrastkirin neberdest e
المواقع والقواعد|Websites & rules|Webseiten und Regeln|Malper û qaîde
الأجهزة والمجموعات|Devices & groups|Geräte und Gruppen|Amûr û kom
الجدولة|Scheduling|Zeitplanung|Bernamekirin
الاستثناءات|Exceptions|Ausnahmen|Îstîsna
سجل الحجب|Blocking log|Sperrprotokoll|Tomara astengkirinê
مصادر القوائم|List sources|Listenquellen|Çavkaniyên lîsteyan
الأولوية|Priority|Priorität|Pêşînî
أولوية|Priority|Priorität|Pêşînî
عادية|Normal|Normal|Asayî
مرتفعة|High|Hoch|Bilind
عاجلة|Urgent|Dringend|Lezgîn
فترة مخصصة|Custom period|Benutzerdefinierter Zeitraum|Heyama taybet
موقع بكل سطر|One website per line|Eine Webseite pro Zeile|Her rêzek malperek
هاتف|Phone|Smartphone|Telefon
كمبيوتر|Computer|Computer|Komputer
حاسوب|Computer|Computer|Komputer
حاسوب محمول|Laptop|Laptop|Laptop
محمول|Laptop|Laptop|Laptop
جهاز لوحي|Tablet|Tablet|Tablet
لوحي|Tablet|Tablet|Tablet
تلفزيون|TV|Fernseher|Televîzyon
راوتر أو مقوّي|Router or extender|Router oder Repeater|Router an dubareker
راوتر|Router|Router|Router
غير محدد|Unidentified|Nicht bestimmt|Nenas
منصة ألعاب|Game console|Spielkonsole|Konsola lîstikan
طابعة|Printer|Drucker|Çapker
كاميرا|Camera|Kamera|Kamera
ساعة|Watch|Uhr|Saet
جوال|Mobile phone|Mobiltelefon|Telefona destî
شاشة|Display|Bildschirm|Ekran
محتوى للبالغين|Adult content|Inhalte für Erwachsene|Naveroka mezinan
مقامرة|Gambling|Glücksspiel|Qumar
مكتبة التصنيفات|Category library|Kategorienbibliothek|Pirtûkxaneya kategoriyan
تصنيف جديد|New category|Neue Kategorie|Kategoriya nû
اسم التصنيف|Category name|Kategoriename|Navê kategoriyê
إدارة المواقع|Manage websites|Webseiten verwalten|Malperan birêve bibe
إعداد قاعدة|Create rule|Regel erstellen|Qaîde saz bike
إضافة قاعدة|Add rule|Regel hinzufügen|Qaîde zêde bike
موقع|Website|Webseite|Malper
مواقع|Websites|Webseiten|Malper
موقع · يمكن تعديل القائمة المجمعة محلياً|websites · Edit the combined list locally|Webseiten · Kombinierte Liste lokal bearbeiten|Malper · Lîsteya yekbûyî herêmî biguherîne
حفظ القائمة|Save list|Liste speichern|Lîsteyê tomar bike
حفظ المصدر|Save source|Quelle speichern|Çavkaniyê tomar bike
تصدير|Export|Exportieren|Derxîne
إعداد المصدر|Configure source|Quelle konfigurieren|Çavkaniyê saz bike
تحديث الآن|Update now|Jetzt aktualisieren|Niha nû bike
التحديث|Update|Aktualisierung|Nûvekirin
لا يوجد مصدر خارجي|No external source|Keine externe Quelle|Çavkaniya derveyî tune
لم يتم التحديث|Not updated yet|Noch nicht aktualisiert|Hê nehat nûkirin
بانتظار تحديث|Awaiting update|Aktualisierung ausstehend|Li benda nûvekirinê
تم تحديث المكتبة|Library updated|Bibliothek aktualisiert|Pirtûkxane hat nûkirin
اضبط المصدر أولاً|Configure a source first|Zuerst eine Quelle konfigurieren|Pêşî çavkaniyê saz bike
أضف مواقع إلى التصنيف أولاً|Add websites to the category first|Zuerst Webseiten zur Kategorie hinzufügen|Pêşî malperan li kategoriyê zêde bike
أدخل اسم تصنيف جديد وغير مكرر|Enter a new, unique category name|Einen neuen, eindeutigen Kategorienamen eingeben|Navekî nû û yekta binivîse
حد التصنيفات 30|Maximum 30 categories|Maximal 30 Kategorien|Herî zêde 30 kategorî
حد التصنيف 10000 موقع|Maximum 10,000 websites per category|Maximal 10.000 Webseiten pro Kategorie|Her kategorî herî zêde 10.000 malper
حد المكتبة 20000 موقع|Library limit: 20,000 websites|Bibliothekslimit: 20.000 Webseiten|Sînorê pirtûkxaneyê: 20.000 malper
القائمة فارغة أو تتجاوز 10000 موقع|List is empty or exceeds 10,000 websites|Liste leer oder über 10.000 Webseiten|Lîste vala ye an ji 10.000 malperan zêdetir e
اختر حتى 100 موقع في القاعدة الواحدة لتجنب تجاوز سعة التخزين|Select up to 100 websites per rule to stay within storage limits|Bis zu 100 Webseiten pro Regel auswählen|Her qaîde herî zêde 100 malper hilbijêre
أدخل من 1 إلى 100 اسم موقع صحيح|Enter 1–100 valid website domains|1–100 gültige Webseitendomains eingeben|1–100 navnîşanên malperê yên derbasdar binivîse
أدخل اسم موقع صحيح|Enter a valid website domain|Eine gültige Webseitendomain eingeben|Navnîşana malpereke derbasdar binivîse
اختر جهازاً واحداً على الأقل|Select at least one device|Mindestens ein Gerät auswählen|Herî kêm amûrek hilbijêre
حدد الأيام والوقت بشكل صحيح|Select valid days and times|Gültige Tage und Zeiten auswählen|Roj û demên derbasdar hilbijêre
تعديل قاعدة واحدة يقبل موقعاً واحداً|Only one website can be edited per rule|Pro Regel kann nur eine Webseite bearbeitet werden|Di her qaîdeyê de tenê malperek biguherîne
توجد قاعدة مطابقة، عدّلها أولاً|A matching rule already exists. Edit it first.|Eine passende Regel existiert bereits. Zuerst bearbeiten.|Qaîdeyeke wekhev heye. Pêşî biguherîne.
لا توجد قواعد مطابقة|No matching rules|Keine passenden Regeln|Qaîdeyên guncaw tune
مسودة حجب|Blocking draft|Sperrentwurf|Pêşnivîsa astengkirinê
مسودة سماح|Allow draft|Freigabeentwurf|Pêşnivîsa destûrê
مسودة|Draft|Entwurf|Pêşnivîs
مسودات|Drafts|Entwürfe|Pêşnivîs
حفظ التعديلات|Save changes|Änderungen speichern|Guhertinan tomar bike
حفظ مسودة موقع|Website draft saved|Webseitenentwurf gespeichert|Pêşnivîsa malperê hat tomarkirin
حذف المسودة؟|Delete draft?|Entwurf löschen?|Pêşnivîsê jê bibî?
يوجد تعارض في الحجب والسماح لنفس الموقع والأجهزة. الأولوية محلية ولا يتأكد تطبيقها في الراوتر. حفظ المسودة؟|Blocking and allow rules conflict for this website and devices. Priority is local and router enforcement is unverified. Save draft?|Sperr- und Freigaberegeln für Webseite und Geräte widersprechen sich. Priorität gilt lokal; Umsetzung am Router ist unbestätigt. Entwurf speichern?|Qaîdeyên astengkirin û destûrê li hev nakin. Pêşînî herêmî ye û router nehat piştrastkirin. Pêşnivîs tomar bikî?
توجد مسودة لنفس الموقع والتوقيت تشمل جهازاً من اختيارك. عدّل المسودة الحالية.|A draft for this website, time and device already exists. Edit the existing draft.|Ein Entwurf für Webseite, Zeitraum und Gerät existiert bereits. Vorhandenen Entwurf bearbeiten.|Pêşnivîsa vê malper, dem û amûrê heye. Pêşnivîsê biguherîne.
ربط بملف الراوتر|Assign router profile|Routerprofil zuweisen|Profîla routerê tayîn bike
ربط جهاز بملف وصول|Assign device access profile|Geräte-Zugangsprofil zuweisen|Profîla gihîştina amûrê tayîn bike
راجع قيود ملف الوصول|Review access profile restrictions|Einschränkungen des Zugangsprofils prüfen|Sînorên profîlê kontrol bike
اختر ملفاً|Select a profile|Profil auswählen|Profîlek hilbijêre
مراجعة التغيير|Review change|Änderung prüfen|Guhertinê kontrol bike
حجب الموقع نفسه غير متحقق|Website blocking itself is unverified|Webseitensperre selbst nicht verifiziert|Astengkirina malperê nehat piştrastkirin
تعذّرت قراءة ملفات الوصول|Unable to read access profiles|Zugangsprofile konnten nicht gelesen werden|Profîlên gihîştinê nehatin xwendin
لا يوجد ملف وصول متاح|No available access profile|Kein Zugangsprofil verfügbar|Profîla gihîştinê tune
لا يوجد جهاز محدد متصل حالياً|No selected device is currently online|Kein ausgewähltes Gerät ist online|Amûra hilbijartî girêdayî nîne
استثناءات المواقع المحلية|Local website exceptions|Lokale Webseiten-Ausnahmen|Îstîsnayên malperên herêmî
جداول القواعد المحلية|Local rule schedules|Lokale Regelzeitpläne|Bernameyên qaîdeyên herêmî
الأجهزة والقواعد المرتبطة|Devices and associated rules|Geräte und zugehörige Regeln|Amûr û qaîdeyên girêdayî
قاعدة محلية|local rules|lokale Regeln|qaîdeyên herêmî
أحداث الفلترة المسجلة|Recorded filtering events|Aufgezeichnete Filterereignisse|Bûyerên parzûnê yên tomarkirî
السجل الكامل|Full event log|Vollständiges Protokoll|Tomara tevahî
إثنين|Mon|Mo|Duş
ثلاثاء|Tue|Di|Sêş
أربعاء|Wed|Mi|Çarş
خميس|Thu|Do|Pêncş
جمعة|Fri|Fr|În
سبت|Sat|Sa|Şemî
أحد|Sun|So|Yekş
الإثنين|Monday|Montag|Duşem
الثلاثاء|Tuesday|Dienstag|Sêşem
الأربعاء|Wednesday|Mittwoch|Çarşem
الخميس|Thursday|Donnerstag|Pêncşem
الجمعة|Friday|Freitag|În
السبت|Saturday|Samstag|Şemî
الأحد|Sunday|Sonntag|Yekşem
من|From|Von|Ji
إلى|To|Bis|Heta
example.com · موقع بكل سطر|example.com · One site per line|example.com · Eine Webseite pro Zeile|example.com · Her rêzek malperek
ملفات TXT من GitHub Raw أو استيراد محلي. التحديث يغيّر المكتبة فقط، ولا يغيّر الراوتر أو القواعد المحفوظة تلقائياً.|TXT files from GitHub Raw or local import. Updates affect the library only, not the router or saved rules.|TXT-Dateien von GitHub Raw oder lokaler Import. Updates ändern nur die Bibliothek, nicht Router oder gespeicherte Regeln.|Pelên TXT ji GitHub Raw an ji herêmê. Nûvekirin tenê pirtûkxaneyê diguherîne.
أدخل رابط TXT من GitHub Raw عبر HTTPS|Enter a GitHub Raw TXT link over HTTPS|GitHub-Raw-TXT-Link über HTTPS eingeben|Girêdana TXT ya GitHub Raw bi HTTPS binivîse
اختر قائمة نصية مجانية مرخّصة. مصدر جاهز للتواصل الاجتماعي:|Choose a free licensed text list. Social-network source:|Kostenlose lizenzierte Textliste auswählen. Quelle für soziale Netzwerke:|Lîsteya nivîsê ya belaş û lîsanskirî hilbijêre. Çavkaniya torên civakî:
راجع الترخيص والمحتوى قبل الاستخدام.|Review the license and contents before use.|Lizenz und Inhalt vor Nutzung prüfen.|Berî bikaranînê lîsans û naverokê kontrol bike.
اختيار HaGeZi Social (GPL-3.0)|Select HaGeZi Social (GPL-3.0)|HaGeZi Social auswählen (GPL-3.0)|HaGeZi Social hilbijêre (GPL-3.0)
نظرة عامة على الشبكة|Network overview|Netzwerkübersicht|Nêrîna giştî ya torê
تخصيص اللوحة|Customize dashboard|Übersicht anpassen|Panelê biguherîne
تخصيص لوحة التحكم|Customize dashboard|Übersicht anpassen|Panelê biguherîne
ملخص الشبكة|Network summary|Netzwerkzusammenfassung|Kurteya torê
حركة الإنترنت|Internet traffic|Internetverkehr|Trafîka înternetê
مركز التحكم|Control center|Kontrollzentrum|Navenda kontrolê
أعلى استهلاك حالي|Top current usage|Höchster aktueller Verbrauch|Bikaranîna herî zêde ya niha
آخر الأحداث وحالة الشبكة|Recent events & network status|Letzte Ereignisse und Netzwerkstatus|Bûyerên dawî û rewşa torê
آخر الأحداث|Recent events|Letzte Ereignisse|Bûyerên dawî
استعادة الترتيب الأصلي|Restore default layout|Standardlayout wiederherstellen|Rêza destpêkê vegerîne
إظهار|Show|Anzeigen|Nîşan bide
إخفاء|Hide|Ausblenden|Veşêre
متصلة|Online|Verbunden|Girêdayî
غير متصلة|Offline|Nicht verbunden|Ne girêdayî
محجوبة|Blocked|Gesperrt|Astengkirî
الأجهزة التي تتوفر لها عينات فقط|Only devices with available samples|Nur Geräte mit verfügbaren Messwerten|Tenê amûrên bi daneyên pîvanê
كل القياسات|All measurements|Alle Messungen|Hemû pîvan
لا توجد قياسات فردية حالياً|No per-device measurements currently available|Derzeit keine Einzelmessungen verfügbar|Niha pîvanên amûran tune
ستظهر هنا عند توفرها من الراوتر.|Measurements appear here when the router provides them.|Messwerte erscheinen hier, sobald der Router sie liefert.|Gava router pîvanan bide, li vir xuya dibin.
لا توجد أحداث مسجلة|No recorded events|Keine aufgezeichneten Ereignisse|Bûyerên tomarkirî tune
فتح السجل|Open log|Protokoll öffnen|Tomarê veke
تحتاج قراءة حالة الراوتر|Router status needs to be read|Routerstatus muss abgerufen werden|Rewşa routerê divê bê xwendin
قراءة الحالة|Read status|Status abrufen|Rewşê bixwîne
آخر اختبار للسرعة|Last speed test|Letzter Geschwindigkeitstest|Testa leza dawî
لم يتم حفظ اختبار بعد|No test saved yet|Noch kein Test gespeichert|Hê test nehat tomarkirin
لم يحدد الراوتر شبكة الضيوف|Router did not identify a guest network|Router hat kein Gastnetz erkannt|Router tora mêvanan nas nekir
تعذر قراءة الحالة|Unable to read status|Status konnte nicht gelesen werden|Rewş nehat xwendin
مفعلة|Enabled|Aktiv|Çalak
متوقفة|Disabled|Deaktiviert|Neçalak
الحالة غير معروفة|Unknown status|Unbekannter Status|Rewşa nenas
مجموع العينات المعروضة|Total displayed samples|Summe der angezeigten Messwerte|Koma pîvanên nîşankirî
ملفات الوصول من قسم الرقابة الأبوية|Access profiles in parental controls|Zugangsprofile in der Kindersicherung|Profîlên gihîştinê di kontrola dê û bav de
بانتظار قراءتين من الراوتر|Waiting for two router readings|Warten auf zwei Routermessungen|Li benda du pîvanên routerê
عدادات الشبكة غير متاحة حالياً|Network counters currently unavailable|Netzwerkzähler derzeit nicht verfügbar|Jimêrên torê niha neberdest in
تظهر السرعة بعد التحديث التالي|Speed appears after the next refresh|Geschwindigkeit erscheint nach der nächsten Aktualisierung|Lez piştî nûvekirina din xuya dibe
تقدير للأجهزة المقاسة فقط|Estimate for measured devices only|Schätzung nur für gemessene Geräte|Texmîn tenê ji bo amûrên pîvandî
تقدير من|Estimate from|Schätzung aus|Texmîn ji
أجهزة فقط|devices only|nur Geräte|tenê amûr
جزئي|Partial|Teilweise|Beşî
عرض التقارير الكاملة|View full reports|Vollständige Berichte anzeigen|Raporên tevahî bibîne
عرض الكل|View all|Alle anzeigen|Hemû bibîne
ملخص الأجهزة|Device summary|Geräteübersicht|Kurteya amûran
الأحداث المطابقة|Matching events|Passende Ereignisse|Bûyerên guncaw
تنفيذ وأخطاء|Actions & errors|Aktionen und Fehler|Çalakî û xeletî
أخطاء|Errors|Fehler|Xeletî
خطأ|Error|Fehler|Xeletî
الأمس|Yesterday|Gestern|Duh
اليوم|Today|Heute|Îro
كل الفترات|All periods|Alle Zeiträume|Hemû heyam
7 أيام|7 days|7 Tage|7 roj
30 يوماً|30 days|30 Tage|30 roj
من التاريخ|Start date|Von Datum|Ji dîrokê
إلى التاريخ|End date|Bis Datum|Heta dîrokê
تصدير النتائج CSV|Export results as CSV|Ergebnisse als CSV exportieren|Encaman wek CSV derxîne
حذف المحدد|Delete selected|Auswahl löschen|Hilbijartiyan jê bibe
تحديد الحدث|Select event|Ereignis auswählen|Bûyerê hilbijêre
تحديد نتائج الصفحة|Select page results|Seitenergebnisse auswählen|Encamên rûpelê hilbijêre
تاريخ النهاية أسبق من البداية|End date is before start date|Enddatum liegt vor dem Startdatum|Dîroka dawî berî destpêkê ye
لا توجد أحداث في هذه الفترة|No events in this period|Keine Ereignisse in diesem Zeitraum|Di vê heyamê de bûyer tune
غيّر الفلاتر أو انتظر نشاط الشبكة.|Change filters or wait for network activity.|Filter ändern oder Netzwerkaktivität abwarten.|Parzûnan biguherîne an li benda çalakiya torê bimîne.
حذف الحدث|Delete event|Ereignis löschen|Bûyerê jê bibe
حذف هذا الحدث؟|Delete this event?|Dieses Ereignis löschen?|Vê bûyerê jê bibî?
حذف كل أحداث هذه الشبكة؟|Delete all events for this network?|Alle Ereignisse dieses Netzwerks löschen?|Hemû bûyerên vê torê jê bibî?
حدثاً من السجل المحلي؟|events from the local log?|Ereignisse aus dem lokalen Protokoll?|bûyer ji tomara herêmî?
تمت قراءة السجل المتاح من الراوتر|Available router log read|Verfügbares Routerprotokoll gelesen|Tomara routerê ya berdest hat xwendin
تعذر قراءة سجل الراوتر|Unable to read router log|Routerprotokoll konnte nicht gelesen werden|Tomara routerê nehat xwendin
سجل محلي حتى تتوفر قراءة الراوتر|Local log until router data is available|Lokales Protokoll bis Routerdaten verfügbar sind|Tomara herêmî heta daneyên routerê peyda bibin
سجل الراوتر|Router log|Routerprotokoll|Tomara routerê
الراوتر|Router|Router|Router
البرنامج|Application|Anwendung|Bername
رصد أولي|Initial observation|Erste Erfassung|Dîtina destpêkê
أول رصد|First detected|Erstmals erkannt|Cara yekem hat dîtin
تغيّر الاتصال|Connection changed|Verbindung geändert|Girêdan guherî
فلترة|Filtering|Filterung|Parzûn
رفع الحجب|Unblock|Entsperren|Astengê rake
حجب الإنترنت|Block internet|Internet sperren|Înternetê asteng bike
حذف السجلات الأقدم من المدة المحددة والاستمرار بذلك؟|Delete records older than the selected period automatically?|Einträge älter als den gewählten Zeitraum automatisch löschen?|Tomarên kevntir ji heyama hilbijartî bixweber jê bibî?
حذف ما مضى عليه|Delete records older than|Einträge löschen, die älter sind als|Tomarên kevntir jê bibe
يوماً والاستمرار بتنظيف السجل؟|days and keep cleaning the log?|Tage und Protokoll fortlaufend bereinigen?|roj û tomara xwe paqij bikî?
إدخال البيانات|Enter information|Daten eingeben|Daneyan binivîse
تنبيه|Notice|Hinweis|Agahdarî
تأكيد الإجراء|Confirm action|Aktion bestätigen|Çalakiyê piştrast bike
تأكيد|Confirm|Bestätigen|Piştrast bike
حسناً|OK|OK|Temam
قيمة الإدخال|Input value|Eingabewert|Nirxa têketinê
تعديل اسم الجهاز|Edit device name|Gerätenamen ändern|Navê amûrê biguherîne
تعديل اسم الشبكة|Edit network name|Netzwerknamen ändern|Navê torê biguherîne
تسمية محلية للجهاز|Local device name|Lokaler Gerätename|Navê herêmî yê amûrê
تعديل الاسم|Edit name|Namen ändern|Navê biguherîne
إزالة|Remove|Entfernen|Rake
استعادة|Restore|Wiederherstellen|Vegere
استعد الجهاز من القائمة المحذوفة أولاً|Restore the device from the removed list first|Gerät zuerst aus der Liste entfernter Geräte wiederherstellen|Pêşî amûrê ji lîsteya jêbirî vegerîne
بعض الأجهزة غير متاحة في القائمة الحالية. حدّث القائمة أولاً.|Some devices are missing from the current list. Refresh first.|Einige Geräte fehlen in der aktuellen Liste. Zuerst aktualisieren.|Hin amûr di lîsteyê de tune. Pêşî nû bike.
لا توجد أجهزة مطابقة|No matching devices|Keine passenden Geräte|Amûrên guncaw tune
أجهزة محجوبة عن الإنترنت|Devices blocked from internet access|Geräte mit gesperrtem Internetzugang|Amûrên ji înternetê astengkirî
أجهزة لديها قياسات|Devices with measurements|Geräte mit Messwerten|Amûrên bi pîvan
أجهزة الراوتر|Router devices|Routergeräte|Amûrên routerê
السرعة والاستهلاك|Speed and usage|Geschwindigkeit und Verbrauch|Lez û bikaranîn
نوع الجهاز|Device type|Gerätetyp|Cureya amûrê
تلقائي حسب الاسم|Automatic by name|Automatisch nach Name|Bixweber li gorî nav
تلقائي|Automatic|Automatisch|Bixweber
استهلاك الأجهزة|Device usage|Geräteverbrauch|Bikaranîna amûran
آخر سرعة رصدها الراوتر لكل جهاز|Last speed recorded by router per device|Zuletzt vom Router gemessene Geschwindigkeit pro Gerät|Leza dawî ya routerê ji bo her amûrê
كيف أفعّل القياس؟|How do I enable measurements?|Wie aktiviere ich die Messung?|Çawa pîvanê çalak bikim?
فتح مراقب الإنترنت ↗|Open internet monitor ↗|Internetmonitor öffnen ↗|Şopandina înternetê veke ↗
لا توجد عيّنة حالية لهذا الجهاز|No current sample for this device|Keine aktuelle Messung für dieses Gerät|Pîvana niha ji bo vê amûrê tune
غير متصل · لا توجد بيانات محفوظة|Offline · No saved data|Offline · Keine gespeicherten Daten|Ne girêdayî · Daneyên tomarkirî tune
تعذّر تحديث القياسات|Unable to refresh measurements|Messwerte konnten nicht aktualisiert werden|Pîvan nehatin nûkirin
بيانات قديمة|Stale data|Veraltete Daten|Daneyên kevn
التنزيل|Download|Download|Daxistin
تنزيل|Download|Download|Daxistin
رفع|Upload|Upload|Barkirin
المجموع|Total|Gesamt|Tevahî
متوسط التحميل|Average download|Durchschnittlicher Download|Navîniya daxistinê
متوسط الرفع|Average upload|Durchschnittlicher Upload|Navîniya barkirinê
التحميل خلال الجلسة|Session download|Download während der Sitzung|Daxistina danişînê
بانتظار القراءة التالية…|Waiting for next reading…|Warten auf nächste Messung…|Li benda pîvana din…
لم تتوفر عدادات مرور البيانات.|Traffic counters are unavailable.|Datenverkehrszähler nicht verfügbar.|Jimêrên trafîkê neberdest in.
تقدير من فرق عدادات الشبكة بين تحديثين.|Estimate from network counter differences between refreshes.|Schätzung aus der Differenz der Netzwerkzähler zwischen Aktualisierungen.|Texmîn ji ciyawaziya jimêrên torê di navbera nûvekirinan de.
تقدير من العينات المسجلة فقط|Estimate from recorded samples only|Schätzung nur aus gespeicherten Messwerten|Texmîn tenê ji pîvanên tomarkirî
بدون قياس في الفترة المحددة|No measurement in selected period|Keine Messung im gewählten Zeitraum|Di heyama hilbijartî de pîvan tune
لا توجد قياسات فردية لهذه الفترة. تظهر سرعة الشبكة الكاملة في لوحة التحكم.|No device measurements for this period. Overall network speed is shown on the dashboard.|Keine Einzelmessungen für diesen Zeitraum. Gesamtgeschwindigkeit steht in der Übersicht.|Di vê heyamê de pîvanên amûran tune. Leza torê li panelê xuya ye.
أجهزة|devices|Geräte|amûr
أحداث|events|Ereignisse|bûyer
قواعد|rules|Regeln|qaîde
أيام|days|Tage|roj
يوماً|days|Tage|roj
دقيقة|minutes|Minuten|deqe
غير مقروءة|unread|ungelesen|nexwendî
تمت القراءة|Mark as read|Als gelesen markieren|Wek xwendî nîşan bike
قرأت كل التنبيهات. سيظهر هنا أي نشاط جديد.|All notifications are read. New activity will appear here.|Alle Benachrichtigungen gelesen. Neue Aktivität erscheint hier.|Hemû agahdarî hatin xwendin. Çalakiya nû li vir xuya dibe.
نشطة|Active|Aktiv|Çalak
محلي|Local|Lokal|Herêmî
بانتظار أول اتصال|Awaiting first connection|Warten auf erste Verbindung|Li benda girêdana yekem
تفعيل الشبكة|Activate network|Netzwerk aktivieren|Torê çalak bike
إزالة الاختصار فقط؟ تبقى سجلات الشبكة محفوظة.|Remove shortcut only? Network records remain saved.|Nur Verknüpfung entfernen? Netzwerkprotokolle bleiben gespeichert.|Tenê kurterê jê bibî? Tomarên torê dimînin.
اختر اسماً مختلفاً للشبكة|Choose a different network name|Anderen Netzwerknamen wählen|Navekî din ji bo torê hilbijêre
تبديل الراوتر متاح بعد تسجيل الدخول في البرنامج|Router switching is available after signing in|Routerwechsel nach Anmeldung verfügbar|Guhertina routerê piştî têketinê berdest e
اسم الجهاز أو IP أو MAC|Device name, IP or MAC|Gerätename, IP oder MAC|Navê amûrê, IP an MAC
بحث باسم الجهاز أو التفاصيل|Search device name or details|Gerätename oder Details suchen|Li navê amûrê an hûrguliyan bigere
بدون اسم|Unnamed|Ohne Namen|Bê nav
في القائمة|in the list|in der Liste|di lîsteyê de
محذوفة محلياً|Removed locally|Lokal entfernt|Herêmî jêbirî
شبكتي|My network|Mein Netzwerk|Tora min
اختبار السرعة|Speed test|Geschwindigkeitstest|Testa lezê
جاهز للاختبار|Ready to test|Bereit zum Test|Amade ye ji bo testê
سرعة الاتصال|Connection speed|Verbindungsgeschwindigkeit|Leza girêdanê
سرعة كل مرحلة مع الزمن|Speed over time for each phase|Geschwindigkeit je Phase im Zeitverlauf|Leza her qonaxê bi demê re
أقل زمن استجابة|Minimum latency|Minimale Latenz|Dema bersivê ya herî kêm
تغيّر الاستجابة|Latency variation|Latenzschwankung|Guherîna bersivê
شو بتكفي سرعتك؟|What is your connection suitable for?|Wofür reicht Ihre Verbindung?|Girêdana we ji bo çi guncaw e?
تقدير لاستخدام واحد على اتصال هذا الجهاز|Estimate for one activity on this device|Schätzung für eine Aktivität auf diesem Gerät|Texmîn ji bo çalakiyek li vê amûrê
الألعاب أونلاين|Online gaming|Online-Gaming|Lîstikên serhêl
الأفلام والمسلسلات|Movies & series|Filme und Serien|Fîlm û rêzefîlm
البث المباشر من جهازك|Live streaming from your device|Livestreaming vom Gerät|Weşana zindî ji amûra we
مكالمات الفيديو|Video calls|Videoanrufe|Bangên vîdyoyê
بانتظار القياس|Awaiting measurement|Warten auf Messung|Li benda pîvanê
بانتظار التنزيل|Awaiting download|Warten auf Download|Li benda daxistinê
بانتظار الرفع|Awaiting upload|Warten auf Upload|Li benda barkirinê
بانتظار الاستجابة|Awaiting latency measurement|Warten auf Latenzmessung|Li benda pîvana bersivê
بانتظار قياس التنزيل والرفع|Awaiting download and upload measurements|Warten auf Download- und Uploadmessung|Li benda pîvana daxistin û barkirinê
استجابة ممتازة|Excellent responsiveness|Sehr gute Reaktionszeit|Bersiva pir baş
استجابة مقبولة|Good responsiveness|Akzeptable Reaktionszeit|Bersiva guncaw
قد يظهر تأخير|Latency may be noticeable|Verzögerungen möglich|Derengî dibe
جرّب اتصالاً سلكياً وأوقف التحميلات|Try a wired connection and pause downloads|Kabelverbindung verwenden und Downloads pausieren|Girêdana bi kablo biceribîne û daxistinan rawestîne
يحتاج قياس التأخير وتغيّره|Requires latency and variation measurements|Latenz und Schwankung müssen gemessen werden|Pîvana derengî û guherînê pêwîst e
رفع محدود|Limited upload|Begrenzter Upload|Barkirina sînordar
سرعة محدودة|Limited speed|Begrenzte Geschwindigkeit|Leza sînordar
خفّض الدقة ومعدل البث|Reduce resolution and streaming bitrate|Auflösung und Streaming-Bitrate reduzieren|Çareserî û rêjeya weşanê kêm bike
خفّض دقة العرض لتقليل التقطيع|Reduce playback resolution to avoid buffering|Wiedergabeauflösung reduzieren, um Puffern zu vermeiden|Çareseriya lîstinê kêm bike
يعتمد على سرعة التنزيل|Depends on download speed|Abhängig von Downloadgeschwindigkeit|Bi leza daxistinê ve girêdayî ye
أكمل قياس الرفع لتحديد دقة البث|Complete upload test to estimate streaming quality|Uploadmessung abschließen, um Streamingqualität einzuschätzen|Testa barkirinê biqedîne ji bo kalîteya weşanê
مناسب غالباً لمكالمات الفيديو عالية الدقة|Generally suitable for HD video calls|In der Regel für HD-Videoanrufe geeignet|Bi gelemperî ji bo bangên vîdyoyê yên HD guncaw e
قد تحتاج لتقليل الدقة|Lower resolution may be needed|Geringere Auflösung möglicherweise erforderlich|Dibe ku çareseriya kêmtir pêwîst be
نوع القياس|Test mode|Messmodus|Awayê pîvanê
قياس أساسي · تنزيل ورفع|Basic · Download and upload|Basis · Download und Upload|Bingehîn · Daxistin û barkirin
قياس شامل · إعادة محاولة الرفع عند التعذر|Extended · Retry upload if needed|Erweitert · Upload bei Bedarf erneut versuchen|Berfireh · Ger pêwîst be barkirinê dubare bike
آخر اختبارات هذه الشبكة|Recent tests for this network|Letzte Tests dieses Netzwerks|Testên dawî yên vê torê
لا توجد اختبارات محفوظة.|No saved tests.|Keine gespeicherten Tests.|Testên tomarkirî tune.
بدء الاختبار|Start test|Test starten|Testê dest pê bike
إعادة الرفع فقط|Retry upload only|Nur Upload wiederholen|Tenê barkirinê dubare bike
اختيار خادم قريب…|Selecting a nearby server…|Nahegelegenen Server auswählen…|Servereke nêzîk tê hilbijartin…
قياس التنزيل…|Measuring download…|Download wird gemessen…|Daxistin tê pîvandin…
قياس الرفع…|Measuring upload…|Upload wird gemessen…|Barkirin tê pîvandin…
إعادة محاولة الرفع من خادم آخر…|Retrying upload on another server…|Upload auf anderem Server erneut versuchen…|Barkirin li servereke din tê dubarekirin…
رفع جارٍ · تقدير الجهاز|Uploading · Device estimate|Upload läuft · Geräteschätzung|Barkirin · Texmîna amûrê
الرفع · تقدير محلي|Upload · Local estimate|Upload · Lokale Schätzung|Barkirin · Texmîna herêmî
تأكيد الخادم|Server confirmed|Serverbestätigung|Server piştrast kir
عداد TCP لدى الخادم|Server TCP counter|TCP-Zähler des Servers|Jimêra TCP ya serverê
اكتمل القياس|Measurement completed|Messung abgeschlossen|Pîvan qediya
اكتمل التنزيل · الرفع تقديري|Download completed · Estimated upload|Download abgeschlossen · Upload geschätzt|Daxistin qediya · Barkirin texmîn e
لم يكتمل الرفع · احتفظنا بنتيجة التنزيل|Upload incomplete · Download result retained|Upload unvollständig · Downloadergebnis gespeichert|Barkirin neqediya · Encama daxistinê hat parastin
تعذّر إكمال التنزيل|Unable to complete download|Download konnte nicht abgeschlossen werden|Daxistin neqediya
تعذّر الوصول لخادم الاختبار|Unable to reach test server|Testserver nicht erreichbar|Servera testê nehat gihîştin
توقف القياس · النتائج جزئية|Measurement stopped · Partial results|Messung gestoppt · Teilergebnisse|Pîvan rawestiya · Encam beşî ne
انقطع اتصال الرفع|Upload connection interrupted|Uploadverbindung unterbrochen|Girêdana barkirinê qut bû
لم يفتح اتصال الرفع|Upload connection did not open|Uploadverbindung nicht geöffnet|Girêdana barkirinê venebû
لم تصل قراءة الرفع|No upload reading received|Kein Uploadmesswert empfangen|Pîvana barkirinê nehat
أعد الرفع فقط لتجربة خادم آخر|Retry upload only to try another server|Nur Upload wiederholen, um anderen Server zu nutzen|Tenê barkirinê dubare bike ji bo servereke din
تقدير من الجهاز بدون تأكيد الخادم|Device estimate without server confirmation|Geräteschätzung ohne Serverbestätigung|Texmîna amûrê bê piştrastkirina serverê
الرفع غير مؤكد|Upload unverified|Upload unbestätigt|Barkirin nehat piştrastkirin
قد يستهلك مئات الميغابايت أو أكثر. اختر الموافقة لتفعيل أزرار القياس.|May consume hundreds of MB or more. Consent is required to enable tests.|Kann Hunderte MB oder mehr verbrauchen. Zustimmung aktiviert Messung.|Dibe ku sed MB an zêdetir bikar bîne. Ji bo testê razî bibe.
معاينة توضيحية · بيانات افتراضية|Illustrative preview · Sample data|Beispielvorschau · Testdaten|Pêşdîtina nimûne · Daneyên nimûne
أوافق على نشر عنوان IP العام ونتائج الاختبار ضمن بيانات M-Lab البحثية.|I consent to publication of my public IP address and test results in M-Lab research data.|Ich stimme der Veröffentlichung meiner öffentlichen IP-Adresse und Testergebnisse in M-Lab-Forschungsdaten zu.|Ez razî me ku navnîşana IP-a giştî û encamên testê di daneyên lêkolîna M-Lab de bên weşandin.
زمن الاستجابة المتاح من TCP أثناء الاختبار؛ لا يتضمن قياساً مستقلاً لفقد الحزم.|TCP latency during the test; no independent packet loss measurement.|TCP-Latenz während des Tests; keine separate Paketverlustmessung.|Dema bersiva TCP di testê de; pîvana serbixwe ya windabûna paketan tune.
مناسب لـ|Suitable for|Geeignet für|Guncaw ji bo
لفيديو|for video|für Video|ji bo vîdyo
للفيديو|for video|für Video|ji bo vîdyo
للفيديو مع هامش للرفع|for video with upload headroom|für Video mit Uploadreserve|ji bo vîdyo bi rezerva barkirinê
متوسط|Average|Durchschnitt|Navîn
بث|Stream|Stream|Weşan
جرّب|Try|Versuchen Sie|Biceribîne
جرّب دقة|Try resolution|Auflösung versuchen|Çareseriyê biceribîne
فعّل الموافقة ثم اضغط|Enable consent, then select|Zustimmen und anschließend auswählen|Razî bibe û paşê hilbijêre
إضافة إلى العائلة|Add to family|Zur Familie hinzufügen|Li malbatê zêde bike
اختر جهازاً لإضافته|Select a device to add|Gerät zum Hinzufügen auswählen|Amûrek ji bo zêdekirinê hilbijêre
أضف أجهزة الأطفال لتظهر هنا خيارات كل جهاز.|Add children's devices to see their options here.|Kindergeräte hinzufügen, um deren Optionen hier zu sehen.|Amûrên zarokan zêde bike da vebijarkên wan li vir xuya bibin.
الجهاز المتصل|Connected device|Verbundenes Gerät|Amûra girêdayî
الحد اليومي|Daily limit|Tageslimit|Sînorê rojane
المستخدم اليوم|Used today|Heute genutzt|Îro hat bikaranîn
الوقت مشترك بين أجهزة الملف|Time shared across profile devices|Zeit wird zwischen Profilgeräten geteilt|Dem di nav amûrên profîlê de tê parvekirin
الوقت والقيود|Time and restrictions|Zeit und Einschränkungen|Dem û sînor
تصفية المواقع لأجهزة الأطفال|Website filtering for children's devices|Webseitenfilter für Kindergeräte|Parzûna malperan ji bo amûrên zarokan
لا توجد ملفات وصول متاحة|No access profiles available|Keine Zugangsprofile verfügbar|Profîlên gihîştinê tune
تحديث الجداول|Refresh schedules|Zeitpläne aktualisieren|Bernameyan nû bike
تسمية محلية اختيارية للجدول|Optional local schedule name|Optionaler lokaler Zeitplanname|Navê bernameyê yê herêmî (bijarte)
عرض الأوقات|View times|Zeiten anzeigen|Deman bibîne
بداية السماح|Access starts|Freigabe beginnt|Destpêka destûrê
بداية الحجب|Blocking starts|Sperre beginnt|Destpêka astengkirinê
لم يرسل الراوتر فترات زمنية لهذا الملف.|Router returned no time periods for this profile.|Router hat keine Zeiträume für dieses Profil geliefert.|Router dem ji bo vê profîlê neşand.
اختر الجهاز المتصل والجدول|Select the connected device and schedule|Verbundenes Gerät und Zeitplan auswählen|Amûra girêdayî û bernameyê hilbijêre
جارٍ قراءة جداول الراوتر…|Reading router schedules…|Routerzeitpläne werden gelesen…|Bernameyên routerê tên xwendin…
أكد الراوتر تعيين الجدول|Router confirmed schedule assignment|Router hat Zeitplanzuordnung bestätigt|Router tayînkirina bernameyê piştrast kir
لم يتأكد تعيين الجدول|Schedule assignment not confirmed|Zeitplanzuordnung nicht bestätigt|Tayînkirina bernameyê nehat piştrastkirin
جارٍ قراءة إعدادات الشبكات اللاسلكية…|Reading wireless network settings…|WLAN-Einstellungen werden gelesen…|Mîhengên torên bêkablo tên xwendin…
جارٍ قراءة الشبكات…|Reading networks…|Netzwerke werden gelesen…|Tor tên xwendin…
الشبكة الرئيسية غير مؤكدة|Main network unconfirmed|Hauptnetz nicht bestätigt|Tora sereke nehat piştrastkirin
لم يؤكد الراوتر نوع الشبكة، لذلك تم تعطيل التحكم حفاظاً على الاتصال.|Router did not confirm the network type, so control is disabled to protect connectivity.|Router hat den Netzwerktyp nicht bestätigt; Steuerung zum Schutz der Verbindung deaktiviert.|Router cureya torê piştrast nekir; kontrol ji bo parastina girêdanê neçalak e.
الأجهزة المتصلة بشبكة الضيوف|Devices connected to guest network|Mit Gastnetz verbundene Geräte|Amûrên girêdayî bi tora mêvanan
تشغيل|Enable|Aktivieren|Çalak bike
إيقاف|Disable|Deaktivieren|Neçalak bike
القناة|Channel|Kanal|Kanal
رئيسية|Main|Hauptnetz|Sereke
ضيوف|Guest|Gast|Mêvan
لم يرسل الراوتر تفاصيل الشبكات|Router returned no network details|Router hat keine Netzwerkdetails geliefert|Router hûrguliyên torê neşand
تفعيل التوقيت اليومي|Enable daily schedule|Täglichen Zeitplan aktivieren|Bernameya rojane çalak bike
إلغاء الجدول وإعادة الشبكات التي أوقفها|Cancel schedule and restore affected networks|Zeitplan abbrechen und betroffene Netze wiederherstellen|Bernameyê betal bike û torên rawestiyayî vegerîne
مدة التوقف اليومية|Daily downtime|Tägliche Ausfallzeit|Dema rawestanê ya rojane
توقف يومي|Daily downtime|Tägliche Abschaltung|Rawestana rojane
بانتظار موعد الإيقاف|Waiting for scheduled shutdown|Warten auf geplante Abschaltung|Li benda dema rawestanê
تم الإيقاف مؤقتاً|Temporarily disabled|Vorübergehend deaktiviert|Demkî neçalak kirî
توقف التنفيذ|Execution stopped|Ausführung gestoppt|Cîbicîkirin rawestiya
بانتظار الموعد|Waiting for scheduled time|Warten auf geplanten Zeitpunkt|Li benda dema diyarkirî
التشغيل في اليوم التالي|Enable next day|Am nächsten Tag einschalten|Roja din çalak bike
اختر وقتين مختلفين|Choose two different times|Zwei unterschiedliche Zeiten auswählen|Du demên cuda hilbijêre
إلغاء التوقيت وإعادة التشغيل الآن؟|Cancel schedule and re-enable now?|Zeitplan abbrechen und jetzt wieder einschalten?|Bernameyê betal bikî û niha çalak bikî?
زمن استجابة الراوتر المحلي|Local router response time|Antwortzeit des lokalen Routers|Dema bersiva routera herêmî
عدادات الشبكة|Network counters|Netzwerkzähler|Jimêrên torê
عدادات رفع وتحميل الشبكة|Network upload and download counters|Upload- und Downloadzähler|Jimêrên barkirin û daxistina torê
غير متاح|Unavailable|Nicht verfügbar|Neberdest
غير معروفة|Unknown|Unbekannt|Nenas
قفل الجلسة الحالية|Lock current session|Aktuelle Sitzung sperren|Danişîna niha kilît bike
رمز مؤقت|Temporary code|Temporärer Code|Koda demkî
قفل الآن|Lock now|Jetzt sperren|Niha kilît bike
إنهاء الجلسة بعد ١٤ دقيقة من الخمول|End session after 14 minutes of inactivity|Sitzung nach 14 Minuten Inaktivität beenden|Piştî 14 deqeyên bêçalakiyê danişînê biqedîne
أدخل الرمز أو أنهِ الجلسة وسجّل الدخول مجدداً|Enter the code or end the session and sign in again|Code eingeben oder Sitzung beenden und erneut anmelden|Kodê binivîse an danişînê biqedîne û dîsa têkeve
الجلسة مقفلة|Session locked|Sitzung gesperrt|Danişîn kilîtkirî ye
الرمز غير صحيح|Incorrect code|Falscher Code|Kod şaş e
أدخل من ٦ إلى ١٢ رقماً|Enter 6–12 digits|6–12 Ziffern eingeben|6–12 hejmar binivîse
نسخة مشفّرة لهذه الشبكة|Encrypted backup for this network|Verschlüsselte Sicherung für dieses Netzwerk|Paşvekopiya şîfrekirî ji bo vê torê
عبارة من ١٢ حرفاً على الأقل|Passphrase of at least 12 characters|Passphrase mit mindestens 12 Zeichen|Peyva şîfreyê herî kêm 12 tîp
حفظ نسخة|Save backup|Sicherung speichern|Paşvekopiyê tomar bike
استعادة نسخة|Restore backup|Sicherung wiederherstellen|Paşvekopiyê vegerîne
تمت الاستعادة|Backup restored|Sicherung wiederhergestellt|Paşvekopî hat vegerandin
استبدال الأسماء والسجلات والمسودات المحلية بالنسخة المحفوظة؟|Replace local names, logs and drafts with the backup?|Lokale Namen, Protokolle und Entwürfe durch Sicherung ersetzen?|Nav, tomar û pêşnivîsên herêmî bi paşvekopiyê biguherînî?
اكتب عبارة من ١٢ حرفاً على الأقل قبل اختيار الملف|Enter a passphrase of at least 12 characters before selecting the file|Vor der Dateiauswahl mindestens 12 Zeichen eingeben|Berî hilbijartina pelê peyveke herî kêm 12 tîp binivîse
تعذّرت العملية. تأكد من عبارة التشفير والشبكة والملف ومساحة التخزين.|Operation failed. Check passphrase, network, file and storage space.|Vorgang fehlgeschlagen. Passphrase, Netzwerk, Datei und Speicherplatz prüfen.|Çalakî bi ser neket. Şîfre, tor, pel û cihê hilanînê kontrol bike.
لون البطاقات|Card color|Kartenfarbe|Rengê kartan
لون التمييز|Accent color|Akzentfarbe|Rengê nîşanê
استعادة الذهبي|Restore gold|Gold wiederherstellen|Zêrîn vegerîne
داكن|Dark|Dunkel|Tarî
فاتح|Light|Hell|Ronî
المعياري|Standard|Standard|Standard
التنفيذي|Executive|Executive|Îdarî
الزجاجي|Glass|Glas|Cam
القراءات قديمة · حدّث القائمة|Data is stale · Refresh list|Daten veraltet · Liste aktualisieren|Daneyên kevn · Lîsteyê nû bike
انتظر اكتمال التحديث أولاً|Wait until refresh completes|Aktualisierung abwarten|Li benda qedandina nûvekirinê bimîne
حدّث القائمة أولاً|Refresh the list first|Zuerst Liste aktualisieren|Pêşî lîsteyê nû bike
حدّث القائمة بعد اكتمال الاتصال|Refresh list after connection is restored|Liste nach Wiederherstellung der Verbindung aktualisieren|Piştî girêdanê lîsteyê nû bike
حدّث الاتصال أولاً|Refresh connection first|Zuerst Verbindung aktualisieren|Pêşî girêdanê nû bike
حدّث القائمة للتأكد|Refresh list to verify|Liste zur Überprüfung aktualisieren|Ji bo piştrastkirinê lîsteyê nû bike
أعد التحديث|Refresh again|Erneut aktualisieren|Dîsa nû bike
تغيّرت حالة الجهاز. حدّث القائمة أولاً.|Device status changed. Refresh first.|Gerätestatus geändert. Zuerst aktualisieren.|Rewşa amûrê guherî. Pêşî nû bike.
جارٍ التأكد من هوية الجهاز وحالة الإنترنت…|Verifying device identity and internet status…|Geräteidentität und Internetstatus werden geprüft…|Nasname û rewşa înternetê tên kontrolkirin…
أكّد الراوتر|Router confirmed|Router bestätigt|Router piştrast kir
لم يؤكد الراوتر التغيير. الحالة|Router did not confirm change. Status|Router hat Änderung nicht bestätigt. Status|Router guhertinê piştrast nekir. Rewş
تعذر التأكيد|Unable to confirm|Bestätigung fehlgeschlagen|Piştrastkirin bi ser neket
تعذر حفظ السجل المحلي|Unable to save local log|Lokales Protokoll konnte nicht gespeichert werden|Tomara herêmî nehat tomarkirin
افتح البرنامج من ملف التشغيل مجدداً|Reopen the app using the launcher|Anwendung über Startdatei erneut öffnen|Bernameyê ji pelê destpêkê dîsa veke
أدخل عنوان الراوتر يدوياً|Enter router address manually|Router-Adresse manuell eingeben|Navnîşana routerê bi destê xwe binivîse
عنوان البوابة المقترح|Suggested gateway address|Vorgeschlagene Gateway-Adresse|Navnîşana dergehê ya pêşniyarkirî
تأكد منه قبل تسجيل الدخول|Verify it before signing in|Vor der Anmeldung prüfen|Berî têketinê piştrast bike
هوية الراوتر مختلفة عن الشبكة المحفوظة. تحقق من اتصالك.|Router identity differs from saved network. Check your connection.|Routeridentität weicht vom gespeicherten Netzwerk ab. Verbindung prüfen.|Nasnameya routerê ji tora tomarkirî cuda ye. Girêdanê kontrol bike.
أدخل عنوان الراوتر المحلي|Enter local router address|Lokale Router-Adresse eingeben|Navnîşana routera herêmî binivîse
أمر غير مدعوم|Unsupported command|Nicht unterstützter Befehl|Fermana nepiştgirîkirî
تحقق من حساب الراوتر وكلمة المرور|Check router account and password|Routerkonto und Passwort prüfen|Hesab û şîfreya routerê kontrol bike
رد الراوتر غير قابل للقراءة|Router response is unreadable|Routerantwort nicht lesbar|Bersiva routerê nayê xwendin
رفض الراوتر الطلب|Router rejected the request|Router hat Anfrage abgelehnt|Router daxwaz red kir
رد غير متوقع من الراوتر|Unexpected router response|Unerwartete Routerantwort|Bersiva routerê ya neçaverêkirî
تغيّر نوع الشبكة|Network type changed|Netzwerktyp geändert|Cureya torê guherî
تغيّر اسم الشبكة|Network name changed|Netzwerkname geändert|Navê torê guherî
لم يؤكد الراوتر الحالة الجديدة، حدّث القراءة|Router did not confirm the new state. Refresh status.|Router hat neuen Zustand nicht bestätigt. Status aktualisieren.|Router rewşa nû piştrast nekir. Rewşê nû bike.
يلزم اتصال الكمبيوتر بكابل الشبكة لضمان إعادة التشغيل|A wired computer connection is required to ensure reactivation|Eine LAN-Verbindung des Computers ist für die Reaktivierung erforderlich|Girêdana komputerê bi kablo ji bo dîsa çalakirinê pêwîst e
تحقق من الوقت|Check the time|Uhrzeit prüfen|Demê kontrol bike
ألغِ الجدول السابق أولاً|Cancel the previous schedule first|Zuerst bisherigen Zeitplan abbrechen|Pêşî bernameya berê betal bike
لم أجد شبكة منزلية مفعّلة ومؤكدة|No enabled, confirmed home network found|Kein aktives, bestätigtes Heimnetz gefunden|Tora malê ya çalak û piştrastkirî nehat dîtin
تغيّرت الشبكات المنزلية|Home networks changed|Heimnetze geändert|Torên malê guherîn
تعذر تمييز الراوتر|Unable to identify router|Router konnte nicht identifiziert werden|Router nehat naskirin
انتهت الجلسة. سجّل الدخول مجدداً|Session expired. Sign in again.|Sitzung abgelaufen. Erneut anmelden.|Danişîn qediya. Dîsa têkeve.
تعذر تغيير حالة القفل|Unable to change lock state|Sperrstatus konnte nicht geändert werden|Rewşa kilîtê nehat guherandin
تعذّر تحديد شبكة الضيوف|Unable to identify guest network|Gastnetz konnte nicht identifiziert werden|Tora mêvanan nehat naskirin
تغيّرت حالة الضيوف، حدّث الصفحة|Guest network status changed. Refresh page.|Gastnetzstatus geändert. Seite aktualisieren.|Rewşa tora mêvanan guherî. Rûpelê nû bike.
اضبط حماية الضيوف في الراوتر أولاً|Configure guest Wi-Fi security in the router first|Zuerst Gast-WLAN-Sicherheit im Router konfigurieren|Pêşî ewlehiya tora mêvanan li routerê saz bike
حدّث ملفات الوصول|Refresh access profiles|Zugangsprofile aktualisieren|Profîlên gihîştinê nû bike
اختر جهازاً آخر|Select another device|Anderes Gerät auswählen|Amûreke din hilbijêre
الجهاز غير متصل أو تغيّر عنوانه. حدّث القائمة|Device offline or address changed. Refresh list.|Gerät offline oder Adresse geändert. Liste aktualisieren.|Amûr ne girêdayî ye an navnîşan guherî. Lîsteyê nû bike.
تغيّر ملف الوصول. حدّث القائمة|Access profile changed. Refresh list.|Zugangsprofil geändert. Liste aktualisieren.|Profîla gihîştinê guherî. Lîsteyê nû bike.
حالة الحجب غير معروفة|Blocking status unknown|Sperrstatus unbekannt|Rewşa astengkirinê nenas e
طلب غير معروف|Unknown request|Unbekannte Anfrage|Daxwaza nenas
طلب غير صالح|Invalid request|Ungültige Anfrage|Daxwaza nederbasdar
بيانات ناقصة في الرد|Incomplete response data|Unvollständige Antwortdaten|Daneyên bersivê kêm in
تعذّر إتمام الطلب|Request could not be completed|Anfrage konnte nicht abgeschlossen werden|Daxwaz nehat qedandin
تعذّرت قراءة جميع سجلات الأجهزة|Unable to read all device records|Nicht alle Geräteeinträge konnten gelesen werden|Hemû tomarên amûran nehatin xwendin
تعذر الاتصال بالراوتر على الشبكة المحلية|Unable to connect to router on local network|Router im lokalen Netzwerk nicht erreichbar|Router li tora herêmî nehat gihîştin
انتهت مهلة الاتصال. تأكد من اتصال الكمبيوتر بشبكة الراوتر ومن عنوانه|Connection timed out. Check the computer's network connection and router address.|Zeitüberschreitung. Netzwerkverbindung des Computers und Router-Adresse prüfen.|Dema girêdanê qediya. Girêdan û navnîşana routerê kontrol bike.
تعذّرت قراءة سجل الجهاز|Unable to read device record|Geräteeintrag konnte nicht gelesen werden|Tomara amûrê nehat xwendin
لم يؤكد|Not confirmed|Nicht bestätigt|Nehat piştrastkirin
لم يتأكد|Not verified|Nicht verifiziert|Nehat piştrastkirin
أكد الراوتر تعيين الملف|Router confirmed profile assignment|Router hat Profilzuordnung bestätigt|Router tayînkirina profîlê piştrast kir
لم يتأكد تعيين الملف|Profile assignment unconfirmed|Profilzuordnung unbestätigt|Tayînkirina profîlê nehat piştrastkirin
الخاص بها|for that network|für dieses Netzwerk|ji bo wê torê
استبدال ملف|Replace profile|Profil ersetzen|Profîlê biguherîne
بملف|with profile|durch Profil|bi profîlê
بكل قيوده؟|with all its restrictions?|mit allen Einschränkungen?|bi hemû sînorên wê?
حجب دائم (24/7)|Always blocked (24/7)|Dauerhaft gesperrt (24/7)|Her dem astengkirî (24/7)
شخصي|Personal|Persönlich|Kesane
مهني|Work|Beruflich|Karî
تعذّر إتمام|Unable to complete|Konnte nicht abgeschlossen werden|Nehat qedandin
تعذّر التحديث|Refresh failed|Aktualisierung fehlgeschlagen|Nûvekirin bi ser neket
تعذّر|Failed|Fehlgeschlagen|Bi ser neket
تعذر|Failed|Fehlgeschlagen|Bi ser neket
تغيّر|Changed|Geändert|Guherî
تغيّرت|Changed|Geändert|Guherî
أدخل رابط HTTPS دون كلمة مرور أو رمز وصول|Enter an HTTPS link without password or access token|HTTPS-Link ohne Passwort oder Zugriffstoken eingeben|Girêdana HTTPS bê şîfre an koda gihîştinê binivîse
أدخل الاسم والموديل وعنوان الراوتر الداخلي الصحيح|Enter the name, model and valid internal router address|Name, Modell und gültige interne Router-Adresse eingeben|Nav, model û navnîşana hundirîn a rast binivîse
رابط الراوتر الخارجي HTTPS (اتركه فارغاً لإزالته)|External HTTPS router address (leave empty to remove)|Externe HTTPS-Router-Adresse (leer lassen zum Entfernen)|Navnîşana HTTPS ya routerê (vala bihêle ji bo rakirinê)
حدّث القائمة|Refresh list|Liste aktualisieren|Lîsteyê nû bike
عرض|Showing|Anzeige|Nîşandan
من أصل|of|von|ji
حذف|Delete|Löschen|Jê bibe
في الراوتر|in the router|im Router|di routerê de
جهاز|device|Gerät|amûr
أجهزة محددة|selected devices|ausgewählte Geräte|amûrên hilbijartî
عينة قصيرة|Short sample|Kurze Messung|Pîvana kurt
إغلاق|Close|Schließen|Bigire
قائمة جزئية، سجلات متخطاة|Partial list, skipped records|Teilliste, übersprungene Einträge|Lîsteya beşî, tomarên derbasbûyî
سجلات متخطاة|Skipped records|Übersprungene Einträge|Tomarên derbasbûyî
لا توجد مسودات مطابقة|No matching drafts|Keine passenden Entwürfe|Pêşnivîsên guncaw tune
ملفات|Profiles|Profile|Profîl
ملف الوصول|Access profile|Zugangsprofil|Profîla gihîştinê
فتح الراوتر ↗|Open router ↗|Router öffnen ↗|Routerê veke ↗
فتح الفلاتر في الراوتر ↗|Open router filters ↗|Routerfilter öffnen ↗|Parzûnên routerê veke ↗
فتح اختبار السرعة|Open speed test|Geschwindigkeitstest öffnen|Testa lezê veke
مراقب الراوتر لا يرسل بيانات للأجهزة. تحقق من تفعيل حفظ معدلات الإنترنت لكل جهاز|Router monitor provides no device data. Check whether internet rates are enabled for each device.|Routermonitor liefert keine Gerätedaten. Speicherung der Internet-Datenraten pro Gerät prüfen.|Şopandina routerê daneyên amûran nade. Tomarkirina rêjeyên înternetê kontrol bike.
لم تتطابق سجلات القياس مع الأجهزة المتصلة. راجع اختيار الأجهزة في مراقب الإنترنت|Measurements do not match connected devices. Review device selection in the internet monitor.|Messwerte passen nicht zu verbundenen Geräten. Geräteauswahl im Internetmonitor prüfen.|Pîvan li amûrên girêdayî nakin. Hilbijartina amûran kontrol bike.
لم تتجدد قراءة الراوتر منذ أكثر من ٩٠ ثانية|Router data has not refreshed for more than 90 seconds|Routerdaten seit über 90 Sekunden nicht aktualisiert|Daneyên routerê ji 90 saniye zêdetir nehatin nûkirin
تعرّف الراوتر على الأجهزة ولم تصل عينات تنزيل ورفع صالحة بعد|Router identified devices but no valid traffic samples are available yet|Router hat Geräte erkannt, aber noch keine gültigen Verkehrsmesswerte erhalten|Router amûr nas kir lê pîvanên derbasdar hê tune ne
تقديرات من العينات المتاحة أثناء التشغيل. قد تكون ناقصة. الشرطة تعني غياب القياس.|Estimates from available samples during operation. Values may be incomplete. A dash indicates missing data.|Schätzungen aus verfügbaren Messwerten im Betrieb. Werte können unvollständig sein. Ein Strich bedeutet fehlende Daten.|Texmîn ji pîvanên berdest. Dibe ku kêm bin. Xêz wateya nebûna pîvanê ye.
قراءة مراقب الإنترنت|Read internet monitor|Internetmonitor lesen|Şopandina înternetê bixwîne
انتظر وصول العينات وحدّث القائمة|Wait for samples and refresh the list|Auf Messwerte warten und Liste aktualisieren|Li benda pîvanan bimîne û lîsteyê nû bike
الأجهزة الظاهرة في آخر قراءة|Devices shown in last reading|Geräte der letzten Messung|Amûrên pîvana dawî
متصلة حالياً حسب الراوتر|Currently online according to router|Laut Router aktuell verbunden|Li gorî routerê niha girêdayî
سجل محلي حتى تتوفر قراءة الراوتر|Local log until router data is available|Lokales Protokoll bis Routerdaten verfügbar sind|Tomara herêmî heta daneyên routerê
الأحداث|Events|Ereignisse|Bûyer
نوع الحدث|Event type|Ereignistyp|Cureya bûyerê
التاريخ|Date|Datum|Dîrok
المصدر|Source|Quelle|Çavkanî
اختيار|Select|Auswählen|Hilbijêre
يدوي|Manual|Manuell|Bi destî
مراجعة التغيير|Review change|Änderung prüfen|Guhertinê kontrol bike
حدّد الأجهزة المطلوبة، ثم|Select the required devices, then|Gewünschte Geräte auswählen, dann|Amûrên pêwîst hilbijêre, paşê
يجب إعداد|Configure|Konfigurieren|Saz bike
داخل ملف الراوتر أولاً. تطبيق الملف يستبدل قيود الجهاز الحالية كلها. لا يضيف الموقع تلقائياً.|in the router profile first. Assigning the profile replaces all current device restrictions. It does not automatically add the website.|zuerst im Routerprofil. Die Profilzuweisung ersetzt alle aktuellen Gerätebeschränkungen. Webseite wird nicht automatisch hinzugefügt.|pêşî di profîla routerê de. Tayînkirina profîlê hemû sînorên berê diguherîne. Malper bixweber zêde nabe.
تحقق من فتح الموقع على الجهاز نفسه.|Check the website on the device itself.|Webseite direkt am Gerät prüfen.|Malperê li ser amûrê bixwe kontrol bike.
لتغيير كلمة المرور افتح إعدادات الراوتر|To change the password, open router settings|Zum Ändern des Passworts Routereinstellungen öffnen|Ji bo guhertina şîfreyê mîhengên routerê veke
تحكّم بشبكة الضيوف من قسم شبكة الضيوف.|Manage guest Wi-Fi from the guest network section.|Gast-WLAN im Bereich Gastnetz verwalten.|Tora mêvanan ji beşa tora mêvanan birêve bibe.
سيُسمح باتصال الضيوف على|Guest access will be enabled on|Gastzugang wird aktiviert auf|Destûra mêvanan li ser tê çalakirin
سيُفصل جميع الضيوف عن|All guests will be disconnected from|Alle Gäste werden getrennt von|Hemû mêvan ji têne veqetandin
متابعة؟|Continue?|Fortfahren?|Berdewam bikî?
تعيين جدول|Assign schedule|Zeitplan zuweisen|Bername tayîn bike
لجهاز|for device|für Gerät|ji bo amûrê
سيستبدل كل قيود ملف|Replaces all restrictions of profile|Ersetzt alle Einschränkungen des Profils|Hemû sînorên profîlê diguherîne
إنهاء الجلسة الحالية والاتصال بـ|End current session and connect to|Aktuelle Sitzung beenden und verbinden mit|Danişîna niha biqedîne û girêdayî bibe bi
يستمر حتى ترفعه يدوياً.|Remains active until manually unblocked.|Bleibt bis zur manuellen Entsperrung aktiv.|Heta bi destî rakirinê çalak dimîne.
حذف من القائمة|Remove from list|Aus Liste entfernen|Ji lîsteyê rake
من الأجهزة غير المتصلة|offline devices|Offline-Geräte|amûrên ne girêdayî
من قائمة البرنامج؟ يبقى السجل محفوظاً ويعود الجهاز عند اتصاله. لن تتغير إعدادات الراوتر.|from the app list? The log remains saved and the device returns when connected. Router settings will not change.|aus der App-Liste entfernen? Das Protokoll bleibt gespeichert, Gerät erscheint bei Verbindung wieder. Routereinstellungen bleiben unverändert.|ji lîsteya bernameyê? Tomar dimîne û amûr vedigere gava girêdayî be. Mîhengên routerê naguherin.
حذف الأحداث الأقدم من ٧ أيام لهذه الشبكة؟|Delete events older than 7 days for this network?|Ereignisse älter als 7 Tage für dieses Netzwerk löschen?|Bûyerên kevntir ji 7 rojan ji vê torê jê bibî?
حذف تلقائي أقدم من|Auto-delete older than|Automatisch löschen älter als|Bixweber jê bibe kevntir ji
الحذف التلقائي: معطّل|Automatic deletion disabled|Automatisches Löschen deaktiviert|Jêbirina bixweber neçalak e
تطبيق التنظيف|Apply retention|Aufbewahrung anwenden|Parastina tomaran bicî bîne
مسح الكل|Clear all|Alles löschen|Hemû jê bibe
تسمية محلية اختيارية|Optional local label|Optionaler lokaler Name|Navê herêmî yê bijarte
عن بُعد|Remote|Fernzugriff|Ji dûr ve
المنزل / المكتب|Home / office|Zuhause / Büro|Mal / nivîsgeh
كابل|Cable|Kabel|Kablo
لاسلكي|Wireless|Drahtlos|Bêkablo

إجراءات|Actions|Aktionen|Çalakî
إدارة المواقع المحجوبة|Manage blocked websites|Gesperrte Webseiten verwalten|Malperên astengkirî birêve bibe
إضافة جهاز للمجموعة لا تفرض قيوداً تلقائياً. حد الوقت يخص الإنترنت على الجهاز بأكمله.|Adding a device to a group does not automatically restrict it. The time limit applies to all internet access on the device.|Das Hinzufügen zur Gruppe aktiviert keine Einschränkungen. Das Zeitlimit gilt für den gesamten Internetzugang des Geräts.|Zêdekirina amûrê li komê sînor bixweber çênake. Sînorê demê ji bo hemû înterneta amûrê ye.
إعدادات الراوتر ↗|Router settings ↗|Router-Einstellungen ↗|Mîhengên routerê ↗
إلى الشبكة. الرابط الخارجي يفتح صفحة الراوتر الرسمية فقط؛ لا ترسل اللوحة بيانات الدخول عبره.|to the network. The external link only opens the router's official page; the app does not send login details through it.|zum Netzwerk. Der externe Link öffnet nur die offizielle Routerseite; Zugangsdaten werden nicht darüber gesendet.|bi torê re. Girêdana derveyî tenê rûpela fermî ya routerê vedike; bername daneyên têketinê naşîne.
إيقاف الواي فاي المنزلي يومياً من|Disable home Wi-Fi daily from|Heim-WLAN täglich deaktivieren von|Wi-Fi ya malê her roj neçalak bike ji
اتركه فارغاً لإزالته|Leave empty to remove|Leer lassen zum Entfernen|Vala bihêle ji bo rakirinê
اتصل|Connect|Verbinden|Girê bide
اختر رمزاً مؤقتاً من ٦ إلى ١٢ رقماً لقفل هذه الجلسة. ينتهي الرمز عند الخروج. هذا القفل لا يشفّر سجل المتصفح.|Choose a temporary 6–12 digit code to lock this session. It expires on sign-out. This lock does not encrypt browser records.|Temporären Code mit 6–12 Ziffern zum Sperren wählen. Er verfällt bei Abmeldung. Die Sperre verschlüsselt Browserdaten nicht.|Ji bo kilîtkirina danişînê kodeke demkî ya 6–12 hejmar hilbijêre. Kod di derketinê de diqede. Kilît tomara gerokê şîfre nake.
افتح الشبكة المنزلية في الراوتر ثم تفاصيل الجهاز وفعّل|Open the router's home network, then device details and enable|Heimnetz im Router öffnen, dann Gerätedetails und aktivieren|Tora malê li routerê veke, paşê hûrguliyên amûrê û çalak bike
إذا توفر. ارجع وحدّث القائمة.|if available. Return and refresh the list.|falls verfügbar. Zurückkehren und Liste aktualisieren.|heke berdest be. Vegere û lîsteyê nû bike.
الإنترنت|Internet|Internet|Înternet
الجهاز|Device|Gerät|Amûr
الشبكة|Network|Netzwerk|Tor
القياس الحالي|Current measurement|Aktuelle Messung|Pîvana niha
المواقع والجدول|Websites and schedule|Webseiten und Zeitplan|Malper û bername
انقطع|Disconnected|Unterbrochen|Qut bû
بنفسك من سطح المكتب|manually from the desktop|manuell vom Desktop|bi destê xwe ji sermaseyê
تشمل السجل والأسماء والمجموعات ومسودات المواقع وتقديرات الاستهلاك. لا تتضمن كلمة مرور الراوتر أو إعداداته.|Includes logs, names, groups, website drafts and usage estimates. Router password and settings are not included.|Enthält Protokolle, Namen, Gruppen, Webseitenentwürfe und Verbrauchsschätzungen. Routerpasswort und Einstellungen sind nicht enthalten.|Tomar, nav, kom, pêşnivîs û texmînên bikaranînê dihewîne. Şîfre û mîhengên routerê tê de nînin.
تعذّرت إعادة التشغيل، ستتكرر المحاولة. تحقق من زر الواي فاي في الراوتر|Reactivation failed; the app will retry. Check the Wi-Fi button on the router.|Wiedereinschalten fehlgeschlagen; erneuter Versuch folgt. WLAN-Taste am Router prüfen.|Dîsa çalakirin bi ser neket; bername dîsa diceribîne. Bişkoka Wi-Fi ya routerê kontrol bike.
تفسير بيانات استهلاك الأجهزة|Understanding device usage data|Geräteverbrauchsdaten verstehen|Têgihiştina daneyên bikaranîna amûran
ثم اختر|Then select|Dann auswählen|Paşê hilbijêre
جلسة مراقب الراوتر|Router monitor session|Routermonitor-Sitzung|Danişîna şopandina routerê
جهاز العمل|Work device|Arbeitsgerät|Amûra karê
جهاز واحد|One device|Ein Gerät|Amûrek
جهازاً|devices|Geräte|amûr
حتى|until|bis|heta
حجب|Block|Sperren|Asteng bike
دون كلمة مرور أو رمز وصول|without password or access token|ohne Passwort oder Zugriffstoken|bê şîfre an koda gihîştinê
رُفض الاتصال بالمنفذ 49000. تحقق من السماح للتطبيقات بالوصول إلى الراوتر عبر|Connection to port 49000 refused. Check that applications are allowed to access the router via|Verbindung zu Port 49000 abgelehnt. Anwendungszugriff am Router prüfen über|Girêdana porta 49000 hat redkirin. Destûra gihîştina bernameyan kontrol bike bi
زمن طلب|Request latency|Anfragelatenz|Dema daxwazê
سرعة الشبكة بالميغابت في الثانية|Network speed in megabits per second|Netzwerkgeschwindigkeit in Megabit pro Sekunde|Leza torê bi megabît di saniyeyê de
شبكات|Networks|Netzwerke|Tor
طريقة الوصول|Access method|Zugriffsart|Awayê gihîştinê
عبر|Via|Über|Bi
عداد|Counter|Zähler|Jimêr
على الراوتر|on the router|am Router|li routerê
عن|for|für|ji bo
غير مفعّل في البرنامج|Not enabled in the application|In der Anwendung nicht aktiviert|Di bernameyê de neçalak e
فتح إعدادات|Open settings|Einstellungen öffnen|Mîhengan veke
فشل|Failed|Fehlgeschlagen|Bi ser neket
فلتر المواقع|Website filter|Webseitenfilter|Parzûna malperan
لون التمييز (الذهبي)|Accent color (gold)|Akzentfarbe (Gold)|Rengê nîşanê (zêrîn)
لدى الخادم|on the server|am Server|li serverê
للتحقق من شبكة الضيوف|to verify guest network|zur Überprüfung des Gastnetzes|ji bo piştrastkirina tora mêvanan
للتحكم عن بعد اتصل أولاً بـ|For remote control, first connect to|Für Fernzugriff zuerst verbinden mit|Ji bo kontrola dûr pêşî girêdayî bibe bi
لم تظهر أجهزة متصلة في آخر قراءة.|No connected devices in the latest reading.|Keine verbundenen Geräte in der letzten Messung.|Di pîvana dawî de amûra girêdayî tune.
متصل مسبقاً|Already connected|Bereits verbunden|Jixwe girêdayî
مصدر|Source|Quelle|Çavkanî
ملف|Profile|Profil|Profîl
يفتح الرابط صفحة الراوتر في المتصفح. للتحكم من اللوحة اتصل بـ|The link opens the router page in your browser. To control it from the dashboard, connect to|Der Link öffnet die Routerseite im Browser. Zur Steuerung über die Übersicht verbinden mit|Girêdan rûpela routerê di gerokê de vedike. Ji bo kontrolê ji panelê girêdayî bibe bi
٧ أيام|7 days|7 Tage|7 roj
أدخل رابط|Enter link|Link eingeben|Girêdanê binivîse
أعد فتح البرنامج عبر|Reopen the app using|Anwendung erneut öffnen über|Bernameyê dîsa veke bi
الحد الأقصى للملف 1 MB|Maximum file size: 1 MB|Maximale Dateigröße: 1 MB|Mezinahiya herî zêde: 1 MB
القائمة أكبر من 1 MB|List exceeds 1 MB|Liste überschreitet 1 MB|Lîste ji 1 MB zêdetir e
زمن الاستجابة المتاح من|Latency available from|Verfügbare Latenz aus|Dema bersiva berdest ji
أثناء الاختبار؛ لا يتضمن قياساً مستقلاً لفقد الحزم.|during the test; no independent packet loss measurement.|während des Tests; keine separate Paketverlustmessung.|di testê de; pîvana serbixwe ya windabûna paketan tune.
التوقيت حسب ساعة الكمبيوتر. يلزم كابل شبكة وأن يبقى الكمبيوتر مستيقظاً والبرنامج قيد التشغيل حتى بعد تسجيل الخروج. إذا توقف البرنامج أثناء الإيقاف قد تحتاج زر الواي فاي في الراوتر لتشغيله. لجدول دائم افتح|Schedule follows the computer clock. A wired connection and an awake computer with the app running are required, even after sign-out. If the app stops while Wi-Fi is disabled, use the router's Wi-Fi button to restore it. For a permanent schedule, open|Zeitplan folgt der Computeruhr. LAN-Verbindung, wacher Computer und laufende App sind auch nach Abmeldung erforderlich. Stoppt die App bei deaktiviertem WLAN, die WLAN-Taste des Routers nutzen. Für dauerhaften Zeitplan öffnen|Bername li gorî saeta komputerê ye. Kablo, komputerê şiyar û bernameya çalak pêwîst in, heta piştî derketinê. Ger bername raweste, bişkoka Wi-Fi ya routerê bikar bîne. Ji bo bernameya domdar veke
؟ قد ينقطع اتصال الضيوف أيضاً. يبدأ فوراً إن كنت ضمن الفترة. سيحتفظ البرنامج باتصال الراوتر في الذاكرة حتى الإلغاء أو إنهاء البرنامج.|? Guest Wi-Fi may also disconnect. If within the scheduled period, the action starts immediately. The app retains the router connection in memory until cancellation or exit.|? Gast-WLAN kann ebenfalls getrennt werden. Innerhalb des Zeitraums beginnt die Aktion sofort. Die App hält die Routerverbindung bis Abbruch oder Beenden im Speicher.|? Tora mêvanan jî dibe ku qut bibe. Di heyamê de yekser dest pê dike. Bername girêdana routerê heta betal kirin an derketinê di bîrê de digire.
إعادة المعاينة|Reset demo|Demo zurücksetzen|Pêşandanê ji nû ve bike
رجوع للاتصال|Return to connection|Zurück zur Verbindung|Vegere girêdanê
اتصل بالشبكة|Connected to the network|Mit dem Netzwerk verbunden|Bi torê ve girêdayî bû
انقطع الاتصال|Connection lost|Verbindung getrennt|Girêdan qut bû
المرجع|Reference|Referenz|Referans
تنزيل التحديث|Download update|Update herunterladen|Nûvekirinê daxîne
بصمة الملف SHA-256|File checksum SHA-256|Dateiprüfsumme SHA-256|Kontrola pelê SHA-256
`.trim().split('\n').map(x=>x.split('|'));

const catalog=new Map(rows.filter(r=>r.length===4&&r.every(v=>v.trim())).map(([ar,...v])=>[ar,v]));
const original=new WeakMap(), attributes=new WeakMap();
let lang='ar';try{lang=localStorage.getItem('miroLanguage')||'ar'}catch{}
const langs=['ar','en','de','ku'];if(!langs.includes(lang))lang='ar';
const normalize=s=>s.normalize('NFC').replace(/[\u064B-\u065F\u0670]/g,'').trim().replace(/\s+/g,' ');
const canonical=new Map([...catalog].map(([k,v])=>[normalize(k),v]));
const escapePattern=s=>s.replace(/[.*+?^\${}()|[\]\\]/g,'\\$&');
const keys=[...catalog.keys()].sort((a,b)=>b.length-a.length);
const phrases=new RegExp('(?<![\\p{L}\\p{M}])(?:'+keys.map(escapePattern).join('|')+')(?![\\p{L}\\p{M}])','gu');
function tr(value){
 const s=String(value??'');if(lang==='ar'||!/\p{Script=Arabic}/u.test(s))return s;
 const idx=langs.indexOf(lang)-1,trim=s.trim(),direct=catalog.get(trim)||canonical.get(normalize(trim));
 if(direct)return s.replace(trim,direct[idx]);
 return s.replace(phrases,k=>catalog.get(k)[idx]);
}
window.miroT=tr;window.miroLocale=()=>({ar:'ar-EG',en:'en-GB',de:'de-DE',ku:'ku-TR'})[lang];
const skip='script,style,bdi,[data-no-i18n],svg';
function translate(root){
 if(root.nodeType===3){const p=root.parentElement;if(!p||p.closest(skip)||p.closest('textarea,input'))return;
  const prev=original.get(root), source=prev&&root.data===prev.last?prev.source:root.data;
  if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.value=p.value;
  const next=tr(source);original.set(root,{source,last:next});if(root.data!==next)root.data=next;return;
 }
 if(root.nodeType!==1||root.closest(skip))return;
 const prev=attributes.get(root)||{};
 for(const a of ['title','placeholder','aria-label','alt','aria-description']){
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
 translate(document.body);window.miroLanguageChanged?.(v);
}
window.miroSetLanguage=setLanguage;window.miroLocaleCatalogSize=catalog.size;
function start(){setLanguage(lang);document.addEventListener('change',e=>{if(e.target.matches('.language-choice'))setLanguage(e.target.value)});
 new MutationObserver(records=>{for(const r of records){if(r.type==='characterData'||r.type==='attributes')translate(r.target);else for(const n of r.addedNodes)translate(n)}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','placeholder','aria-label','alt','aria-description']});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
