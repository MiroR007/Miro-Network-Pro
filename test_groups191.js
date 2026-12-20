const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync('features.js','utf8');
const part=src.slice(src.indexOf('// Each category is a reusable local policy group'));
assert(part.includes('function saveBlockGroup'));
const categories={Example:{manual:Array.from({length:397},(_,i)=>'site'+i+'.example')}};
const nodes={groupAll:{checked:false},groupPeriod:{value:'custom'},groupStart:{value:'23:00'},groupEnd:{value:'05:00'},detail:{close(){}}};
let succeed=true,notices=[],selected=[{value:'02:00:00:00:00:01'},{value:'02:00:00:00:00:02'}];
const ctx=vm.createContext({categories,db:{alias:{}},net:{devices:[{mac:'02:00:00:00:00:01',online:true},{mac:'02:00:00:00:00:02',online:false}]},
 catAt:i=>Object.entries(categories)[i],categoryData:()=>categories,catDomains:c=>c.manual,
 id:d=>d.mac,removed:()=>false,$:k=>nodes[k],document:{querySelectorAll:()=>selected},save:()=>succeed,uiAlert:m=>notices.push(m),filterTab(){},Set});
vm.runInContext(part,ctx);
ctx.saveBlockGroup(0);
assert.equal(categories.Example.group.ids.length,2);
assert.equal(categories.Example.group.period,'custom');
assert.equal(ctx.groupDevices(categories.Example.group).length,2);
assert.equal(ctx.groupStatus(categories.Example),'بانتظار التطبيق');
const before=JSON.stringify(categories.Example.group);
succeed=false;selected=[{value:'different'}];ctx.saveBlockGroup(0);
assert.equal(JSON.stringify(categories.Example.group),before);
assert(notices.length);
assert.equal(categories.Example.manual.length,397);
assert(src.includes('domains.length>500'));
console.log('PASS: 397-domain group, selected devices, schedule, failed-save rollback, pending state');
