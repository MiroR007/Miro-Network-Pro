const fs=require('fs'),vm=require('vm'),assert=require('assert');
const code=fs.readFileSync('pro-review.js','utf8');
const ctx=vm.createContext({dashboard(){},render(){},apply(){},rules(){},resetRule(){},editRule(){},addFilterRule(){},renderLogs(){},deviceRule(){},db:{logs:[],rules:[]},URL,Date,Set,Map,console});
vm.runInContext(code,ctx);
const normalize=x=>JSON.parse(JSON.stringify(x));
assert.deepEqual(normalize(ctx.domainList('https://Example.com/x\nexample.com\n*.foo.com\n127.0.0.1\nbad')),['example.com','foo.com']);
assert.deepEqual(normalize(ctx.parseList('# This line is not a site example.org\n0.0.0.0 foo.com # note.com\nfoo.com\nbar.net')),['foo.com','bar.net']);
assert.equal(ctx.sourceURL('http://raw.githubusercontent.com/a/b/main/x.txt'),null);
assert.equal(ctx.sourceURL('https://192.168.178.1/a/b/main/x.txt'),null);
assert.equal(ctx.sourceURL('https://raw.githubusercontent.com/a/b/main/x.txt'),'https://raw.githubusercontent.com/a/b/main/x.txt');
assert.equal(ctx.eventKind({type:'غير متصل'}),'disconnect');
assert.equal(ctx.eventKind({type:'تعذر التأكيد · حجب الإنترنت'}),'error');
ctx.importRouterEvents('20.12.26 12:31:45 Internet verbunden\n20.12.26 12:31:45 Internet verbunden');
assert.equal(ctx.db.logs.length,1);ctx.db.logs=[];ctx.importRouterEvents('20.12.26 12:31:45 Internet verbunden');assert.equal(ctx.db.logs.length,0);
assert.equal(ctx.csvCell('=1+1'),'"\'=1+1"');
console.log('PASS: domain parsing, source URL guard, event classification, router dedup and CSV safety');
for(const [i,m] of [...fs.readFileSync('Miro-Preview.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].entries()){new vm.Script(m[1],{filename:'preview-'+i})}
console.log('PASS: preview scripts parse');
