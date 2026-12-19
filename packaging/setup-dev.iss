[Setup]
AppId={{B1A0E407-07F0-4A22-9124-D05B37D1AF99}
AppName=Miro Network Pro 1.9 Preview
AppVersion=1.9.0-dev
AppPublisher=Miro Network
AppPublisherURL=https://github.com/MiroR007/Miro-Network-Pro
DefaultDirName={localappdata}\Programs\Miro Network Pro 1.9 Preview
DefaultGroupName=Miro Network Pro 1.9 Preview
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
OutputDir=..\dist
OutputBaseFilename=Miro-Network-Pro-Setup-1.9-dev
SetupIconFile=..\Miro.ico
UninstallDisplayIcon={app}\MiroNetworkPro.exe
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
DisableProgramGroupPage=yes
CloseApplications=yes
RestartApplications=no
LicenseFile=..\LICENSE

[Files]
Source: "..\build\stage\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Tasks]
Name: "desktopicon"; Description: "Create a desktop shortcut"; GroupDescription: "Shortcuts"

[Icons]
Name: "{group}\Miro Network Pro 1.9 Preview"; Filename: "{app}\MiroNetworkPro.exe"; WorkingDir: "{app}"
Name: "{group}\Uninstall Miro Network Pro 1.9 Preview"; Filename: "{uninstallexe}"
Name: "{userdesktop}\Miro Network Pro 1.9 Preview"; Filename: "{app}\MiroNetworkPro.exe"; WorkingDir: "{app}"; Tasks: desktopicon

[Run]
Filename: "{app}\MiroNetworkPro.exe"; Description: "Open Miro Network Pro"; Flags: nowait postinstall skipifsilent
