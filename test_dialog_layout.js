const vm=require('vm'),fs=require('fs'),assert=require('assert');
const code=fs.readFileSync('app.js','utf8').split('const $=id=>')[0];
const nodes=new Map();
const get=id=>{if(!nodes.has(id))nodes.set(id,{open:false,focus(){this.focused=true},select(){},showModal(){this.open=true},close(){this.open=false;this.onclose?.()}});return nodes.get(id)};
const ctx=vm.createContext({$:get});vm.runInContext(code,ctx);
(async()=>{
 let p=ctx.uiPrompt('اسم التصنيف','abc');assert(get('miroDialog').open);assert.equal(get('miroDialogInput').value,'abc');get('miroDialogInput').value='ألعاب';get('miroDialogForm').onsubmit({preventDefault(){}});assert.equal(await p,'ألعاب');assert(!get('miroDialog').open);
 p=ctx.uiConfirm('حذف؟');assert(get('miroDialogInput').hidden);get('miroDialogCancel').onclick();assert.equal(await p,false);
 p=ctx.uiConfirm('تأكيد؟');get('miroDialogForm').onsubmit({preventDefault(){}});assert.equal(await p,true);
 p=ctx.uiPrompt('اسم التصنيف');get('miroDialog').oncancel({preventDefault(){}});assert.equal(await p,null);
 p=ctx.uiAlert('رسالة');assert(get('miroDialogCancel').hidden);get('miroDialogForm').onsubmit({preventDefault(){}});assert.equal(await p,true);
 for(const name of ['app.js','features.js','updater.js','Miro-Preview.html'])assert(!/\b(?:alert|confirm|prompt)\(/.test(fs.readFileSync(name,'utf8')),name);
 const source=fs.readFileSync('pro-review.js','utf8'),start=source.indexOf('const dashNames='),end=source.indexOf('function proDashboardLayout',start);
 const d=vm.createContext({db:{}});vm.runInContext(source.slice(start,end),d);assert.deepEqual(JSON.parse(JSON.stringify(d.dashPreference().order)),[0,1,2,4,5,3]);
 d.db.dashLayout={order:[0,2,1,3],hidden:[1]};assert.deepEqual(JSON.parse(JSON.stringify(d.dashPreference())),{order:[0,2,1,4,5,3],hidden:[1]});
 console.log('PASS: custom input, confirm, cancel, Escape, notices, no native dialogs, dashboard layout migration');
})().catch(e=>{console.error(e);process.exitCode=1});
