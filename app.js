'use strict';

function miroDialog(kind,message,initial=''){
 const d=$('miroDialog');
 if(!d||d.open)return Promise.resolve(kind==='prompt'?null:false);
 return new Promise(resolve=>{
  const field=$('miroDialogInput'),form=$('miroDialogForm'),ok=$('miroDialogOk'),cancel=$('miroDialogCancel');
  const promptMode=kind==='prompt',notice=kind==='notice';
  $('miroDialogTitle').textContent=promptMode?(message==='اسم التصنيف'?'تصنيف جديد':message==='اسم الشبكة'?'تعديل اسم الشبكة':message==='تسمية محلية للجهاز'?'تعديل اسم الجهاز':'إدخال البيانات'):notice?'تنبيه':'تأكيد الإجراء';
  $('miroDialogMessage').textContent=String(message);
  $('miroDialogMark').textContent=promptMode?'✎':notice?'!':'?';
  field.hidden=!promptMode;field.disabled=!promptMode;field.value=promptMode?String(initial??''):'';
  field.maxLength=message==='اسم التصنيف'?60:2048;
  cancel.hidden=notice;ok.textContent=promptMode?'حفظ':notice?'حسناً':'تأكيد';
  let completed=false;
  const finish=value=>{
   if(completed)return;completed=true;
   form.onsubmit=null;cancel.onclick=null;d.oncancel=null;d.onclose=null;
   if(d.open)d.close();resolve(value)
  };
  form.onsubmit=e=>{e.preventDefault();finish(promptMode?field.value:true)};
  cancel.onclick=()=>finish(promptMode?null:false);
  d.oncancel=e=>{e.preventDefault();finish(promptMode?null:false)};
  d.onclose=()=>finish(promptMode?null:false);
  d.showModal();
  if(promptMode){field.focus();field.select()}else if(notice)ok.focus();else cancel.focus()
 })
}
function uiPrompt(message,initial=''){return miroDialog('prompt',message,initial)}
function uiConfirm(message){return miroDialog('confirm',message)}
function uiAlert(message){return miroDialog('notice',message)}

