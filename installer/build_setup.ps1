# Build single-file WPF KuroLab-Setup.exe (native .NET Framework 4.x WPF, zero external deps)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$distDir = Join-Path $root 'dist'
$tmpDir = Join-Path $PSScriptRoot '.build_tmp'

New-Item -ItemType Directory -Force -Path $distDir | Out-Null
New-Item -ItemType Directory -Force -Path $tmpDir | Out-Null

$bundleSrc = Join-Path $root 'clean_bundle.js'
$repackSrc = Join-Path $root 'repack_asar.js'
$csSrc = Join-Path $PSScriptRoot 'KuroLabSetup.cs'
$gzPath = Join-Path $tmpDir 'clean_bundle.js.gz'
$icoPath = Join-Path $tmpDir 'KuroLab.ico'
$outExe = Join-Path $distDir 'KuroLab-Setup.exe'

if (!(Test-Path $bundleSrc)) { throw "clean_bundle.js not found. Run build_bundle.js first." }
if (!(Test-Path $repackSrc)) { throw "repack_asar.js not found." }

# 1. Compress clean_bundle.js with GZip
Write-Host "Compressing clean_bundle.js..."
$inStream = [System.IO.File]::OpenRead($bundleSrc)
$outStream = [System.IO.File]::Create($gzPath)
$gzip = New-Object System.IO.Compression.GZipStream($outStream, [System.IO.Compression.CompressionLevel]::Optimal)
$inStream.CopyTo($gzip)
$gzip.Dispose()
$outStream.Dispose()
$inStream.Dispose()

# 2. Render exact assets/kurolab-icon.svg vector into 256x256 PNG-backed ICO using native WPF
Write-Host "Rendering exact KuroLab.ico from assets/kurolab-icon.svg..."
Add-Type -AssemblyName PresentationCore, PresentationFramework, WindowsBase

