# QA Automation Framework - Setup Script for Windows
# Run this script in PowerShell

Write-Host ""
Write-Host "======================================" -ForegroundColor Cyan
Write-Host " QA Automation Framework - Setup Script" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "[1/4] Checking Node.js..." -ForegroundColor Yellow
if (Get-Command node -ErrorAction SilentlyContinue) {
    $nodeVersion = node --version
    Write-Host "  Node.js $nodeVersion installed" -ForegroundColor Green
} else {
    Write-Host "  Node.js not found. Please install Node.js v20.x first." -ForegroundColor Red
    Write-Host "  Visit: https://nodejs.org/"
    exit 1
}

# Check npm
if (Get-Command npm -ErrorAction SilentlyContinue) {
    $npmVersion = npm --version
    Write-Host "  npm $npmVersion installed" -ForegroundColor Green
} else {
    Write-Host "  npm not found. Please install npm." -ForegroundColor Red
    exit 1
}

# Install dependencies
Write-Host ""
Write-Host "[2/4] Installing dependencies..." -ForegroundColor Yellow

Write-Host "  Installing root dependencies..."
npm install

Write-Host "  Installing API tests dependencies..."
Set-Location api-tests
npm install
Set-Location ..

Write-Host "  Installing E2E tests dependencies..."
Set-Location e2e-tests
npm install
Set-Location ..

Write-Host "  Installing Performance tests dependencies..."
Set-Location performance-tests
npm install
Set-Location ..

Write-Host "  Installing Mobile tests dependencies..."
Set-Location mobile-tests
npm install
Set-Location ..

Write-Host "  All dependencies installed" -ForegroundColor Green

# Install Playwright browsers
Write-Host ""
Write-Host "[3/5] Installing Playwright browsers..." -ForegroundColor Yellow
Set-Location api-tests
npx playwright install
Set-Location ..
Write-Host "  Playwright browsers installed" -ForegroundColor Green

# Configure environment files
Write-Host ""
Write-Host "[4/5] Configuring environment files..." -ForegroundColor Yellow

if ((Test-Path "api-tests/.env.example") -and !(Test-Path "api-tests/.env")) {
    Copy-Item "api-tests/.env.example" "api-tests/.env"
    Write-Host "  api-tests/.env created from .env.example" -ForegroundColor Green
} else {
    Write-Host "  api-tests/.env already exists or .env.example not found" -ForegroundColor Yellow
}

if ((Test-Path "e2e-tests/.env.example") -and !(Test-Path "e2e-tests/.env")) {
    Copy-Item "e2e-tests/.env.example" "e2e-tests/.env"
    Write-Host "  e2e-tests/.env created from .env.example" -ForegroundColor Green
} else {
    Write-Host "  e2e-tests/.env already exists or .env.example not found" -ForegroundColor Yellow
}

Write-Host "  Environment files configured" -ForegroundColor Green

# Check K6
Write-Host ""
Write-Host "[5/5] Checking K6..." -ForegroundColor Yellow
if (Get-Command k6 -ErrorAction SilentlyContinue) {
    $k6Version = k6 version 2>&1 | Select-Object -First 1
    Write-Host "  K6 installed: $k6Version" -ForegroundColor Green
} else {
    Write-Host "  K6 not found. Install it manually for performance tests:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "  Installation Guide: https://k6.io/docs/getting-started/installation/" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "  Using winget (recommended):"
    Write-Host "    winget install k6 --source winget"
    Write-Host ""
    Write-Host "  Using Chocolatey:"
    Write-Host "    choco install k6"
    Write-Host ""
    Write-Host "  Using MSI installer:"
    Write-Host "    Download from: https://github.com/grafana/k6/releases/latest"
}

Write-Host ""
Write-Host "======================================" -ForegroundColor Green
Write-Host " Setup complete!" -ForegroundColor Green
Write-Host "======================================" -ForegroundColor Green
Write-Host ""
Write-Host "Quick start commands:" -ForegroundColor White
Write-Host "  npm run test:api         - Run API tests" -ForegroundColor Cyan
Write-Host "  npm run test:e2e         - Run E2E tests" -ForegroundColor Cyan
Write-Host "  npm run test:performance - Run Performance tests" -ForegroundColor Cyan
Write-Host "  npm run test:mobile      - Run Mobile tests (requires emulator)" -ForegroundColor Cyan
Write-Host ""
Write-Host "For more information, see README.md"
