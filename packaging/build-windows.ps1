$ErrorActionPreference = 'Stop'
Set-Location (Split-Path -Parent $PSScriptRoot)
$root = (Get-Location).Path
$stage = Join-Path $root 'build\stage'
$dist = Join-Path $root 'dist'
$runtime = Join-Path $stage 'runtime'
if (Test-Path $stage) { throw 'Use a clean staging directory' }
New-Item -ItemType Directory -Force $runtime,$dist | Out-Null
$version = '3.14.7'
$archive = Join-Path $root 'build\python-embed.zip'
$uri = "https://www.python.org/ftp/python/$version/python-$version-embed-amd64.zip"
$expected = 'd297e5ff019966817ad8502465176139f2d3d840fa4ed84b13bed399a6ab1f15'
Invoke-WebRequest -Uri $uri -OutFile $archive
if ((Get-FileHash $archive -Algorithm SHA256).Hash.ToLowerInvariant() -ne $expected) {
    throw 'Python archive SHA-256 mismatch'
}
Expand-Archive -Path $archive -DestinationPath $runtime -Force
# Embedded Python's isolated module path explicitly includes the app directory.
Set-Content -Path (Join-Path $runtime 'python314._pth') -Encoding ascii -Value @('python314.zip','.','..')
$files = @('network.py','update_check.py','app.html','app.js','features.js','i18n.js','updater.js','Miro-Preview.html','Miro.ico','LICENSE','README.md','DEVELOPMENT-1.9.md','test_wifi18.py','test_update19.py','test_persistence191.py')
foreach ($f in $files) { Copy-Item (Join-Path $root $f) $stage }
Copy-Item 'packaging\smoke_install.py' $stage

$python = Join-Path $runtime 'python.exe'
foreach ($test in @('test_wifi18.py','test_update19.py','test_persistence191.py','smoke_install.py')) {
    & $python -X utf8 (Join-Path $stage $test)
    if ($LASTEXITCODE -ne 0) { throw "Bundled runtime test failed: $test" }
}

$csc = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if (!(Test-Path $csc)) { throw 'Windows .NET Framework compiler not available' }
$launcher = Join-Path $stage 'MiroNetworkPro.exe'
& $csc /nologo /target:winexe /platform:anycpu /codepage:65001 "/out:$launcher" "/win32icon:$root\Miro.ico" /reference:System.Windows.Forms.dll /reference:System.Drawing.dll "$root\Desktop.cs"
if ($LASTEXITCODE -ne 0 -or !(Test-Path $launcher)) { throw 'Desktop launcher compile failed' }

$compiler = Join-Path ${env:ProgramFiles(x86)} 'Inno Setup 6\ISCC.exe'
if (!(Test-Path $compiler)) { throw 'Inno Setup 6 must be installed on the build machine' }
& $compiler "$root\packaging\setup-dev.iss"
$setup = Join-Path $dist 'Miro-Network-Pro-Setup-1.9.1.exe'
if ($LASTEXITCODE -ne 0 -or !(Test-Path $setup)) { throw 'Installer compile failed' }
$hash = (Get-FileHash $setup -Algorithm SHA256).Hash.ToLowerInvariant()
Set-Content -Path "$setup.sha256" -Encoding ascii -Value "$hash  Miro-Network-Pro-Setup-1.9.1.exe"
Write-Host "Built: $setup"
