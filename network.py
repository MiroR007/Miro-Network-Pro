import json, secrets, time, threading, webbrowser, socket, ipaddress, os, subprocess, re, sqlite3, sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.request import build_opener, ProxyHandler, HTTPPasswordMgrWithDefaultRealm, HTTPDigestAuthHandler, Request, HTTPRedirectHandler
from urllib.error import HTTPError
import xml.etree.ElementTree as ET
import update_check

ROOT = Path(__file__).parent
STATE_LIMIT = 16 * 1024 * 1024
STATE_PATH = (Path(os.environ.get("LOCALAPPDATA", str(Path.home()))) / "MiroNetworkPro" /
              ("state-preview.sqlite3" if "--dev-isolated" in sys.argv and "--desktop" not in sys.argv else "state.sqlite3"))

def state_connection():
    STATE_PATH.parent.mkdir(parents=True, exist_ok=True)
    con = sqlite3.connect(STATE_PATH, timeout=5)
    con.execute("CREATE TABLE IF NOT EXISTS network_state (uid TEXT PRIMARY KEY, payload TEXT NOT NULL)")
    return con

def state_read(uid):
    con = state_connection()
    try:
        row = con.execute("SELECT payload FROM network_state WHERE uid=?", (uid,)).fetchone()
        return json.loads(row[0]) if row else None
    finally:
        con.close()

def state_write(uid, state):
    fields = {"alias", "catalogue", "dashLayout", "days", "favorites", "kids", "logs", "name",
              "read", "removed", "routerSeen", "rules", "scheduleNames", "seen", "speedHistory",
              "traffic", "types"}
    if not isinstance(state, dict) or set(state) - fields:
        raise ValueError("Invalid local network state")
    if any(not isinstance(state.get(k), t) for k,t in
           {"logs":list,"rules":list,"kids":list,"alias":dict,"seen":dict,"name":str}.items()):
        raise ValueError("Invalid local network state")
    payload = json.dumps(state, ensure_ascii=False, allow_nan=False, separators=(",",":"))
    if len(payload.encode("utf-8")) > STATE_LIMIT - 1024:
        raise ValueError("Local network state exceeds storage limit")
    con = state_connection()
    try:
        with con:
            con.execute("INSERT INTO network_state(uid,payload) VALUES(?,?) ON CONFLICT(uid) DO UPDATE SET payload=excluded.payload", (uid,payload))
    finally:
        con.close()

KEY = secrets.token_urlsafe(32)
lock = threading.Lock()
session = {}
services = {"deviceconfig":"DeviceConfig","hosts":"Hosts", "x_hostfilter":"X_AVM-DE_HostFilter",
            "deviceinfo":"DeviceInfo", "wancommonifconfig1":"WANCommonInterfaceConfig"}
actions = {"GetDeviceLog","GetFilterProfileByID","X_AVM-DE_CreateUrlSID","GetFilterProfiles","GetHostEntryByIP","AddHostEntryToFilterProfile",
           "GetHostNumberOfEntries","GetGenericHostEntry","GetSpecificHostEntry",
           "GetWANAccessByIP","DisallowWANAccessByIP","GetInfo","GetTotalBytesReceived","GetTotalBytesSent"}

for band in range(1,4):
    services["wlanconfig"+str(band)]="WLANConfiguration"

class HostIndexError(ValueError):
    pass

class Direct(HTTPRedirectHandler):
    def redirect_request(self,*args):
        return None

def local(ip):
    addr = ipaddress.IPv4Address(ip)
    if not any(addr in ipaddress.ip_network(n) for n in ("192.168.0.0/16","10.0.0.0/8","172.16.0.0/12")):
        raise ValueError("أدخل عنوان الراوتر المحلي")
    return str(addr)

