const fs=require('fs'),vm=require('vm'),assert=require('assert');
const code=fs.readFileSync('speed-section.js','utf8');
async function trial(mode){
 let now=1000,intervals=[],socket,bytes=0;
 const ctx=vm.createContext({window:{},URL,WebSocket:class{constructor(){socket=this;this.readyState=1;this.bufferedAmount=0}send(b){bytes+=b.length}close(){}},crypto:require('crypto').webcrypto,performance:{now:()=>now},setInterval:f=>intervals.push(f),clearInterval(){},setTimeout,clearTimeout,$:id=>id==='spPlot'?null:{}});
 vm.runInContext(code,ctx);
 const state={lines:[[],[]],rtts:[],rtt:Infinity},p=ctx.speedPhase('wss://test',true,new AbortController().signal,state);
 socket.onopen();for(let i=0;i<40;i++){now+=250;intervals[1]();intervals[0]()}
 if(mode==='tcp')socket.onmessage({data:JSON.stringify({TCPInfo:{BytesReceived:12500000,ElapsedTime:10000000}})});
 if(mode==='fail'){socket.onerror();await assert.rejects(p);return}
 socket.onclose({code:1000});const rate=await p;
 if(mode==='tcp')assert.equal(rate,10);else assert(state.estimate&&rate>0&&bytes>0);
}
Promise.all(['tcp','local','fail'].map(trial)).then(()=>console.log('PASS TCP fallback, client estimate and failed upload rejection')).catch(e=>{console.error(e);process.exitCode=1});
