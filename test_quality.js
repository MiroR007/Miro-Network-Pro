const fs=require('fs'),vm=require('vm'),assert=require('assert');
const nodes={},get=id=>nodes[id]??={};let now=1000,fail=true,downloads=0;
const urls={};for(const kind of ['download','upload'])urls['wss:///ndt/v7/'+kind]='wss://ndt-test.mlab-oti.measurement-lab.org/ndt/v7/'+kind+'?access_token=test';
class Socket{
 constructor(url){this.readyState=1;this.bufferedAmount=0;setImmediate(()=>{
 this.onopen();now+=10000;
 if(url.includes('download')){downloads++;this.onmessage({data:{byteLength:252125000}})}
 else if(fail){this.onerror();return}
 for(const RTT of [18900,19800])this.onmessage({data:JSON.stringify({TCPInfo:{RTT,MinRTT:18900},AppInfo:{NumBytes:25000000,ElapsedTime:10000000}})});
 this.onclose({code:1005})})}
 close(){this.readyState=3}send(){}
}
const ctx=vm.createContext({window:{},WebSocket:Socket,performance:{now:()=>now},crypto:require('crypto').webcrypto,AbortController,URL,setInterval,clearInterval,setTimeout,clearTimeout,when:()=>'', $:id=>id==='spPlot'?null:get(id),fetch:async()=>({ok:true,json:async()=>({results:[{urls}]})})});
vm.runInContext(fs.readFileSync('speed-section.js','utf8'),ctx);
(async()=>{
 get('spConsent').checked=true;await ctx.runSpeed();
 assert.equal(get('spDown').textContent,'201.7');assert(get('grade1').textContent.includes('4K'));assert.equal(get('use2').className,'usage-card level0');assert(!get('spRetry').hidden);
 fail=false;get('spConsent').checked=true;await ctx.runSpeed(true);
 assert.equal(downloads,1);assert.equal(get('spUp').textContent,'20.0');assert.equal(get('use2').className,'usage-card level3');
 assert.equal(ctx.suitability(250,20,150,2)[0][2],1);assert.equal(ctx.suitability(250,20,null,null)[0][2],0);
 assert.equal(ctx.suitability(4,2,20,1)[1][2],2);assert.equal(ctx.suitability(50,1,25,4)[2][2],1);
 console.log('PASS: 201.7 partial, upload retry only, delayed gameplay, missing RTT, HD and limited upload')
})().catch(e=>{console.error(e);process.exitCode=1});
