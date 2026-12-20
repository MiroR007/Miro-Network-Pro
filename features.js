const known=JSON.parse(localStorage.getItem('miroNetworks')||'{}');
if(key){
 const ipInput=$('ip');
 const detect=document.createElement('button');
 detect.type='button';detect.className='btn';detect.textContent='اكتشاف عنوان الراوتر';
 ipInput.after(detect);
 detect.onclick=async()=>{
  try{
   const result=await api('gateway');
   if(!result.ip)throw Error('أدخل عنوان الراوتر يدوياً');
   ipInput.value=result.ip;$('pass').value='';
   $('err').textContent='عنوان البوابة المقترح '+result.ip+' · تأكد منه قبل تسجيل الدخول'
  }catch(e){$('err').textContent=e.message}
 }
}
function remember(){
 known[net.uid]={name:db.name,ip:net.ip,model:net.model,vpn:known[net.uid]?.vpn,remote:known[net.uid]?.remote||safeRemote($('loginRemoteUrl')?.value.trim()||'')||'',count:net.devices.length,rules:db.rules.length,logs:db.logs.length};
 try{localStorage.setItem('miroNetworks',JSON.stringify(known))}catch{}
}
if(Object.keys(known).length){
 $('known').hidden=false;
 $('known').innerHTML='<option value="">شبكة محفوظة أو عنوان جديد</option>'+Object.entries(known).map(([k,x])=>`<option data-no-i18n value="${esc(k)}">${esc(x.name)} · ${esc(x.ip)}</option>`).join('');
 $('known').onchange=()=>{if($('known').value)$('ip').value=known[$('known').value].ip;$('pass').value='';updateLoginRemote()}
}
if(!window.demo&&known[sessionStorage.nextNetwork]){$('known').value=sessionStorage.nextNetwork;$('known').onchange();sessionStorage.removeItem('nextNetwork')}
function dashboard(p){
 p.replaceChildren($('homeV2').content.cloneNode(true));
 let online=net.devices.filter(x=>x.online),series=[],sum=0;
 for(let i=1;i<samples.length;i++){
  const a=samples[i-1],b=samples[i],dt=b[0]-a[0];
  if(dt<=0||b[1]<a[1]||b[2]<a[2])continue;
  series.push([1,2].map(j=>(b[j]-a[j])*8/1000/dt));sum+=b[1]-a[1]+b[2]-a[2]
 }
 function info(k,v,sub){$(k).textContent=v;$(k).nextElementSibling.textContent=sub}
 const metered=online.filter(d=>d.meter?.pairs.at(-1)&&!stale);
 const partial=!series.length&&metered.length;
 if(partial){
  const max=Math.min(...metered.map(d=>d.meter.pairs.length));
  const first=metered[0].meter;
  if(metered.every(d=>d.meter.step===first.step&&d.meter.end===first.end)){
   for(let i=max;i>=1;i--){
    const pairs=metered.map(d=>d.meter.pairs.at(-i));
    if(pairs.some(x=>!x))continue;
    series.push([0,1].map(j=>pairs.reduce((a,x)=>a+x[j],0)*8/1e6));
    sum+=pairs.reduce((a,x)=>a+x[0]+x[1],0)*first.step
   }
  }
 }
 const r=series.at(-1);
 const times=partial?series.map((_,i)=>stamp-(series.length-1-i)*metered[0].meter.step*1000):samples.map(a=>a[0]);
 if($('chartSource'))$('chartSource').textContent=partial?'تقدير من '+metered.length+' أجهزة فقط':'خلال الجلسة';
 info('dashSpeed',r?r[0].toFixed(1)+' Mbps':'—',r?(partial?'جزئي · ':'')+'الرفع '+r[1].toFixed(1)+' Mbps':'بانتظار قراءتين من الراوتر');
 info('dashDevCount',online.length+' متصلة',net.devices.filter(x=>!x.online&&!removed(x)).length+' غير متصلة · '+online.filter(x=>x.wan==='denied').length+' محجوبة');
 info('dashUsage',r?(sum/1048576).toFixed(1)+' MB':'—',partial?'تقدير للأجهزة المقاسة فقط':'مجموع العينات المعروضة');
 info('dashRulesCount',db.rules.length+' مسودات','ملفات الوصول من قسم الرقابة الأبوية');
 let peak=Math.max(1,...series.flat());
 const path=j=>series.map((v,i)=>(i?'L':'M')+(500*(i+1)/series.length)+','+(144-132*v[j]/peak)).join(' ');
 $('traffic').innerHTML=r?`<svg viewBox="0 0 540 192" width="100%" role="img" aria-label="سرعة الشبكة بالميغابت في الثانية" direction="ltr">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1"><stop stop-color="var(--gold)" stop-opacity=".29"/><stop offset="1" stop-color="var(--gold)" stop-opacity=".01"/></linearGradient></defs>
 <g transform="translate(36 8)">${[0,1,2,3].map(n=>`<path d="M0 ${144-n*44}h500" stroke="var(--border-subtle)" stroke-dasharray="4 4"/><text x="-6" y="${148-n*44}" font-size="10" text-anchor="end" fill="var(--text-muted)">${+(peak*n/3).toFixed(1)}</text>`).join('')}
 ${[0,1].map(j=>{const line='M0 '+(144-132*series[0][j]/peak)+' '+path(j).replace('M','L');return (j?'':'<path d="'+line+' L500 144 H0Z" fill="url(#wash)"/>')+`<path d="${line}" stroke-linejoin="round" fill="none" stroke="var(--${j?'green':'gold'})" stroke-width="2.5"/><circle cx="500" cy="${144-132*r[j]/peak}" r="3" fill="var(--${j?'green':'gold'})"/>`}).join('')}
 ${[0,1,2].map(n=>`<text x="${n*248}" y="171" text-anchor="${['start','middle','end'][n]}" fill="var(--text-muted)" font-size="11">${new Date(times[Math.round((times.length-1)*n/2)]).toLocaleTimeString('en-GB')}</text>`).join('')}</g></svg>`:'<div class="muted" style="padding:46px 8px">'+(samples.length?'تظهر السرعة بعد التحديث التالي':'عدادات الشبكة غير متاحة حالياً')+'</div>';
 $('dashRecentLogs').innerHTML=logs(db.logs.slice(0,3));
 $('liveDevices').innerHTML=online.sort((a,b)=>Number(pinned(b))-Number(pinned(a))).slice(0,6).map(d=>
 `<button class="deviceLine" onclick="details(${net.devices.indexOf(d)})"><strong>${pinned(d)?'★ ':''}${identity(d)}</strong><bdi>${esc(d.ip||'—')}</bdi><small>${esc(d.kind||'—')}</small>${badge('الإنترنت · '+label(d),d.wan==='denied'?'blocked':d.wan==='granted'?'online':'offline')}<span>←</span></button>`
 ).join('')||'<p class="muted">لم تظهر أجهزة متصلة في آخر قراءة.</p>';
 header()
}
async function retention(el){
 if(+el.value&&!await uiConfirm('حذف السجلات الأقدم من المدة المحددة والاستمرار بذلك؟')){el.value=db.days||0;return}
 db.days=+el.value;save();header();filterLogs()
}
function popup(body){
 $('inside').innerHTML=body+'<br><br>';if(!$('detail').open)$('detail').showModal()
}
function routerLink(){return `<a href="http://${esc(net.ip)}/#/filter" target="_blank" rel="noopener noreferrer">فتح الفلاتر في الراوتر ↗</a>`}
function extra(t){
 let box=body=>'<div class="card">'+body+'</div>';
 if(t==='backup')return box('<h2>نسخة مشفّرة لهذه الشبكة</h2><p>تشمل السجل والأسماء والمجموعات ومسودات المواقع وتقديرات الاستهلاك. لا تتضمن كلمة مرور الراوتر أو إعداداته.</p><input class="input" type="password" id="phrase" autocomplete="new-password" placeholder="عبارة من ١٢ حرفاً على الأقل"><br><br>'+btn('حفظ نسخة','backup(false)','btn-gold')+' <input id="restoreFile" type="file" accept=".miro" hidden onchange="backup(true)">'+btn('استعادة نسخة',"document.getElementById('restoreFile').click()"));
 if(t==='security')return sessionPanel()
 return card(net.model,net.version)+box(`<a href="http://${esc(net.ip)}/" target="_blank" rel="noopener noreferrer">إعدادات الراوتر ↗</a>`)+box(routerLink())
}
let targets=[],profiles=[],selectedLocalRule=null;
async function linkRule(i){
 if(busy||stale)return uiAlert('حدّث القائمة بعد اكتمال الاتصال');
 const rule=db.rules[i];selectedLocalRule=rule||null;
 targets=net.devices.filter(d=>d.online&&d.ip&&d.mac&&(!rule?.ids.length||rule.ids.includes(id(d))));
 if(!targets.length)return uiAlert('لا يوجد جهاز محدد متصل حالياً');
 busy=true;
 try{
 profiles=(await api('profiles')).rows;
 if(!profiles.length)throw Error('لا يوجد ملف وصول متاح');
 popup(`<h2>ربط جهاز بملف وصول</h2><p>يجب إعداد ${esc(rule?.domain||'المواقع والجدول')} داخل ملف الراوتر أولاً. تطبيق الملف يستبدل قيود الجهاز الحالية كلها. لا يضيف الموقع تلقائياً.</p>${routerLink()}<br><br><select class="select" id="which">${targets.map((d,n)=>`<option data-no-i18n value="${n}">${esc(title(d))} · ${esc(d.ip)}</option>`).join('')}</select><select id="profile" class="select"><option value="">اختر ملفاً</option>${profiles.map((x,n)=>`<option data-no-i18n value="${n}">${esc(x.name)}</option>`).join('')}</select><br><br>${btn('مراجعة التغيير','assign()','btn-gold')}`)
 }catch(e){popup('<p>تعذّرت قراءة ملفات الوصول. '+esc(e.message)+'</p>'+routerLink())}finally{busy=false}
}
async function assign(){
 if(busy||!$('profile').value)return;
 busy=true;let d=targets[+$('which').value],p=profiles[+$('profile').value],args={ip:d.ip,mac:d.mac};
 try{
 let prev=(await api('current',args)).pid;
 if(!await uiConfirm(title(d)+' · '+d.ip+'\nاستبدال ملف '+(profiles.find(x=>x.pid===prev)?.name||prev)+' بملف '+p.name+' بكل قيوده؟'))return;
 let r=await api('assign',{...args,pid:p.pid,previous:prev});
 const result=r.confirmed?'أكد الراوتر تعيين الملف '+p.name:'لم يتأكد تعيين الملف';
 if(selectedLocalRule&&db.rules.includes(selectedLocalRule))selectedLocalRule.profileNote=result+' · '+title(d)+' · حجب الموقع نفسه غير متحقق';eventLog(d,result);save();header();if(tab==='filtering')rules();popup(esc(result)+'<br>تحقق من فتح الموقع على الجهاز نفسه.')
 }catch(e){popup(esc(e.message))}finally{busy=false}
}

async function backup(restore){
 const pass=$('phrase'),file=$('restoreFile'),enc=new TextEncoder();
 if(busy)return;
 if(pass.value.length<12){file.value='';return uiAlert('اكتب عبارة من ١٢ حرفاً على الأقل قبل اختيار الملف')}
 busy=true;
 try{
 const data=restore?file.files[0]:null;
 if(restore&&(!data||data.size>12000000))throw Error();
 const bytes=restore?new Uint8Array(await data.arrayBuffer()):crypto.getRandomValues(new Uint8Array(28));
 const salt=bytes.slice(0,16),iv=bytes.slice(16,28),alg={name:'AES-GCM',iv,additionalData:enc.encode('miro1:'+net.uid)};
 const base=await crypto.subtle.importKey('raw',enc.encode(pass.value),'PBKDF2',false,['deriveKey']);
 const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
 if(!restore){
 const raw=await crypto.subtle.encrypt(alg,k,enc.encode(JSON.stringify(db)));
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([salt,iv,raw]));a.download='Miro-'+new Date().toISOString().slice(0,10)+'.miro';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 }else{
 const x=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt(alg,k,bytes.slice(28))));
 if((x.removed&&!Array.isArray(x.removed))||(x.favorites&&!Array.isArray(x.favorites))||typeof x.name!=='string'||!Array.isArray(x.logs)||!x.logs.every(l=>Number.isFinite(l.at)&&typeof l.type==='string')||!Array.isArray(x.kids)||!Array.isArray(x.rules)||!x.rules.every(r=>Array.isArray(r.ids)&&typeof r.domain==='string')||!x.seen||!x.alias||![0,7,30,90].includes(x.days||0))throw Error();
 if(!await uiConfirm('استبدال الأسماء والسجلات والمسودات المحلية بالنسخة المحفوظة؟'))return;
 for(let d of net.devices)x.seen[id(d)]=db.seen[id(d)];
 const previous=db;db=x;if(!save()){db=previous;throw Error('Local save failed')}remember();header();uiAlert('تمت الاستعادة')
 }
 pass.value=''
 }catch{uiAlert('تعذّرت العملية. تأكد من عبارة التشفير والشبكة والملف ومساحة التخزين.')}finally{file.value='';busy=false}
}