def router(ip,user,password):
    base = "http://" + local(ip) + ":49000"
    auth = HTTPPasswordMgrWithDefaultRealm()
    auth.add_password(None,base,user,password)
    opener = build_opener(ProxyHandler({}),Direct(),HTTPDigestAuthHandler(auth))
    # Discover advertised WLAN endpoints; fallback remains the original local-only list.
    wlan_endpoints={}
    def discover_wlan():
        if wlan_endpoints:return tuple(wlan_endpoints)
        try:
            with opener.open(base+"/tr64desc.xml",timeout=4) as res:
                raw=res.read(524289)
            if len(raw)>524288:raise ValueError("Description too large")
            for svc in ET.fromstring(raw).iter():
                if svc.tag.split("}")[-1]!="service":continue
                fields={e.tag.split("}")[-1]:(e.text or "").strip() for e in svc}
                urn=fields.get("serviceType","")
                path=fields.get("controlURL","")
                m=re.fullmatch(r"/upnp/control/(wlanconfig[1-9][0-9]?)",path)
                if m and re.fullmatch(r"urn:dslforum-org:service:WLANConfiguration:[1-9][0-9]?",urn):
                    wlan_endpoints[m.group(1)]=(urn,path)
        except (OSError,ValueError,ET.ParseError):pass
        return tuple(wlan_endpoints) or ("wlanconfig1","wlanconfig2","wlanconfig3")
    def call(service,action,**args):
        if action not in actions: raise ValueError("أمر غير مدعوم")
        urn, path = wlan_endpoints.get(service,(None,None))
        if urn is None:urn,path="urn:dslforum-org:service:"+services[service]+":1","/upnp/control/"+service
        env = ET.Element("s:Envelope",{"xmlns:s":"http://schemas.xmlsoap.org/soap/envelope/",
                            "s:encodingStyle":"http://schemas.xmlsoap.org/soap/encoding/"})
        node = ET.SubElement(ET.SubElement(env,"s:Body"),"u:"+action,{"xmlns:u":urn})
        for k,v in args.items(): ET.SubElement(node,k).text=str(v)
        req = Request(base+path,ET.tostring(env,encoding="utf-8"),
                      {"Content-Type":"text/xml; charset=utf-8","SOAPAction":'"'+urn+"#"+action+'"'})
        try:
            with opener.open(req,timeout=8) as res: root=ET.fromstring(res.read(262144))
        except HTTPError as err:
            if err.code==401: raise ValueError("تحقق من حساب الراوتر وكلمة المرور")
            try: root=ET.fromstring(err.read(16384))
            except ET.ParseError: raise ValueError("HTTP "+str(err.code))
        except OSError as err:
            cause=getattr(err,"reason",err)
            code=getattr(cause,"winerror",None) or getattr(cause,"errno",None)
            if code in (10013,13) or isinstance(cause,PermissionError):
                reason="النظام منع اتصال البرنامج. أغلق نافذتي اللوحة والتشغيل وافتح Start-Miro.cmd بنفسك من سطح المكتب"
            elif isinstance(cause,TimeoutError) or code==10060:
                reason="انتهت مهلة الاتصال. تأكد من اتصال الكمبيوتر بشبكة الراوتر ومن عنوانه"
            elif isinstance(cause,ConnectionRefusedError) or code==10061:
                reason="رُفض الاتصال بالمنفذ 49000. تحقق من السماح للتطبيقات بالوصول إلى الراوتر عبر TR-064"
            else:
                reason="تعذر الاتصال بالراوتر على الشبكة المحلية"
            raise ValueError(f"{reason} · {ip}:49000 · {action} · {code or type(cause).__name__}") from None
        except ET.ParseError:
            raise ValueError(f"رد الراوتر غير قابل للقراءة · {action}") from None
        data={e.tag.split("}")[-1]:(e.text or "").strip() for e in root.iter()}
        if "Fault" in data or "errorCode" in data:
            if action=="GetGenericHostEntry" and data.get("errorCode")=="713":
                raise HostIndexError("تعذّرت قراءة سجل الجهاز · 713")
            raise ValueError(action+" · رفض الراوتر الطلب "+data.get("errorCode","")+" "+data.get("errorDescription",""))
        if action+"Response" not in data: raise ValueError("رد غير متوقع من الراوتر")
        return data
    call.wlan_services=discover_wlan
    return call

