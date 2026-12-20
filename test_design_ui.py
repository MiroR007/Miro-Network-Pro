from pathlib import Path
import tempfile,subprocess
root=Path.cwd()
html=(root/'Miro-Preview.html').read_text(encoding='utf-8')
extra='''<script>
window.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{
 const out=document.createElement('pre');out.id='designTest';document.body.appendChild(out);
 try{
 const assert=(x,m)=>{if(!x)throw Error(m)};
 showTab('filtering');
 const cards=[...document.querySelectorAll('#filterDevicePicker .pick-item')];
 assert(cards.length>0&&cards.every(x=>x.querySelector('.pick-meta')),'device cards');
 assert(cards.every(x=>x.scrollHeight<=x.clientHeight+2),'card clipping');
 assert(document.querySelector('[data-tab=updates]').hidden,'update nav must be hidden');
 showTab('settings');assert(document.querySelector('#settingsLanguage select'),'language in settings');
 showTab('updates');assert(document.querySelector('#updatePanel'),'update settings page');
 showTab('networks');assert(document.querySelector('#newRemote'),'external router URL field');
 assert(safeRemote('javascript:alert(1)')===null&&safeRemote('https://a:b@example.com')===null&&safeRemote('https://example.com:1234/')==='https://example.com:1234/','safe links');
 document.querySelector('#newNetName').value='Test office';document.querySelector('#newIp').value='192.168.10.1';document.querySelector('#newRemote').value='https://example.com:1234/';addNetwork();
 assert([...document.querySelectorAll('#networksList a')].some(x=>x.href==='https://example.com:1234/'),'saved link');
 showTab('guest');out.textContent='DESIGN_TEST_PASS';
 }catch(e){out.textContent='DESIGN_TEST_FAIL: '+e.message}
},250));
</script>'''
with tempfile.TemporaryDirectory(prefix='miro-ui-test-') as tmp:
 t=Path(tmp);test=t/'preview.html';test.write_text(html.replace('</body>',extra+'</body>'),encoding='utf-8')
 chrome=r'C:\Program Files\Google\Chrome\Application\chrome.exe'
 try:
  r=subprocess.run([chrome,'--headless','--disable-gpu','--no-first-run','--disable-background-networking','--user-data-dir='+str(t/'profile'),'--window-size=1920,1080','--virtual-time-budget=3000','--dump-dom',test.as_uri()],capture_output=True,timeout=25,encoding='utf-8',errors='replace')
  import re
  match=re.search(r'<pre id="designTest">(.*?)</pre>',r.stdout)
  print(match.group(1) if match else 'Browser did not return test result; '+str(r.returncode))
  if not match or match.group(1)!='DESIGN_TEST_PASS':raise SystemExit(1)
 except subprocess.TimeoutExpired:print('Headless browser timed out');raise SystemExit(2)

