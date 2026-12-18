import network as n
from unittest.mock import patch
from types import SimpleNamespace
n.session.update(uid="demo",ip="192.168.1.1",sid="sid",last=n.time.monotonic())
states=['1','1','1']
roles=['normal','normal','guest']
writes=[]
fail=False
def router(service,action,**kw):
    i=int(service[-1])-1
    if action=='GetInfo':return dict(NewEnable=states[i],NewSSID=['House','House','Guest'][i],NewBeaconType='WPA2')
    if action=='X_AVM-DE_GetWLANExtInfo':return {'NewX_AVM-DE_APType':roles[i]}
    if action=='GetTotalAssociations':return dict(NewTotalAssociations='3')
    assert action=='SetEnable'
    if fail and i==1 and not kw['NewEnable']:raise ValueError("simulated")
    states[i]=str(kw['NewEnable'])
    writes.append((i,states[i]))
n.session.update(call=router)
def request(op,**kw):return n.handle(dict(op=op,sid='sid',**kw))
def denied(f):
    try:f()
    except ValueError:return
    raise AssertionError('not denied')
assert request('radios')['rows'][2]['count']==3
denied(lambda:request('guest',ssid='House',before='1',enable=False))
denied(lambda:request('guest',ssid='Guest',before='0',enable=False))
roles[2]=''
denied(lambda:request('guest',ssid='Guest',before='1',enable=False))
assert not writes
roles[2]='guest'
request('guest',ssid='Guest',before='1',enable=False)
assert states==['1','1','0']
request('guest',ssid='Guest',before='0',enable=True)
assert writes==[(2,'0'),(2,'1')]
for t in range(1440):
    assert n.in_window(1380,300,t)==(t>=1380 or t<300)
    assert n.in_window(600,680,t)==(600<=t<680)
def arm():return request('wifiPlan',off=1380,on=300)
with patch.object(n,'wired',side_effect=ValueError('wireless')):denied(arm)
assert not n.plans
with patch.object(n,'wired',return_value='demo'),patch.object(n.time,'localtime',return_value=SimpleNamespace(tm_hour=23,tm_min=0)) as clock:
    arm()
    assert states==['0','0','1']
    p=n.plans['demo']
    clock.return_value.tm_hour=5
    p['next']=0;n.tick_plan(p)
    assert states==['1']*3
    request('wifiPlan',cancel=True)
    clock.return_value.tm_hour=0
    fail=True;arm()
    assert states==['1']*3 and n.plans['demo']['failed']
    request('wifiPlan',cancel=True)
    fail=False
    states[1]='0'
    arm()
    request('wifiPlan',cancel=True)
    assert states==['1','0','1']
print('PASS: guest isolation, stale/unknown, wired guard, 2880 minute checks, restore, rollback, cancel')
