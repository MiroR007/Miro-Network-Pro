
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
