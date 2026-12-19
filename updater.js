let updateState=null, updateBusy=false;
function updatePanel(){
 const panel=document.getElementById('updatePanel');if(!panel)return;
 const r=updateState;
 panel.innerHTML='<div class="card"><h3>الإصدار الحالي</h3><p dir="ltr">1.9.0-dev</p><p>التثبيت يحتاج موافقتك. لا يتم تنزيل أو تشغيل ملفات تلقائياً.</p><button class="btn btn-gold" onclick="checkUpdates()" '+(updateBusy?'disabled':'')+'>التحقق من التحديثات</button><p role="status">'+(window.demo?'التحقق متاح في البرنامج الحقيقي فقط.':updateBusy?'جارٍ التحقق…':r?.error?'تعذّر التحقق من التحديثات.':r?.status==='available'?'يتوفر إصدار جديد':r?'لا يوجد إصدار مستقر أحدث.':'')+'</p>'+
 (r?.status==='available'&&/^v?\d+\.\d+\.\d+$/.test(r.latest)?'<p dir="ltr">'+esc(r.latest)+'</p><a class="btn" target="_blank" rel="noopener noreferrer" href="https://github.com/MiroR007/Miro-Network-Pro/releases/tag/'+esc(r.latest)+'">فتح صفحة الإصدار الرسمية</a>':'')+'</div>';
}
async function checkUpdates(){
 if(window.demo||updateBusy)return;
 updateBusy=true;updatePanel();
 try{updateState=await api('checkUpdate')}catch{updateState={error:true}}
 finally{updateBusy=false;const badge=document.getElementById('updateBadge');badge.hidden=updateState?.status!=='available';updatePanel()}
}