function removed(d){return !d.online&&(db.removed||[]).includes(id(d))}
async function archive(i,undo=false){
 if(busy||stale)return uiAlert('انتظر اكتمال التحديث أولاً');
 const rows=(i<0?net.devices:[net.devices[i]]).filter(d=>!d.online&&removed(d)===undo);
 if(!rows.length)return uiAlert('لا توجد أجهزة مطابقة');
 if(!undo&&!await uiConfirm('حذف '+(i<0?rows.length+' من الأجهزة غير المتصلة':title(rows[0]))+' من قائمة البرنامج؟ يبقى السجل محفوظاً ويعود الجهاز عند اتصاله. لن تتغير إعدادات الراوتر.'))return;
 const keys=new Set(rows.map(id));
 const before=db.removed;
 db.removed=undo?(db.removed||[]).filter(k=>!keys.has(k)):[...new Set([...(db.removed||[]),...keys])];
 if(!save()){db.removed=before;return uiAlert('تعذر حفظ البيانات. أعد المحاولة.')}list()
}
function ingest(d){
 const m=d.meter;if(!m||!d.mac)return;
 db.traffic??={};
 const x=db.traffic[d.mac]??={end:0,days:{}};if(m.end<x.end-300&&m.end<1000000000)x.end=0;
 for(let i=0;i<m.pairs.length;i++){
  const t=m.end-(m.pairs.length-1-i)*m.step,pair=m.pairs[i];
  if(t<=x.end||!pair)continue;
  const time=new Date(Math.abs(m.end*1000-stamp)<86400000?t*1000:stamp-(m.end-t)*1000);
  const day=time.setHours(0,0,0,0);
  const v=x.days[day]??=[0,0];v[0]+=pair[0]*m.step;v[1]+=pair[1]*m.step
 }
 x.end=Math.max(x.end,m.end);
 for(const day of Object.keys(x.days))if(+day<stamp-31*86400000)delete x.days[day]
}
function meterInfo(d){
 const today=new Date(stamp);today.setHours(0,0,0,0);
 const days=db.traffic?.[d.mac]?.days||{},day=days[today.getTime()];
 today.setDate(today.getDate()-6);
 const week=Object.entries(days).filter(([k])=>+k>=+today).reduce((a,[,v])=>a+v[0]+v[1],0);
 const pair=!stale&&d.meter?.pairs.at(-1);
 const rate=v=>v<125000?(v*8/1000).toFixed(1)+' kb/s':(v*8/1e6).toFixed(2)+' Mb/s';
 const bytes=v=>v<1e6?(v/1000).toFixed(1)+' KB':v<1e9?(v/1e6).toFixed(1)+' MB':(v/1e9).toFixed(2)+' GB';
 if(!pair&&!day&&!week)return {current:-1,week:0,html:'<div class="meterNote">'+(stale?'تعذّر تحديث القياسات':d.online?'لا توجد عيّنة حالية لهذا الجهاز':'غير متصل · لا توجد بيانات محفوظة')+'</div>'};
 return {current:pair?pair[0]+pair[1]:-1,week,html:`<div class="meter"><div>تنزيل<bdi>${pair?rate(pair[0]):'—'}</bdi></div><div>رفع<bdi>${pair?rate(pair[1]):'—'}</bdi></div><div>اليوم ≈<bdi>${day?bytes(day[0]+day[1]):'—'}</bdi></div><div>٧ أيام ≈<bdi>${week||day?bytes(week):'—'}</bdi></div></div>`}
}
function usagePanel(){
 return '<div class="card"><h2>استهلاك الأجهزة</h2><p class="muted">'+esc(net.monitor||'آخر سرعة رصدها الراوتر لكل جهاز')+' · تقديرات من العينات المتاحة أثناء التشغيل. قد تكون ناقصة. الشرطة تعني غياب القياس.</p><details><summary>كيف أفعّل القياس؟</summary><p>افتح الشبكة المنزلية في الراوتر ثم تفاصيل الجهاز وفعّل «Internet-Datenraten speichern» إذا توفر. ارجع وحدّث القائمة.</p><a target="_blank" rel="noopener noreferrer" href="http://'+esc(net.ip)+'/">فتح الراوتر ↗</a>'+'</details>'+net.devices.filter(d=>!removed(d)).map(d=>({d,...meterInfo(d)})).sort((a,b)=>b.current-a.current||b.week-a.week).map(x=>'<div class="usageRow"><strong>'+esc(title(x.d))+'</strong>'+x.html+'</div>').join('')+'</div>'
}
function unread(l){return !l.read&&!l.silent&&l.at>(db.read||0)}
function markOne(i){
 db.logs[i].read=true;save();header();render()
}
function inbox(){
 const rows=db.logs.map((l,i)=>({l,i})).filter(x=>unread(x.l));
 return '<div class="row spread"><strong>'+rows.length+' غير مقروءة</strong>'+btn('سجل الأحداث',"showTab('logs')")+'</div>'+(rows.map(({l,i})=>'<div class="card row spread"><div><strong data-no-i18n>'+esc(l.name)+'</strong><p>'+esc(l.type)+'</p><small>'+when(l.at)+'</small></div>'+btn('تمت القراءة','markOne('+i+')')+'</div>').join('')||'<div class="card">قرأت كل التنبيهات. سيظهر هنا أي نشاط جديد.</div>')
}
function pickerSearch(){
 const q=$('pickerSearch').value.toLowerCase();
 document.querySelectorAll('#filterDevicePicker label').forEach(l=>l.hidden=!l.textContent.toLowerCase().includes(q));
 const n=document.querySelectorAll('#filterDevicePicker input:checked').length;
 $('picked').textContent=document.querySelector('[name=targetScope]:checked').value==='all'?'كل الأجهزة':n+' أجهزة محددة'
}
function editRule(i){
 const r=db.rules[i];
 if(r.ids.some(k=>!net.devices.some(d=>d.mac===k&&!removed(d))))return uiAlert('بعض الأجهزة غير متاحة في القائمة الحالية. حدّث القائمة أولاً.');
 $('newDomain').value=r.domain;$('newRuleAction').value=r.action;$('newCategory').value=r.cat;$('newSchedule').value=r.time;
 document.querySelector('[name=targetScope][value='+(r.ids.length?'selected':'all')+']').checked=true;
 document.querySelectorAll('#filterDevicePicker input').forEach(x=>x.checked=r.ids.includes(x.value));
 $('pickerSearch').value='';togglePicker(!!r.ids.length);$('saveRule').textContent='حفظ التعديلات';$('cancelRule').hidden=false;editing=r;$('newDomain').focus()
}
let editing=null;
function resetRule(){
 editing=null;$('saveRule').textContent='حفظ المسودة';$('cancelRule').hidden=true;$('newDomain').value='';$('pickerSearch').value='';selectGroupDevices('none')
}