def measure_devices(call,ip,devices):
    import re,math
    if session.get("monitor_retry",0)>time.monotonic():
        return session.get("monitor_note","")
    try:
        stage="جلسة مراقب الراوتر"
        if not session.get("monitor_sid"):
            token=call("deviceconfig","X_AVM-DE_CreateUrlSID")["NewX_AVM-DE_UrlSID"]
            found=re.fullmatch(r"(?:[?&]?sid=)?([0-9a-fA-F]{16})",token.strip())
            if not found or not int(found[1],16): raise ValueError()
            session["monitor_sid"]=found[1]
        base="http://"+local(ip)+"/"
        client=build_opener(ProxyHandler({}),Direct())
        def read(part):
            req=Request(base+"api/v0/monitor/online/"+part,headers={
                "Authorization":"AVM-SID "+session["monitor_sid"],"Content-Type":"application/json","Referer":base})
            with client.open(req,timeout=4) as res: return json.loads(res.read(4194304))
        stage="قراءة مراقب الإنترنت"
        payload=read("0")
        stage="تفسير بيانات استهلاك الأجهزة"
        rows=payload.get("devices") or []
        if not rows:return "مراقب الراوتر لا يرسل بيانات للأجهزة. تحقق من تفعيل حفظ معدلات الإنترنت لكل جهاز."
        end=float(payload["lastSampleTime"])
        if not math.isfinite(end) or end<=0: raise ValueError()
        if end>100000000000: end/=1000
        if session.get("last_sample")!=end:
            session.update(last_sample=end,sample_seen=time.monotonic())
        if time.monotonic()-session["sample_seen"]>90:
            return "لم تتجدد قراءة الراوتر منذ أكثر من ٩٠ ثانية"
        if "step" not in session:
            session["step"]=5
            try:
                for row in read("subsets"):
                    if str(row["id"])=="0" and 1000<=float(row["sampleInterval"])<=60000:
                        session["step"]=float(row["sampleInterval"])/1000
            except Exception: pass
        by_mac={d["mac"].replace(":","").replace("-","").lower():d for d in devices if d["online"]}
        def mac(value):
            v=str(value or "").lower().strip().replace(":","").replace("-","")
            if v.startswith("mac"): v=v[3:]
            if re.fullmatch(r"[a-f0-9]{12}",v) and int(v,16): return v
        def direct(row):
            return next((k for k in (mac(row.get(field)) for field in ("UID","uid","mac","MAC","macAddress")) if k),None)
        ids={}
        if any(isinstance(row,dict) and row.get("landeviceUid") and not direct(row) for row in rows):
            try:
                from urllib.parse import urlencode
                query=urlencode({"sid":session["monitor_sid"],"hosts":"landevice:settings/landevice/list(mac,UID)"})
                with client.open(base+"query.lua?"+query,timeout=4) as resp:
                    records=json.loads(resp.read(1048576))
                for record in records.get("hosts",[]):
                    uid=record.get("UID") or record.get("uid")
                    key=mac(record.get("mac"))
                    if uid and key:
                        ids[uid]=key if ids.get(uid,key)==key else None
            except (OSError,ValueError,TypeError,AttributeError): pass
        matched=set()
        count=0
        for row in rows:
            if not isinstance(row,dict):continue
            key=direct(row) or ids.get(row.get("landeviceUid"))
            if not key or key not in by_mac:continue
            matched.add(key)
            down,up=row.get("downstream"),row.get("upstream")
            if not isinstance(down,list) or not isinstance(up,list): continue
            length=min(len(down),len(up),120)
            if not length: continue
            pairs=[]
            for a,b in zip(down[-length:],up[-length:]):
                try:
                    if isinstance(a,str): a=float(a)
                    if isinstance(b,str): b=float(b)
                except ValueError: pass
                pairs.append([a,b] if all(type(v) in (float,int) and 0<=v<=1e12 for v in (a,b)) else None)
            if not any(pairs): continue
            by_mac[key]["meter"]=dict(end=end,step=session["step"],pairs=pairs)
            count+=1
        if count:return ""
        if matched:return "تعرّف الراوتر على الأجهزة ولم تصل عينات تنزيل ورفع صالحة بعد."
        return "لم تتطابق سجلات القياس مع الأجهزة المتصلة. راجع اختيار الأجهزة في مراقب الإنترنت."
    except Exception as exc:
        session.pop("monitor_sid",None)
        note="تعذّر إتمام "+stage+" · "+("HTTP "+str(exc.code) if isinstance(exc,HTTPError) else type(exc).__name__)
        session.update(monitor_retry=time.monotonic()+30,monitor_note=note)
        return note

