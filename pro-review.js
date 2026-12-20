
// Review 3 — dashboard, local policy catalogue and event centre.
const baseDashboard=dashboard,baseRender=render,baseApply=apply,baseRules=rules,baseReset=resetRule,baseEdit=editRule;

const dashNames=['ملخص الشبكة','حركة الإنترنت','مركز التحكم','الأجهزة المتصلة','أعلى استهلاك حالي','آخر الأحداث وحالة الشبكة'];
const dashDefault=[0,1,2,4,5,3];
function dashPreference(){
 const old=db.dashLayout||{},valid=n=>Number.isInteger(n)&&n>=0&&n<dashNames.length;
 let order=[...new Set((old.order||[]).filter(valid))];
 if(!order.length)order=[...dashDefault];
 else for(const i of dashDefault)if(!order.includes(i)){const at=order.indexOf(3);if(i!==3&&at>=0)order.splice(at,0,i);else order.push(i)}
 return {order,hidden:(old.hidden||[]).filter(valid)}
}
function proDashboardLayout(p){
 const grid=p.children[1],parts=[p.children[0],grid.children[0],grid.children[1],p.children[2]];
 const pref=dashPreference(),row=document.createElement('div');
 row.className='row spread pro-title';row.innerHTML='<h2>نظرة عامة على الشبكة</h2>'+btn('تخصيص اللوحة','customDashboard()');p.prepend(row);
 const panel=parts[2],recent=$('dashRecentLogs'),shortcuts=panel.children[1];
 panel.querySelector('.card-title').textContent='مركز التحكم';
 shortcuts.classList.add('pro-shortcuts');
 shortcuts.insertAdjacentHTML('beforeend',btn('اختبار السرعة',"showTab('speed')")+btn('شبكة الضيوف',"showTab('guest')"));
 const live=net.devices.filter(x=>x.online&&!removed(x)),rank=live.map(d=>({d,m:meterInfo(d)})).filter(x=>x.m.current>=0).sort((a,b)=>b.m.current-a.m.current).slice(0,5);
 const blocked=live.filter(d=>d.wan==='denied').length,lastSpeed=db.speedHistory?.[0];
 recent.innerHTML='<div class="pro-status-grid">'+[['متصلة',live.length],['محجوبة',blocked],['مجموعة الأطفال',db.kids.length]].map(([t,n])=>'<div><small>'+t+'</small><b>'+n+'</b></div>').join('')+'</div>';
 const rankPanel=document.createElement('div');rankPanel.className='card';rankPanel.innerHTML='<div class="row spread"><h3>أعلى استهلاك حالي</h3>'+btn('كل القياسات',"showTab('stats')")+'</div><small>الأجهزة التي تتوفر لها عينات فقط · Mbps</small>'+
 (rank.length?rank.map(({d,m})=>'<div class="pro-compact-rank"><strong>'+identity(d)+'</strong><div class="pro-track"><i style="width:'+100*m.current/Math.max(1,rank[0].m.current)+'%"></i></div><bdi>'+ (m.current*8/1e6).toFixed(2)+' Mbps</bdi></div>').join(''):'<div class="pro-empty"><strong>لا توجد قياسات فردية حالياً</strong><p>ستظهر هنا عند توفرها من الراوتر.</p></div>');
 const activity=document.createElement('div');activity.className='card pro-dash-activity';
 activity.innerHTML='<div class="row spread"><h3>آخر الأحداث</h3>'+btn('فتح السجل',"showTab('logs')")+'</div>'+ (db.logs.length?logs(db.logs.slice(0,2)):'<div class="pro-empty">لا توجد أحداث مسجلة</div>')+
 '<div class="row spread pro-dash-status"><div><strong>شبكة الضيوف</strong><small id="dashGuestStatus">'+esc(net.guestStatus||'تحتاج قراءة حالة الراوتر')+'</small></div>'+btn('قراءة الحالة','dashGuest()')+'</div>'+
 '<div class="row spread pro-dash-status"><div><strong>آخر اختبار للسرعة</strong><small>'+ (lastSpeed?esc(when(lastSpeed.at)):'لم يتم حفظ اختبار بعد')+'</small></div><bdi>'+ (lastSpeed?esc(lastSpeed.down)+' ↓ / '+esc(lastSpeed.up??'—')+' ↑ Mbps':'—')+'</bdi></div>';
 parts.push(rankPanel,activity);
 const container=document.createElement('div');container.className='pro-dashboard-grid';grid.before(container);
 for(const i of pref.order){const node=parts[i];node.classList.add('pro-panel');node.dataset.section=i;node.hidden=pref.hidden.includes(i);container.append(node)}
 grid.remove();
}
dashboard=function(p){baseDashboard(p);proDashboardLayout(p)};
function customDashboard(){
 const pref=dashPreference();
 popup('<h2>تخصيص لوحة التحكم</h2>'+pref.order.map((k,i)=>'<div class="switch-row"><strong>'+dashNames[k]+'</strong><div class="row">'+btn(pref.hidden.includes(k)?'إظهار':'إخفاء','changeDash('+k+',0)')+btn('↑','changeDash('+k+',-1)')+btn('↓','changeDash('+k+',1)')+'</div></div>').join('')+btn('استعادة الترتيب الأصلي','restoreDash()','btn-gold'));
}
function changeDash(k,delta){
 const p=db.dashLayout=dashPreference(),i=p.order.indexOf(k);
 if(!delta)p.hidden=p.hidden.includes(k)?p.hidden.filter(x=>x!==k):[...p.hidden,k];
 else if(i+delta>=0&&i+delta<p.order.length)[p.order[i],p.order[i+delta]]=[p.order[i+delta],p.order[i]];
 save();dashboard($('page'));customDashboard()
}
function restoreDash(){delete db.dashLayout;save();dashboard($('page'));customDashboard()}