$iconXaml = @"
<Viewbox xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation" Width="256" Height="256">
  <Canvas Width="512" Height="512">
    <Rectangle Canvas.Left="20" Canvas.Top="20" Width="472" Height="472" RadiusX="116" RadiusY="116">
      <Rectangle.Fill>
        <LinearGradientBrush StartPoint="0,0" EndPoint="1,1">
          <GradientStop Color="#1E1B4B" Offset="0"/>
          <GradientStop Color="#0F172A" Offset="0.52"/>
          <GradientStop Color="#090D16" Offset="1"/>
        </LinearGradientBrush>
      </Rectangle.Fill>
    </Rectangle>
    <Rectangle Canvas.Left="24" Canvas.Top="24" Width="464" Height="464" RadiusX="112" RadiusY="112" StrokeThickness="10" Opacity="0.9">
      <Rectangle.Stroke>
        <LinearGradientBrush StartPoint="0,0" EndPoint="1,1">
          <GradientStop Color="#38BDF8" Offset="0"/>
          <GradientStop Color="#A855F7" Offset="0.5"/>
          <GradientStop Color="#FBBF24" Offset="1"/>
        </LinearGradientBrush>
      </Rectangle.Stroke>
    </Rectangle>
    <Path Data="M396,76 L406,106 L436,116 L406,126 L396,156 L386,126 L356,116 L386,106 Z">
      <Path.Fill>
        <LinearGradientBrush StartPoint="0,0" EndPoint="1,1">
          <GradientStop Color="#FEF08A" Offset="0"/>
          <GradientStop Color="#F59E0B" Offset="1"/>
        </LinearGradientBrush>
      </Path.Fill>
    </Path>
    <Ellipse Canvas.Left="420" Canvas.Top="78" Width="12" Height="12" Fill="#38BDF8"/>
    <Ellipse Canvas.Left="90" Canvas.Top="106" Width="20" Height="20" Fill="#A855F7" Opacity="0.72"/>
    <Ellipse Canvas.Left="116" Canvas.Top="86" Width="12" Height="12" Fill="#38BDF8" Opacity="0.8"/>
    <Path Data="M312,412 C376,416 408,374 394,324 C388,304 366,308 370,328 C376,356 356,386 312,386 Z" Fill="#111115" Stroke="#5938BDF8" StrokeThickness="4"/>
    <Path Data="M188,340 C172,388 182,428 248,428 C314,428 326,388 308,340 Z" Fill="#111115" Stroke="#24FFFFFF" StrokeThickness="4"/>
    <Line X1="128" Y1="278" X2="72" Y2="270" Stroke="#E2E8F0" StrokeThickness="7" StrokeStartLineCap="Round" StrokeEndLineCap="Round" Opacity="0.92"/>
    <Line X1="132" Y1="302" X2="80" Y2="320" Stroke="#E2E8F0" StrokeThickness="7" StrokeStartLineCap="Round" StrokeEndLineCap="Round" Opacity="0.92"/>
    <Line X1="384" Y1="278" X2="440" Y2="270" Stroke="#E2E8F0" StrokeThickness="7" StrokeStartLineCap="Round" StrokeEndLineCap="Round" Opacity="0.92"/>
    <Line X1="380" Y1="302" X2="432" Y2="320" Stroke="#E2E8F0" StrokeThickness="7" StrokeStartLineCap="Round" StrokeEndLineCap="Round" Opacity="0.92"/>
    <Path Data="M150,186 C140,126 154,94 180,104 C202,112 218,134 228,150 C246,146 266,146 284,150 C294,134 310,112 332,104 C358,94 372,126 362,186 C392,216 400,256 388,298 C374,344 324,366 256,366 C188,366 138,344 124,298 C112,256 120,216 150,186 Z" Stroke="#30FFFFFF" StrokeThickness="5" StrokeLineJoin="Round">
      <Path.Fill>
        <LinearGradientBrush StartPoint="0,0" EndPoint="0,1">
          <GradientStop Color="#18181B" Offset="0"/>
          <GradientStop Color="#050507" Offset="1"/>
        </LinearGradientBrush>
      </Path.Fill>
    </Path>
    <Path Data="M168,172 C164,138 172,124 186,130 C198,136 206,148 212,160 Z" Fill="#A855F7" Opacity="0.24"/>
    <Path Data="M344,172 C348,138 340,124 326,130 C314,136 306,148 300,160 Z" Fill="#38BDF8" Opacity="0.24"/>
    <Ellipse Canvas.Left="146" Canvas.Top="194" Width="100" Height="116" Fill="#FFFFFF"/>
    <Ellipse Canvas.Left="266" Canvas.Top="194" Width="100" Height="116" Fill="#FFFFFF"/>
    <Ellipse Canvas.Left="193" Canvas.Top="225" Width="50" Height="66" Fill="#09090B"/>
    <Ellipse Canvas.Left="199" Canvas.Top="234" Width="20" Height="20" Fill="#FFFFFF"/>
    <Ellipse Canvas.Left="221" Canvas.Top="267" Width="9" Height="9" Fill="#FBBF24"/>
    <Ellipse Canvas.Left="313" Canvas.Top="225" Width="50" Height="66" Fill="#09090B"/>
    <Ellipse Canvas.Left="319" Canvas.Top="234" Width="20" Height="20" Fill="#FFFFFF"/>
    <Ellipse Canvas.Left="341" Canvas.Top="267" Width="9" Height="9" Fill="#FBBF24"/>
    <Ellipse Canvas.Left="243" Canvas.Top="357" Width="26" Height="26" Fill="#FBBF24" Stroke="#09090B" StrokeThickness="4"/>
    <Ellipse Canvas.Left="253" Canvas.Top="370" Width="6" Height="6" Fill="#09090B"/>
  </Canvas>
</Viewbox>
"@

$vb = [System.Windows.Markup.XamlReader]::Parse($iconXaml)
$vb.Measure((New-Object System.Windows.Size(256, 256)))
$vb.Arrange((New-Object System.Windows.Rect(0, 0, 256, 256)))
$vb.UpdateLayout()

