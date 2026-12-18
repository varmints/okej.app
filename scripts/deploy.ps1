#requires -Version 7.0
# Checks, builds and deploys okej.app to the small.pl Node.js (Passenger) site set in
# scripts/deploy-config.json. Each release travels as one archive with a SHA-256 check, next to
# scripts/deploy-remote.sh, and gets a folder of its own on the server, releases/<release>. In one
# SSH session that script then points current-release at it and restarts the site, and points it
# back if the restart fails. A running process keeps serving its own folder, so it never sees the
# files of another release. /health must then report the uploaded build.
#   -PlanOnly    build and pack the release, print the targets, connect to nothing
#   -SkipChecks  skip formatting, lint, type checks and tests (the build still runs)
param([switch]$PlanOnly, [switch]$SkipChecks)
$ErrorActionPreference = 'Stop'

function Assert-ExitCode([string]$Action) {
  if ($LASTEXITCODE -ne 0) { throw "$Action failed (exit $LASTEXITCODE). See the output above." }
}

# ssh and scp exit with 255 when the connection fails. Each remote step can run again: an upload
# overwrites its files, and they stay on the server until their release is active, so an
# activation run again finishes what the first run left undone. One that went through but lost
# its connection at the very end has removed its files; /health then tells.
function Invoke-Remote([string]$Action, [scriptblock]$Command) {
  for ($attempt = 1; ; $attempt++) {
    & $Command
    if ($LASTEXITCODE -ne 255 -or $attempt -eq 3) { return }
    Write-Warning "${Action}: the connection failed; trying again in 20 seconds."
    Start-Sleep -Seconds 20
  }
}

# With redirects off, a redirect is reported as an error; its response still comes back. A request
# that gets no answer at all is tried up to three times.
function Get-Page([string]$Path) {
  for ($attempt = 1; $attempt -le 3; $attempt++) {
    try {
      $response = Invoke-WebRequest "$publicUrl$Path" -SkipHttpErrorCheck -MaximumRedirection 0 -TimeoutSec 20 -ErrorAction SilentlyContinue
      if ($response) { return $response }
    } catch { Write-Warning "$publicUrl$Path did not answer: $($_.Exception.Message)" }
  }
}

function Assert-Page([string]$Path, [int]$Status, [string]$Type) {
  $response = Get-Page $Path
  $actual = if ($response) { $response.StatusCode } else { 'nothing' }
  if ($actual -ne $Status) { throw "$publicUrl$Path answered $actual instead of $Status. $rollbackHint" }
  $contentType = "$($response.Headers['Content-Type'])"
  if ($Type -and !$contentType.StartsWith($Type)) {
    throw "$publicUrl$Path is sent as '$contentType' instead of $Type. $rollbackHint"
  }
  return $response
}

$repoDir = Split-Path $PSScriptRoot -Parent
$configFile = Join-Path $PSScriptRoot 'deploy-config.json'
if (!(Test-Path -LiteralPath $configFile)) {
  throw "Deployment configuration missing: $configFile. Copy deploy-config.example.json to deploy-config.json and fill it in."
}
$config = Get-Content -LiteralPath $configFile -Raw | ConvertFrom-Json
$sshTarget = $config.sshTarget
$domain = $config.domain
$remoteDirectory = $config.remoteDirectory
$publicUrl = $config.publicUrl
if ($sshTarget -notmatch '^[a-zA-Z0-9_.-]+@[a-zA-Z0-9.-]+$') { throw 'Invalid sshTarget' }
if ($domain -notmatch '^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$') { throw 'Invalid domain' }
if ($remoteDirectory -notmatch '^[a-zA-Z0-9_-][a-zA-Z0-9_./-]*$' -or $remoteDirectory.Contains('..')) {
  throw 'Use a safe home-relative remoteDirectory (the site''s public_nodejs folder)'
}
if ($publicUrl -notmatch '^https://[a-z0-9.-]+$') { throw 'publicUrl must be https://host without a path' }
$rollbackHint = "The release before is still in $remoteDirectory/releases; README.md (Powrót do poprzedniej wersji) shows how to go back to it."