actions.update({"X_AVM-DE_GetWLANExtInfo","GetTotalAssociations","SetEnable"})
radio_errors=(OSError,ValueError,ET.ParseError,KeyError)

def radios(call):
    rows=[]
    for service in getattr(call,"wlan_services",lambda:("wlanconfig1","wlanconfig2","wlanconfig3"))():
        try: info=call(service,"GetInfo")
        except radio_errors as e:
            rows.append(dict(service=service,role="",ssid="",enabled="",count=None,error=str(e)[:160]));continue
        try: ext=call(service,"X_AVM-DE_GetWLANExtInfo")
        except radio_errors: ext={}
        role=ext.get("NewX_AVM-DE_APType","").lower().strip()
        if role not in ("guest","normal"):role=""
        count=None
        if role=="guest":
            try: count=int(call(service,"GetTotalAssociations")["NewTotalAssociations"])
            except radio_errors: pass
        rows.append(dict(service=service,role=role,ssid=info.get("NewSSID",""),count=count,
            enabled=info.get("NewEnable","").lower(),channel=info.get("NewChannel",""),
            security=info.get("NewBeaconType","")))
    return rows

def switch(call,row,on):
    service=row["service"]
    ext=call(service,"X_AVM-DE_GetWLANExtInfo")
    if row["role"] not in ("guest","normal") or ext.get("NewX_AVM-DE_APType","").lower()!=row["role"]:
        raise ValueError("تغيّر نوع الشبكة")
    if call(service,"GetInfo").get("NewSSID")!=row["ssid"]: raise ValueError("تغيّر اسم الشبكة")
    call(service,"SetEnable",NewEnable=int(on))
    for delay in (0,.5,1):
        if delay: time.sleep(delay)
        if call(service,"GetInfo").get("NewEnable","").lower() in (("1","true") if on else ("0","false")): return
    raise ValueError("لم يؤكد الراوتر الحالة الجديدة، حدّث القراءة")

plans={}

def wired(ctx):
    with socket.socket(socket.AF_INET,socket.SOCK_DGRAM) as sock:
        sock.connect((ctx["ip"],49000))
        ip=sock.getsockname()[0]
    call=ctx["call"]
    if ctx.get("mac"):
        h=call("hosts","GetSpecificHostEntry",NewMACAddress=ctx["mac"])
        if h.get("NewIPAddress")==ip and h.get("NewInterfaceType","").lower()=="ethernet" and h.get("NewActive","").lower() in ("1","true"):
            return ctx["mac"]
    else:
        count=int(call("hosts","GetHostNumberOfEntries")["NewHostNumberOfEntries"])
        for i in range(min(count,512)):
            h=call("hosts","GetGenericHostEntry",NewIndex=i)
            if h.get("NewIPAddress")==ip and h.get("NewActive","").lower() in ("1","true"):
                if h.get("NewInterfaceType","").lower()=="ethernet" and h.get("NewMACAddress"): return h["NewMACAddress"]
                break
    raise ValueError("يلزم اتصال الكمبيوتر بكابل الشبكة لضمان إعادة التشغيل")

def plan_view():
    p=plans.get(session["uid"])
    return {k:p[k] for k in ("off","on","status")} if p else None

def in_window(start,end,minute):
    return start<=minute<end if start<end else minute>=start or minute<end

def restore_wifi(p):
    for row in p["restore"][:]:
        switch(p["call"],row,True)
        p["restore"].remove(row)

def cancel_plan():
    restore_wifi(plans[session["uid"]])
    plans.pop(session["uid"])

