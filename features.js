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
 known[net.uid]={name:db.name,ip:net.ip,model:net.model,vpn:known[net.uid]?.vpn,count:net.devices.length,rules:db.rules.length,logs:db.logs.length};
 localStorage.setItem('miroNetworks',JSON.stringify(known))
}
if(Object.keys(known).length){
 $('known').hidden=false;
 $('known').innerHTML='<option value="">شبكة محفوظة أو عنوان جديد</option>'+Object.entries(known).map(([k,x])=>`<option value="${esc(k)}">${esc(x.name)} · ${esc(x.ip)}</option>`).join('');
 $('known').onchange=()=>{if($('known').value)$('ip').value=known[$('known').value].ip;$('pass').value=''}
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
function retention(el){
 if(+el.value&&!confirm('حذف السجلات الأقدم من المدة المحددة والاستمرار بذلك؟')){el.value=db.days||0;return}
 db.days=+el.value;save();header();filterLogs()
}
function popup(body){
 $('inside').innerHTML=body+'<br><br>';if(!$('detail').open)$('detail').showModal()
}
function routerLink(){return `<a href="http://${esc(net.ip)}/#/filter" target="_blank" rel="noopener noreferrer">فتح الفلاتر في الراوتر ↗</a>`}
function extra(t){
 let box=body=>'<div class="card">'+body+'</div>';
 if(t==='backup')return box('<h2>نسخة مشفّرة لهذه الشبكة</h2><p>تشمل السجل والأسماء والمجموعات ومسودات المواقع وتقديرات الاستهلاك. لا تتضمن كلمة مرور الراوتر أو إعداداته.</p><input class="input" type="password" id="phrase" autocomplete="new-password" placeholder="عبارة من ١٢ حرفاً على الأقل"><br><br>'+btn('حفظ نسخة','backup(false)','btn-gold')+' <input id="restoreFile" type="file" accept=".miro" hidden onchange="backup(true)">'+btn('استعادة نسخة',"document.getElementById('restoreFile').click()"));
 if(t==='security')return box('<div class="card-title">🔐 قفل الجلسة الحالية</div><p>اختر رمزاً مؤقتاً من ٦ إلى ١٢ رقماً لقفل هذه الجلسة. ينتهي الرمز عند الخروج. هذا القفل لا يشفّر سجل المتصفح.</p><div class="toolbar"><input id="sessionCode" class="input" type="password" inputmode="numeric" maxlength="12" autocomplete="off" placeholder="رمز مؤقت">'+btn('قفل الآن','sessionPin(false)','btn-gold')+'</div><div class="switch-row">إنهاء الجلسة بعد ١٤ دقيقة من الخمول'+btn('إنهاء الجلسة','logout()')+'</div>')
 return card(net.model,net.version)+box(`<a href="http://${esc(net.ip)}/" target="_blank" rel="noopener noreferrer">إعدادات الراوتر ↗</a>`)+box(routerLink())
}
let targets=[],profiles=[];
async function linkRule(i){
 if(busy||stale)return alert('حدّث القائمة بعد اكتمال الاتصال');
 const rule=db.rules[i];
 targets=net.devices.filter(d=>d.online&&d.ip&&d.mac&&(!rule?.ids.length||rule.ids.includes(id(d))));
 if(!targets.length)return alert('لا يوجد جهاز محدد متصل حالياً');
 busy=true;
 try{
 profiles=(await api('profiles')).rows;
 if(!profiles.length)throw Error('لا يوجد ملف وصول متاح');
 popup(`<h2>ربط جهاز بملف وصول</h2><p>يجب إعداد ${esc(rule?.domain||'المواقع والجدول')} داخل ملف الراوتر أولاً. تطبيق الملف يستبدل قيود الجهاز الحالية كلها. لا يضيف الموقع تلقائياً.</p>${routerLink()}<br><br><select class="select" id="which">${targets.map((d,n)=>`<option value="${n}">${esc(title(d))} · ${esc(d.ip)}</option>`).join('')}</select><select id="profile" class="select"><option value="">اختر ملفاً</option>${profiles.map((x,n)=>`<option value="${n}">${esc(x.name)}</option>`).join('')}</select><br><br>${btn('مراجعة التغيير','assign()','btn-gold')}`)
 }catch(e){popup('<p>تعذّرت قراءة ملفات الوصول. '+esc(e.message)+'</p>'+routerLink())}finally{busy=false}
}
async function assign(){
 if(busy||!$('profile').value)return;
 busy=true;let d=targets[+$('which').value],p=profiles[+$('profile').value],args={ip:d.ip,mac:d.mac};
 try{
 let prev=(await api('current',args)).pid;
 if(!confirm(title(d)+' · '+d.ip+'\nاستبدال ملف '+(profiles.find(x=>x.pid===prev)?.name||prev)+' بملف '+p.name+' بكل قيوده؟'))return;
 let r=await api('assign',{...args,pid:p.pid,previous:prev});
 const result=r.confirmed?'أكد الراوتر تعيين الملف '+p.name:'لم يتأكد تعيين الملف';
 eventLog(d,result);save();header();popup(esc(result)+'<br>تحقق من فتح الموقع على الجهاز نفسه.')
 }catch(e){popup(esc(e.message))}finally{busy=false}
}

async function backup(restore){
 const pass=$('phrase'),file=$('restoreFile'),enc=new TextEncoder();
 if(busy)return;
 if(pass.value.length<12){file.value='';return alert('اكتب عبارة من ١٢ حرفاً على الأقل قبل اختيار الملف')}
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
 if(!confirm('استبدال الأسماء والسجلات والمسودات المحلية بالنسخة المحفوظة؟'))return;
 for(let d of net.devices)x.seen[id(d)]=db.seen[id(d)];
 localStorage['net'+net.uid]=JSON.stringify(x);db=x;save();remember();header();alert('تمت الاستعادة')
 }
 pass.value=''
 }catch{alert('تعذّرت العملية. تأكد من عبارة التشفير والشبكة والملف ومساحة التخزين.')}finally{file.value='';busy=false}
}