function safeRemote(value){
 if(!value)return '';
 try{const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash||!u.hostname)return null;return u.href}catch{return null}
}
function updateLoginRemote(){
 const input=$('loginRemoteUrl');if(input)input.value=known[$('known').value]?.remote||'';
}
function loginMode(mode){
 const link=mode==='link';
 $('loginLinkPanel').hidden=!link;$('loginIpPanel').hidden=link;
 $('modeLink').classList.toggle('active',link);$('modeIp').classList.toggle('active',!link);
 $('modeLink').setAttribute('aria-pressed',String(link));$('modeIp').setAttribute('aria-pressed',String(!link));
 for(const k of ['ip','user','pass'])$(k).disabled=link;
 if(link)$('pass').value='';
 if($('err'))$('err').textContent='';
}
function openLoginRemote(){
 const u=safeRemote($('loginRemoteUrl').value.trim());
 if(!u){$('err').textContent='أدخل رابط HTTPS دون كلمة مرور أو رمز وصول';return}
 $('err').textContent='';
 window.open(u,'_blank','noopener,noreferrer');
}
async function editRemote(i){
 const x=Object.values(known)[i];const v=await uiPrompt('رابط الراوتر الخارجي HTTPS (اتركه فارغاً لإزالته)',x.remote||'');if(v===null)return;
 const u=safeRemote(v.trim());if(u===null)return uiAlert('أدخل رابط HTTPS دون كلمة مرور أو رمز وصول');
 x.remote=u;storeNetworks();
}
function networkCards(){
 $('networksList').innerHTML=Object.entries(known).map(([k,x],i)=>`<div class="card" style="${k===net.uid?'border-color:var(--gold)':''}"><div class="card-title"><span data-no-i18n>${esc(x.name)}</span> ${badge(k===net.uid?'نشطة':x.vpn?'VPN':'محلي',k===net.uid?'online':'gold')}</div><p>${esc(x.model)} · <bdi>${esc(x.ip)}</bdi></p><small>${x.count==null?'بانتظار أول اتصال':x.count+' أجهزة · '+x.rules+' قواعد · '+x.logs+' أحداث'}</small><div class="toolbar">${btn('تعديل الاسم','editNet('+i+')')}${btn('تعديل الرابط الخارجي','editRemote('+i+')')}${safeRemote(x.remote)?'<a class="btn" href="'+esc(safeRemote(x.remote))+'" target="_blank" rel="noopener noreferrer">فتح صفحة الراوتر الخارجية ↗</a>':''}${k===net.uid?'':btn('تفعيل الشبكة','activateNet('+i+')','btn-gold')+btn('إزالة','forgetNet('+i+')','btn-danger')}</div></div>`).join('')
}
function storeNetworks(){localStorage.setItem('miroNetworks',JSON.stringify(known));networkCards()}
function addNetwork(){
 const remote=safeRemote($('newRemote').value.trim());if(remote===null)return uiAlert('أدخل رابط HTTPS دون كلمة مرور أو رمز وصول');
 const name=$('newNetName').value.trim(),ip=$('newIp').value.trim(),model=$('newNetRouter').value.trim(),vpn=$('newNetConn').selectedIndex===1;
 if(!name||!model||!ip.split('.').every(x=>/^\d{1,3}$/.test(x)&&+x<=255&&String(+x)===x)||ip.split('.').length!==4||! /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip))return uiAlert('أدخل الاسم والموديل وعنوان الراوتر الداخلي الصحيح');
 if(Object.values(known).some(x=>x.name===name))return uiAlert('اختر اسماً مختلفاً للشبكة');
 known['new'+Date.now()]={ip,name,model,vpn,remote};storeNetworks();$('newNetName').value=$('newIp').value=$('newRemote').value=''
}
async function activateNet(i){
 if(busy)return;
 const [k,x]=Object.entries(known)[i];
 if(window.demo)return uiAlert('تبديل الراوتر متاح بعد تسجيل الدخول في البرنامج');
 if(await uiConfirm('إنهاء الجلسة الحالية والاتصال بـ '+x.name+'؟ تأكد من اتصالك بالشبكة أو VPN الخاص بها.')){sessionStorage.nextNetwork=k;logout()}
}
async function editNet(i){
 const [k,x]=Object.entries(known)[i],name=(await uiPrompt('اسم الشبكة',x.name))?.trim();
 if(!name)return;x.name=name.slice(0,48);
 if(k===net.uid){db.name=x.name;save();header()}
 else if(localStorage['net'+k]){const data=JSON.parse(localStorage['net'+k]);data.name=x.name;localStorage['net'+k]=JSON.stringify(data)}
 storeNetworks()
}
async function forgetNet(i){
 const k=Object.keys(known)[i];
 if(k!==net.uid&&await uiConfirm('إزالة الاختصار فقط؟ تبقى سجلات الشبكة محفوظة.')){delete known[k];storeNetworks()}
}
function familyPanel(){
 const pool=net.devices.filter(d=>d.mac&&!removed(d)),kids=pool.filter(d=>db.kids.includes(id(d)));
 $('familyCount').textContent=kids.length===1?'جهاز واحد':kids.length+' أجهزة';
 $('family').innerHTML=`<div class="toolbar"><select id="child" class="select"><option value="">اختر جهازاً لإضافته</option>${pool.filter(d=>!kids.includes(d)).map(d=>`<option data-no-i18n value="${net.devices.indexOf(d)}">${esc(title(d))} · ${esc(d.ip||d.mac)}</option>`).join('')}</select>${btn('إضافة إلى العائلة',"if($('child').value)familyToggle(+$('child').value)",'btn-gold')}</div>
 ${kids.map(d=>{
 const i=net.devices.indexOf(d),flag=['1','true'].includes(d.flag);
 return `<div class="switch-row"><div><strong>${identity(d)}</strong> ${badge(d.online?label(d):'غير متصل',!d.online?'offline':d.wan==='denied'?'blocked':d.wan==='granted'?'online':'amber')}<br><small>${esc(d.ip||d.mac)}</small></div><div class="toolbar">${d.online&&d.flag&&!stale?btn(flag?'رفع الحجب':'حجب الإنترنت','change('+i+','+!flag+')',flag?'btn-success':'btn-danger'):''}${d.online?btn('الوقت والقيود','readBudget('+i+')'):''}${btn('فلتر المواقع','deviceRule('+i+')')}${btn('إزالة','familyToggle('+i+')')}</div></div>`
 }).join('')||'<p class="muted">أضف أجهزة الأطفال لتظهر هنا خيارات كل جهاز.</p>'}
 <div class="switch-row"><span>تصفية المواقع لأجهزة الأطفال</span>${btn('إدارة المواقع المحجوبة',"showTab('filtering');selectGroupDevices('kids')")}</div>
 <p class="muted">إضافة جهاز للمجموعة لا تفرض قيوداً تلقائياً. حد الوقت يخص الإنترنت على الجهاز بأكمله.</p>`
}
function familyToggle(i){let k=id(net.devices[i]);db.kids=db.kids.includes(k)?db.kids.filter(a=>a!==k):db.kids.concat(k);save();familyPanel();if(document.querySelector('.profiles[open]'))schedulePanel()}
async function readBudget(i){
 if(busy||stale)return uiAlert('حدّث القائمة أولاً');
 const d=net.devices[i];busy=true;
 try{
 const x=await api('current',{ip:d.ip,mac:d.mac});
 const minutes=x=>/^\d+$/.test(x)?Math.round(+x/60)+' دقيقة':'غير متاح';
 popup('<h2>'+esc(title(d))+'</h2><p>ملف الوصول · '+esc(x.pid)+'</p><p>المستخدم اليوم · '+minutes(x.used)+'</p><p>الحد اليومي · '+(Number(x.limit)>0?minutes(x.limit):'غير محدد')+'</p>'+(x.shared?'<p>الوقت مشترك بين أجهزة الملف</p>':''))
 }catch(e){popup(esc(e.message))}finally{busy=false}
}
let scheduleList=[];
function schedulePanel(){
 $('scheduleTools').innerHTML=routerLink()+' '+btn('تحديث الجداول','fetchSchedules()');
 $('autoDevice').innerHTML='<option value="">الجهاز المتصل</option>'+net.devices.map(d=>db.kids.includes(id(d))&&d.online&&d.ip&&d.mac?`<option data-no-i18n value="${esc(d.mac)}">${esc(title(d))} · ${esc(d.ip)}</option>`:'').join('');
 fetchSchedules()
}
async function fetchSchedules(){
 const box=$('automationList');box.textContent='جارٍ قراءة جداول الراوتر…';
 try{
 const rows=(await api('profiles')).rows;
 if(box!==$('automationList'))return;
 scheduleList=rows;
 $('autoProfile').innerHTML='<option value="">ملف الوصول</option>'+rows.map((x,i)=>`<option data-no-i18n value="${i}">${esc(x.name)}</option>`).join('');
 box.innerHTML=rows.map((x,i)=>`<div class="switch-row"><div><strong>${esc(db.scheduleNames?.[x.pid]||x.name)}</strong><br><small>${esc(x.name)} · ${esc(x.pid)}</small></div><div class="toolbar">${btn('عرض الأوقات','inspectSchedule('+i+')')}${btn('اختيار',"$('autoProfile').value='"+i+"'")}</div></div>`).join('')||'لا توجد ملفات وصول متاحة'
 }catch(e){box.innerHTML=esc(e.message)+'<br>'+routerLink()}
}
async function inspectSchedule(i){
 const p=scheduleList[i];
 try{
 const data=await api('timetable',{pid:p.pid});
 const days=['الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت','الأحد'];
 popup('<h2>'+esc(p.name)+'</h2>'+ (data.points.map(([t,a])=>`<div class="switch-row"><span>${days[Math.floor(t/1440)]} <bdi>${String(Math.floor(t%1440/60)).padStart(2,'0')}:${String(t%60).padStart(2,'0')}</bdi></span>${badge(a?'بداية السماح':'بداية الحجب',a?'online':'blocked')}</div>`).join('')||'لم يرسل الراوتر فترات زمنية لهذا الملف.'))
 }catch(e){popup(esc(e.message))}
}
async function addAutomation(){
 if(busy||stale)return uiAlert('حدّث الاتصال أولاً');
 const d=net.devices.find(x=>x.mac===$('autoDevice').value&&x.online&&x.mac);
 if(!d||!db.kids.includes(id(d))||!$('autoProfile').value)return uiAlert('اختر الجهاز المتصل والجدول');
 const p=scheduleList[+$('autoProfile').value],alias=$('autoTitle').value.trim(),args={ip:d.ip,mac:d.mac};busy=true;
 try{
 const prev=await api('current',args);
 if(!await uiConfirm('تعيين جدول '+p.name+' لجهاز '+title(d)+' · '+d.ip+'؟ سيستبدل كل قيود ملف '+(scheduleList.find(x=>x.pid===prev.pid)?.name||prev.pid)))return;
 const result=await api('assign',{...args,previous:prev.pid,pid:p.pid});
 if(result.confirmed&&alias){db.scheduleNames??={};db.scheduleNames[p.pid]=alias.slice(0,60)}
 const note=result.confirmed?'أكد الراوتر تعيين الجدول '+p.name:'لم يتأكد تعيين الجدول';
 eventLog(d,note);save();header();popup(esc(note));if(tab==='parental')fetchSchedules()
 }catch(e){popup(esc(e.message))}finally{busy=false}
}

let reportPeriod='daily';
function setStatsPeriod(k){reportPeriod=k;render()}
function coverage(){
 const on=net.devices.filter(d=>d.online),n=on.filter(d=>d.meter?.pairs.at(-1)).length;
 const link=window.demo?'':`<a href="http://${esc(net.ip)}/#/online-monitor" target="_blank" rel="noopener noreferrer">فتح مراقب الإنترنت ↗</a>`;
 return stale?'القراءات قديمة · حدّث القائمة':`<div class="row">${badge('القياس الحالي '+n+' / '+on.length,n===on.length?'online':'amber')}${n<on.length?link:''}</div>${n<on.length?'<small>من Erfasste Geräte verwalten حدّد الأجهزة المطلوبة، ثم Übernehmen. انتظر وصول العينات وحدّث القائمة.</small>':''}`
}
function report(){
 const n={daily:1,weekly:7,monthly:30}[reportPeriod],start=new Date(stamp);
 start.setHours(0,0,0,0);start.setDate(start.getDate()-n+1);
 const bytes=v=>v<1e6?(v/1000).toFixed(1)+' KB':v<1e9?(v/1e6).toFixed(1)+' MB':(v/1e9).toFixed(2)+' GB';
 const rows=net.devices.map((d,i)=>{
 const days=Object.entries(db.traffic?.[d.mac]?.days||{}).filter(([t])=>+t>=+start);
 const a=days.reduce((a,[,v])=>[a[0]+v[0],a[1]+v[1]],[0,0]);
 return {d,i,down:a[0],up:a[1],sum:a[0]+a[1],have:days.length}
 }).filter(x=>!removed(x.d)).sort((a,b)=>b.sum-a.sum||b.have-a.have);
 const live=rows.filter(x=>x.have),down=live.reduce((a,x)=>a+x.down,0),up=live.reduce((a,x)=>a+x.up,0);
 document.querySelectorAll('#page .ctrl-btn').forEach((el,i)=>el.classList.toggle('active',['daily','weekly','monthly'][i]===reportPeriod));
 $('statsSummaryGrid').innerHTML=['التنزيل','الرفع','المجموع'].map((t,i)=>card(t,live.length?bytes([down,up,down+up][i]):'—')).join('');
 $('statsBarChart').innerHTML=`<div class="timeline"><span style="background:var(--gold);width:${100*down/(down+up||1)}%"></span><span style="background:var(--green);width:${100*up/(down+up||1)}%"></span></div><p class="muted">${n===1?'اليوم':'آخر '+n+' أيام'} · تقدير من العينات المسجلة فقط · ${live.length} من ${rows.length}</p><p>${esc(net.monitor||'')}</p>${coverage()}`;
 $('statsDeviceRanking').innerHTML=live.length?live.map(x=>`<div class="rank"><button onclick="details(${x.i})">${esc(title(x.d))}<br><small>تنزيل ${bytes(x.down)} · رفع ${bytes(x.up)}</small></button><div class="bar"><i style="width:${100*x.sum/(live[0].sum||1)}%"></i></div><bdi>${bytes(x.sum)}</bdi></div>`).join(''):'لا توجد قياسات فردية لهذه الفترة. تظهر سرعة الشبكة الكاملة في لوحة التحكم.';
 const rest=rows.filter(x=>!x.have);
 if(rest.length)$('statsDeviceRanking').insertAdjacentHTML('beforeend','<details><summary>بدون قياس في الفترة المحددة ('+rest.length+')</summary><div class="toolbar">'+rest.map(x=>btn(title(x.d),'details('+x.i+')')).join('')+'</div></details>')
}
function renderLogs(){
 const q=$('logSearch').value.toLowerCase(),f=$('logTypeFilter').value,day=$('logDate').value;
 const kinds={connect:'اتصال',disconnect:'انقطاع',block:'حجب',unblock:'رفع الحجب',site_block:'فلترة',system:'النظام'};
 $('logsTableBody').innerHTML=db.logs.map((l,i)=>{
 const k=/غير متصل|انقطع/.test(l.type)?'disconnect':/متصل|اتصل/.test(l.type)?'connect':/رفع الحجب/.test(l.type)?'unblock':/حجب الإنترنت/.test(l.type)?'block':/ملف|مسودة|جدول/.test(l.type)?'site_block':'system';
 if((day&&new Date(l.at).toDateString()!==new Date(day+'T12:00').toDateString())||(f!=='all'&&f!==k)||!(l.name+' '+l.type).toLowerCase().includes(q))return '';
 return `<tr><td>${esc(l.name)}</td><td>${kinds[k]}</td><td>${esc(l.type)}</td><td>${when(l.at)}</td><td>${btn('حذف','eraseLog('+i+')','btn-sm btn-danger')}</td></tr>`
 }).join('')||'<tr><td colspan="5">لا توجد أحداث مطابقة</td></tr>'
}
async function eraseLog(i){const event=db.logs[i];if((i<0||event)&&await uiConfirm(i<0?'حذف كل أحداث هذه الشبكة؟':'حذف هذا الحدث؟')){if(i<0)db.logs=[];else db.logs=db.logs.filter(x=>x!==event);save();header();renderLogs()}}
async function applyRetention(){
 const n=+$('autoPruneSelect').value;
 if(n&&!await uiConfirm('حذف ما مضى عليه '+n+' يوماً والاستمرار بتنظيف السجل؟')){$('autoPruneSelect').value=db.days||0;return}
 db.days=n;save();header();renderLogs()
}
function applyColorPreset(g,c,b){
 localStorage.gold=g;localStorage.surface=c;localStorage.canvas=b;localStorage.mode='dark';theme();render()
}
function applyCustomColors(){applyColorPreset($('pickGold').value,$('pickCard').value,localStorage.canvas||'#070d19')}
function palette(){
 for(const [k,v] of [['--bg-card',localStorage.surface],['--bg-app',localStorage.canvas]])document.body.style.setProperty(k,document.body.dataset.mode==='dark'&&v?v:'')
}
function mapDevices(){
 const list=net.devices.map((d,i)=>({d,i})).filter(x=>x.d.online),w=Math.max(620,list.length*128);
 $('topologySvgWrap').style.overflowX='auto';
 $('topologySvgWrap').innerHTML=`<svg width="100%" style="min-width:${w}px" viewBox="0 0 ${w} 270" direction="ltr"><rect x="${w/2-110}" y="22" width="220" height="62" rx="12" stroke="var(--gold)" fill="var(--bg-app)"/><text x="${w/2}" y="60" fill="var(--gold)" text-anchor="middle">${esc(net.model)}</text>${list.map(({d,i},j)=>{
 const x=(j+.5)*w/list.length,wifi=/wlan|wifi|wireless|802[.]11/i.test(d.kind),c=d.wan==='denied'?'red':wifi?'green':'gold';
 return `<path d="M${w/2} 84 L${x} 176" stroke="var(--${c})" stroke-width="2" stroke-dasharray="${wifi?'5 4':'none'}"/><g class="topo-node" tabindex="0" role="button" onclick="details(${i})" onkeydown="if(event.key==='Enter')details(${i})"><title>${esc(title(d))} · ${types[deviceType(d)][0]}</title><g transform="translate(${x-12} 146)"><rect width="24" height="24" fill="var(--bg-surface)"/><path d="${types[deviceType(d)][2]}" stroke="var(--gold)" stroke-width="1.6" fill="none"/></g><rect x="${x-58}" y="176" width="116" height="70" rx="9" stroke="var(--${c})" fill="var(--bg-surface)"/><text x="${x}" y="201" text-anchor="middle" fill="var(--text-main)" font-size="12">${esc(title(d).slice(0,13))}</text><text x="${x}" y="228" text-anchor="middle" fill="var(--text-muted)" font-size="11">${esc(d.ip)}</text></g>`
 }).join('')}</svg>`
}