$release = (Get-Date -Format 'yyyyMMdd-HHmmss') + '-' + [Guid]::NewGuid().ToString('N').Substring(0, 8)
$commit = 'local'
if (Get-Command git -ErrorAction SilentlyContinue) {
  $head = & git -C $repoDir rev-parse --short HEAD 2>$null
  if ($LASTEXITCODE -eq 0 -and $head) { $commit = "$head".Trim() }
}
# vite.config.ts names the build after OKEJ_BUILD_ID, and /health reports that name.
$build = "$commit-$release"

# One deployment at a time from this folder: they would share build/ and .deploy/. The lock is
# .deploy/lock held open without sharing; the system lets go of it when this process ends, however
# it ends.
$deployRoot = Join-Path $repoDir '.deploy'
New-Item -ItemType Directory -Force $deployRoot | Out-Null
try {
  $lock = [IO.File]::Open((Join-Path $deployRoot 'lock'), 'OpenOrCreate', 'ReadWrite', 'None')
} catch [IO.IOException] {
  throw "Another deployment from $repoDir is running: it holds .deploy/lock."
}
try {
  Get-ChildItem -LiteralPath $deployRoot -Force | Where-Object Name -NE 'lock' | Remove-Item -Recurse -Force

  Push-Location $repoDir
  try {
    Get-Command npm -ErrorAction Stop | Out-Null
    if (!(Test-Path -LiteralPath (Join-Path $repoDir 'node_modules'))) {
      & npm ci
      Assert-ExitCode 'npm ci'
    }
    if (!$SkipChecks) {
      & npm run check
      Assert-ExitCode 'Checks'
    }
    $env:OKEJ_BUILD_ID = $build
    & npm run build
    Assert-ExitCode 'Build'
  } finally { Pop-Location }

  # A release: app.js and package.json (CommonJS) are the loader Passenger starts, which starts the
  # ES module server in build/. The server also serves the prerendered pages: nginx answers /pl
  # with a redirect to /pl/ whenever a folder public/pl exists, and the pages of a section live in
  # such a folder. On the server, the hashed files of build/client go to public/ for nginx.
  $staging = Join-Path $deployRoot $release
  New-Item -ItemType Directory -Force $staging | Out-Null
  Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'passenger-app.cjs') -Destination (Join-Path $staging 'app.js')
  Set-Content -LiteralPath (Join-Path $staging 'package.json') -Value '{ "private": true, "type": "commonjs" }'
  Copy-Item -LiteralPath (Join-Path $repoDir 'build') -Destination (Join-Path $staging 'build') -Recurse
  Set-Content -LiteralPath (Join-Path $staging 'build/package.json') -Value '{ "type": "module" }'

  # Checked in the copy that is packed, which nothing else writes to.
  $packed = Join-Path $staging 'build'
  foreach ($file in 'index.js', 'handler.js', 'prerendered/index.html', 'prerendered/pl.html', 'prerendered/en.html', 'client/_app/immutable') {
    if (!(Test-Path -LiteralPath (Join-Path $packed $file))) { throw "The build has no $file." }
  }
  $named = Get-ChildItem -LiteralPath (Join-Path $packed 'server') -Recurse -File -Filter '*.js' |
    Select-String -SimpleMatch -Pattern $build -List | Select-Object -First 1
  if (!$named) { throw "The server in the build does not carry the build name $build." }

  # On Windows use the system bsdtar: a GNU tar earlier on PATH (Git, MSYS) reads "C:\..." as a
  # remote "host:path" archive.
  $systemTar = if ($env:SystemRoot) { Join-Path $env:SystemRoot 'System32\tar.exe' }
  $tar = if ($systemTar -and (Test-Path -LiteralPath $systemTar)) { $systemTar } else { (Get-Command tar -ErrorAction Stop).Source }
  # The archive and the activation script go up under the names they get on the server. The script
  # travels as a file: on the command line, some ssh builds cut a long command short (Git's at
  # 8 KiB), and the server would run what was left of it.
  $archive = Join-Path $deployRoot ".deploy-$release.tgz"
  & $tar -czf $archive -C $staging .
  Assert-ExitCode 'Release archive'
  $hash = (Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash.ToLowerInvariant()
  $files = @(Get-ChildItem -LiteralPath $staging -Recurse -File)
  $activation = Join-Path $deployRoot ".deploy-$release.sh"
  $remoteScript = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'deploy-remote.sh') -Raw
  [IO.File]::WriteAllText($activation, $remoteScript.Replace("`r", ''))

  Write-Host "Build: $build"
  Write-Host ('Release archive: {0} ({1} files, {2:N1} MiB)' -f $archive, $files.Count, ((Get-Item -LiteralPath $archive).Length / 1MB))
  Write-Host "Upload target: ${sshTarget}:$remoteDirectory/ (.deploy-$release.tgz and .deploy-$release.sh)"
  Write-Host "Release folder: $remoteDirectory/releases/$release"
  Write-Host "Restart: devil www restart $domain"
  Write-Host "Health check: $publicUrl/health"
  if ($PlanOnly) { return }

  Get-Command ssh, scp -ErrorAction Stop | Out-Null
  Invoke-Remote 'Upload' { scp $archive $activation "${sshTarget}:$remoteDirectory/" }
  Assert-ExitCode 'Upload'
  # Every argument has been checked above: none holds a space or a character the shell reads.
  Invoke-Remote 'Activation' {
    ssh -n $sshTarget "sh $remoteDirectory/.deploy-$release.sh $remoteDirectory $release $hash $domain"
  }
  if ($LASTEXITCODE -ne 0) {
    # A connection lost at the very end can hide an activation that went through.
    $code = $LASTEXITCODE
    $running = try { (Invoke-RestMethod "$publicUrl/health" -Headers @{ 'Cache-Control' = 'no-cache' } -TimeoutSec 20).build } catch { 'no answer' }
    if ($running -ne $build) { throw "Activation failed (exit $code); $publicUrl/health reports $running. See the output above." }
    Write-Warning "The activation reported exit $code, but $publicUrl already runs build $build."
  }

  # Passenger starts the new process on the next request, so /health both starts it and proves
  # which build is running.
  $deadline = (Get-Date).AddSeconds(90)
  $health = $null
  while ((Get-Date) -lt $deadline) {
    try {
      $health = Invoke-RestMethod "$publicUrl/health" -Headers @{ 'Cache-Control' = 'no-cache' } -TimeoutSec 20
      if ($health.build -eq $build) { break }
    } catch { $health = $null }
    Start-Sleep -Seconds 2
  }
  if (!$health -or $health.build -ne $build) {
    throw "The site does not report build $build (last /health: $($health | ConvertTo-Json -Compress)). $rollbackHint"
  }

  # Pages of every kind must answer without a redirect: a 301 here would mean nginx found a folder
  # of that name in public/ and sends /pl to /pl/, which the site sends back to /pl.
  $expected = [ordered]@{
    '/' = 200; '/pl' = 200; '/en' = 200; '/pl/projekty' = 200; '/en/projects/kosmische' = 200
    '/pl/o-mnie' = 200; '/en/rss.xml' = 200; '/sitemap.xml' = 200; '/robots.txt' = 200
    '/og/pl.png' = 200; '/favicon.svg' = 200; '/pl/nie-ma-takiej-strony' = 404
  }
  # The feed comes from Node with its own type: a prerendered .xml file would go out as text/xml.
  $types = @{ '/en/rss.xml' = 'application/rss+xml'; '/og/pl.png' = 'image/png'; '/favicon.svg' = 'image/svg+xml' }
  $style = $null
  foreach ($path in $expected.Keys) {
    $response = Assert-Page $path $expected[$path] $types[$path]
    if ($path -eq '/pl') {
      # Resolve the stylesheet URL from the deployed HTML, including root-relative asset paths.
      $href = [regex]::Match("$($response.Content)", 'href="([^"]*_app/immutable/[^"]+\.css)"').Groups[1].Value
      if ($href) { $style = [Uri]::new([Uri]"$publicUrl$path", $href).AbsolutePath }
    }
  }
  # The running release serves its own hashed client files through Node, which marks them
  # immutable; a copy left in public/ would go out from nginx without that header or compression.
  if (!$style) { throw "$publicUrl/pl links no stylesheet from /_app/immutable. $rollbackHint" }
  $response = Assert-Page $style 200 'text/css'
  $cache = "$($response.Headers['Cache-Control'])"
  if ($cache -notmatch 'immutable') {
    throw "$publicUrl$style is sent with Cache-Control '$cache' instead of immutable: nginx serves it from public/. $rollbackHint"
  }
  Write-Host "Deployment complete: $publicUrl runs build $build."
} finally {
  $lock.Dispose()
}