def set_plan(d):
    if d.get("cancel") is True:
        if plan_view(): cancel_plan()
        return dict(plan=None)
    off,on=d["off"],d["on"]
    if any(type(n)!=int or not 0<=n<1440 for n in (off,on)) or off==on: raise ValueError("تحقق من الوقت")
    if plan_view(): raise ValueError("ألغِ الجدول السابق أولاً")
    mac=wired(session)
    rows=[r for r in radios(session["call"]) if r["role"]=="normal" and r["enabled"] in ("1","true")]
    if not rows: raise ValueError("لم أجد شبكة منزلية مفعّلة ومؤكدة")
    plans[session["uid"]]=dict(call=session["call"],ip=session["ip"],mac=mac,off=off,on=on,status="بانتظار الموعد",restore=[],rows=rows,next=0,active=False)
    tick_plan(plans[session["uid"]])
    return dict(plan=plan_view())

def tick_plan(p):
    if time.monotonic()<p["next"]: return
    p["next"]=time.monotonic()+15
    now=time.localtime()
    inside=in_window(p["off"],p["on"],now.tm_hour*60+now.tm_min)
    try:
        if p.get("failed") or not inside:
            restore_wifi(p)
            if not inside:
                p.update(active=False,failed=False,status="بانتظار موعد الإيقاف")
            return
        if p["active"]: return
        wired(p)
        call=p["call"]
        active=[r for r in radios(call) if r["role"]=="normal" and r["enabled"] in ("1","true")]
        if not active or {(r["service"],r["ssid"]) for r in active}!={(r["service"],r["ssid"]) for r in p["rows"]}:
            raise ValueError("تغيّرت الشبكات المنزلية")
        for r in active:
            p["restore"].append(r)
            switch(call,r,False)
        p.update(active=True,status="تم الإيقاف مؤقتاً")
    except Exception as e:
        p.update(failed=True,status="توقف التنفيذ · "+str(e))
        try: restore_wifi(p)
        except Exception: p["status"]="تعذّرت إعادة التشغيل، ستتكرر المحاولة. تحقق من زر الواي فاي في الراوتر"