const eventLabels={connect:'اتصال',disconnect:'انقطاع',block:'حجب الإنترنت',unblock:'رفع الحجب',site_block:'فلترة',error:'خطأ',system:'النظام',router:'الراوتر'};
function eventKind(l){return l.source==='router'?'router':/تعذّر|تعذر|فشل|لم يتأكد|لم يؤكد/.test(l.type)?'error':/غير متصل|انقطع/.test(l.type)?'disconnect':/متصل|اتصل/.test(l.type)?'connect':/رفع الحجب/.test(l.type)?'unblock':/حجب الإنترنت/.test(l.type)?'block':/ملف|مسودة|جدول|فلترة/.test(l.type)?'site_block':'system'}
function localDay(t){const d=new Date(t);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function eventRows(){
 const q=$('logSearch').value.toLowerCase(),f=$('logTypeFilter').value,start=$('logDate').value,end=$('logEnd').value;
 return db.logs.map((l,i)=>({l,i,k:eventKind(l)})).filter(({l,k})=>{const day=localDay(l.at);return (!start||day>=start)&&(!end||day<=end)&&(f==='all'||f===k)&&(l.name+' '+l.type).toLowerCase().includes(q)})
}
function setLogRange(n){
 const d=new Date(),end=localDay(d);d.setDate(d.getDate()-(n===-1?1:Math.max(0,n-1)));
 $('logDate').value=n?localDay(d):'';$('logEnd').value=n===-1?localDay(d):n?end:'';renderLogs()
}
function setupLogs(){
 const bar=$('logSearch').parentElement;
 if($('logEnd'))return;
 bar.insertAdjacentHTML('beforebegin','<div id="eventSummary" class="pro-event-summary"></div><div class="row pro-log-tools">'+[[-1,'الأمس'],[1,'اليوم'],[7,'7 أيام'],[30,'30 يوماً'],[0,'كل الفترات']].map(([n,t])=>btn(t,'setLogRange('+n+')')).join('')+btn('تصدير النتائج CSV','exportEvents()')+btn('حذف المحدد','deleteSelectedEvents()','btn-danger')+'</div>');
 $('logDate').insertAdjacentHTML('beforebegin','<label class="pro-date">من التاريخ<input type="date" id="logStartTemp" hidden></label>');
 const label=$('logStartTemp').parentElement;$('logStartTemp').remove();label.append($('logDate'));
 label.insertAdjacentHTML('afterend','<label class="pro-date">إلى التاريخ<input type="date" id="logEnd" class="input" onchange="renderLogs()"></label>');
 $('logTypeFilter').insertAdjacentHTML('beforeend','<option value="error">أخطاء</option><option value="router">سجل الراوتر</option>');
 const head=$('logsTableBody').parentElement.querySelector('thead tr');head.insertAdjacentHTML('afterbegin','<th><input type="checkbox" aria-label="تحديد نتائج الصفحة" onchange="document.querySelectorAll(\'#logsTableBody input\').forEach(x=>x.checked=this.checked)"></th>');
 $('logsTableBody').closest('.card').insertAdjacentHTML('beforeend','<p class="muted" id="eventFoot"></p>');
}
renderLogs=function(){
 setupLogs();const rows=eventRows(),end=$('logEnd').value,start=$('logDate').value;
 $('eventSummary').innerHTML=[['الأحداث المطابقة',rows.length],['اتصال',rows.filter(x=>x.k==='connect').length],['انقطاع',rows.filter(x=>x.k==='disconnect').length],['تنفيذ وأخطاء',rows.filter(x=>['block','unblock','site_block','error'].includes(x.k)).length]].map(([t,v])=>card(t,v)).join('');
 $('logsTableBody').innerHTML=(start&&end&&start>end)?'<tr><td colspan="6">تاريخ النهاية أسبق من البداية</td></tr>':rows.slice(0,500).map(({l,i,k})=>'<tr><td><input type="checkbox" value="'+i+'" aria-label="تحديد الحدث"></td><td><strong>'+esc(l.name)+'</strong><br><small>'+esc(l.source==='router'?'الراوتر':l.silent?'رصد أولي':'البرنامج')+'</small></td><td>'+badge(eventLabels[k],k==='error'||k==='block'?'blocked':k==='connect'?'online':'gold')+'</td><td>'+esc(l.type)+'</td><td><bdi>'+esc(when(l.at))+'</bdi></td><td>'+btn('التفاصيل','eventDetail('+i+')')+'</td></tr>').join('')||'<tr><td colspan="6"><div class="pro-empty"><strong>لا توجد أحداث في هذه الفترة</strong><p>غيّر الفلاتر أو انتظر نشاط الشبكة.</p></div></td></tr>';
 $('eventFoot').textContent='عرض '+Math.min(rows.length,500)+' من '+rows.length+' · '+(net.routerLogStatus==='ok'?'تمت قراءة السجل المتاح من الراوتر':net.routerLogStatus==='failed'?'تعذر قراءة سجل الراوتر':'سجل محلي حتى تتوفر قراءة الراوتر');
}
function eventDetail(i){const l=db.logs[i];if(!l)return;popup('<h2>'+esc(l.name)+'</h2><p>'+esc(l.type)+'</p><p>'+esc(when(l.at))+'</p>'+btn('حذف الحدث','$(\'detail\').close();eraseLog('+i+')','btn-danger'))}
async function deleteSelectedEvents(){const selected=new Set([...document.querySelectorAll('#logsTableBody input:checked')].map(x=>db.logs[+x.value]).filter(Boolean));if(selected.size&&await uiConfirm('حذف '+selected.size+' حدثاً من السجل المحلي؟')){db.logs=db.logs.filter(x=>!selected.has(x));save();header();renderLogs()}}
function csvCell(s){s=String(s??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}
function downloadLocal(name,content,type){const url=URL.createObjectURL(new Blob([content],{type})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function exportEvents(){downloadLocal('Miro-events-'+localDay(Date.now())+'.csv','\uFEFF'+[['المصدر','نوع الحدث','التفاصيل','التاريخ'],...eventRows().map(({l,k})=>[l.name,eventLabels[k],l.type,new Date(l.at).toISOString()])].map(r=>r.map(csvCell).join(',')).join('\r\n'),'text/csv;charset=utf-8')}
function importRouterEvents(raw){
 if(!raw)return;
 const seen=new Set(db.routerSeen||[]);
 for(const line of raw.split(/\r?\n/)){
  const m=line.match(/^\s*(\d{2})\.(\d{2})\.(\d{2}|\d{4})\s+(\d{2}):(\d{2}):(\d{2})\s+(.*)/);
  if(!m||seen.has(line))continue;
  const at=new Date(+m[3]+(m[3].length===2?2000:0),+m[2]-1,+m[1],+m[4],+m[5],+m[6]).getTime();
  if(!Number.isFinite(at))continue;
  seen.add(line);db.logs.push({at,name:'FRITZ!Box',id:'router',source:'router',type:m[7],silent:true})
 }
 db.routerSeen=[...seen].slice(-15000);db.logs.sort((a,b)=>b.at-a.at);db.logs.length=Math.min(5000,db.logs.length)
}
apply=function(r){baseApply(r);importRouterEvents(r.routerLog);save();header();if(!window.demo)refreshDueSources()};

// Catalogue remains local until a supported router operation is verified.
const defaultCategories={'محتوى عام':[],'فيديو وترفيه':['youtube.com','netflix.com','twitch.tv'],'تواصل اجتماعي':['facebook.com','instagram.com','tiktok.com','snapchat.com','x.com'],'ألعاب إلكترونية':['roblox.com','steampowered.com'],'محتوى للبالغين':[],'مقامرة':[]};
const categoryData=()=>db.catalogue||=Object.fromEntries(Object.entries(defaultCategories).map(([k,v])=>[k,{manual:[...v],fetched:[],excluded:[],hours:0}]));
function domainList(text){
 const result=new Set();
 for(let token of text.split(/[\r\n,;\s]+/)){token=token.trim();if(!token||token.startsWith('#'))continue;
  try{const u=new URL(token.includes('://')?token:'https://'+token);const d=u.hostname.toLowerCase().replace(/^\*\./,'').replace(/\.$/,'');if(u.username||u.password||!d.includes('.')||d.length>253||!/[a-z]/i.test(d)||!d.split('.').every(x=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(x)))continue;result.add(d)}catch{}
 }
 return [...result]
}
function parseList(text){return domainList(text.split(/\r?\n/).map(x=>x.split('#')[0].trim()).join('\n'))}
function catDomains(c){return [...new Set([...(c.manual||[]),...(c.fetched||[])])].filter(x=>!(c.excluded||[]).includes(x)).sort()}
let proFilterTab='sites';
function filterWorkspace(){
 const filters=$('filters');if(!$('proFilterNav')){
  const host=document.createElement('div');host.id='proFilterNav';filters.insertBefore(host,$('filterContent'));
  host.innerHTML='<div id="filterSummary" class="pro-event-summary"></div><div class="pro-tabs">'+[['sites','المواقع والقواعد'],['categories','التصنيفات'],['devices','الأجهزة والمجموعات'],['schedule','الجدولة'],['exceptions','الاستثناءات'],['history','سجل الحجب'],['sources','مصادر القوائم']].map(([k,t])=>'<button class="btn" data-policy="'+k+'" onclick="filterTab(\''+k+'\')">'+t+'</button>').join('')+'</div><div id="policyPanel"></div>';
  $('newDomain').outerHTML='<textarea class="input" dir="ltr" id="newDomain" rows="3" placeholder="example.com · موقع بكل سطر"></textarea>';
  $('newSchedule').insertAdjacentHTML('beforeend','<option value="custom">فترة مخصصة</option>');
  $('newSchedule').onchange=()=>{$('customPolicyTime').hidden=$('newSchedule').value!=='custom'};
  $('newSchedule').parentElement.insertAdjacentHTML('afterend','<label>الأولوية<select class="select" id="policyPriority"><option value="0">عادية</option><option value="10">مرتفعة</option><option value="20">عاجلة</option></select></label>');
  $('newSchedule').closest('.policy').insertAdjacentHTML('afterend','<div id="customPolicyTime" class="row" hidden><label>من <input type="time" class="input" id="policyStart" value="22:00"></label><label>إلى <input type="time" class="input" id="policyEnd" value="06:00"></label>'+['إثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت','أحد'].map((d,i)=>'<label><input type="checkbox" name="policyDay" checked value="'+i+'">'+d+'</label>').join('')+'</div>');
 }
 updateCategories();filterTab(proFilterTab)
}
function updateCategories(){const old=$('newCategory').value;$('newCategory').innerHTML=Object.keys(categoryData()).map(c=>'<option>'+esc(c)+'</option>').join('');if(Object.hasOwn(categoryData(),old))$('newCategory').value=old}
function filterTab(t){proFilterTab=t;$('filterContent').hidden=t!=='sites';$('policyPanel').hidden=t==='sites';document.querySelectorAll('[data-policy]').forEach(x=>x.classList.toggle('active',x.dataset.policy===t));filterSummary();
 const panel=$('policyPanel'),cats=Object.entries(categoryData());
 if(t==='categories')panel.innerHTML='<div class="card"><div class="row spread"><h3>مكتبة التصنيفات</h3>'+btn('تصنيف جديد','newCat()','btn-gold')+'</div><div class="pro-cat-grid">'+cats.map(([n,c],i)=>'<div class="pro-mini"><strong>'+esc(n)+'</strong><p>'+catDomains(c).length+' موقع</p>'+btn('إدارة المواقع','editCat('+i+')')+btn('إعداد قاعدة','categoryRule('+i+')','btn-gold')+'</div>').join('')+'</div></div>';
 if(t==='sources')panel.innerHTML='<div class="card"><h3>مصادر القوائم</h3><p class="muted">ملفات TXT من GitHub Raw أو استيراد محلي. التحديث يغيّر المكتبة فقط، ولا يغيّر الراوتر أو القواعد المحفوظة تلقائياً.</p><div class="pro-cat-grid">'+cats.map(([n,c],i)=>'<div class="pro-mini"><strong>'+esc(n)+'</strong><small>'+esc(c.url||'لا يوجد مصدر خارجي')+'</small><p>'+esc(c.status||'لم يتم التحديث')+(c.updated?' · '+esc(when(c.updated)):'')+'</p>'+btn('إعداد المصدر','sourceSettings('+i+')')+btn('تحديث الآن','updateSource('+i+')')+'</div>').join('')+'</div></div>';
 if(t==='devices')panel.innerHTML='<div class="card"><h3>الأجهزة والقواعد المرتبطة</h3>'+net.devices.filter(d=>!removed(d)&&d.mac).map(d=>'<div class="switch-row"><strong>'+identity(d)+'</strong><span>'+db.rules.filter(r=>!r.ids.length||r.ids.includes(id(d))).length+' قاعدة محلية</span>'+btn('إضافة قاعدة','deviceRule('+net.devices.indexOf(d)+')')+'</div>').join('')+'</div>';
 if(t==='schedule'||t==='exceptions')panel.innerHTML='<div class="card"><h3>'+(t==='schedule'?'جداول القواعد المحلية':'استثناءات المواقع المحلية')+'</h3>'+db.rules.map((r,i)=>({r,i})).filter(({r})=>t==='schedule'?r.time!=='حجب دائم (24/7)':r.action==='allow').map(({r,i})=>'<div class="switch-row"><strong>'+esc(r.domain)+'</strong><span>'+esc(r.time)+'</span>'+btn('تعديل','openRule('+i+')')+'</div>').join('')+'</div>';
 if(t==='history')panel.innerHTML='<div class="card"><div class="row spread"><h3>أحداث الفلترة المسجلة</h3>'+btn('السجل الكامل',"showTab('logs')")+'</div>'+logs(db.logs.filter(l=>eventKind(l)==='site_block').slice(0,100))+'</div>';
}
function filterSummary(){$('filterSummary').innerHTML=[['القواعد المحلية',db.rules.length],['التصنيفات',Object.keys(categoryData()).length],['استثناءات',db.rules.filter(r=>r.action==='allow').length],['تطبيق الحجب مؤكد','غير متاح للتحقق']].map(([k,v])=>card(k,v)).join('')}
async function newCat(){const n=(await uiPrompt('اسم التصنيف'))?.trim();if(Object.keys(categoryData()).length>=30)return uiAlert('حد التصنيفات 30');if(n===undefined)return;if(!n||n.length>60||Object.hasOwn(categoryData(),n)||['__proto__','constructor','prototype'].includes(n))return uiAlert('أدخل اسم تصنيف جديد وغير مكرر.');categoryData()[n]={manual:[],fetched:[],excluded:[],hours:0};save();updateCategories();filterTab('categories')}
function catAt(i){return Object.entries(categoryData())[i]}
function editCat(i){const [n,c]=catAt(i);popup('<h2>'+esc(n)+'</h2><p>'+catDomains(c).length+' موقع · يمكن تعديل القائمة المجمعة محلياً</p><textarea id="catText" class="input" dir="ltr" rows="14" style="width:100%">'+esc(catDomains(c).join('\n'))+'</textarea><div class="row"><input type="file" id="catFile" accept=".txt,.csv" onchange="importCatFile()">'+btn('حفظ القائمة','saveCat('+i+')','btn-gold')+btn('تصدير','exportCat('+i+')')+'</div>')}
async function importCatFile(){const f=$('catFile').files[0];if(!f||f.size>1000000)return uiAlert('الحد الأقصى للملف 1 MB');$('catText').value+='\n'+(await f.text())}
function saveCat(i){const [n,c]=catAt(i),list=parseList($('catText').value);if(list.length>10000)return uiAlert('حد التصنيف 10000 موقع');if(Object.values(categoryData()).reduce((a,x)=>a+(x===c?0:catDomains(x).length),0)+list.length>20000)return uiAlert('حد المكتبة 20000 موقع');c.manual=list.filter(x=>!c.fetched.includes(x));c.excluded=c.fetched.filter(x=>!list.includes(x));save();$('detail').close();filterTab('categories')}
function exportCat(i){downloadLocal('Miro-category.txt',catDomains(catAt(i)[1]).join('\n'),'text/plain')}
function categoryRule(i){const [n,c]=catAt(i),list=catDomains(c);if(!list.length)return uiAlert('أضف مواقع إلى التصنيف أولاً');if(list.length>100)return uiAlert('اختر حتى 100 موقع في القاعدة الواحدة لتجنب تجاوز سعة التخزين');filterTab('sites');resetRule();$('newCategory').value=n;$('newDomain').value=list.join('\n');$('newDomain').focus()}
function openRule(i){filterTab('sites');editRule(i)}
function sourceURL(raw){if(!raw)return '';try{const u=new URL(raw);return u.protocol==='https:'&&u.hostname==='raw.githubusercontent.com'&&!u.port&&!u.username&&!u.password&&!u.search&&!u.hash&&/^\/[\w.-]+\/[\w.-]+\/[\w./-]+\.txt$/.test(u.pathname)?u.href:null}catch{return null}}
function sourceSettings(i){const [n,c]=catAt(i);popup('<h2>مصدر '+esc(n)+'</h2><p>اختر قائمة نصية مجانية مرخّصة. مصدر جاهز للتواصل الاجتماعي: <a target="_blank" rel="noopener noreferrer" href="https://github.com/hagezi/dns-blocklists">HaGeZi</a>. راجع الترخيص والمحتوى قبل الاستخدام.</p><input class="input" id="sourceURL" dir="ltr" style="width:100%" value="'+esc(c.url||'')+'" placeholder="https://raw.githubusercontent.com/.../list.txt"><button class="btn" onclick="document.getElementById(&quot;sourceURL&quot;).value=&quot;https://raw.githubusercontent.com/hagezi/dns-blocklists/main/wildcard/social-onlydomains.txt&quot;">اختيار HaGeZi Social (GPL-3.0)</button><label>التحديث <select class="select" id="sourceHours">'+[0,24,168,720].map(h=>'<option value="'+h+'" '+(h===(c.hours||0)?'selected':'')+'>'+({0:'يدوي',24:'يومي',168:'أسبوعي',720:'شهري'})[h]+'</option>').join('')+'</select></label>'+btn('حفظ المصدر','saveSource('+i+')','btn-gold'))}
function saveSource(i){const c=catAt(i)[1],u=sourceURL($('sourceURL').value.trim());if(u===null)return uiAlert('أدخل رابط TXT من GitHub Raw عبر HTTPS');if(c.url!==u){c.updated=0;c.status='بانتظار تحديث'}c.url=u;c.hours=+$('sourceHours').value;save();$('detail').close();filterTab('sources')}
let sourceBusy=false;
async function updateSource(i,quiet=false){
 if(window.demo||sourceBusy)return;const [name,c]=catAt(i),u=sourceURL(c.url);if(!u){if(!quiet)uiAlert('اضبط المصدر أولاً');return}
 const currentDB=db;sourceBusy=true;c.attempt=Date.now();
 try{const res=await fetch(u,{redirect:'error',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000),cache:'no-store'});if(!res.ok)throw Error('HTTP '+res.status);const reader=res.body.getReader(),dec=new TextDecoder();let size=0,s='';try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>1000000)throw Error('القائمة أكبر من 1 MB');s+=dec.decode(value,{stream:true})}s+=dec.decode()}finally{await reader.cancel().catch(()=>{})}
 const list=parseList(s);if(!list.length||list.length>10000)throw Error('القائمة فارغة أو تتجاوز 10000 موقع');if(db!==currentDB||c.url!==u)return;if(Object.values(categoryData()).reduce((a,x)=>a+(x===c?0:catDomains(x).length),0)+list.length>20000)throw Error('حد المكتبة 20000 موقع');c.fetched=list;c.updated=Date.now();c.status='تم تحديث المكتبة';}
 catch(e){c.status='تعذّر التحديث: '+e.message}finally{sourceBusy=false;if(db===currentDB){save();if(tab==='filtering'&&proFilterTab==='sources')filterTab('sources')}}
}
function refreshDueSources(){if(sourceBusy)return;const i=Object.values(categoryData()).findIndex(c=>c.url&&c.hours&&Date.now()-Math.max(c.updated||0,c.attempt||0)>=c.hours*3600000);if(i>=0)updateSource(i,true)}
resetRule=function(){baseReset();if($('policyPriority'))$('policyPriority').value='0';if($('customPolicyTime'))$('customPolicyTime').hidden=true;if($('newSchedule').value==='custom')$('newSchedule').selectedIndex=0};
editRule=function(i){baseEdit(i);const r=db.rules[i];if($('policyPriority'))$('policyPriority').value=String(r.priority||0);if(r.custom&&$('customPolicyTime')){$('newSchedule').value='custom';$('customPolicyTime').hidden=false;$('policyStart').value=r.custom.start;$('policyEnd').value=r.custom.end;document.querySelectorAll('[name=policyDay]').forEach(x=>x.checked=r.custom.days.includes(+x.value))}};
addFilterRule=async function(){
 const domains=domainList($('newDomain').value);if(!domains.length||domains.length>100)return uiAlert('أدخل من 1 إلى 100 اسم موقع صحيح');
 const all=document.querySelector('[name=targetScope]:checked').value==='all',ids=all?[]:[...document.querySelectorAll('#filterDevicePicker input:checked')].map(x=>x.value);
 if(!all&&!ids.length)return uiAlert('اختر جهازاً واحداً على الأقل');
 if(editing&&domains.length!==1)return uiAlert('تعديل قاعدة واحدة يقبل موقعاً واحداً');
 const action=$('newRuleAction').value,cat=$('newCategory').value,priority=+$('policyPriority').value,custom=$('newSchedule').value==='custom'?{start:$('policyStart').value,end:$('policyEnd').value,days:[...document.querySelectorAll('[name=policyDay]:checked')].map(x=>+x.value)}:null;
 if(custom&&(!custom.start||!custom.end||custom.start===custom.end||!custom.days.length))return uiAlert('حدد الأيام والوقت بشكل صحيح');
 const time=custom?custom.start+' – '+custom.end+' · '+custom.days.map(i=>['إثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت','أحد'][i]).join('، '):$('newSchedule').value;
 const overlaps=r=>r!==editing&&domains.includes(r.domain)&&(!ids.length||!r.ids.length||r.ids.some(k=>ids.includes(k)));
 if(db.rules.some(r=>overlaps(r)&&r.action===action&&r.time===time))return uiAlert('توجد قاعدة مطابقة، عدّلها أولاً');
 if(db.rules.some(r=>overlaps(r)&&r.action!==action)&&!await uiConfirm('يوجد تعارض في الحجب والسماح لنفس الموقع والأجهزة. الأولوية محلية ولا يتأكد تطبيقها في الراوتر. حفظ المسودة؟'))return;
 const entries=domains.map(domain=>({domain,ids,action,cat,time,priority,custom,at:Date.now()}));
 if(editing)db.rules[db.rules.indexOf(editing)]=entries[0];else db.rules.unshift(...entries);
 eventLog({name:domains.length===1?domains[0]:cat+' ('+domains.length+')'},'حفظ مسودة موقع');save();header();resetRule();$('ruleQuery').value='';rules()
};
rules=function(){
 const q=$('ruleQuery').value.trim().toLowerCase();
 $('rulesContainer').innerHTML=db.rules.map((r,i)=>{
  if(!(r.domain+' '+r.cat+' '+r.time).toLowerCase().includes(q))return '';
  const targets=r.ids.length?r.ids.map(k=>db.alias[k]||net.devices.find(d=>id(d)===k)?.name||k).join('، '):'كل الأجهزة';
  return '<div class="rule-item"><div><strong><bdi>'+esc(r.domain)+'</bdi></strong> '+badge(r.action==='block'?'مسودة حجب':'مسودة سماح','amber')+'<p>'+esc(targets)+'</p><small>'+esc(r.cat+' · '+r.time)+' · أولوية '+(r.priority||0)+' · '+esc(when(r.at))+'</small>'+(r.profileNote?'<p class="muted">'+esc(r.profileNote)+'</p>':'')+'</div><div class="row">'+btn('تعديل','editRule('+i+')')+btn('ربط بملف الراوتر','linkRule('+i+')')+btn('حذف','removeRule('+i+')','btn-danger')+'</div></div>'
 }).join('')||'<p class="muted">لا توجد قواعد مطابقة.</p>';
 if($('filterSummary'))filterSummary()
};
const oldDeviceRule=deviceRule;
deviceRule=function(i){oldDeviceRule(i);if(tab==='filtering')filterTab('sites')};
render=function(){baseRender();if(tab==='filtering')filterWorkspace()};

async function dashGuest(){
 if(window.demo||busy)return;busy=true;const original=net;
 try{const rows=(await api('radios')).rows.filter(x=>x.role==='guest');const r=rows.length===1?rows[0]:null;original.guestStatus=r?(r.ssid+' · '+(['1','true'].includes(r.enabled)?'مفعلة':['0','false'].includes(r.enabled)?'متوقفة':'الحالة غير معروفة')):'لم يحدد الراوتر شبكة الضيوف';}
 catch{original.guestStatus='تعذر قراءة الحالة'}finally{busy=false;if(net===original&&$('dashGuestStatus'))$('dashGuestStatus').textContent=original.guestStatus}
}