const $=id=>document.getElementById(id), key=location.hash.slice(1)||sessionStorage.getItem('miroSession');
if(key)sessionStorage.setItem('miroSession',key);
history.replaceState(null,'','/');
if(!key){$('err').textContent='أعد فتح البرنامج عبر Start-Miro.cmd';$('connect').disabled=true}
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
let net,db,busy=false,tab='dashboard',view=localStorage.deviceView||'grid',timer,last=Date.now(),samples=[],stamp=0,stale=false;
const when=t=>new Date(t).toLocaleString(window.miroLocale?.()||'ar-EG',{dateStyle:'medium',timeStyle:'short'}), id=d=>d.mac||d.ip||d.name, title=d=>db.alias[id(d)]||d.name;
const label=d=>d.wan==='granted'?'مسموح':d.wan==='denied'?'محجوب':'غير معروف';
const badge=(s,c)=>`<span class="badge badge-${c}">${esc(s)}</span>`;
const btn=(t,fn,c='')=>`<button class="btn ${c}" onclick="${fn}">${esc(t)}</button>`;
const card=(t,v)=>`<div class="card"><div class="stat-label">${esc(t)}</div><div class="stat-value">${esc(v)}</div></div>`;
function size(){ $('appFrame').dataset.platform=innerWidth<851?'android':'windows' }
onresize=size;size();
function theme(){let mode=localStorage.mode||'dark';document.body.dataset.mode=mode==='system'?(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark'):mode;document.body.dataset.concept=localStorage.concept||'concept1';document.body.style.setProperty('--gold',localStorage.gold||'');palette()}
theme();matchMedia('(prefers-color-scheme:light)').onchange=theme;
async function api(op,args={}){
 const res=await fetch('/api',{method:'POST',headers:{'X-Key':key,'Content-Type':'application/json'},body:JSON.stringify({op,sid:net?.sid,...args})});
 if(!res.ok)throw Error('افتح البرنامج من ملف التشغيل مجدداً');
 let r=await res.json();if(r.error)throw Error(r.error);return r
}
let savedStateText='',savedStateUid='';
function save(){
 try{
  if(db.days)db.logs=db.logs.filter(l=>l.at>Date.now()-db.days*86400000);
  const data=JSON.stringify(db);
  if(!window.demo&&(savedStateUid!==net.uid||savedStateText!==data)){
   // A local, authenticated transaction must finish before the UI reports success.
   const req=new XMLHttpRequest();
   req.open('POST','/api',false);
   req.setRequestHeader('X-Key',key);req.setRequestHeader('Content-Type','application/json');
   req.send(JSON.stringify({op:'saveLocalState',sid:net.sid,state:db}));
   if(req.status!==200||JSON.parse(req.responseText).saved!==true)throw Error('Local save failed');
   savedStateUid=net.uid;savedStateText=data;
  }
  try{localStorage['net'+net.uid]=data}catch(e){if(window.demo)throw e}
  return true
 }catch(e){if($('msg'))$('msg').textContent='تعذر حفظ البيانات. أعد المحاولة.';return false}
}
function eventLog(d,type,silent=false){db.logs.unshift({silent,at:Math.max(Date.now(),(db.read||0)+1),name:title(d),id:id(d),type});db.logs.length=Math.min(5000,db.logs.length)}
function apply(r){
 if(!net){const selected=$('known').value,alias=known[selected];
 if(alias&&alias.ip===r.ip&&!selected.startsWith('new')&&selected!==r.uid){api('logout').catch(()=>{});throw Error('هوية الراوتر مختلفة عن الشبكة المحفوظة. تحقق من اتصالك.')}
 let old=null;try{old=JSON.parse(localStorage['net'+r.uid]||'null')}catch{}
 db=r.localState||old||{logs:[],alias:{},rules:[],kids:[],seen:{},name:'شبكتي'};samples=[];
 if(r.localState){savedStateUid=r.uid;savedStateText=JSON.stringify(r.localState)}
 else{savedStateUid='';savedStateText=''}
 if(alias&&alias.ip===r.ip&&selected.startsWith('new')){db.name=alias.name;known[r.uid]=alias;delete known[selected]}
 }
 stamp=Date.now();stale=false;
 const baseline=!Object.keys(db.seen).length;
 db.removed=(db.removed||[]).filter(k=>!r.devices.some(d=>d.online&&id(d)===k));
 for(const d of r.devices)ingest(d);
 for(let d of r.devices){let old=db.seen[id(d)];if(old===undefined||old.online!==d.online)eventLog(d,old===undefined?'أول رصد':'تغيّر الاتصال · '+(d.online?'متصل':'غير متصل'),baseline||(!old&&!d.online));
 db.seen[id(d)]={online:d.online,at:d.online?stamp:old?.at}}
 if(r.totals.length===2){samples.push([stamp,...r.totals]);if(samples.length>120)samples.shift()}
 net=r;remember();save();header()
}
function header(){
 $('signal').classList.toggle('old',stale||!!net.missing);
 if($('fresh'))$('fresh').textContent=stale?'تعذّر التحديث':net.missing?'قراءة جزئية':'تحديث تلقائي كل ٣٠ ثانية أثناء العرض';

 $('model').toggleAttribute('data-no-i18n',db.name!=='شبكتي');$('model').textContent=db.name;
 $('routerName').textContent=$('sideModel').textContent=net.model;
 $('linkStatus').textContent=$('sideStatus').textContent=window.demo?'معاينة تجريبية':stale?'تعذّر التحديث':net.missing?'قراءة جزئية':'اتصال محلي';
 $('linkStatus').className='badge '+(stale||net.missing||window.demo?'badge-amber':'badge-online');
 $('stamp').textContent=net.ip+' · '+when(stamp)+(stale?' · بيانات قديمة':'')+(net.missing?' · قائمة جزئية، سجلات متخطاة: '+net.missing+' · حدّث القائمة':'');
 $('blockedCounterBadge').textContent=net.devices.filter(d=>d.wan==='denied').length;
 $('blockedCounterBadge').title='أجهزة محجوبة عن الإنترنت';
 $('blockedCounterBadge').hidden=+$('blockedCounterBadge').textContent===0;
 $('notifBadge').textContent=db.logs.filter(unread).length;
 $('noticeTotal').textContent=$('notifBadge').textContent;
 $('notifBadge').hidden=+$('notifBadge').textContent===0;
}
$('login').onsubmit=async e=>{e.preventDefault();if(!$('loginLinkPanel').hidden){openLoginRemote();return}if(busy)return;busy=true;$('connect').disabled=true;$('err').textContent='جارٍ قراءة الأجهزة…';
 try{apply(await api('login',{ip:$('ip').value.trim(),user:$('user').value.trim(),password:$('pass').value}));$('pass').value='';$('login').hidden=true;$('appFrame').hidden=false;last=Date.now();showTab('dashboard');timer=setInterval(()=>{if(Date.now()-last>840000)logout();else if(!document.hidden&&!$('detail').open)refresh(true)},30000)}
 catch(e){$('err').textContent=e.message}finally{busy=false;$('connect').disabled=false}}
for(let t of ['pointerdown','keydown','scroll'])addEventListener(t,()=>last=Date.now(),true);
async function logout(){if(busy)return;speedRun?.abort();clearInterval(timer);busy=true;try{await api('logout')}finally{location.reload()}}
async function refresh(auto=false){
 if(busy||!net||$('screenLock').open||$('miroDialog')?.open)return;busy=true;$('refreshBtn').disabled=true;$('refreshBtn').textContent='جارٍ التحديث…';const wasStale=stale;
 try{apply(await api('refresh'));if((!auto||wasStale)&&savedStateUid===net.uid&&savedStateText===JSON.stringify(db))$('msg').textContent='';if(tab==='devices')list();else if(tab==='router')readRadios();else if(tab==='guest')wifiPage();else if(tab==='parental'&&!document.querySelector('.profiles[open]')&&!$('child').value)familyPanel();else if(tab==='logs')renderLogs();else if(['dashboard','stats','topology','notifications','diagnostics'].includes(tab))render()}
 catch(e){stale=true;header();if(tab==='devices')list();else if(tab==='dashboard'||tab==='stats')render();$('msg').textContent=e.message}finally{busy=false;$('refreshBtn').disabled=false;$('refreshBtn').textContent='تحديث الأجهزة'}}
async function showTab(t){if(tab==='speed'){if(t==='speed')return;speedRun?.abort()}if(tab==='filtering'&&t===tab)return;if(tab==='filtering'&&editing&&t!=='filtering'&&!await uiConfirm('تجاهل تعديلات المسودة؟'))return;tab=t;document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x.dataset.tab===t||(x.dataset.tab==='settings'&&['notifications','router','security','backup','appearance','updates'].includes(t))));$('page').hidden=t==='filtering';$('filters').hidden=t!=='filtering';document.querySelector('main').scrollTop=0;render();$('settingsBack').hidden=!['notifications','router','security','backup','appearance','updates'].includes(t)}
function logs(rows){return rows.map(l=>`<div class="rule-item"><strong data-no-i18n>${esc(l.name)}</strong><span ${l.source==='router'?'data-no-i18n':''}>${esc(l.type)}</span><small>${when(l.at)}</small></div>`).join('')||'لا توجد أحداث مطابقة'}
function pinned(d){return (db.favorites||[]).includes(id(d))}
function pin(i){
 const d=net.devices[i],k=id(d);
 db.favorites=pinned(d)?db.favorites.filter(x=>x!==k):[...(db.favorites||[]),k];
 save();$('detail').close();if(tab==='devices')list();else render()
}
function details(i){if(busy)return;let d=net.devices[i];$('inside').innerHTML=`<div class="row spread"><h2>${identity(d)}</h2>${badge(d.online?'متصل':'غير متصل',d.online?'online':'offline')}</div><br><p dir="ltr">${esc(d.ip)} · ${esc(d.mac)}</p>${typePicker(d)}<p>الإنترنت · ${label(d)}</p>${meterInfo(d).html}<br><div class="row">${btn(pinned(d)?'إزالة التثبيت':'تثبيت في الأعلى','pin('+i+')')}${btn('تغيير الاسم' ,'renameDevice('+i+')')} ${btn(db.kids.includes(id(d))?'إزالة من الأطفال':'إضافة لمجموعة الأطفال','kid('+i+')')}${d.mac?btn('مجموعات الحجب','deviceGroups('+i+')','btn-gold')+btn('إعداد فلتر مواقع لهذا الجهاز','deviceRule('+i+')'):''}</div><br><h3>آخر نشاط مسجّل</h3><br>${logs(db.logs.filter(l=>l.id===id(d)).slice(0,20))}`;bindType(d);$('detail').showModal()}
function kid(i){let k=id(net.devices[i]);db.kids=db.kids.includes(k)?db.kids.filter(a=>a!==k):db.kids.concat(k);save();$('detail').close();render()}
async function renameDevice(i){let d=net.devices[i],v=await uiPrompt('تسمية محلية للجهاز',title(d));if(v?.trim()){db.alias[id(d)]=v.trim().slice(0,60);save();$('detail').close();render()}}
function chooseFilter(f){$('f').value=f;list()}
function list(){
 document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filter===$('f').value)));
 $('gridBtn').setAttribute('aria-pressed',String(view==='grid'));$('listBtn').setAttribute('aria-pressed',String(view==='list'));
 const q=$('q').value.trim().toLowerCase(),f=$('f').value,order=$('orderBy').value;
 const sortKey=d=>order==='speed'?meterInfo(d).current:order==='week'?meterInfo(d).week:Number(pinned(d));
 $('deviceCoverage').innerHTML=coverage();
 $('cleanup').innerHTML=f==='removed'?btn('استعادة الكل','archive(-1,true)'):btn('حذف كل غير المتصلين','archive(-1)','btn-danger');
 $('items').className=view==='grid'?'grid-cards':'list';
 const rows=net.devices.map((d,i)=>({d,i})).filter(({d})=>(removed(d)===(f==='removed'))&&[title(d),d.name,d.ip,d.mac].join(' ').toLowerCase().includes(q)&&(!f||f==='removed'||f==='on'&&d.online||f==='off'&&!d.online||f==='kids'&&db.kids.includes(id(d))||f==='pinned'&&pinned(d)||f===d.wan)).sort((a,b)=>sortKey(b.d)-sortKey(a.d)||Number(b.d.online)-Number(a.d.online)||title(a.d).localeCompare(title(b.d),'ar')).map(({d,i})=>{
 let blocked=d.wan==='denied',flag=['1','true'].includes(d.flag),seen=db.seen[id(d)].at;
 const actions=`${!d.online?btn(removed(d)?'استعادة':'حذف من القائمة','archive('+i+','+removed(d)+')'):''}${btn('التفاصيل','details('+i+')')}${d.online&&d.ip&&d.mac&&d.flag&&!stale?btn(flag?'رفع الحجب':'حجب الإنترنت','change('+i+','+!flag+')',flag?'btn-success':'btn-danger'):''}${blocked&&!flag?'<small>راجع قيود ملف الوصول</small>':''}`;
 if(view==='list')return `<tr><td><strong>${identity(d)}</strong><br><small>${esc(d.kind)}</small></td><td dir="ltr">${esc(d.ip||'—')}<br><small>${esc(d.mac)}</small></td><td>${badge(d.online?'متصل':'غير متصل',d.online?'online':'offline')}</td><td>${badge(label(d),blocked?'blocked':d.wan==='granted'?'online':'offline')}</td><td style="min-width:215px">${meterInfo(d).html}</td><td><div class="toolbar">${actions}</div></td></tr>`;
 return `<article class="card node" style="border-color:var(--${blocked?'red':d.online?'green':'border-subtle'})"><div class="row spread"><strong>${pinned(d)?'★ ':''}${identity(d)}</strong>${badge(d.online?'متصل':'غير متصل',d.online?'online':'offline')}</div><div class="meta-row"><bdi>IP · ${esc(d.ip||'—')}</bdi><bdi>MAC · ${esc(d.mac||'—')}</bdi>${esc(d.kind)}</div><div class="row">الإنترنت ${badge(label(d),blocked?'blocked':d.wan==='granted'?'online':'offline')}${!d.online&&seen?'<small>'+when(seen)+'</small>':''}</div>${meterInfo(d).html}<div class="row">${actions}</div></article>`});
 $('items').innerHTML=!rows.length?'لا توجد أجهزة مطابقة':view==='grid'?rows.join(''):'<div class="card table-wrap"><table><thead><tr><th>الجهاز</th><th>IP / MAC</th><th>الشبكة</th><th>الإنترنت</th><th>السرعة والاستهلاك</th><th>إجراءات</th></tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';
 $('matches').textContent=rows.length+' من '+net.devices.filter(d=>removed(d)===(f==='removed')).length+' في القائمة · '+net.devices.filter(removed).length+' محذوفة محلياً';localStorage.deviceView=view
}
async function change(i,block){
 if(busy||stale)return;
 let d=net.devices[i],verb=block?'حجب الإنترنت':'رفع الحجب';
 if(!await uiConfirm(verb+' عن '+title(d)+'؟\n'+d.ip+' · '+d.mac+'\n'+(block?'يستمر حتى ترفعه يدوياً.':'')))return;
 if(busy||stale||!net.devices.some(x=>x.mac===d.mac&&x.ip===d.ip&&x.online))return uiAlert('تغيّرت حالة الجهاز. حدّث القائمة أولاً.');busy=true;$('msg').textContent='جارٍ التأكد من هوية الجهاز وحالة الإنترنت…';
 try{let r=await api('access',{ip:d.ip,mac:d.mac,block});Object.assign(d,r);let result=r.confirmed?'أكّد الراوتر '+verb:'لم يؤكد الراوتر التغيير. الحالة '+label(d);eventLog(d,result);$('msg').textContent=title(d)+' · '+result}
 catch(e){d.wan=d.flag='';eventLog(d,'تعذر التأكيد · '+verb);$('msg').textContent=e.message+' — حدّث القائمة للتأكد'}
 finally{busy=false;save();header();if(tab==='devices')list();else render()}}