def handle(d):
    op=d["op"]
    if op=="gateway":
        if os.name!="nt": return {"ip":""}
        route=Path(os.environ["SystemRoot"])/"System32"/"route.exe"
        result=subprocess.run([str(route),"print","-4"],capture_output=True,timeout=4)
        choices=[]
        for line in result.stdout.decode("ascii","ignore").splitlines():
            fields=line.split()
            if len(fields)==5 and fields[:2]==["0.0.0.0"]*2:
                try: choices.append((int(fields[4]),local(fields[2])))
                except ValueError: pass
        return {"ip":min(choices)[1] if choices else ""}
    if op=="logout":
        session.clear()
        return {}
    if op=="login":
        session.clear()
        call=router(d["ip"],d["user"],d["password"])
        info=call("deviceinfo","GetInfo")
        serial=info.get("NewSerialNumber")
        if not serial: raise ValueError("تعذر تمييز الراوتر")
        import hashlib
        session.update(call=call,ip=d["ip"],model=info.get("NewModelName","FRITZ!Box"),
            version=info.get("NewSoftwareVersion",""),uid=hashlib.sha256(serial.encode()).hexdigest()[:24],sid=secrets.token_hex(16),last=time.monotonic())
    elif not session or d.get("sid")!=session["sid"] or time.monotonic()-session["last"]>900:
        raise ValueError("انتهت الجلسة. سجّل الدخول مجدداً")
    if op in ("lock","unlock"):
        import hashlib
        code=str(d.get("code",""))
        if not (code.isascii() and code.isdigit() and 6<=len(code)<=12):
            raise ValueError("أدخل من ٦ إلى ١٢ رقماً")
        if op=="lock" and "pin" not in session:
            salt=secrets.token_bytes(16)
            session.update(pin=hashlib.pbkdf2_hmac("sha256",code.encode(),salt,300000),salt=salt,tries=0)
            return {}
        if op=="unlock" and "pin" in session:
            digest=hashlib.pbkdf2_hmac("sha256",code.encode(),session["salt"],300000)
            if secrets.compare_digest(session["pin"],digest):
                for key in ("pin","salt","tries"): session.pop(key)
                session["last"]=time.monotonic()
                return {}
            session["tries"]+=1
            if session["tries"]>=5:
                session.clear()
                raise ValueError("انتهت الجلسة. سجّل الدخول مجدداً")
            raise ValueError("الرمز غير صحيح")
        raise ValueError("تعذر تغيير حالة القفل")
    if "pin" in session:raise ValueError("الجلسة مقفلة")
    call=session["call"]
    session["last"]=time.monotonic()
    if op=="saveLocalState":
        state_write(session["uid"],d.get("state"))
        return {"saved":True}
    def state(ip):
        r=call("x_hostfilter","GetWANAccessByIP",NewIPv4Address=ip)
        return dict(wan=r.get("NewWANAccess","").lower(),flag=r.get("NewDisallow","").lower())
    if op=="radios":
        result=dict(rows=radios(call),plan=plan_view())
        if d.get("checkCable") is True and not result["plan"]:
            try: result["wiredReady"]=bool(wired(session))
            except (OSError,ValueError,KeyError,ET.ParseError): result["wiredReady"]=False
        return result
    if op=="guest":
        rows=radios(call)
        matches=[r for r in rows if r["role"]=="guest" and r["ssid"]==d["ssid"]]
        if len(matches)!=1 or type(d["enable"]) is not bool: raise ValueError("تعذّر تحديد شبكة الضيوف")
        r=matches[0]
        if r["enabled"]!=d["before"]: raise ValueError("تغيّرت حالة الضيوف، حدّث الصفحة")
        if d["enable"] and r["security"].lower() in ("","none","open"): raise ValueError("اضبط حماية الضيوف في الراوتر أولاً")
        switch(call,r,d["enable"])
        return dict(rows=radios(call))
    if op=="wifiPlan": return set_plan(d)
    if op=="timetable":
        if d["pid"] not in session.get("profiles",set()): raise ValueError("حدّث ملفات الوصول")
        doc=call("x_hostfilter","GetFilterProfileByID",NewFilterProfileID=d["pid"])
        points=[]
        for item in ET.fromstring(doc["NewFilterProfile"]).iter():
            f={c.tag.split("}")[-1]:c.text for c in item}
            if "Time" in f and f.get("Action") in ("0","1","true","false"):
                t=int(f["Time"])
                if 0<=t<10080: points.append([t,f["Action"] in ("1","true")])
        return dict(points=sorted(points))
    if op=="profiles":
        xml=call("x_hostfilter","GetFilterProfiles")["NewFilterProfileList"]
        rows=[]
        for node in ET.fromstring(xml).iter():
            fields={c.tag.split("}")[-1]:c.text for c in node}
            if fields.get("FilterProfileID") and fields.get("Name"):
                rows.append(dict(pid=fields["FilterProfileID"],name=fields["Name"]))
        session["profiles"]={r["pid"] for r in rows}
        return {"rows":rows}
    if op in ("access","assign","current"):
        ip=local(d["ip"])
        if ip==session["ip"] or not d["mac"]: raise ValueError("اختر جهازاً آخر")
        def verify():
            h=call("hosts","GetSpecificHostEntry",NewMACAddress=d["mac"])
            if h.get("NewIPAddress")!=ip or h.get("NewActive","").lower() not in ("1","true"):
                raise ValueError("الجهاز غير متصل أو تغيّر عنوانه. حدّث القائمة")
        verify()
        if op!="access":
            if op=="current":
                x=call("x_hostfilter","GetHostEntryByIP",NewIPv4Address=ip)
                return dict(pid=x["NewFilterProfileID"],used=x.get("NewTimeUsed"),limit=x.get("NewTimeMax"),
                            shared=x.get("NewIsTimeShared","").lower() in ("1","true"))
            def profile():
                return call("x_hostfilter","GetHostEntryByIP",NewIPv4Address=ip)["NewFilterProfileID"]
            previous=profile()
            if previous!=d["previous"] or d["pid"] not in session.get("profiles",set()):
                raise ValueError("تغيّر ملف الوصول. حدّث القائمة")
            verify()
            call("x_hostfilter","AddHostEntryToFilterProfile",NewIPv4Address=ip,NewFilterProfileID=d["pid"])
            for _ in range(6):
                time.sleep(0.7)
                if profile()==d["pid"]:
                    verify()
                    return dict(confirmed=True)
            return dict(confirmed=False)
        before=state(ip)
        block=d["block"] is True
        desired=("1","true") if block else ("0","false")
        if before["flag"] not in ("0","1","true","false"): raise ValueError("حالة الحجب غير معروفة")
        if before["flag"] not in desired:
            call("x_hostfilter","DisallowWANAccessByIP",NewIPv4Address=ip,NewDisallow=desired[0])
        for i in range(12):
            result=state(ip)
            if result["flag"] in desired and result["wan"]==("denied" if block else "granted"):
                verify()
                return dict(result,confirmed=True)
            time.sleep(1)
        return dict(result,confirmed=False)
    if op not in ("login","refresh"): raise ValueError("طلب غير معروف")
    started=time.monotonic()
    count=int(call("hosts","GetHostNumberOfEntries")["NewHostNumberOfEntries"])
    latency=round((time.monotonic()-started)*1000)
    # Read the table before the slower per-device checks. Retry only once.
    for attempt in range(2):
        entries=[]
        missing=0
        for i in range(count):
            try:
                entries.append(call("hosts","GetGenericHostEntry",NewIndex=i))
            except HostIndexError:
                missing+=1
                if not attempt: break
        if not missing or attempt: break
        count=int(call("hosts","GetHostNumberOfEntries")["NewHostNumberOfEntries"])
    if missing and not entries:
        raise ValueError("تعذّرت قراءة جميع سجلات الأجهزة · GetGenericHostEntry 713. أعد التحديث")
    devices=[]
    seen=set()
    for h in entries:
        identity=h.get("NewMACAddress","").upper()
        if identity:
            if identity in seen:
                missing+=1
                continue
            seen.add(identity)
        ip=h.get("NewIPAddress","")
        if ip==session["ip"]: continue
        row=dict(ip=ip,mac=h.get("NewMACAddress",""),name=h.get("NewHostName") or "بدون اسم",
            online=h.get("NewActive","").lower() in ("1","true"),kind=h.get("NewInterfaceType",""),wan="",flag="")
        if row["online"] and ip:
            try: row.update(state(local(ip)))
            except (OSError,ValueError,ET.ParseError): pass
        devices.append(row)
    totals=[]
    counter_error=""
    try:
        for name in ("TotalBytesReceived","TotalBytesSent"):
            totals.append(int(call("wancommonifconfig1","Get"+name)["New"+name]))
    except (OSError,ValueError,KeyError,ET.ParseError) as err:
        totals=[]
        counter_error=name+" · "+(str(err) if isinstance(err,ValueError) else type(err).__name__)
    monitor=measure_devices(call,session["ip"],devices)
    if time.monotonic()-session.get("log_query", -10000)>300:
        session["log_query"]=time.monotonic()
        try:
            session["router_log"]=call("deviceinfo","GetDeviceLog").get("NewDeviceLog","")[:150000]
            session["router_log_status"]="ok"
        except (OSError,ValueError,KeyError,ET.ParseError):
            session["router_log_status"]="failed"
    return dict({k:session[k] for k in ("model","version","uid","sid","ip")},devices=devices,latency=latency,totals=totals,missing=missing,monitor=monitor,counterError=counter_error,routerLog=session.get("router_log",""),routerLogStatus=session.get("router_log_status",""))

