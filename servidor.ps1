# Hollow Manor - servidor local de reserva (Windows PowerShell 5.1, ja vem no Windows 10/11).
# Usado pelo Jogar.bat apenas quando o Python nao esta instalado.
$ErrorActionPreference = 'Stop'
$aqui = Split-Path -Parent $MyInvocation.MyCommand.Path
$raiz = Join-Path $aqui 'jogo'
if (-not (Test-Path (Join-Path $raiz 'index.html'))) { $raiz = Join-Path $aqui '..\dist' }
if (-not (Test-Path (Join-Path $raiz 'index.html'))) { Write-Host 'ERRO: pasta do jogo nao encontrada.'; Read-Host 'Enter para sair'; exit 1 }
$raiz = (Resolve-Path $raiz).Path

$tipos = @{
  '.html' = 'text/html; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'; '.mjs' = 'text/javascript; charset=utf-8'
  '.css' = 'text/css; charset=utf-8'; '.json' = 'application/json'; '.svg' = 'image/svg+xml'; '.png' = 'image/png'
  '.jpg' = 'image/jpeg'; '.ico' = 'image/x-icon'; '.wasm' = 'application/wasm'; '.mp3' = 'audio/mpeg'; '.ogg' = 'audio/ogg'; '.wav' = 'audio/wav'
}

$http = $null; $porta = 0
foreach ($p in 4173..4199) {
  try { $h = New-Object System.Net.HttpListener; $h.Prefixes.Add("http://localhost:$p/"); $h.Start(); $http = $h; $porta = $p; break } catch { }
}
if (-not $http) { Write-Host 'ERRO: nenhuma porta livre entre 4173 e 4199.'; Read-Host 'Enter para sair'; exit 1 }
$url = "http://localhost:$porta/"

Write-Host '===================================================='
Write-Host '  HOLLOW MANOR'
Write-Host "  Jogo rodando em $url"
Write-Host '  Feche esta janela para encerrar.'
Write-Host '===================================================='

# Abre Edge/Chrome em modo app (janela limpa); se nao achar, navegador padrao.
$navs = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "$env:LocalAppData\Google\Chrome\Application\chrome.exe"
)
$nav = $navs | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1
if ($nav) { Start-Process $nav -ArgumentList "--app=$url", '--start-maximized', '--autoplay-policy=no-user-gesture-required' } else { Start-Process $url }

while ($http.IsListening) {
  $ctx = $http.GetContext()
  $res = $ctx.Response
  try {
    $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
    if ($rel -eq '') { $rel = 'index.html' }
    $arq = [IO.Path]::GetFullPath((Join-Path $raiz $rel))
    if (-not $arq.StartsWith($raiz, [StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $arq -PathType Leaf)) {
      $res.StatusCode = 404; $b = [Text.Encoding]::UTF8.GetBytes('404')
    } else {
      $ext = [IO.Path]::GetExtension($arq).ToLower()
      $res.ContentType = if ($tipos.ContainsKey($ext)) { $tipos[$ext] } else { 'application/octet-stream' }
      $res.Headers.Add('Cache-Control', 'no-store')
      $b = [IO.File]::ReadAllBytes($arq)
    }
    $res.ContentLength64 = $b.Length
    $res.OutputStream.Write($b, 0, $b.Length)
  } catch { } finally { $res.Close() }
}