function removed(d){return !d.online&&(db.removed||[]).includes(id(d))}
function archive(i,undo=false){
 if(busy||stale)return alert('انتظر اكتمال التحديث أولاً');
 const rows=(i<0?net.devices:[net.devices[i]]).filter(d=>!d.online&&removed(d)===undo);
 if(!rows.length)return alert('لا توجد أجهزة مطابقة');
 if(!undo&&!confirm('حذف '+(i<0?rows.length+' من الأجهزة غير المتصلة':title(rows[0]))+' من قائمة البرنامج؟ يبقى السجل محفوظاً ويعود الجهاز عند اتصاله. لن تتغير إعدادات الراوتر.'))return;
 const keys=new Set(rows.map(id));
 db.removed=undo?(db.removed||[]).filter(k=>!keys.has(k)):[...new Set([...(db.removed||[]),...keys])];
 save();list()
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
 return '<div class="row spread"><strong>'+rows.length+' غير مقروءة</strong>'+btn('سجل الأحداث',"showTab('logs')")+'</div>'+(rows.map(({l,i})=>'<div class="card row spread"><div><strong>'+esc(l.name)+'</strong><p>'+esc(l.type)+'</p><small>'+when(l.at)+'</small></div>'+btn('تمت القراءة','markOne('+i+')')+'</div>').join('')||'<div class="card">قرأت كل التنبيهات. سيظهر هنا أي نشاط جديد.</div>')
}
function pickerSearch(){
 const q=$('pickerSearch').value.toLowerCase();
 document.querySelectorAll('#filterDevicePicker label').forEach(l=>l.hidden=!l.textContent.toLowerCase().includes(q));
 const n=document.querySelectorAll('#filterDevicePicker input:checked').length;
 $('picked').textContent=document.querySelector('[name=targetScope]:checked').value==='all'?'كل الأجهزة':n+' أجهزة محددة'
}
function editRule(i){
 const r=db.rules[i];
 if(r.ids.some(k=>!net.devices.some(d=>d.mac===k&&!removed(d))))return alert('بعض الأجهزة غير متاحة في القائمة الحالية. حدّث القائمة أولاً.');
 $('newDomain').value=r.domain;$('newRuleAction').value=r.action;$('newCategory').value=r.cat;$('newSchedule').value=r.time;
 document.querySelector('[name=targetScope][value='+(r.ids.length?'selected':'all')+']').checked=true;
 document.querySelectorAll('#filterDevicePicker input').forEach(x=>x.checked=r.ids.includes(x.value));
 $('pickerSearch').value='';togglePicker(!!r.ids.length);$('saveRule').textContent='حفظ التعديلات';$('cancelRule').hidden=false;editing=r;$('newDomain').focus()
}
let editing=null;
function resetRule(){
 editing=null;$('saveRule').textContent='حفظ المسودة';$('cancelRule').hidden=true;$('newDomain').value='';$('pickerSearch').value='';selectGroupDevices('none')
}