class Handler(BaseHTTPRequestHandler):
    def log_message(self,*a): pass
    def reply(self,body,mime="application/json"):
        self.send_response(200)
        for k,v in {"Cache-Control":"no-store","X-Frame-Options":"DENY","Referrer-Policy":"no-referrer",
            "Content-Security-Policy":"default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self' https://locate.measurementlab.net wss://*.measurement-lab.org https://raw.githubusercontent.com; base-uri 'none'; form-action 'none'",
            "Content-Type":mime+"; charset=utf-8","Content-Length":str(len(body))}.items(): self.send_header(k,v)
        self.end_headers()
        self.wfile.write(body)
    def do_GET(self):
        if self.headers.get("Host")!=HOST or self.path not in ("/","/app.js","/Miro-Preview.html"): return self.send_error(404)
        if self.path=="/Miro-Preview.html": return self.reply((ROOT/"Miro-Preview.html").read_bytes(),"text/html")
        if self.path=="/": self.reply((ROOT/"app.html").read_bytes(),"text/html")
        else: self.reply(b"\n".join((ROOT/f).read_bytes() for f in ("i18n.js","updater.js","app.js","features.js")),"text/javascript")
    def do_POST(self):
        if (self.path!="/api" or self.headers.get("Host")!=HOST or self.headers.get("Origin")!="http://"+HOST
            or self.headers.get("X-Key")!=KEY): return self.send_error(403)
        try:
            n=int(self.headers.get("Content-Length",0))
            if not 0<n<=STATE_LIMIT: raise ValueError("طلب غير صالح")
            d=json.loads(self.rfile.read(n))
            if n>=8192 and d.get("op")!="saveLocalState": raise ValueError("طلب غير صالح")
            if d.get("op")=="checkUpdate": result=update_check.check()
            else:
                with lock:
                    result=handle(d)
                    if d.get("op")=="login":
                        result["localState"]=state_read(session["uid"])
        except ValueError as exc: result={"error":str(exc)}
        except KeyError as exc: result={"error":"بيانات ناقصة في الرد · "+str(exc)}
        except Exception as exc: result={"error":"تعذّر إتمام الطلب · "+type(exc).__name__}
        self.reply(json.dumps(result).encode())

