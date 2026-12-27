param(
  [int]$Port = 8080,
  [string]$Root = $PSScriptRoot
)

$ErrorActionPreference = 'Stop'

if (-not $Root) {
  $Root = (Get-Location).Path
}

$mimeTypes = @{
  '.html' = 'text/html; charset=utf-8'
  '.htm'  = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.gif'  = 'image/gif'
  '.ico'  = 'image/x-icon'
  '.webp' = 'image/webp'
  '.woff2'= 'font/woff2'
  '.woff' = 'font/woff'
  '.pdf'  = 'application/pdf'
  '.docx' = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
}

$listener = $null
$started = $false

for ($p = $Port; $p -lt ($Port + 10); $p++) {
  try {
    $listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Any, $p)
    $listener.Start()
    $Port = $p
    $started = $true
    break
  } catch {
    if ($listener) { try { $listener.Stop() } catch {} }
  }
}

if (-not $started) {
  Write-Error "Gagal membuka port $Port s.d. $($Port + 9)."
  exit 1
}

# Detect local LAN IPv4 addresses cleanly via .NET
$lanIps = @()
try {
  $hostEntry = [System.Net.Dns]::GetHostEntry([System.Net.Dns]::GetHostName())
  $lanIps = $hostEntry.AddressList |
    Where-Object {
      $_.AddressFamily -eq [System.Net.Sockets.AddressFamily]::InterNetwork -and
      $_.IPAddressToString -notlike '127.*' -and
      $_.IPAddressToString -notlike '169.254.*'
    } |
    ForEach-Object { $_.IPAddressToString } |
    Select-Object -Unique
} catch {}

Write-Host "=================================================================="
Write-Host " Server Jaringan Kantor (LAN) PST BPS Kabupaten Bone AKTIF"
Write-Host "------------------------------------------------------------------"
Write-Host " Komputer ini        : http://localhost:$Port/"
foreach ($ip in $lanIps) {
  Write-Host " Teman satu kantor   : http://${ip}:$Port/"
}
Write-Host " Folder              : $Root"
Write-Host " Tekan Ctrl+C untuk menghentikan server."
Write-Host "=================================================================="

$rootFull = [System.IO.Path]::GetFullPath($Root).TrimEnd('\')

function Send-HttpResponse($stream, [int]$statusCode, [string]$statusText, [string]$contentType, [byte[]]$bodyBytes, [bool]$headOnly) {
  $headerStr = "HTTP/1.1 $statusCode $statusText`r`n" +
               "Content-Type: $contentType`r`n" +
               "Content-Length: $($bodyBytes.Length)`r`n" +
               "Cache-Control: no-cache`r`n" +
               "Connection: close`r`n`r`n"
  $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($headerStr)
  $stream.Write($headerBytes, 0, $headerBytes.Length)
  if (-not $headOnly -and $bodyBytes.Length -gt 0) {
    $stream.Write($bodyBytes, 0, $bodyBytes.Length)
  }
  $stream.Flush()
}

try {
  while ($true) {
    $client = $listener.AcceptTcpClient()
    try {
      $client.ReceiveTimeout = 5000
      $client.SendTimeout = 10000
      $stream = $client.GetStream()
      $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::ASCII, $false, 4096, $true)
      $requestLine = $reader.ReadLine()

      if ([string]::IsNullOrWhiteSpace($requestLine)) {
        $client.Close()
        continue
      }

      # Drain remaining request headers
      while ($true) {
        $hdr = $reader.ReadLine()
        if ($null -eq $hdr -or $hdr.Length -eq 0) { break }
      }

      $parts = $requestLine.Split(' ')
      $method = if ($parts.Length -ge 1) { $parts[0].ToUpperInvariant() } else { 'GET' }
      $rawTarget = if ($parts.Length -ge 2) { $parts[1] } else { '/' }
      $pathOnly = ($rawTarget -split '\?')[0]

      if ($method -ne 'GET' -and $method -ne 'HEAD') {
        $b = [System.Text.Encoding]::UTF8.GetBytes('405 Method Not Allowed')
        Send-HttpResponse $stream 405 'Method Not Allowed' 'text/plain; charset=utf-8' $b ($method -eq 'HEAD')
        $client.Close()
        continue
      }

      $relPath = [System.Uri]::UnescapeDataString($pathOnly.TrimStart('/')).Replace('/', '\')
      if ([string]::IsNullOrWhiteSpace($relPath)) {
        $relPath = 'index.html'
      }

      $candidate = [System.IO.Path]::GetFullPath((Join-Path $rootFull $relPath))
      $isHead = ($method -eq 'HEAD')

      if (-not $candidate.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase)) {
        $b = [System.Text.Encoding]::UTF8.GetBytes('403 Forbidden')
        Send-HttpResponse $stream 403 'Forbidden' 'text/plain; charset=utf-8' $b $isHead
      } elseif (Test-Path -LiteralPath $candidate -PathType Leaf) {
        $ext = [System.IO.Path]::GetExtension($candidate).ToLowerInvariant()
        $ct = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { 'application/octet-stream' }
        $bytes = [System.IO.File]::ReadAllBytes($candidate)
        Send-HttpResponse $stream 200 'OK' $ct $bytes $isHead
      } else {
        $b = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $relPath")
        Send-HttpResponse $stream 404 'Not Found' 'text/plain; charset=utf-8' $b $isHead
      }
    } catch {
      # Ignore broken client connections cleanly
    } finally {
      try { $client.Close() } catch {}
    }
  }
} finally {
  try { $listener.Stop() } catch {}
}