async function sessionPin(unlock){
 if(busy)return;
 const el=$(unlock?'unlockCode':'sessionCode'),code=el.value.replace(/[٠-٩]/g,x=>String(x.charCodeAt(0)-1632));
 if(!unlock&&!/^[0-9]{6,12}$/.test(code)){ $('pinError').textContent='أدخل من ٦ إلى ١٢ رقماً';el.focus();return }
 busy=true;
 try{
 await api(unlock?'unlock':'lock',{code});el.value='';$('lockMsg').textContent='';
 if(unlock){$('screenLock').close();last=Date.now();$('appFrame').hidden=false}
 else{$('appFrame').hidden=true;$('screenLock').showModal();$('unlockCode').focus()}
 }catch(e){$(unlock?'lockMsg':'pinError').textContent=e.message}finally{busy=false}
}
async function readRadios(){
 const box=$('radioInfo');box.textContent='جارٍ قراءة إعدادات الشبكات اللاسلكية…';
 try{
 const infos=(await api('radios')).rows;
 box.innerHTML='<div class="card-title">📡 شبكات Wi-Fi على الراوتر</div>'+(infos.map(x=>`<div class="switch-row"><strong>${x.role==='guest'?'ضيوف · ':''}${esc(x.ssid)}</strong><span>القناة ${esc(x.channel||'—')}</span><bdi>${esc(x.security)}</bdi>${['1','true'].includes(x.enabled)?badge('مفعلة','online'):['0','false'].includes(x.enabled)?badge('متوقفة','offline'):badge('غير معروفة','amber')}</div>`).join('')||'لم يرسل الراوتر تفاصيل الشبكات')+'<p class="muted">تحكّم بشبكة الضيوف من قسم شبكة الضيوف.</p>'
 }catch(e){box.textContent=e.message}
}

const types={
 phone:['هاتف',/iphon|android|pixel|redmi|galaxy|هاتف|جوال|mobile/i,'M7 2h10v20H7z M11 19h2'],
 tablet:['جهاز لوحي',/ipad|tablet|galaxy.tab|لوحي/i,'M4 3h16v18H4z M11 18h2'],
 tv:['تلفزيون',/tizen|fernseher|smart.?tv|android.?tv|\btv\b|شاشة|تلفزيون/i,'M2 4h20v14H2z M8 21h8M12 18v3'],
 laptop:['حاسوب محمول',/laptop|notebook|macbook|محمول/i,'M4 4h16v13H4z M2 20h20'],
 pc:['كمبيوتر',/desktop|^pc-|imac|كمبيوتر|حاسوب|جهاز العمل/i,'M2 4h13v13H2z M8 17v3 M5 20h6 M18 3h4v17h-4z M20 6v1'],
 watch:['ساعة',/watch|ساعة/i,'M7 6h10q2 0 2 2v8q0 2-2 2H7q-2 0-2-2V8q0-2 2-2 M8 6V2h8v4 M8 18v4h8v-4 M12 9v3l2 1'],
 router:['راوتر أو مقوّي',/^fritz[.!-]?box|^re\d{3}|router|repeater|راوتر/i,'M2 13h20v7H2z M5 13V5 M19 13V5 M6 16h1 M10 16h1'],
 printer:['طابعة',/printer|laserjet|طابعة|epson/i,'M6 8V3h12v5 M6 17H2V8h20v9h-4 M6 14h12v7H6z'],
 console:['منصة ألعاب',/playstation|xbox|^ps[45]|ألعاب/i,'M7 7h10q4 0 5 10q0 4-5-1H7q-5 5-5 1Q3 7 7 7 M6 12h4 M8 10v4 M16 11h.2 M18 13h.2'],
 camera:['كاميرا',/camera|كاميرا/i,'M2 7h13v11H2z M15 11l7-4v11l-7-4z'],
 other:['غير محدد',/$^/,'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z']
};
function deviceType(d){
 const chosen=db.types?.[id(d)];
 return Object.hasOwn(types,chosen)?chosen:['tv','tablet','watch','laptop','console','printer','camera','router','pc','phone'].find(k=>types[k][1].test(title(d)+' '+d.name))||'other'
}
function identity(d){
 const [name,,path]=types[deviceType(d)];
 return `<span class="device-id"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg><span><bdi>${esc(title(d))}</bdi><small>${name}</small></span></span>`
}
function typePicker(d){
 return `<label class="switch-row">نوع الجهاز<select id="typeChoice" class="select"><option value="">تلقائي حسب الاسم</option>${Object.entries(types).map(([k,v])=>`<option value="${k}" ${db.types?.[id(d)]===k?'selected':''}>${v[0]}</option>`).join('')}</select></label>`
}
function bindType(d){
 $('typeChoice').onchange=e=>{
  db.types??={};db.types[id(d)]=e.target.value;save();$('detail').close();
  if(tab==='devices')list();else render()
 }
}
const wifiTime=n=>[Math.floor(n/60),n%60].map(x=>String(x).padStart(2,'0')).join(':');
const asMinutes=v=>v?Number(v.slice(0,2))*60+Number(v.slice(3)):NaN;
function previewWindow(){
 let a=asMinutes($('offTime').value),b=asMinutes($('onTime').value),n=(b-a+1440)%1440;
 $('duration').textContent=n?'مدة التوقف اليومية · '+Math.floor(n/60)+' س و '+n%60+' د'+(a>b?' · التشغيل في اليوم التالي':''):'اختر وقتين مختلفين';
 $('timeBar').innerHTML=Array.from({length:96},(_,i)=>'<i class="'+((a<b?i*15>=a&&i*15<b:i*15>=a||i*15<b)&&n?'sleep':'')+'"></i>').join('')
}
function wirelessRow(x){
 let on=['1','true'].includes(x.enabled),off=['0','false'].includes(x.enabled);if(x.error)return '<div class="switch-row"><strong>'+esc(x.service)+'</strong><span class="muted">'+esc(x.error)+'</span>'+badge('غير متاحة','amber')+'</div>';
 return `<div class="switch-row"><div><strong><bdi>${esc(x.ssid||'بدون اسم')}</bdi></strong><br><small>القناة ${esc(x.channel||'—')} · ${esc(x.security||'—')} · ${x.role==='guest'?'ضيوف':x.role==='normal'?'رئيسية':'نوع غير مؤكد'}</small></div>${badge(on?'تعمل':off?'متوقفة':'غير معروفة',on?'online':off?'offline':'amber')}</div>`
}
async function wifiPage(){
 const area=$('wifiBody'),guest=tab==='guest';
 area.textContent='جارٍ قراءة الشبكات…';
 try{
 const {rows,plan,wiredReady}=await api('radios',{checkCable:!guest});
 if(area!==$('wifiBody'))return;
 const choices=rows.filter(x=>x.role===(guest?'guest':'normal'));
 if(!choices.length){area.innerHTML='<div class="card-title">'+(guest?'شبكة الضيوف غير مؤكدة':'الشبكة الرئيسية غير مؤكدة')+'</div><p>لم يؤكد الراوتر نوع الشبكة، لذلك تم تعطيل التحكم حفاظاً على الاتصال.</p><p class="muted">افتح إعدادات FRITZ!Box ← WLAN ← Gastzugang للتحقق من شبكة الضيوف.</p><details><summary>القراءات المتاحة للتشخيص</summary>'+rows.map(wirelessRow).join('')+'</details>';return}
 area.innerHTML=choices.map(wirelessRow).join('');
 if(guest){
 const g=choices[0],on=['1','true'].includes(g.enabled);
 area.insertAdjacentHTML('beforeend',`<p>الأجهزة المتصلة بشبكة الضيوف · <b>${esc(g.count??'غير متاح')}</b></p><div class="toolbar"><button class="btn ${on?'btn-danger':'btn-gold'}" id="guestSwitch">${on?'إيقاف':'تشغيل'} شبكة الضيوف</button></div><p class="muted">لتغيير كلمة المرور افتح إعدادات الراوتر ← WLAN ← Gastzugang.</p>`);
 $('guestSwitch').disabled=choices.length!==1||!['1','0','true','false'].includes(g.enabled);
 $('guestSwitch').onclick=()=>wifiAction('guest',{ssid:g.ssid,enable:!on,before:g.enabled},(on?'سيُفصل جميع الضيوف عن ':'سيُسمح باتصال الضيوف على ')+g.ssid+'، متابعة؟');
 return
 }
 area.insertAdjacentHTML('beforeend',`<div class="switch-row"><h3>توقف يومي</h3>${badge(plan?.status||'غير مفعّل في البرنامج',plan?'amber':'offline')}</div>
 <div class="toolbar"><label>إيقاف <input class="input" type="time" id="offTime" value="${wifiTime(plan?.off??1380)}"></label><label>تشغيل <input class="input" type="time" id="onTime" value="${wifiTime(plan?.on??300)}"></label></div>
 <div id="timeBar" dir="ltr"></div><div class="row spread" dir="ltr"><small>00</small><small>06</small><small>12</small><small>18</small><small>24</small></div><p id="duration"></p>
 <p class="muted">التوقيت حسب ساعة الكمبيوتر. يلزم كابل شبكة وأن يبقى الكمبيوتر مستيقظاً والبرنامج قيد التشغيل حتى بعد تسجيل الخروج. إذا توقف البرنامج أثناء الإيقاف قد تحتاج زر الواي فاي في الراوتر لتشغيله. لجدول دائم افتح WLAN ← Zeitschaltung في الراوتر.</p>
 <button id="planBtn" class="btn ${plan?'btn-danger':'btn-gold'}">${plan?'إلغاء الجدول وإعادة الشبكات التي أوقفها':'تفعيل التوقيت اليومي'}</button>`);
 for(const el of [$('offTime'),$('onTime')]){el.disabled=!!plan;el.oninput=previewWindow}
 previewWindow();
 if(!plan&&wiredReady!==true){
  $('planBtn').disabled=true;
  $('planBtn').insertAdjacentHTML('beforebegin','<section class="lanHelp"><strong>لم يتأكد اتصال الكابل</strong><p>إذا أوقف الكمبيوتر الواي فاي، رح يفقد الاتصال بالراوتر وما بيقدر يشغّله من جديد. للجدولة بدون كابل، افتح صفحة الراوتر واختر WLAN ← Zeitschaltung.</p><div class="toolbar"><a class="btn btn-gold" target="_blank" rel="noopener noreferrer" href="http://'+esc(net.ip)+'/">فتح صفحة الراوتر</a>'+btn('إعادة فحص الكابل','wifiPage()')+'</div></section>');
 }
 $('planBtn').onclick=()=>{
 const off=asMinutes($('offTime').value),on=asMinutes($('onTime').value);
 if(!plan&&(!Number.isFinite(off+on)||off===on))return uiAlert('اختر وقتين مختلفين');
 wifiAction('wifiPlan',plan?{cancel:true}:{off,on},plan?'إلغاء التوقيت وإعادة التشغيل الآن؟':'إيقاف الواي فاي المنزلي يومياً من '+wifiTime(off)+' حتى '+wifiTime(on)+'؟ قد ينقطع اتصال الضيوف أيضاً. يبدأ فوراً إن كنت ضمن الفترة. سيحتفظ البرنامج باتصال الراوتر في الذاكرة حتى الإلغاء أو إنهاء البرنامج.')
 }
 }catch(e){area.textContent=e.message}
}
async function wifiAction(op,args,message){
 if(busy||stale)return uiAlert('حدّث الاتصال أولاً');
 if(!await uiConfirm(message)||busy||stale)return;
 busy=true;
 try{
 await api(op,args);
 if($('wifiBody'))await wifiPage()
 }catch(e){uiAlert(e.message)}finally{busy=false}
}


