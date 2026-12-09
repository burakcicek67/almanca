# Yerel önizleme sunucusu (yalnızca bu bilgisayar). Kullanım: powershell -ExecutionPolicy Bypass -File tools\serve.ps1
param([int]$Port = 8321)
$root = Split-Path -Parent $PSScriptRoot
$types = @{ ".html" = "text/html; charset=utf-8"; ".js" = "text/javascript; charset=utf-8"; ".css" = "text/css; charset=utf-8";
  ".json" = "application/json; charset=utf-8"; ".webmanifest" = "application/manifest+json; charset=utf-8"; ".png" = "image/png"; ".mp3" = "audio/mpeg"; ".svg" = "image/svg+xml"; ".ico" = "image/x-icon" }
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Almanca: http://localhost:$Port/  (durdurmak icin Ctrl+C)"
try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    try {
      $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart("/")
      if ($rel -eq "") { $rel = "index.html" }
      # Ses üretimi için: tarayıcıdaki metin listesini tools\tts-bin\work altına kaydeder (yalnızca bu bilgisayardan erişilir).
      if ($ctx.Request.HttpMethod -eq "POST" -and $rel -match '^__save/([A-Za-z0-9._-]+)$') {
        $dir = Join-Path $root "tools\tts-bin\work"
        if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force $dir | Out-Null }
        $fs = [IO.File]::Create((Join-Path $dir $Matches[1]))
        try { $ctx.Request.InputStream.CopyTo($fs) } finally { $fs.Close() }
        $ctx.Response.StatusCode = 204
        continue
      }
      $full = [IO.Path]::GetFullPath((Join-Path $root $rel))
      if ($full.StartsWith($root, [StringComparison]::OrdinalIgnoreCase) -and (Test-Path -LiteralPath $full -PathType Leaf)) {
        $bytes = [IO.File]::ReadAllBytes($full)
        $ext = [IO.Path]::GetExtension($full).ToLower()
        $ctx.Response.ContentType = $(if ($types.ContainsKey($ext)) { $types[$ext] } else { "application/octet-stream" })
        $ctx.Response.Headers["Cache-Control"] = "no-cache"
        $ctx.Response.ContentLength64 = $bytes.Length
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
      } else { $ctx.Response.StatusCode = 404 }
    } catch { try { $ctx.Response.StatusCode = 500 } catch {} }
    finally { try { $ctx.Response.Close() } catch {} }
  }
} finally { $listener.Stop() }