function deviceRule(i){resetRule();
 const d=net.devices[i];
 if(!d.mac||removed(d))return uiAlert('استعد الجهاز من القائمة المحذوفة أولاً');
 $('detail').close();
 showTab('filtering');
 document.querySelector('[name=targetScope][value=selected]').checked=true;
 togglePicker(true);
 document.querySelectorAll('#filterDevicePicker input').forEach(x=>x.checked=x.value===d.mac);pickerSearch();
 $('newDomain').focus()
}
function togglePicker(v){$('filterDevicePicker').hidden=!v;$('pickerSearch').hidden=!v;pickerSearch()}
function selectGroupDevices(g){document.querySelector('[name=targetScope][value=selected]').checked=true;document.querySelectorAll('#filterDevicePicker input').forEach(x=>x.checked=g==='kids'&&db.kids.includes(x.value));togglePicker(true)}
function addFilterRule(){
 let domain=$('newDomain').value.trim().toLowerCase();
 try{domain=new URL(domain.includes('://')?domain:'https://'+domain).hostname;if(domain.length>253||!domain.includes('.')||!domain.split('.').every(x=>/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/.test(x)))throw Error()}catch{return uiAlert('أدخل اسم موقع صحيح')}
 const all=document.querySelector('[name=targetScope]:checked').value==='all',ids=all?[]:Array.from(document.querySelectorAll('#filterDevicePicker input:checked'),x=>x.value);
 if(!all&&!ids.length)return uiAlert('اختر جهازاً واحداً على الأقل');
 const entry={domain,ids,action:$('newRuleAction').value,cat:$('newCategory').value,time:$('newSchedule').value,at:Date.now()};
 const same=r=>r!==editing&&r.domain===domain&&r.time===entry.time&&(!ids.length||!r.ids.length||r.ids.some(k=>ids.includes(k)));
 if(db.rules.some(same))return uiAlert('توجد مسودة لنفس الموقع والتوقيت تشمل جهازاً من اختيارك. عدّل المسودة الحالية.');
 if(editing)db.rules[db.rules.indexOf(editing)]=entry;else db.rules.unshift(entry);eventLog({name:domain},'حفظ مسودة موقع');header();
 save();resetRule();$('ruleQuery').value='';rules()
}
async function removeRule(i){const r=db.rules[i];if(r&&await uiConfirm('حذف المسودة؟')){const at=db.rules.indexOf(r);if(at<0)return;if(editing===r)resetRule();db.rules.splice(at,1);save();rules()}}
function rules(){$('rulesContainer').innerHTML=db.rules.map((r,i)=>!r.domain.includes($('ruleQuery').value.toLowerCase().trim())?'':`<div class="rule-item"><div><strong>${esc(r.domain)}</strong> ${badge(r.action==='block'?'مسودة حجب':'مسودة سماح','amber')}<p>${esc(r.ids.length?r.ids.map(k=>db.alias[k]||net.devices.find(d=>id(d)===k)?.name||k).join('، '):'كل الأجهزة')}</p><small>${esc(r.cat+' · '+(r.time==='حجب دائم (24/7)'?'طوال اليوم':r.time))} · ${when(r.at)}</small></div><div class="row">${btn('تعديل','editRule('+i+')')+btn('ربط بملف الراوتر','linkRule('+i+')')+btn('حذف','removeRule('+i+')','btn-danger')}</div></div>`).join('')||'لا توجد مسودات مطابقة'}
function filterLogs(){const q=$('search').value.toLowerCase(),day=$('day').value;$('history').innerHTML=logs(db.logs.filter(l=>(l.name+' '+l.type).toLowerCase().includes(q)&&(!day||new Date(l.at).toDateString()===new Date(day+'T12:00').toDateString())))}
async function prune(){if(await uiConfirm('حذف الأحداث الأقدم من ٧ أيام لهذه الشبكة؟')){db.logs=db.logs.filter(l=>Date.now()-l.at<604800000);save();header();filterLogs()}}
async function renameNet(){let n=await uiPrompt('اسم الشبكة',db.name);if(n?.trim()){db.name=n.trim().slice(0,48);save();header();render()}}
function readAll(){for(const l of db.logs)l.read=true;db.read=Math.max(db.read||0,...db.logs.map(l=>l.at));save();header();render()}
function appearance(k,v){localStorage[k]=v;theme()}
function stats(){
 const a=samples.at(-2),b=samples.at(-1),speed=i=>a&&b[i]>=a[i]&&b[0]>a[0]?((b[i]-a[i])*8/(b[0]-a[0])/1000).toFixed(2)+' Mbps':'—';
 let rates=samples.slice(1).map((x,i)=>Math.max(0,x[1]-samples[i][1])*8/Math.max(1,x[0]-samples[i][0])/1000);
 return `<div class="grid-2">${card('متوسط التحميل',speed(1))}${card('متوسط الرفع',speed(2))}</div><div class="card"><div class="card-title">التحميل خلال الجلسة</div>${rates.length?'<div dir="ltr" style="display:flex;align-items:end;gap:3px;height:110px">'+rates.map(v=>'<div title="'+v.toFixed(2)+' Mbps" style="flex:1;background:var(--gold);height:'+Math.max(1,v/Math.max(1,...rates)*100)+'%"></div>').join('')+'</div>':b?'بانتظار القراءة التالية…':'لم تتوفر عدادات مرور البيانات.'}<small>تقدير من فرق عدادات الشبكة بين تحديثين.</small></div>`
}
function render(){
 let p=$('page'),on=net.devices.filter(d=>d.online),blocked=on.filter(d=>d.wan==='denied'),router=`<a href="http://${esc(net.ip)}/" target="_blank" rel="noopener noreferrer">فتح إعدادات FRITZ!Box ↗</a>`;
 let name=document.querySelector('[data-tab="'+tab+'"] span').dataset.arLabel||document.querySelector('[data-tab="'+tab+'"] span').textContent;
 let html=`<h2>${esc(name)}</h2>`;
 const tmpl=$('v2-'+tab);
 if(tmpl){
 p.replaceChildren(tmpl.content.cloneNode(true));
 if(tab==='appearance'){
 $('pickCard').value=localStorage.surface||'#12203b';$('pickGold').value=localStorage.gold||'#d4af37';
 html=''
 }else{
 ({networks:networkCards,parental:familyPanel,stats:report,topology:mapDevices,
 logs:()=>{$('autoPruneSelect').value=db.days||0;renderLogs()},
 notifications:()=>{$('notificationsList').innerHTML=inbox()}})[tab]();return
 }}
 switch(tab){
 case 'dashboard':dashboard(p);return;
 case 'devices':p.innerHTML=html+`<div class="row"><input class="input" style="flex:1" id="q" oninput="list()" placeholder="اسم الجهاز أو IP أو MAC"><select class="select" id="f" onchange="list()"><option value="">كل الأجهزة</option><option value="pinned">المثبّتة</option><option value="kids">مجموعة الأطفال</option><option value="on">متصل</option><option value="off">غير متصل</option><option value="removed">المحذوفة محلياً</option><option value="denied">محجوب</option><option value="granted">مسموح</option></select><select id="orderBy" class="select" aria-label="ترتيب الأجهزة" onchange="list()"><option value="">المثبّتة أولاً</option><option value="speed">الأعلى سحباً الآن</option><option value="week">الأعلى استهلاكاً خلال ٧ أيام</option></select></div><div class="row spread"><div class="segments"><button data-filter="" onclick="chooseFilter('')">الكل</button><button data-filter="on" onclick="chooseFilter('on')">متصل</button><button data-filter="off" onclick="chooseFilter('off')">غير متصل</button><button data-filter="denied" onclick="chooseFilter('denied')">محجوب</button></div><div class="segments"><button id="gridBtn" onclick="view='grid';list()">بطاقات</button><button id="listBtn" onclick="view='list';list()">جدول</button></div></div><div class="row spread"><div id="deviceCoverage"></div><div id="cleanup"></div></div><p class="muted" id="matches"  aria-live="polite"></p><div id="items"></div>`;list();return;
 case 'filtering':$('openFilters').href='http://'+net.ip+'/#/filter';editing=null;$('filterDevicePicker').innerHTML=net.devices.filter(d=>d.mac&&!removed(d)).sort((a,b)=>Number(b.online)-Number(a.online)).map(d=>`<label class="pick-item"><input type="checkbox" value="${esc(id(d))}">${identity(d)}<span class="pick-meta"><bdi>${esc(d.ip||d.mac)}</bdi>${badge(d.online?'متصل':'غير متصل',d.online?'online':'offline')}</span></label>`).join('');resetRule();rules();return;
 case 'appearance':html+=`<div class="card row">${['تلقائي','داكن','فاتح'].map((t,i)=>btn(t,"appearance('mode','"+['system','dark','light'][i]+"')")).join('')}<label>لون التمييز <input type="color" value="${esc(localStorage.gold||'#d4af37')}" oninput="appearance('gold',this.value)"></label>${btn('استعادة الذهبي',"appearance('gold','')")}</div><div class="card row">${['التنفيذي','الزجاجي','المعياري'].map((t,i)=>btn(t,"appearance('concept','concept"+(i+1)+"')")).join('')}</div>`;break;
 case 'speed':p.innerHTML=html;speedView(p);return;
 case 'diagnostics':p.innerHTML=html;renderDiagnostics(p);return;
 case 'settings':p.innerHTML=html;renderSettings(p);return;
 case 'updates':p.innerHTML=html+'<div id="updatePanel"></div>';updatePanel();return;
 case 'security':html+=extra(tab);break;
 case 'backup':html+=extra(tab);break;
 case 'guest':case 'automation':
  p.innerHTML=html+'<div class="card" id="wifiBody"></div><div class="toolbar">'+btn('تحديث الحالة','wifiPage()')+router+'</div>';wifiPage();return
 case 'router':p.innerHTML=html+extra('router')+'<div class="card" id="radioInfo"></div>';readRadios();return
 }
 if(tab==='appearance')p.insertAdjacentHTML('beforeend',html);else p.innerHTML=html
}