function renderSettings(p){
 const sections=[
 ['notifications','🔔','الإشعارات','مراجعة التنبيهات والأحداث الجديدة'],
 ['router','📡','إعدادات الراوتر','تفاصيل الاتصال وشبكات Wi-Fi'],
 ['security','🔐','أمان الجلسة','إدارة قفل الجلسة'],
 ['backup','💾','النسخ الاحتياطي','حفظ واستعادة إعدادات اللوحة'],
 ['appearance','🎨','تخصيص المظهر','الألوان ومظهر الواجهة'],
 ['updates','⬇️','التحديثات','التحقق من إصدار البرنامج']
 ];
 p.insertAdjacentHTML('beforeend','<div class="card settings-language"><div><h3>اللغة</h3></div><select class="select language-choice" id="settingsLanguage" aria-label="Language"><option value="ar">العربية</option><option value="de">Deutsch</option><option value="en">English</option><option value="ku">Kurdî (Kurmancî)</option></select></div><div class="settings-grid">'+sections.map(([key,icon,title,description])=>'<button type="button" class="card settings-link" onclick="showTab(\''+key+'\')"><span class="setting-icon" aria-hidden="true">'+icon+'</span><span class="setting-copy"><strong>'+esc(title)+'</strong><small>'+esc(description)+'</small></span><span class="setting-arrow" aria-hidden="true">‹</span></button>').join('')+'</div>');
 $('settingsLanguage').value=document.documentElement.lang;
}
function renderDiagnostics(p){
 p.addEventListener('click',openSpeedFromDiagnostics);
 const devices=net.devices||[], online=devices.filter(x=>x.online).length, measured=devices.filter(x=>x.meter).length;
 const counters=net.totals?.length===2, latency=Number.isFinite(net.latency)?net.latency+' ms':'—';
 const status=stale?'تعذّر التحديث':net.missing?'قراءة جزئية':'القراءة متاحة';
 const metric=(label,value,note)=>'<div class="card diag-card"><div class="stat-label">'+esc(label)+'</div><div class="diag-number"><bdi>'+esc(value)+'</bdi></div><small>'+esc(note)+'</small></div>';
 p.insertAdjacentHTML('beforeend','<div class="card diag-summary"><div><h3>حالة الاتصال</h3><p class="muted"><bdi>'+esc(net.ip)+'</bdi> · '+esc(net.model)+' · '+esc(when(stamp))+'</p>'+badge(status,stale||net.missing?'amber':'online')+'</div>'+btn('إعادة القياس','refresh()','btn-gold')+'</div><div class="diag-grid">'+metric('أجهزة الراوتر',devices.length,'الأجهزة الظاهرة في آخر قراءة')+metric('الأجهزة المتصلة',online,'متصلة حالياً حسب الراوتر')+metric('أجهزة لديها قياسات',measured,'من أصل '+devices.length+' جهازاً')+metric('زمن استجابة الراوتر المحلي',latency,'زمن طلب TR-064 محلي، ليس Ping الإنترنت')+metric('عدادات الشبكة',counters?'متاحة':'غير متاحة','عدادات رفع وتحميل الشبكة')+metric('إصدار النظام',net.version||'—','FRITZ!OS')+'</div><div class="card diag-speed"><h3>اختبار سرعة الإنترنت</h3><button class="btn btn-gold" id="openSpeed">فتح اختبار السرعة</button></div>'+((net.counterError||net.monitor||net.missing)?'<div class="card diag-note"><h3>تفاصيل التشخيص</h3><p>'+esc(net.monitor||'')+'</p><p>'+esc(net.counterError||'')+'</p>'+(net.missing?'<p>'+esc('سجلات متخطاة: '+net.missing)+'</p>':'')+'</div>':''));
}

function openSpeedFromDiagnostics(e){if(e.target.id==='openSpeed')showTab('speed')}


// Native dashboard speed test, M-Lab NDT7. Only start on explicit consent.
let speedRun=null;
function speedEndpoint(raw,kind){
 const u=new URL(raw);
 if(u.protocol!=='wss:'||u.port||u.username||u.password||u.hash||!/(^|\.)measurement-lab\.org$/.test(u.hostname)||u.pathname!=='/ndt/v7/'+kind)throw Error('endpoint');
 return u.href
}
function suitability(d,u,r,j){
 const game=!d||!r||j==null?['بانتظار الاستجابة','يحتاج قياس التأخير وتغيّره',0]:
 r>100||j>25||d<3||(u!=null&&u<1)?['قد يظهر تأخير','جرّب اتصالاً سلكياً وأوقف التحميلات',1]:
 [r<=45&&j<=8&&d>=10?'استجابة ممتازة':'استجابة مقبولة','متوسط '+r.toFixed(1)+' ms · تغيّر '+j.toFixed(1)+' ms'+(u==null?' · الرفع غير مؤكد':''),r<=45&&j<=8&&d>=10?3:2];
 const movie=!d?['بانتظار التنزيل','يعتمد على سرعة التنزيل',0]:d>=15?['مناسب لـ 4K','التنزيل '+d.toFixed(1)+' Mbps · المرجع 15 Mbps',3]:d>=5?['مناسب لـ Full HD','جرّب دقة 1080p',2]:d>=3?['مناسب لـ HD','جرّب دقة 720p',2]:['سرعة محدودة','خفّض دقة العرض لتقليل التقطيع',1];
 const live=!u?['بانتظار الرفع','أكمل قياس الرفع لتحديد دقة البث',0]:u>=16?['بث 1080p · 60 fps','جرّب 12 Mbps للفيديو مع هامش للرفع',3]:u>=8?['بث 720p · 60 fps','جرّب 6 Mbps للفيديو مع هامش للرفع',2]:u>=5.5?['بث 720p · 30 fps','جرّب 4 Mbps للفيديو',2]:['رفع محدود','خفّض الدقة ومعدل البث',1];
 return [game,movie,live]
}
function showUsage(s){
 const video=$('videoGrade');if(video)video.textContent=s.down&&s.up?(Math.min(s.down,s.up)>=5?'مناسب غالباً لمكالمات الفيديو عالية الدقة':'قد تحتاج لتقليل الدقة'):'بانتظار قياس التنزيل والرفع';
 const cards=suitability(s.down,s.up,s.rtts?.length?s.rtts.reduce((a,b)=>a+b,0)/s.rtts.length:null,s.n?s.delta/s.n:null);
 for(const [k,[label,detail,level]] of cards.entries()){
  const el=$('use'+k);if(!el)continue;
  el.className='usage-card level'+level;
  $('grade'+k).textContent=label;$('reason'+k).textContent=detail
 }
}
function speedView(p){
 const paths=['M8 6h8c3 0 4 3 5 8s-2 7-5 3l-1-1H9l-1 1c-3 4-6 2-5-3S5 6 8 6ZM6 11h4m-2-2v4m7-2h.1m2 2h.1','M3 4h18v14H3zM8 21h8M10 8l5 3-5 3z','M12 12v9M9 21h6M8 7a6 6 0 0 0 0 9M16 7a6 6 0 0 1 0 9M5 4a10 10 0 0 0 0 15M19 4a10 10 0 0 1 0 15M11 11a1 1 0 1 0 2 0a1 1 0 1 0-2 0'];
 p.insertAdjacentHTML('beforeend',`<section class="quality">
 <div class="q-main card">
 <div class="row spread"><strong id="spStage" role="status">جاهز للاختبار</strong><small id="spTime"></small></div>
 <div class="q-board"><div class="q-hero"><small id="metricName">سرعة الاتصال</small><div dir="ltr"><strong id="spLive">—</strong> Mbps</div><small id="spServer">M-Lab · NDT7</small></div>
 <div class="q-curve"><div class="row spread"><span><b class="downDot">↓ التنزيل</b>　<b class="upDot">↑ الرفع</b></span><small>Mbps</small></div><canvas id="spPlot" width="960" height="180" aria-label="سرعة كل مرحلة مع الزمن"></canvas><div class="q-axis" dir="ltr"><span>0s</span><span>2s</span><span>4s</span><span>6s</span><span>8s</span><span>10s</span></div></div></div>
 <div class="q-metrics">${[['Down','التنزيل','Mbps'],['Up','الرفع','Mbps'],['Rtt','أقل زمن استجابة','ms'],['Var','تغيّر الاستجابة','ms']].map(([id,l,u])=>'<div><small>'+l+'</small><bdi dir="ltr"><b id="sp'+id+'">—</b> '+u+'</bdi></div>').join('')}</div>
 </div>
 <div class="row spread"><h3>شو بتكفي سرعتك؟</h3><small>تقدير لاستخدام واحد على اتصال هذا الجهاز</small></div>
 <div class="q-uses">${['الألعاب أونلاين','الأفلام والمسلسلات','البث المباشر من جهازك'].map((l,k)=>'<article class="usage-card" id="use'+k+'"><div class="q-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'+l+'</div><strong id="grade'+k+'"></strong><small id="reason'+k+'"></small></article>').join('')}</div>
 <div class="card q-controls"><div><label class="sp-agree"><input id="spConsent" type="checkbox"> أوافق على نشر عنوان IP العام ونتائج الاختبار ضمن بيانات M-Lab البحثية.</label><small>قد يستهلك مئات الميغابايت أو أكثر. اختر الموافقة لتفعيل أزرار القياس.</small></div>
 <div class="row"><button id="spStart" class="btn btn-gold" disabled>بدء الاختبار</button><button id="spRetry" class="btn" hidden disabled>إعادة الرفع فقط</button><button id="spStop" class="btn btn-danger" hidden>إيقاف</button></div></div></section>`);
 showUsage({});speedPlot([[],[]]);
 p.querySelector('.q-controls').insertAdjacentHTML('beforebegin','<div class="card row spread"><label>نوع القياس <select id="spMode" class="select"><option value="quick">قياس أساسي · تنزيل ورفع</option><option value="full">قياس شامل · إعادة محاولة الرفع عند التعذر</option></select></label><small>زمن الاستجابة المتاح من TCP أثناء الاختبار؛ لا يتضمن قياساً مستقلاً لفقد الحزم.</small></div><div class="card"><h3>مكالمات الفيديو</h3><div id="videoGrade">بانتظار القياس</div></div>');
 p.querySelector('.quality').insertAdjacentHTML('beforeend','<div class="card"><h3>آخر اختبارات هذه الشبكة</h3><div id="speedHistory"></div></div>');renderSpeedHistory();
 $('spConsent').onchange=()=>$('spStart').disabled=$('spRetry').disabled=!$('spConsent').checked;
 $('spStart').onclick=()=>runSpeed(false);$('spRetry').onclick=()=>runSpeed(true);$('spStop').onclick=()=>speedRun?.abort();
 if(window.demo){$('spConsent').disabled=true;$('spStage').textContent='معاينة توضيحية · بيانات افتراضية';showUsage({down:95,up:18,rtts:[31],delta:4,n:1});for(const [k,v] of Object.entries({Down:95,Up:18,Rtt:25,Var:4,Live:95}))$('sp'+k).textContent=v;speedPlot([[12,35,50,62,70,78,86,90,93,95],[5,11,14,16,17,18,18,18,18,18]])}
}
function speedPlot(lines){
 const c=$('spPlot');if(!c)return;
 const g=c.getContext('2d'),m=Math.max(10,Math.ceil(Math.max(0,...lines.flat())/10)*10);
 g.clearRect(0,0,960,180);g.font='17px Segoe UI';g.textAlign='left';g.direction='ltr';
 for(let i=0;i<5;i++){const y=12+i*39;g.fillStyle='#849ab6';g.fillText(String(Math.round(m*(4-i)/4)),4,y+6);g.beginPath();g.strokeStyle='#8296ae38';g.lineWidth=1;g.moveTo(58,y);g.lineTo(960,y);g.stroke()}
 lines.forEach((line,n)=>{if(!line.length)return;const color=n?'#efba54':'#35d7b1',fill=g.createLinearGradient(0,0,0,180);fill.addColorStop(0,color+'40');fill.addColorStop(1,color+'00');g.beginPath();let x=58;
 line.forEach((v,i)=>{x=58+902*(i+1)/Math.max(window.demo?10:40,line.length);g.lineTo(x,168-156*v/m)});g.strokeStyle=color;g.lineWidth=3.5;g.stroke();g.lineTo(x,168);g.lineTo(58,168);g.fillStyle=fill;g.fill()})
}