function networkCards(){
 $('networksList').innerHTML=Object.entries(known).map(([k,x],i)=>`<div class="card" style="${k===net.uid?'border-color:var(--gold)':''}"><div class="card-title">${esc(x.name)} ${badge(k===net.uid?'نشطة':x.vpn?'VPN':'محلي',k===net.uid?'online':'gold')}</div><p>${esc(x.model)} · <bdi>${esc(x.ip)}</bdi></p><small>${x.count==null?'بانتظار أول اتصال':x.count+' أجهزة · '+x.rules+' قواعد · '+x.logs+' أحداث'}</small><div class="toolbar">${btn('تعديل الاسم','editNet('+i+')')}${k===net.uid?'':btn('تفعيل الشبكة','activateNet('+i+')','btn-gold')+btn('إزالة','forgetNet('+i+')','btn-danger')}</div></div>`).join('')
}
function storeNetworks(){localStorage.setItem('miroNetworks',JSON.stringify(known));networkCards()}
function addNetwork(){
 const name=$('newNetName').value.trim(),ip=$('newIp').value.trim(),model=$('newNetRouter').value.trim(),vpn=$('newNetConn').selectedIndex===1;
 if(!name||!model||!ip.split('.').every(x=>/^\d{1,3}$/.test(x)&&+x<=255&&String(+x)===x)||ip.split('.').length!==4||! /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip))return alert('أدخل الاسم والموديل وعنوان الراوتر الداخلي الصحيح');
 if(Object.values(known).some(x=>x.name===name))return alert('اختر اسماً مختلفاً للشبكة');
 known['new'+Date.now()]={ip,name,model,vpn};storeNetworks();$('newNetName').value=$('newIp').value=''
}
function activateNet(i){
 if(busy)return;
 const [k,x]=Object.entries(known)[i];
 if(window.demo)return alert('تبديل الراوتر متاح بعد تسجيل الدخول في البرنامج');
 if(confirm('إنهاء الجلسة الحالية والاتصال بـ '+x.name+'؟ تأكد من اتصالك بالشبكة أو VPN الخاص بها.')){sessionStorage.nextNetwork=k;logout()}
}
function editNet(i){
 const [k,x]=Object.entries(known)[i],name=prompt('اسم الشبكة',x.name)?.trim();
 if(!name)return;x.name=name.slice(0,48);
 if(k===net.uid){db.name=x.name;save();header()}
 else if(localStorage['net'+k]){const data=JSON.parse(localStorage['net'+k]);data.name=x.name;localStorage['net'+k]=JSON.stringify(data)}
 storeNetworks()
}
function forgetNet(i){
 const k=Object.keys(known)[i];
 if(k!==net.uid&&confirm('إزالة الاختصار فقط؟ تبقى سجلات الشبكة محفوظة.')){delete known[k];storeNetworks()}
}
function familyPanel(){
 const pool=net.devices.filter(d=>d.mac&&!removed(d)),kids=pool.filter(d=>db.kids.includes(id(d)));
 $('familyCount').textContent=kids.length===1?'جهاز واحد':kids.length+' أجهزة';
 $('family').innerHTML=`<div class="toolbar"><select id="child" class="select"><option value="">اختر جهازاً لإضافته</option>${pool.filter(d=>!kids.includes(d)).map(d=>`<option value="${net.devices.indexOf(d)}">${esc(title(d))} · ${esc(d.ip||d.mac)}</option>`).join('')}</select>${btn('إضافة إلى العائلة',"if($('child').value)familyToggle(+$('child').value)",'btn-gold')}</div>
 ${kids.map(d=>{
 const i=net.devices.indexOf(d),flag=['1','true'].includes(d.flag);
 return `<div class="switch-row"><div><strong>${identity(d)}</strong> ${badge(d.online?label(d):'غير متصل',!d.online?'offline':d.wan==='denied'?'blocked':d.wan==='granted'?'online':'amber')}<br><small>${esc(d.ip||d.mac)}</small></div><div class="toolbar">${d.online&&d.flag&&!stale?btn(flag?'رفع الحجب':'حجب الإنترنت','change('+i+','+!flag+')',flag?'btn-success':'btn-danger'):''}${d.online?btn('الوقت والقيود','readBudget('+i+')'):''}${btn('فلتر المواقع','deviceRule('+i+')')}${btn('إزالة','familyToggle('+i+')')}</div></div>`
 }).join('')||'<p class="muted">أضف أجهزة الأطفال لتظهر هنا خيارات كل جهاز.</p>'}
 <div class="switch-row"><span>تصفية المواقع لأجهزة الأطفال</span>${btn('إدارة المواقع المحجوبة',"showTab('filtering');selectGroupDevices('kids')")}</div>
 <p class="muted">إضافة جهاز للمجموعة لا تفرض قيوداً تلقائياً. حد الوقت يخص الإنترنت على الجهاز بأكمله.</p>`
}
function familyToggle(i){let k=id(net.devices[i]);db.kids=db.kids.includes(k)?db.kids.filter(a=>a!==k):db.kids.concat(k);save();familyPanel();if(document.querySelector('.profiles[open]'))schedulePanel()}
async function readBudget(i){
 if(busy||stale)return alert('حدّث القائمة أولاً');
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
 $('autoDevice').innerHTML='<option value="">الجهاز المتصل</option>'+net.devices.map(d=>db.kids.includes(id(d))&&d.online&&d.ip&&d.mac?`<option value="${esc(d.mac)}">${esc(title(d))} · ${esc(d.ip)}</option>`:'').join('');
 fetchSchedules()
}
async function fetchSchedules(){
 const box=$('automationList');box.textContent='جارٍ قراءة جداول الراوتر…';
 try{
 const rows=(await api('profiles')).rows;
 if(box!==$('automationList'))return;
 scheduleList=rows;
 $('autoProfile').innerHTML='<option value="">ملف الوصول</option>'+rows.map((x,i)=>`<option value="${i}">${esc(x.name)}</option>`).join('');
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
 if(busy||stale)return alert('حدّث الاتصال أولاً');
 const d=net.devices.find(x=>x.mac===$('autoDevice').value&&x.online&&x.mac);
 if(!d||!db.kids.includes(id(d))||!$('autoProfile').value)return alert('اختر الجهاز المتصل والجدول');
 const p=scheduleList[+$('autoProfile').value],alias=$('autoTitle').value.trim(),args={ip:d.ip,mac:d.mac};busy=true;
 try{
 const prev=await api('current',args);
 if(!confirm('تعيين جدول '+p.name+' لجهاز '+title(d)+' · '+d.ip+'؟ سيستبدل كل قيود ملف '+(scheduleList.find(x=>x.pid===prev.pid)?.name||prev.pid)))return;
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
function eraseLog(i){if(confirm(i<0?'حذف كل أحداث هذه الشبكة؟':'حذف هذا الحدث؟')){if(i<0)db.logs=[];else db.logs.splice(i,1);save();header();renderLogs()}}
function applyRetention(){
 const n=+$('autoPruneSelect').value;
 if(n&&!confirm('حذف ما مضى عليه '+n+' يوماً والاستمرار بتنظيف السجل؟')){$('autoPruneSelect').value=db.days||0;return}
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
 const el=$(unlock?'unlockCode':'sessionCode'),code=el.value;
 busy=true;
 try{
 await api(unlock?'unlock':'lock',{code});el.value='';$('lockMsg').textContent='';
 if(unlock){$('screenLock').close();last=Date.now();$('appFrame').hidden=false}
 else{$('appFrame').hidden=true;$('screenLock').showModal();$('unlockCode').focus()}
 }catch(e){$(unlock?'lockMsg':'msg').textContent=e.message}finally{busy=false}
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
 let on=['1','true'].includes(x.enabled),off=['0','false'].includes(x.enabled);
 return `<div class="switch-row"><div><strong><bdi>${esc(x.ssid||'بدون اسم')}</bdi></strong><br><small>القناة ${esc(x.channel||'—')} · ${esc(x.security||'—')}</small></div>${badge(on?'تعمل':off?'متوقفة':'غير معروفة',on?'online':off?'offline':'amber')}</div>`
}
async function wifiPage(){
 const area=$('wifiBody'),guest=tab==='guest';
 area.textContent='جارٍ قراءة الشبكات…';
 try{
 const {rows,plan}=await api('radios');
 if(area!==$('wifiBody'))return;
 const choices=rows.filter(x=>x.role===(guest?'guest':'normal'));
 if(!choices.length){area.innerHTML='تعذّر تحديد نوع الشبكة من رد الراوتر. لم يتم تغيير أي إعداد.'+rows.map(wirelessRow).join('');return}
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
 $('planBtn').onclick=()=>{
 const off=asMinutes($('offTime').value),on=asMinutes($('onTime').value);
 if(!plan&&(!Number.isFinite(off+on)||off===on))return alert('اختر وقتين مختلفين');
 wifiAction('wifiPlan',plan?{cancel:true}:{off,on},plan?'إلغاء التوقيت وإعادة التشغيل الآن؟':'إيقاف الواي فاي المنزلي يومياً من '+wifiTime(off)+' حتى '+wifiTime(on)+'؟ قد ينقطع اتصال الضيوف أيضاً. يبدأ فوراً إن كنت ضمن الفترة. سيحتفظ البرنامج باتصال الراوتر في الذاكرة حتى الإلغاء أو إنهاء البرنامج.')
 }
 }catch(e){area.textContent=e.message}
}
async function wifiAction(op,args,message){
 if(busy||stale)return alert('حدّث الاتصال أولاً');
 if(!confirm(message))return;
 busy=true;
 try{
 await api(op,args);
 if($('wifiBody'))await wifiPage()
 }catch(e){alert(e.message)}finally{busy=false}
}

