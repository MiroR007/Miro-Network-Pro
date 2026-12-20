from pathlib import Path
import network as n
def call(service,action,**kw):
 if service=='wlanconfig2': raise ValueError('unsupported')
 if action=='GetInfo':return {'NewSSID':'Guest' if service=='wlanconfig4' else 'Home','NewEnable':'1'}
 if action=='X_AVM-DE_GetWLANExtInfo':return {'NewX_AVM-DE_APType':'guest' if service=='wlanconfig4' else 'normal'}
 if action=='GetTotalAssociations':return {'NewTotalAssociations':'2'}
 raise AssertionError('No write allowed')
call.wlan_services=lambda:('wlanconfig1','wlanconfig2','wlanconfig4')
rows=n.radios(call)
assert [r['role'] for r in rows]==['normal','','guest']
assert rows[1]['error']=='unsupported' and rows[2]['count']==2
def unknown(service,action,**kw):
 if action=='GetInfo':return {'NewSSID':'Unknown','NewEnable':'1'}
 raise ValueError('unknown')
unknown.wlan_services=lambda:('wlanconfig1',)
assert n.radios(unknown)[0]['role']==''
print('PASS: advertised guest endpoint, unavailable radio, unknown role remains unknown')