class LocalServer(ThreadingHTTPServer):
    allow_reuse_address=False
    def server_bind(self):
        if hasattr(socket,"SO_EXCLUSIVEADDRUSE"):
            self.socket.setsockopt(socket.SOL_SOCKET,socket.SO_EXCLUSIVEADDRUSE,1)
        super().server_bind()

def serve(server):
    server.timeout=2
    while True:
        server.handle_request()
        with lock:
            for plan in list(plans.values()):
                tick_plan(plan)
            if session and time.monotonic()-session["last"]>900:
                session.clear()

def start_server(ports=(18759,18760,18761,0)):
    global HOST
    for port in ports:
        try:
            server=LocalServer(("127.0.0.1",port),Handler)
            break
        except OSError as exc:
            if not port: raise
    HOST="127.0.0.1:"+str(server.server_port)
    threading.Thread(target=serve,args=(server,),daemon=True).start()
    return "http://"+HOST+"/#"+KEY

def windows(url, isolated=False):
    for base in ("ProgramFiles(x86)","ProgramFiles","LOCALAPPDATA"):
        for browser in ("Microsoft/Edge/Application/msedge.exe","Google/Chrome/Application/chrome.exe"):
            path=Path(os.environ.get(base,""))/browser
            if path.is_file():
                try:
                    args=[str(path),"--app="+url,"--window-size=1280,850"]
                    if isolated:
                        # Keep the application away from personal browser sign-in and password stores.
                        # No Windows Hello or security settings are disabled.
                        profile=Path(os.environ.get("LOCALAPPDATA",str(Path.home()))) / "MiroNetworkPro" / "PreviewBrowser" / ("Edge" if "msedge" in browser else "Chrome")
                        args.extend(["--user-data-dir="+str(profile),"--no-first-run","--no-default-browser-check"])
                    child=subprocess.Popen(args)
                    if child.wait(timeout=1)==0: return
                except subprocess.TimeoutExpired: return
                except OSError: pass
    if isolated:raise RuntimeError("Unable to start isolated browser. Try the existing-profile launcher if needed.")
    if not webbrowser.open(url): raise RuntimeError("Unable to start browser")

if __name__=="__main__":
    import sys
    url=start_server((18765,18766,18767,0) if "--dev-isolated" in sys.argv else (18759,18760,18761,0))
    if os.name=="nt":
        windows(url,isolated="--isolated-browser" in sys.argv)
        if "--desktop" in sys.argv:
            for command in sys.stdin:
                if command.strip()=="open": windows(url,isolated="--isolated-browser" in sys.argv)
                else: break
            with lock:
                for plan in plans.values(): restore_wifi(plan)
            sys.exit(0)
    else:
        if "ANDROID_ROOT" in os.environ:
            subprocess.run(["termux-open-url",url])
        else: webbrowser.open(url)
    print("Miro Network Pro  |  "+HOST+"  |  Keep this window open.")
    try: threading.Event().wait()
    finally:
        with lock:
            for plan in plans.values(): restore_wifi(plan)
