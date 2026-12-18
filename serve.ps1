<#
.SYNOPSIS
  Lance le calendrier en local.
.EXAMPLE
  .\serve.ps1               # dates réelles
  .\serve.ps1 -UnlockAll    # toutes les cases ouvertes
#>
param(
  [int]$Port = 8000,
  [switch]$UnlockAll
)

$mime = @{
  ".html" = "text/html; charset=utf-8"; ".css" = "text/css; charset=utf-8"
  ".js" = "text/javascript; charset=utf-8"; ".md" = "text/markdown; charset=utf-8"
  ".png" = "image/png"; ".jpg" = "image/jpeg"; ".webp" = "image/webp"; ".svg" = "image/svg+xml"
}

$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()

$url = "http://localhost:$Port/" + $(if ($UnlockAll) { "?unlock=all" })
Write-Host "Calendrier sur $url (Ctrl+C pour arrêter)"
Start-Process $url

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $res = $ctx.Response
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart("/")
    if (-not $path) { $path = "index.html" }
    $file = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot $path))

    if ($file.StartsWith($PSScriptRoot) -and (Test-Path $file -PathType Leaf)) {
      $bytes = [IO.File]::ReadAllBytes($file)
      $res.ContentType = $mime[[IO.Path]::GetExtension($file).ToLower()]
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $res.StatusCode = 404
    }
    $res.Close()
  }
} finally {
  $listener.Stop()
}