function speedPhase(url,upload,signal,state){
 return new Promise((resolve,reject)=>{
 const ws=new WebSocket(url,'net.measurementlab.ndt.v7');ws.binaryType='arraybuffer';
 let sent=0,localRate=0,started=0,bytes=0,rate=0,timer,pump,finished=false,last=0;
 const stop=()=>finish(false);
 function settle(code){
  const elapsed=performance.now()-started;
  if(signal.aborted||!started||elapsed<1000)return stop();
  if(upload&&!last&&elapsed>=9000&&localRate>0&&[1000,1005].includes(code)){
   rate=localRate;state.estimate=true;last=elapsed*1000
  }
  draw();
  const valid=upload?last>=1000000:bytes>0;
  finish(valid&&(code===1000||elapsed>=9000||upload&&last>=8000000))
 }
 const deadline=setTimeout(()=>settle(408),16000);
 function finish(ok){
  if(finished)return;finished=true;clearTimeout(deadline);clearInterval(timer);clearInterval(pump);
  signal.removeEventListener('abort',stop);ws.onmessage=ws.onerror=ws.onclose=ws.onopen=null;
  if(ws.readyState<2)ws.close();
  if(ok&&rate>0)resolve(rate);else reject(Error('incomplete'))
 }
 signal.addEventListener('abort',stop,{once:true});if(signal.aborted)return stop();
 function draw(){
  const elapsed=performance.now()-started;
  if(!upload&&elapsed>0)rate=bytes*8/elapsed/1000;
  if(upload&&elapsed>500&&ws.readyState===1&&sent>ws.bufferedAmount){
   localRate=(sent-ws.bufferedAmount)*8/elapsed/1000;
   if(!last&&$('spLive')){$('spLive').textContent='≈ '+localRate.toFixed(1);$('metricName').textContent='رفع جارٍ · تقدير الجهاز'}
  }
  if(!rate||!$('spLive'))return;
  state.lines[upload?1:0].push(rate);speedPlot(state.lines);
  $('spLive').textContent=rate.toFixed(1);$(upload?'spUp':'spDown').textContent=rate.toFixed(1);
 }
 ws.onopen=()=>{
  started=performance.now();timer=setInterval(draw,250);
  if(upload){
   const buffer=new Uint8Array(8192);crypto.getRandomValues(buffer);
   pump=setInterval(()=>{if(ws.readyState!==1||performance.now()-started>=10000)return;
    try{for(let i=0;i<32&&ws.bufferedAmount<262144;i++){ws.send(buffer);sent+=buffer.byteLength}}catch{settle(1006)}
   },5)
  }
 };
 ws.onmessage=e=>{
  if(typeof e.data!=='string'){if(!upload)bytes+=e.data.byteLength;return}
  let info;try{info=JSON.parse(e.data)}catch{return}
  const tcp=info.TCPInfo,app=info.AppInfo;
  if(upload&&app?.ElapsedTime>0&&app.NumBytes>0&&Number.isFinite(app.NumBytes/app.ElapsedTime)){
   rate=8*app.NumBytes/app.ElapsedTime;last=app.ElapsedTime;state.source='تأكيد الخادم'
  }else if(upload&&tcp?.ElapsedTime>0&&tcp.BytesReceived>0&&Number.isFinite(tcp.BytesReceived/tcp.ElapsedTime)&&state.source!=='تأكيد الخادم'){
   rate=8*tcp.BytesReceived/tcp.ElapsedTime;last=tcp.ElapsedTime;state.source='عداد TCP لدى الخادم'
  }
  if(tcp?.MinRTT>0){state.rtt=Math.min(state.rtt,tcp.MinRTT/1000);$('spRtt').textContent=state.rtt.toFixed(1)}
  if(tcp?.RTT>0){
   const r=tcp.RTT/1000;state.rtts.push(r);
   if(state.prev!=null){state.delta+=Math.abs(r-state.prev);state.n++;$('spVar').textContent=(state.delta/state.n).toFixed(1)}
   state.prev=r
  }
 };
 ws.onerror=()=>{state.issue=started?'انقطع اتصال الرفع':'لم يفتح اتصال الرفع';settle(1006)};
 ws.onclose=e=>{state.issue='إغلاق '+e.code+(last?' · عينة قصيرة':' · لم تصل قراءة الرفع');settle(e.code)};
 })
}
let speedPrevious;
async function runSpeed(onlyUp=false){
 if(window.demo||speedRun||!$('spConsent')?.checked)return;
 const controller=new AbortController(),signal=controller.signal;speedRun=controller;
 const state=onlyUp&&speedPrevious?speedPrevious:{lines:[[],[]],rtt:Infinity,delta:0,n:0,rtts:[]};state.lines[1]=[];state.up=null;state.estimate=false;state.source='';state.issue='';speedPrevious=state;let phase='server';$('spRetry').hidden=true;showUsage(state);
 for(const id of (onlyUp?['Live','Up']:['Live','Down','Up','Rtt','Var']))$('sp'+id).textContent='—';
 speedPlot(state.lines);$('spStart').hidden=true;$('spStop').hidden=false;$('spConsent').disabled=true;
 $('spTime').textContent='';$('spStage').textContent='اختيار خادم قريب…';$('spServer').textContent='M-Lab · NDT7';
 let timeout=false;const limit=setTimeout(()=>{timeout=true;controller.abort()},10000);
 try{
  const res=await fetch('https://locate.measurementlab.net/v2/nearest/ndt/ndt7',{signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store'});
  if(!res.ok)throw Error('locate');
  const servers=(await res.json()).results;clearTimeout(limit);
  const links=(onlyUp&&servers.length>1?servers.find(x=>x.urls?.['wss:///ndt/v7/upload']&&!x.urls['wss:///ndt/v7/upload'].includes(state.host+'/'))||servers[0]:servers[0]).urls;
  const down=speedEndpoint(links['wss:///ndt/v7/download'],'download');
  if(signal.aborted)throw Error('cancel');
  state.host=new URL(down).hostname;$('spServer').textContent=state.host;
  if(!onlyUp){phase='down';$('metricName').textContent='التنزيل';$('spStage').textContent='قياس التنزيل…';state.down=await speedPhase(down,false,signal,state);showUsage(state)}
  phase='up';const up=speedEndpoint(links['wss:///ndt/v7/upload'],'upload');$('metricName').textContent='الرفع';
  state.prev=null;$('spLive').textContent='—';$('spStage').textContent='قياس الرفع…';try{state.up=await speedPhase(up,true,signal,state)}catch(error){
   if(signal.aborted||$('spMode')?.value!=='full')throw error;
   const alternate=servers.find(x=>x.urls?.['wss:///ndt/v7/upload']&&new URL(x.urls['wss:///ndt/v7/upload']).hostname!==state.host);
   if(!alternate)throw error;
   state.lines[1]=[];state.source='';state.estimate=false;state.prev=null;
   $('spStage').textContent='إعادة محاولة الرفع من خادم آخر…';
   const next=speedEndpoint(alternate.urls['wss:///ndt/v7/upload'],'upload');$('spServer').textContent=new URL(next).hostname;state.up=await speedPhase(next,true,signal,state)
  }showUsage(state);
  $('metricName').textContent=state.estimate?'الرفع · تقدير محلي':'الرفع';
  if(state.estimate){$('spUp').textContent='≈ '+state.up.toFixed(1);$('reason2').textContent+=' · تقدير من الجهاز بدون تأكيد الخادم'}
  $('spStage').textContent=state.estimate?'اكتمل التنزيل · الرفع تقديري':'اكتمل القياس · '+state.source;$('spTime').textContent=when(Date.now())
 }catch{
  if($('spStage')){
   $('spStage').textContent=signal.aborted&&!timeout?'توقف القياس · النتائج جزئية':phase==='up'?'لم يكتمل الرفع · احتفظنا بنتيجة التنزيل':phase==='down'?'تعذّر إكمال التنزيل':'تعذّر الوصول لخادم الاختبار';
   if(state.down){$('spUp').textContent='—';$('spTime').textContent=state.issue||'أعد الرفع فقط لتجربة خادم آخر';$('spLive').textContent=state.down.toFixed(1);$('metricName').textContent='التنزيل';$('spRetry').hidden=false;$('spRetry').disabled=true}
   showUsage(state);if(state.down)$('reason2').textContent='فعّل الموافقة ثم اضغط «إعادة الرفع فقط»'
  }
 }finally{
  clearTimeout(limit);speedRun=null;
  if(state.down&&typeof db!=='undefined'&&!window.demo){
   const record={at:Date.now(),down:+state.down.toFixed(1),up:state.up?+state.up.toFixed(1):null,estimate:!!state.estimate,rtt:Number.isFinite(state.rtt)?+state.rtt.toFixed(1):null,jitter:state.n?+(state.delta/state.n).toFixed(1):null};
   db.speedHistory=[record,...(db.speedHistory||[])].slice(0,30);save();if($('speedHistory'))renderSpeedHistory()
  }
  if($('spStart')){$('spStart').hidden=false;$('spStart').disabled=true;$('spStop').hidden=true;$('spConsent').checked=false;$('spConsent').disabled=false}
 }
}


function renderSpeedHistory(){const el=$('speedHistory');if(!el)return;const rows=(typeof db!=='undefined'?db.speedHistory:[])||[];el.innerHTML=rows.length?'<div class="table-wrap"><table><thead><tr><th>التاريخ</th><th>التنزيل Mbps</th><th>الرفع Mbps</th><th>أقل RTT ms</th></tr></thead><tbody>'+rows.map(r=>'<tr><td>'+esc(when(r.at))+'</td><td>'+esc(r.down)+'</td><td>'+esc(r.up==null?'—':(r.estimate?'≈ ':'')+r.up)+'</td><td>'+esc(r.rtt??'—')+'</td></tr>').join('')+'</tbody></table></div>':'<p class="muted">لا توجد اختبارات محفوظة.</p>'}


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
 $('logsTableBody').innerHTML=(start&&end&&start>end)?'<tr><td colspan="6">تاريخ النهاية أسبق من البداية</td></tr>':rows.slice(0,500).map(({l,i,k})=>'<tr><td><input type="checkbox" value="'+i+'" aria-label="تحديد الحدث"></td><td><strong data-no-i18n>'+esc(l.name)+'</strong><br><small>'+esc(l.source==='router'?'الراوتر':l.silent?'رصد أولي':'البرنامج')+'</small></td><td>'+badge(eventLabels[k],k==='error'||k==='block'?'blocked':k==='connect'?'online':'gold')+'</td><td '+(l.source==='router'?'data-no-i18n':'')+'>'+esc(l.type)+'</td><td><bdi>'+esc(when(l.at))+'</bdi></td><td>'+btn('التفاصيل','eventDetail('+i+')')+'</td></tr>').join('')||'<tr><td colspan="6"><div class="pro-empty"><strong>لا توجد أحداث في هذه الفترة</strong><p>غيّر الفلاتر أو انتظر نشاط الشبكة.</p></div></td></tr>';
 $('eventFoot').textContent='عرض '+Math.min(rows.length,500)+' من '+rows.length+' · '+(net.routerLogStatus==='ok'?'تمت قراءة السجل المتاح من الراوتر':net.routerLogStatus==='failed'?'تعذر قراءة سجل الراوتر':'سجل محلي حتى تتوفر قراءة الراوتر');
}
function eventDetail(i){const l=db.logs[i];if(!l)return;popup('<h2 data-no-i18n>'+esc(l.name)+'</h2><p>'+esc(l.type)+'</p><p>'+esc(when(l.at))+'</p>'+btn('حذف الحدث','$(\'detail\').close();eraseLog('+i+')','btn-danger'))}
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
let proFilterTab='categories';
function filterWorkspace(){
 const filters=$('filters');if(!$('proFilterNav')){
  const host=document.createElement('div');host.id='proFilterNav';filters.insertBefore(host,$('filterContent'));
  host.innerHTML='<div id="filterSummary" class="pro-event-summary"></div><div class="pro-tabs">'+[['categories','مجموعات الحجب'],['sites','المواقع والقواعد'],['devices','الأجهزة والمجموعات'],['schedule','الجدولة'],['exceptions','الاستثناءات'],['history','سجل الحجب'],['sources','مصادر القوائم']].map(([k,t])=>'<button class="btn" data-policy="'+k+'" onclick="filterTab(\''+k+'\')">'+t+'</button>').join('')+'</div><div id="policyPanel"></div>';
  $('newDomain').outerHTML='<textarea class="input" dir="ltr" id="newDomain" rows="3" placeholder="example.com · موقع بكل سطر"></textarea>';
  $('newSchedule').insertAdjacentHTML('beforeend','<option value="custom">فترة مخصصة</option>');
  $('newSchedule').onchange=()=>{$('customPolicyTime').hidden=$('newSchedule').value!=='custom'};
  $('newSchedule').parentElement.insertAdjacentHTML('afterend','<label>الأولوية<select class="select" id="policyPriority"><option value="0">عادية</option><option value="10">مرتفعة</option><option value="20">عاجلة</option></select></label>');
  $('newSchedule').closest('.policy').insertAdjacentHTML('afterend','<div id="customPolicyTime" class="row" hidden><label>من <input type="time" class="input" id="policyStart" value="22:00"></label><label>إلى <input type="time" class="input" id="policyEnd" value="06:00"></label>'+['إثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت','أحد'].map((d,i)=>'<label><input type="checkbox" name="policyDay" checked value="'+i+'">'+d+'</label>').join('')+'</div>');
 }
 updateCategories();filterTab(proFilterTab)
}
function updateCategories(){const old=$('newCategory').value;$('newCategory').innerHTML=Object.keys(categoryData()).map(c=>'<option value="'+esc(c)+'" '+(Object.hasOwn(defaultCategories,c)?'':'data-no-i18n')+'>'+esc(c)+'</option>').join('');if(Object.hasOwn(categoryData(),old))$('newCategory').value=old}
function filterTab(t){proFilterTab=t;$('filterContent').hidden=t!=='sites';$('policyPanel').hidden=t==='sites';document.querySelectorAll('[data-policy]').forEach(x=>x.classList.toggle('active',x.dataset.policy===t));filterSummary();
 const panel=$('policyPanel'),cats=Object.entries(categoryData());
 if(t==='categories')renderBlockGroups(panel,cats);
 if(t==='sources')panel.innerHTML='<div class="card"><h3>مصادر القوائم</h3><p class="muted">ملفات TXT من GitHub Raw أو استيراد محلي. التحديث يغيّر المكتبة فقط، ولا يغيّر الراوتر أو القواعد المحفوظة تلقائياً.</p><div class="pro-cat-grid">'+cats.map(([n,c],i)=>'<div class="pro-mini"><strong '+(Object.hasOwn(defaultCategories,n)?'':'data-no-i18n')+'>'+esc(n)+'</strong><small>'+esc(c.url||'لا يوجد مصدر خارجي')+'</small><p>'+esc(c.status||'لم يتم التحديث')+(c.updated?' · '+esc(when(c.updated)):'')+'</p>'+btn('إعداد المصدر','sourceSettings('+i+')')+btn('تحديث الآن','updateSource('+i+')')+'</div>').join('')+'</div></div>';
 if(t==='devices')panel.innerHTML=groupTable()
 if(t==='schedule'||t==='exceptions')panel.innerHTML='<div class="card"><h3>'+(t==='schedule'?'جداول القواعد المحلية':'استثناءات المواقع المحلية')+'</h3>'+db.rules.map((r,i)=>({r,i})).filter(({r})=>t==='schedule'?r.time!=='حجب دائم (24/7)':r.action==='allow').map(({r,i})=>'<div class="switch-row"><strong>'+esc(r.domain)+'</strong><span>'+esc(r.time)+'</span>'+btn('تعديل','openRule('+i+')')+'</div>').join('')+'</div>';
 if(t==='history')panel.innerHTML='<div class="card"><div class="row spread"><h3>أحداث الفلترة المسجلة</h3>'+btn('السجل الكامل',"showTab('logs')")+'</div>'+logs(db.logs.filter(l=>eventKind(l)==='site_block').slice(0,100))+'</div>';
}
function filterSummary(){$('filterSummary').innerHTML=[['القواعد المحلية',db.rules.length],['التصنيفات',Object.keys(categoryData()).length],['استثناءات',db.rules.filter(r=>r.action==='allow').length],['تطبيق الحجب مؤكد','غير متاح للتحقق']].map(([k,v])=>card(k,v)).join('')}
async function newCat(){const n=(await uiPrompt('اسم التصنيف'))?.trim();if(Object.keys(categoryData()).length>=30)return uiAlert('حد التصنيفات 30');if(n===undefined)return;if(!n||n.length>60||Object.hasOwn(categoryData(),n)||['__proto__','constructor','prototype'].includes(n))return uiAlert('أدخل اسم تصنيف جديد وغير مكرر.');categoryData()[n]={manual:[],fetched:[],excluded:[],hours:0};save();updateCategories();filterTab('categories')}
function catAt(i){return Object.entries(categoryData())[i]}
function editCat(i){const [n,c]=catAt(i);popup('<h2 '+(Object.hasOwn(defaultCategories,n)?'':'data-no-i18n')+'>'+esc(n)+'</h2><p>'+catDomains(c).length+' موقع · يمكن تعديل القائمة المجمعة محلياً</p><textarea id="catText" class="input" dir="ltr" rows="14" style="width:100%">'+esc(catDomains(c).join('\n'))+'</textarea><div class="row"><input type="file" id="catFile" accept=".txt,.csv" onchange="importCatFile()">'+btn('حفظ القائمة','saveCat('+i+')','btn-gold')+btn('تصدير','exportCat('+i+')')+'</div>')}
async function importCatFile(){const f=$('catFile').files[0];if(!f||f.size>1000000)return uiAlert('الحد الأقصى للملف 1 MB');$('catText').value+='\n'+(await f.text())}
function saveCat(i){const [n,c]=catAt(i),list=parseList($('catText').value);if(list.length>10000)return uiAlert('حد التصنيف 10000 موقع');if(Object.values(categoryData()).reduce((a,x)=>a+(x===c?0:catDomains(x).length),0)+list.length>20000)return uiAlert('حد المكتبة 20000 موقع');const before={manual:c.manual,excluded:c.excluded};c.manual=list.filter(x=>!c.fetched.includes(x));c.excluded=c.fetched.filter(x=>!list.includes(x));if(!save()){Object.assign(c,before);return uiAlert('تعذر حفظ البيانات. أعد المحاولة.')}$('detail').close();filterTab('categories')}
function exportCat(i){downloadLocal('Miro-category.txt',catDomains(catAt(i)[1]).join('\n'),'text/plain')}
function categoryRule(i){const [n,c]=catAt(i),list=catDomains(c);if(!list.length)return uiAlert('أضف مواقع إلى التصنيف أولاً');if(list.length>500)return uiAlert('اختر حتى 500 موقع في القاعدة الواحدة');filterTab('sites');resetRule();$('newCategory').value=n;$('newDomain').value=list.join('\n');$('newDomain').focus()}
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
 const domains=domainList($('newDomain').value);if(!domains.length||domains.length>500)return uiAlert('أدخل من 1 إلى 500 اسم موقع صحيح');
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
 const oldRules=db.rules.slice(),oldLogs=db.logs.slice();
 if(editing)db.rules[db.rules.indexOf(editing)]=entries[0];else db.rules.unshift(...entries);
 eventLog({name:domains.length===1?domains[0]:cat+' ('+domains.length+')'},'حفظ مسودة موقع');
 if(!save()){db.rules=oldRules;db.logs=oldLogs;return uiAlert('تعذر حفظ البيانات. أعد المحاولة.')}
 header();resetRule();$('ruleQuery').value='';rules()
};
rules=function(){
 const q=$('ruleQuery').value.trim().toLowerCase();
 $('rulesContainer').innerHTML=db.rules.map((r,i)=>{
  if(!(r.domain+' '+r.cat+' '+r.time).toLowerCase().includes(q))return '';
  const targets=r.ids.length?r.ids.map(k=>db.alias[k]||net.devices.find(d=>id(d)===k)?.name||k).join('، '):'كل الأجهزة';
  return '<div class="rule-item"><div><strong><bdi>'+esc(r.domain)+'</bdi></strong> '+badge(r.action==='block'?'مسودة حجب':'مسودة سماح','amber')+'<p '+(r.ids.length?'data-no-i18n':'')+'>'+esc(targets)+'</p><small>'+esc(r.cat+' · '+r.time)+' · أولوية '+(r.priority||0)+' · '+esc(when(r.at))+'</small>'+(r.profileNote?'<p class="muted">'+esc(r.profileNote)+'</p>':'')+'</div><div class="row">'+btn('تعديل','editRule('+i+')')+btn('ربط بملف الراوتر','linkRule('+i+')')+btn('حذف','removeRule('+i+')','btn-danger')+'</div></div>'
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

window.miroLanguageChanged=()=>{
 try{
  if(!net||!db)return;header();
  if(tab==='dashboard'&&!$('detail').open)dashboard($('page'));
  else if(tab==='logs'&&$('logSearch'))renderLogs();
  else if(tab==='devices'&&$('q'))list();
 }catch(e){console.warn('Locale refresh:',e.message)}
};

// Each category is a reusable local policy group, not a claimed router rule.
function blockGroup(c){return c.group||{ids:[],all:false,period:'always',start:'22:00',end:'06:00'}}
function groupDevices(g){return net.devices.filter(d=>d.mac&&!removed(d)&&(g.all||g.ids.includes(id(d))))}
function groupStatus(c){const g=blockGroup(c);return catDomains(c).length&&(g.all||g.ids.length)?'بانتظار التطبيق':'غير مكتملة'}
function renderBlockGroups(panel,cats){
 panel.innerHTML='<div class="card"><div class="row spread"><h3>مجموعات الحجب</h3>'+btn('مجموعة جديدة','newCat()','btn-gold')+'</div><p class="muted">اختر مجموعة، أضف المواقع والأجهزة، ثم تابع إعداد الحجب في الراوتر.</p><div class="pro-cat-grid">'+cats.map(([n,c],i)=>{
  const g=blockGroup(c),count=g.all?'كل الأجهزة':String(g.ids.length);
  return '<article class="pro-mini"><div class="row spread"><strong '+(Object.hasOwn(defaultCategories,n)?'':'data-no-i18n')+'>'+esc(n)+'</strong>'+badge(groupStatus(c),'amber')+'</div><div class="row spread"><div><small>المواقع</small><h2>'+catDomains(c).length+'</h2></div><div><small>الأجهزة</small><h2>'+esc(count)+'</h2></div></div><p class="muted">'+(g.period==='custom'?esc(g.start+' – '+g.end):'طوال اليوم')+'</p><div class="toolbar">'+btn('إدارة المجموعة','manageGroup('+i+')','btn-gold')+btn('تطبيق الحجب','applyGroup('+i+')')+'</div></article>'
 }).join('')+'</div></div>'
}
function groupName(n){return '<span '+(Object.hasOwn(defaultCategories,n)?'':'data-no-i18n')+'>'+esc(n)+'</span>'}
function memberships(k){return Object.entries(categoryData()).filter(([,c])=>{const g=blockGroup(c);return g.all||g.ids.includes(k)})}
function groupTable(){
 const rows=net.devices.map((d,i)=>({d,i})).filter(({d})=>d.mac&&!removed(d));
 return '<div class="card"><div class="row spread"><h3>الأجهزة والمجموعات</h3><input class="input" placeholder="ابحث باسم الجهاز أو عنوانه" oninput="filterGroupRows(this.value)"></div><div class="gTable"><div class="gRow gHead"><span>الجهاز</span><span>مجموعات الحجب</span><span>قواعد فردية</span><span>إجراءات</span></div>'+rows.map(({d,i})=>{
  const groups=memberships(id(d)),count=db.rules.filter(r=>!r.ids.length||r.ids.includes(id(d))).length;
  return '<div class="gRow" data-search="'+esc([title(d),d.name,d.ip,d.mac,...groups.map(x=>x[0])].join(' ').toLowerCase())+'"><div>'+identity(d)+'<br><small dir="ltr">'+esc(d.ip||d.mac)+'</small></div><div class="gTags">'+(groups.map(([n])=>'<span class="gTag">'+groupName(n)+'</span>').join('')||'<small>لا توجد مجموعات</small>')+'</div><div class="gCount"><small>قواعد فردية</small> '+count+'</div><div class="gActions">'+btn(groups.length?'تعديل المجموعات':'إضافة لمجموعة','deviceGroups('+i+')','btn-gold')+btn('إضافة قاعدة','deviceRule('+i+')')+'</div></div>'
 }).join('')+'</div><p id="gEmpty" '+(rows.length?'hidden':'')+'>لا توجد أجهزة مطابقة</p></div>'
}
function filterGroupRows(q){
 let visible=0;for(const row of document.querySelectorAll('.gRow[data-search]')){row.hidden=!row.dataset.search.includes(q.trim().toLowerCase());if(!row.hidden)visible++}
 $('gEmpty').hidden=!!visible
}
function groupSelection(g){
 const current=net.devices.filter(d=>d.mac&&!removed(d)),knownIds=new Set(current.map(id));
 function choice(k,d){
  return '<label class="gChoice" data-search="'+esc([k,d?title(d):db.alias[k],d?.ip,d?.name].join(' ').toLowerCase())+'"><input type="checkbox" name="groupDevice" value="'+esc(k)+'" '+(g.ids.includes(k)?'checked':'')+' onchange="groupCount()"><span>'+(d?identity(d):'<bdi>'+esc(db.alias[k]||k)+'</bdi>')+'<br><small dir="ltr">'+esc(d?.ip||k)+'</small></span>'+badge(d?.online?'متصل':'غير متصل',d?.online?'online':'offline')+'</label>'
 }
 return current.map(d=>choice(id(d),d)).join('')+g.ids.filter(k=>!knownIds.has(k)).map(k=>choice(k)).join('')
}
function manageGroup(i){
 const [n,c]=catAt(i),g=blockGroup(c),sites=catDomains(c);
 popup('<div class="gEditor"><header><h2>'+groupName(n)+'</h2>'+badge(groupStatus(c),'amber')+'</header><div class="gBody"><section><div class="row spread"><h3>إضافة أجهزة للمجموعة</h3><b id="gSelected" aria-live="polite"></b></div><div class="gTools"><input class="input" id="groupSearch" placeholder="ابحث باسم الجهاز أو عنوانه" oninput="groupSearch()"><label><input id="groupAll" type="checkbox" '+(g.all?'checked':'')+' onchange="groupScope()"> كل الأجهزة</label></div><div id="groupPicker">'+groupSelection(g)+'</div><p id="groupEmpty" hidden>لا توجد أجهزة مطابقة</p><p id="groupAllNote" hidden>تشمل المجموعة كل الأجهزة الحالية والجديدة.</p></section>'+
 '<section><div class="row spread"><h3>المواقع</h3><b id="siteCount">'+sites.length+'</b></div><textarea class="input" dir="ltr" id="groupSites" rows="6" oninput="updateSiteCount()" placeholder="example.com · موقع بكل سطر">'+esc(sites.join('\n'))+'</textarea><div class="toolbar"><input hidden type="file" id="groupFile" accept=".txt,.csv" onchange="readGroupFile(this)">'+btn('استيراد ملف',"$('groupFile').click()")+btn('تصدير','exportGroupDraft()')+'</div>'+
 '<h3>وقت الحجب</h3><select id="groupPeriod" class="select" onchange="groupPeriod()"><option value="always" '+(g.period!=='custom'?'selected':'')+'>طوال اليوم</option><option value="custom" '+(g.period==='custom'?'selected':'')+'>فترة مخصصة</option></select><div id="groupTimes" class="row"><label>من <input id="groupStart" type="time" class="input" value="'+esc(g.start)+'"></label><label>إلى <input id="groupEnd" type="time" class="input" value="'+esc(g.end)+'"></label></div></section></div>'+
 '<footer><small>حفظ المجموعة محلياً لا يغيّر الراوتر.</small><div class="toolbar">'+btn('إلغاء',"$('detail').close()")+'<button class="btn btn-gold" id="groupSave" onclick="saveBlockGroup('+i+')">حفظ المجموعة</button></div></footer></div>');
 groupScope();groupPeriod()
}
function groupCount(){$('gSelected').textContent=$('groupAll').checked?'كل الأجهزة':document.querySelectorAll('[name=groupDevice]:checked').length+' / '+document.querySelectorAll('[name=groupDevice]').length}
function groupScope(){const all=$('groupAll').checked;$('groupPicker').hidden=all;$('groupSearch').disabled=all;$('groupAllNote').hidden=!all;groupSearch();groupCount()}
function groupPeriod(){$('groupTimes').hidden=$('groupPeriod').value!=='custom'}
function groupSearch(){const q=$('groupSearch').value.trim().toLowerCase();let shown=0;for(const row of $('groupPicker').children){row.hidden=!row.dataset.search.includes(q);if(!row.hidden)shown++}$('groupEmpty').hidden=!!shown||$('groupAll').checked}
function updateSiteCount(){$('siteCount').textContent=parseList($('groupSites').value).length}
function exportGroupDraft(){downloadLocal('Miro-category.txt',parseList($('groupSites').value).join('\n'),'text/plain')}
async function readGroupFile(input){
 const f=input.files[0],box=$('groupSites'),saveButton=$('groupSave');if(!f)return;
 input.value='';if(f.size>1000000)return uiAlert('الحد الأقصى للملف 1 MB');
 input.disabled=saveButton.disabled=true;
 try{
  const data=await f.text();if($('groupSites')!==box)return;
  const incoming=parseList(data.replace(/"/g,''));
  if(!incoming.length)return uiAlert('أدخل اسم موقع صحيح');
  box.value=[...new Set([...parseList(box.value),...incoming])].join('\n');updateSiteCount()
 }catch{uiAlert('تعذّر قراءة الملف')}finally{input.disabled=saveButton.disabled=false}
}
function saveBlockGroup(i){
 const c=catAt(i)[1],old={...c};
 const g={all:$('groupAll').checked,ids:[...document.querySelectorAll('[name=groupDevice]:checked')].map(x=>x.value),period:$('groupPeriod').value,start:$('groupStart').value,end:$('groupEnd').value};
 if(g.period==='custom'&&(!g.start||!g.end||g.start===g.end))return uiAlert('اختر وقتين مختلفين');
 if($('groupSites')){
  const raw=$('groupSites').value,list=parseList(raw);
  if(raw.trim()&&!list.length)return uiAlert('أدخل اسم موقع صحيح');
  if(list.length>10000)return uiAlert('حد التصنيف 10000 موقع');
  if(Object.values(categoryData()).reduce((a,x)=>a+(x===c?0:catDomains(x).length),0)+list.length>20000)return uiAlert('حد المكتبة 20000 موقع');
  const fetched=new Set(c.fetched||[]),keep=new Set(list);
  c.manual=list.filter(x=>!fetched.has(x));c.excluded=[...fetched].filter(x=>!keep.has(x))
 }
 c.group=g;if(!save()){for(const k of Object.keys(c))if(!Object.hasOwn(old,k))delete c[k];Object.assign(c,old);return uiAlert('تعذر حفظ البيانات. أعد المحاولة.')}
 $('detail').close();filterTab('categories')
}
function deviceGroups(i){
 const d=net.devices[i];if(!d?.mac||removed(d))return uiAlert('استعد الجهاز من القائمة المحذوفة أولاً');
 const k=id(d),cats=Object.entries(categoryData());
 popup('<div class="gEditor"><header><h2>مجموعات الحجب</h2>'+identity(d)+'</header><div class="gChoices">'+cats.map(([n,c],j)=>{const g=blockGroup(c);return '<label class="gChoice"><input type="checkbox" name="deviceGroup" value="'+j+'" '+(g.all||g.ids.includes(k)?'checked':'')+' '+(g.all?'disabled':'')+'><span>'+groupName(n)+(g.all?'<br><small>كل الأجهزة</small>':'')+'</span><b>'+catDomains(c).length+'</b></label>'}).join('')+'</div><footer><small>حفظ المجموعة محلياً لا يغيّر الراوتر.</small><div class="toolbar">'+btn('إلغاء',"$('detail').close()")+btn('حفظ المجموعة','saveDeviceGroups('+i+')','btn-gold')+'</div></footer></div>')
}
function sessionPanel(){
 return '<div class="sessionGrid"><section class="card"><h3>قفل الجلسة الحالية</h3><p>اختر رمزاً مؤقتاً من ٦ إلى ١٢ رقماً. ينتهي الرمز عند الخروج.</p><div class="toolbar"><input id="sessionCode" class="input" type="password" inputmode="numeric" maxlength="12" autocomplete="off" placeholder="رمز مؤقت" onkeydown="if(event.key===\'Enter\')sessionPin(false)">'+btn('قفل الآن','sessionPin(false)','btn-gold')+'</div><div id="pinError" role="alert"></div><small>قفل الشاشة لا يشفّر البيانات المحلية.</small></section><section class="card"><h3>إنهاء الجلسة</h3><p>إنهاء الجلسة بعد ١٤ دقيقة من الخمول</p><p class="muted">ستحتاج إلى تسجيل الدخول مجدداً.</p>'+btn('إنهاء الجلسة','logout()','btn-danger')+'</section></div>'
}

function saveDeviceGroups(i){
 const d=net.devices[i];if(!d?.mac)return;const k=id(d),cats=Object.values(categoryData()),before=cats.map(c=>c.group);
 const selected=new Set([...document.querySelectorAll('[name=deviceGroup]:checked')].map(x=>+x.value));
 cats.forEach((c,j)=>{const g=blockGroup(c);if(!g.all)c.group={...g,ids:[...new Set(g.ids.filter(x=>x!==k).concat(selected.has(j)?[k]:[]))]}});
 if(!save()){cats.forEach((c,j)=>{if(before[j])c.group=before[j];else delete c.group});return uiAlert('تعذر حفظ البيانات. أعد المحاولة.')}
 $('detail').close();if(tab==='filtering')filterTab('devices');else render()
}
function applyGroup(i){
 const [n,c]=catAt(i),g=blockGroup(c),domains=catDomains(c);
 if(!domains.length||(!g.all&&!g.ids.length))return manageGroup(i);
 if(domains.length>500)return uiAlert('قائمة FRITZ!Box تقبل 500 موقع فقط. قلّل حجم المجموعة قبل التطبيق.');
 popup('<h2>تطبيق الحجب</h2>'+badge('بانتظار التطبيق','amber')+'<p>الراوتر يستخدم قائمة حجب مشتركة بين ملفات الوصول. لا يمكن للبرنامج تأكيد حجب مواقع مختلفة لكل مجموعة أو تطبيق توقيتها تلقائياً.</p><h3>1. أضف المواقع إلى قائمة الراوتر</h3><textarea class="input" id="applyGroupDomains" dir="ltr" rows="7" style="width:100%" readonly>'+esc(domains.join('\n'))+'</textarea><div class="toolbar">'+btn('تحديد النص',"$('applyGroupDomains').select()")+btn('تصدير','exportCat('+i+')')+routerLink()+'</div><h3>2. اربط الأجهزة بملف الوصول المناسب</h3><p class="muted">فعّل حجب المواقع في ملف الوصول واضبط الوقت فيه أولاً. تعيين الملف يستبدل القيود السابقة للجهاز.</p><div class="toolbar">'+btn('ربط جهاز بملف وصول','linkGroupProfile('+i+')','btn-gold')+'</div><p>تحقق من الحجب على الجهاز نفسه بعد التطبيق.</p>')
}
async function linkGroupProfile(i){
 if(window.demo||busy||stale)return uiAlert('حدّث القائمة بعد اكتمال الاتصال');
 const c=catAt(i)[1],g=blockGroup(c);selectedLocalRule=null;
 targets=groupDevices(g).filter(d=>d.online&&d.ip&&d.mac);
 if(!targets.length)return uiAlert('لا يوجد جهاز محدد متصل حالياً');
 busy=true;try{
  profiles=(await api('profiles')).rows;if(!profiles.length)throw Error('لا يوجد ملف وصول متاح');
  popup('<h2>ربط جهاز بملف وصول</h2><p>فعّل قائمة الحجب والوقت في ملف الوصول أولاً. هذا الإجراء لا يؤكد حجب المواقع.</p>'+routerLink()+'<div class="row"><select id="which" class="select">'+targets.map((d,n)=>'<option data-no-i18n value="'+n+'">'+esc(title(d))+' · '+esc(d.ip)+'</option>').join('')+'</select><select id="profile" class="select"><option value="">اختر ملفاً</option>'+profiles.map((p,n)=>'<option data-no-i18n value="'+n+'">'+esc(p.name)+'</option>').join('')+'</select></div>'+btn('مراجعة التغيير','assign()','btn-gold'))
 }catch(e){uiAlert(e.message)}finally{busy=false}
}
