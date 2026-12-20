const fs=require('fs'),vm=require('vm'),assert=require('assert');
const body={nodeType:1,closest(){return null},hasAttribute(){return false},childNodes:[]};
const doc={readyState:'loading',documentElement:{},body,querySelectorAll(){return[]},addEventListener(){}};
const storage={getItem(){return 'ar'},setItem(k,v){this[k]=v}};
const ctx=vm.createContext({window:{},document:doc,localStorage:storage,console});vm.runInContext(fs.readFileSync('i18n.js','utf8'),ctx);
const w=ctx.window;console.log('Catalog entries:',w.miroLocaleCatalogSize);
const samples=['إعادة المعاينة','رجوع للاتصال','اتصل بالشبكة','انقطع الاتصال','المرجع','القواعد المحلية','التصنيفات','استثناءات','تطبيق الحجب مؤكد','غير متاح للتحقق','المواقع والقواعد','الأجهزة والمجموعات','الجدولة','الاستثناءات','سجل الحجب','مصادر القوائم','الأولوية','عادية','0 أجهزة محددة','هاتف','كمبيوتر','غير محدد','example.com · موقع بكل سطر','تصنيف جديد','حذف المسودة؟','آخر الأحداث وحالة الشبكة','أوافق على نشر عنوان IP العام ونتائج الاختبار ضمن بيانات M-Lab البحثية.','رفض الراوتر الطلب 713 SpecifiedArrayIndexInvalid','FRITZ!Box 7590 AX','192.168.178.1','Miro-Home'];
for (const lang of ['en','de','ku']) {
 w.miroSetLanguage(lang);assert.equal(doc.documentElement.dir,'ltr');
 for(const s of samples){const out=w.miroT(s);assert(!/\p{Script=Arabic}/u.test(out),lang+': '+s+' => '+out)}
 assert.equal(w.miroT('FRITZ!Box 7590 AX'),'FRITZ!Box 7590 AX');
 assert.equal(w.miroT('192.168.178.1'),'192.168.178.1');
 assert.equal(w.miroT('Miro-Home'),'Miro-Home');
}
w.miroSetLanguage('ar');assert.equal(doc.documentElement.dir,'rtl');for(const s of samples)assert.equal(w.miroT(s),s);
console.log('PASS: marked screenshot, important dialogs, privacy consent, router error code, switching and directions');