$rtb = New-Object System.Windows.Media.Imaging.RenderTargetBitmap(256, 256, 96, 96, [System.Windows.Media.PixelFormats]::Pbgra32)
$rtb.Render($vb)
$enc = New-Object System.Windows.Media.Imaging.PngBitmapEncoder
$enc.Frames.Add([System.Windows.Media.Imaging.BitmapFrame]::Create($rtb))
$pngMs = New-Object System.IO.MemoryStream
$enc.Save($pngMs)
$pngBytes = $pngMs.ToArray()
$pngMs.Dispose()

# Write standard 256x256 PNG-in-ICO (width/height byte 0 means 256px)
$icoFs = [System.IO.File]::Create($icoPath)
$bw = New-Object System.IO.BinaryWriter($icoFs)
$bw.Write([UInt16]0)
$bw.Write([UInt16]1)
$bw.Write([UInt16]1)
$bw.Write([Byte]0)
$bw.Write([Byte]0)
$bw.Write([Byte]0)
$bw.Write([Byte]0)
$bw.Write([UInt16]1)
$bw.Write([UInt16]32)
$bw.Write([UInt32]$pngBytes.Length)
$bw.Write([UInt32]22)
$bw.Write($pngBytes)
$bw.Dispose()
$icoFs.Dispose()

# 3. Create asInvoker + DPI-aware Windows app manifest
$manifestPath = Join-Path $tmpDir 'app.manifest'
$manifestXml = @"
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<assembly xmlns="urn:schemas-microsoft-com:asm.v1" manifestVersion="1.0">
  <assemblyIdentity version="1.0.0.0" name="KuroLab.Setup"/>
  <trustInfo xmlns="urn:schemas-microsoft-com:asm.v3">
    <security>
      <requestedPrivileges>
        <requestedExecutionLevel level="asInvoker" uiAccess="false"/>
      </requestedPrivileges>
    </security>
  </trustInfo>
  <application xmlns="urn:schemas-microsoft-com:asm.v3">
    <windowsSettings>
      <dpiAware xmlns="http://schemas.microsoft.com/SMI/2005/WindowsSettings">true/pm</dpiAware>
    </windowsSettings>
  </application>
</assembly>
"@
[System.IO.File]::WriteAllText($manifestPath, $manifestXml, [System.Text.Encoding]::UTF8)

# 4. Compile standalone WPF EXE with embedded resources via Windows built-in csc.exe
$fwDir = "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319"
if (!(Test-Path "$fwDir\csc.exe")) { $fwDir = "$env:WINDIR\Microsoft.NET\Framework\v4.0.30319" }
$csc = "$fwDir\csc.exe"
$wpfDir = "$fwDir\WPF"
if (!(Test-Path $csc)) { throw "csc.exe (.NET Framework 4.x) not found." }

Write-Host "Compiling WPF $outExe..."
& $csc /nologo /target:winexe /optimize+ `
    /out:"$outExe" `
    /win32icon:"$icoPath" `
    /win32manifest:"$manifestPath" `
    /resource:"$gzPath,clean_bundle.js.gz" `
    /resource:"$repackSrc,repack_asar.js" `
    /reference:System.dll `
    /reference:System.Core.dll `
    /reference:System.Xml.dll `
    /reference:System.Xaml.dll `
    /reference:Microsoft.CSharp.dll `
    /reference:"$wpfDir\WindowsBase.dll" `
    /reference:"$wpfDir\PresentationCore.dll" `
    /reference:"$wpfDir\PresentationFramework.dll" `
    "$csSrc"

if ($LASTEXITCODE -ne 0) { throw "Compilation failed with exit code $LASTEXITCODE" }

Remove-Item -Recurse -Force $tmpDir

$sizeKb = [Math]::Round((Get-Item $outExe).Length / 1KB, 1)
Write-Host "SUCCESS! Built WPF $outExe ($sizeKb KB)"
