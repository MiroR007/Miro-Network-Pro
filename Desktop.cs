using System;
using System.IO;
using System.Drawing;
using System.Threading;
using System.Diagnostics;
using System.Windows.Forms;

static class MiroDesktop {
    static Process server;
    static bool quitting;
    static void Open(){
        if(server != null && !server.HasExited){
            server.StandardInput.WriteLine("open");
            server.StandardInput.Flush();
        }
    }
    [STAThread] static void Main(){
        Application.EnableVisualStyles();
        bool first;
        using(var reopen=new EventWaitHandle(false,EventResetMode.AutoReset,"Local\\MiroNetworkDesktop15",out first)){
            if(!first){reopen.Set();return;}
            string dir=AppDomain.CurrentDomain.BaseDirectory;
            string runtime=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"MIRA-Runtime","python.exe");
            if(!File.Exists(runtime))runtime="python.exe";
            try{
                foreach(string f in new[]{"network.py","app.html","app.js","features.js","i18n.js","updater.js","update_check.py","Miro-Preview.html"})
                    if(!File.Exists(Path.Combine(dir,f)))throw new Exception("ملف ناقص في مجلد البرنامج "+f);
                var start=new ProcessStartInfo(runtime,"-X utf8 network.py --desktop"){
                    WorkingDirectory=dir,UseShellExecute=false,CreateNoWindow=true,RedirectStandardInput=true
                };
                server=Process.Start(start);
                using(var tray=new NotifyIcon())
                using(var timer=new System.Windows.Forms.Timer())
                using(var menu=new ContextMenuStrip()){
                    menu.RightToLeft=RightToLeft.Yes;
                    menu.Items.Add("فتح لوحة التحكم",null,(s,e)=>Open());
                    menu.Items.Add("معاينة التصميم",null,(s,e)=>Process.Start(Path.Combine(dir,"Miro-Preview.html")));
                    menu.Items.Add("إنهاء البرنامج",null,(s,e)=>{quitting=true;Application.ExitThread();});
                    tray.Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
                    tray.Text="Miro Network Pro";
                    tray.DoubleClick+=(s,e)=>Open();
                    tray.ContextMenuStrip=menu;tray.Visible=true;
                    timer.Interval=400;
                    timer.Tick+=(s,e)=>{
                        if(server.HasExited){
                            timer.Stop();
                            if(!quitting)MessageBox.Show("تعذر تشغيل اللوحة. افتح Start-Miro.cmd لمعرفة السبب.","Miro Network Pro");
                            Application.ExitThread();
                        }else if(reopen.WaitOne(0))Open();
                    };
                    timer.Start();
                    Application.Run();
                    tray.Visible=false;
                }
            }catch(Exception e){MessageBox.Show(e.Message,"Miro Network Pro");}
            finally{
                if(server!=null){
                    if(!server.HasExited)server.StandardInput.Close();
                    server.Dispose();
                }
            }
        }
    }
}
