raise SystemExit("Legacy 1.8 MSI builder is disabled on the 1.9 development branch. See DEVELOPMENT-1.9.md.")
from pathlib import Path
import ctypes as c, uuid, subprocess, shutil, tempfile
msi=c.windll.msi
def ok(x):
    if x: raise RuntimeError(x)
def guid(): return '{'+str(uuid.uuid4()).upper()+'}'
root=Path.cwd()
out=root/'Miro-Network-Pro-Setup-1.8.msi'
db=c.c_uint()
ok(msi.MsiOpenDatabaseW(str(out),c.c_void_p(3),c.byref(db)))
def sql(q,args=()):
    view=c.c_uint()
    try:
        ok(msi.MsiDatabaseOpenViewW(db,q,c.byref(view)))
        rec=msi.MsiCreateRecord(len(args))
        for i,v in enumerate(args,1):
            if isinstance(v,Path): ok(msi.MsiRecordSetStreamW(rec,i,str(v)))
            elif isinstance(v,int): ok(msi.MsiRecordSetInteger(rec,i,v))
            else: ok(msi.MsiRecordSetStringW(rec,i,v))
        ok(msi.MsiViewExecute(view,rec))
        msi.MsiCloseHandle(rec)
        msi.MsiViewClose(view)
        msi.MsiCloseHandle(view)
    except Exception:
        print(q,args);raise
def table(name,spec,keys=None):
    cols=[x.split(':') for x in spec.split()]
    def fmt(k,t):
        nullable=t.endswith('?')
        t=t.rstrip('?')
        s={'i':'SHORT','I':'LONG','b':'OBJECT'}.get(t,'CHAR('+t+')')
        return '`'+k+'` '+s+('' if nullable else ' NOT NULL')
    pk=keys or cols[0][0]
    sql('CREATE TABLE `'+name+'` ('+', '.join(fmt(*x) for x in cols)+' PRIMARY KEY '+','.join('`'+x+'`' for x in pk.split())+')')
    def put(*vals):
        assert len(vals)==len(cols)
        names=','.join('`'+k+'`' for (k,t),v in zip(cols,vals) if v is not None)
        args=[x for x in vals if x is not None]
        sql('INSERT INTO `'+name+'` ('+names+') VALUES ('+','.join(['?']*len(args))+')',args)
    return put
prop=table('Property','Property:72 Value:0')
for k,v in dict(ProductName='Miro Network Pro',Manufacturer='Miro Network',ProductCode='{45D821FE-2488-4D47-9EFE-4156C5B849D5}',UpgradeCode='{EA66BCB6-A334-4051-8643-728F3ABC370A}',ProductLanguage='1033',ProductVersion='1.8.0',ARPPRODUCTICON='Miro.ico',INSTALLLEVEL='1').items():prop(k,v)
directory=table('Directory','Directory:72 Directory_Parent:72? DefaultDir:255')
directory('TARGETDIR',None,'SourceDir')
for d in ('LocalAppDataFolder','ProgramMenuFolder','DesktopFolder'): directory(d,'TARGETDIR','.')
directory('ProgramsDir','LocalAppDataFolder','Programs')
directory('APPDIR','ProgramsDir','MIRONET|Miro Network Pro')
table('Feature','Feature:38 Feature_Parent:38? Title:64? Description:255? Display:i? Level:i Directory_:72? Attributes:i')('Main',None,'Miro Network Pro',None,1,1,'APPDIR',0)
table('Component','Component:72 ComponentId:38? Directory_:72 Attributes:i Condition:255? KeyPath:72?')('App','{40086BB4-96CC-4873-BA9C-1EB5B2BB2309}','APPDIR',4,None,'Installed')
table('FeatureComponents','Feature_:38 Component_:72','Feature_ Component_')('Main','App')
table('Registry','Registry:72 Root:i Key:255 Name:255? Value:0? Component_:72')('Installed',1,r'Software\MiroNetworkPro','Version','[ProductVersion]','App')
table('Icon','Name:72 Data:b')('Miro.ico',root/'Miro.ico')
link=table('Shortcut','Shortcut:72 Directory_:72 Name:128 Component_:72 Target:72 Arguments:255? Description:255? Hotkey:i? Icon_:72? IconIndex:i? ShowCmd:i? WkDir:72?')
for d in ['DesktopFolder','ProgramMenuFolder']:
    link('Launch'+d,d,'MIRONET|Miro Network Pro','App',r'[LocalAppDataFolder]MIRA-Runtime\python.exe','-X utf8 "[#network]"','Miro Network Pro 1.8',None,'Miro.ico',0,7,'APPDIR')
file=table('File','File:72 Component_:72 FileName:255 FileSize:I Version:72? Language:20? Attributes:i? Sequence:i')
files=['network.py','app.html','app.js','features.js','Miro-Preview.html','Miro.ico']
with tempfile.TemporaryDirectory(dir=root) as tmp:
    work=Path(tmp)
    ddf=['.OPTION EXPLICIT','.Set CabinetNameTemplate=data.cab','.Set DiskDirectoryTemplate=.','.Set CompressionType=MSZIP','.Set Cabinet=on','.Set Compress=on']
    for i,name in enumerate(files,1):
        key='network' if i==1 else 'Item'+str(i)
        file(key,'App',('PREVIEW.HTM|' if i==5 else 'APP.HTM|' if i==2 else '')+name,(root/name).stat().st_size,None,None,512,i)
        shutil.copyfile(root/name,work/key)
        ddf.append(key)
    (work/'files.ddf').write_text('\n'.join(ddf)+'\n')
    subprocess.run(['makecab.exe','/F','files.ddf'],cwd=tmp,check=True,stdout=subprocess.PIPE)
    table('Media','DiskId:i LastSequence:i DiskPrompt:64? Cabinet:255? VolumeLabel:32? Source:72?')(1,len(files),None,'#data.cab',None,None)
    sql('INSERT INTO `_Streams` (`Name`,`Data`) VALUES (?,?)',('data.cab',work/'data.cab'))
table('RemoveFile','FileKey:72 Component_:72 FileName:255? DirProperty:72 InstallMode:i')('ClearDir','App',None,'APPDIR',2)
seq=table('InstallExecuteSequence','Action:72 Condition:255? Sequence:i?')
for n,a in enumerate('CostInitialize FileCost CostFinalize InstallValidate InstallInitialize ProcessComponents UnpublishFeatures RemoveShortcuts RemoveRegistryValues RemoveFiles InstallFiles CreateShortcuts WriteRegistryValues RegisterUser RegisterProduct PublishFeatures PublishProduct InstallFinalize'.split(),1):seq(a,None,n*100)
ui=table('InstallUISequence','Action:72 Condition:255? Sequence:i?')
for n,a in enumerate('CostInitialize FileCost CostFinalize ExecuteAction'.split(),1):ui(a,None,n*100)
si=c.c_uint()
ok(msi.MsiGetSummaryInformationW(db,None,16,c.byref(si)))
for k,v in {1:1252,2:'Installation Database',3:'Miro Network Pro',4:'Miro Network',7:'Intel;1033',9:guid(),14:200,15:10,18:'Miro Setup',19:2}.items():
    num=isinstance(v,int)
    ok(msi.MsiSummaryInfoSetPropertyW(si,k,(2 if k==1 else 3) if num else 30,v if num else 0,None,None if num else v))
ok(msi.MsiSummaryInfoPersist(si))
msi.MsiCloseHandle(si)
ok(msi.MsiDatabaseCommit(db))
msi.MsiCloseHandle(db)
print(out.name,out.stat().st_size)
