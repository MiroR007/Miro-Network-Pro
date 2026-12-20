const fs=require('fs'),vm=require('vm'),assert=require('assert');
const s=fs.readFileSync('features.js','utf8');
const chunk=(name)=>{const start=s.indexOf('function '+name+'(');assert(start>=0,name);const next=s.indexOf('\nfunction ',start+1);return s.slice(start,next>=0?next:s.length)};
let opened=[],nodes={},markup='';
for(const id of ['loginLinkPanel','loginIpPanel','modeLink','modeIp','ip','user','pass','err','loginRemoteUrl','settingsLanguage'])nodes[id]={value:'',hidden:false,disabled:false,textContent:'',classList:{toggle(){}},setAttribute(){}};
const context=vm.createContext({URL,Number,document:{documentElement:{lang:'de'}},window:{open:(...a)=>opened.push(a)},$:(id)=>nodes[id],esc:s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),net:{devices:[{online:true,meter:1},{online:false}],ip:'192.168.1.1',model:'FRITZ',version:'8.51',latency:50,totals:[10,20]},stamp:0,stale:false,when:()=> 'date',badge:(a)=>a,btn:(a)=>a,openSpeedFromDiagnostics:()=>{},p:{addEventListener(){},insertAdjacentHTML:(pos,s)=>markup+=s}});
for(const n of ['safeRemote','loginMode','openLoginRemote','renderSettings','renderDiagnostics'])vm.runInContext(chunk(n),context);
nodes.pass.value='temporary';vm.runInContext("loginMode('link')",context);
assert(nodes.ip.disabled&&nodes.user.disabled&&nodes.pass.disabled&&nodes.pass.value==='');
nodes.loginRemoteUrl.value='https://user:pass@example.com/';vm.runInContext('openLoginRemote()',context);assert.equal(opened.length,0);
nodes.loginRemoteUrl.value='javascript:alert(1)';vm.runInContext('openLoginRemote()',context);assert.equal(opened.length,0);
nodes.loginRemoteUrl.value='https://example.com:1234/';vm.runInContext('openLoginRemote()',context);assert.equal(opened.length,1);assert.equal(opened[0][0],'https://example.com:1234/');
vm.runInContext("loginMode('ip')",context);assert(!nodes.ip.disabled&&!nodes.user.disabled&&!nodes.pass.disabled);
vm.runInContext('renderSettings(p);renderDiagnostics(p)',context);assert(markup.includes('setting-copy')&&markup.includes('diag-number')&&markup.includes('50 ms')&&markup.includes('openSpeed'));assert.equal(nodes.settingsLanguage.value,'de');
const html=fs.readFileSync('app.html','utf8');assert(html.includes('color:var(--text-main);background:var(--bg-card)'));assert(html.includes('id="loginLinkPanel" hidden'));assert(html.includes('id="loginIpPanel"'));
console.log('PASS: login modes, local credentials cleared, external URLs validated, settings and diagnostics, speed test link');

