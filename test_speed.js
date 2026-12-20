const fs=require('fs'),vm=require('vm'),assert=require('assert');
const code=fs.readFileSync('speed-section.js','utf8');
const nodes={}, get=id=>nodes[id]??={};let now=1000,calls=0;
const urls={};for(const kind of ['download','upload'])urls['wss:///ndt/v7/'+kind]='wss://ndt-test.mlab-oti.measurement-lab.org/ndt/v7/'+kind+'?access_token=test';
class Socket{
 constructor(url){this.readyState=1;this.bufferedAmount=0;setImmediate(()=>{
 if(!this.onopen)return;this.onopen();now+=2000;
 if(url.includes('download'))this.onmessage({data:{byteLength:25000000}});
 for(const RTT of [20000,24000])this.onmessage({data:JSON.stringify({TCPInfo:{RTT,MinRTT:17000},AppInfo:{NumBytes:5000000,ElapsedTime:2000000}})});
 this.onclose({code:1000})})}
 close(){this.readyState=3}send(){}
}
const ctx=vm.createContext({window:{},WebSocket:Socket,performance:{now:()=>now},crypto:require('crypto').webcrypto,AbortController,URL,setInterval,clearInterval,setTimeout,clearTimeout,when:()=>'', $:id=>id==='spPlot'?null:get(id),fetch:async()=>{calls++;return {ok:true,json:async()=>({results:[{urls}]})}}});
vm.runInContext('// test'+code,ctx);
(async()=>{
 await ctx.runSpeed();assert.equal(calls,0);
 get('spConsent').checked=true;await ctx.runSpeed();
 assert.equal(get('spDown').textContent,'100.0');assert.equal(get('spUp').textContent,'20.0');assert.equal(get('spRtt').textContent,'17.0');assert.equal(get('spVar').textContent,'4.0');
 assert.throws(()=>ctx.speedEndpoint('wss://evil.example/ndt/v7/download','download'));
 get('spConsent').checked=true;const running=ctx.runSpeed();vm.runInContext('speedRun.abort()',ctx);await running;assert(!get('spStart').hidden);assert(!get('spConsent').checked);
 ctx.fetch=async()=>({ok:false});get('spConsent').checked=true;await ctx.runSpeed();assert(get('spStart').disabled);
 console.log('PASS: consent, download, upload, RTT, variation, endpoint rejection, cancellation, failure recovery')
})().catch(e=>{console.error(e);process.exitCode=1});
