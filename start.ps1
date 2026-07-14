Write-Host "=== AI Background Remover ===" -ForegroundColor Cyan

$backendDir = Join-Path $PSScriptRoot "backend"
$frontendDir = Join-Path $PSScriptRoot "frontend"
$distDir = Join-Path $frontendDir "dist"

if (-not (Test-Path $distDir)) {
    Write-Host "[1/2] Building frontend..." -ForegroundColor Yellow
    Set-Location $frontendDir
    npx vite build
    if ($LASTEXITCODE -ne 0) { exit 1 }
}

$port = if ($args[0]) { $args[0] } else { 8000 }

Write-Host "[2/2] Starting server on port $port..." -ForegroundColor Yellow
Set-Location $backendDir
python -m uvicorn main:app --host 0.0.0.0 --port $port
