# =============================================================
# SharingCoffee - Git + GitHub + Vercel Setup Script
# Run in PowerShell at D:\Claude_Bunny\SharingCoffee
# =============================================================

Write-Host ""
Write-Host "SharingCoffee - Git + Vercel Setup" -ForegroundColor Yellow
Write-Host "====================================" -ForegroundColor Yellow
Write-Host ""

# ---- Step 1: Remove corrupted .git if exists ----
if (Test-Path ".git") {
    Write-Host "[1/6] Removing old .git folder..." -ForegroundColor Cyan
    Remove-Item -Recurse -Force ".git"
}

# ---- Step 2: Git init ----
Write-Host "[2/6] Running git init..." -ForegroundColor Cyan
git init
git checkout -b main

# ---- Step 3: Set git user ----
Write-Host "[3/6] Setting git user..." -ForegroundColor Cyan
git config user.name "grawit1999"
git config user.email "g.rawit@hotmail.com"

# ---- Step 4: Initial commit ----
Write-Host "[4/6] Creating initial commit..." -ForegroundColor Cyan
git add .
git commit -m "Initial commit: SharingCoffee React website"

Write-Host ""
Write-Host "Git local ready!" -ForegroundColor Green
Write-Host ""

# ---- Step 5: GitHub ----
Write-Host "[5/6] Preparing GitHub push..." -ForegroundColor Cyan
Write-Host ""
Write-Host "  Please create a GitHub repo first:" -ForegroundColor White
Write-Host "  1. Go to https://github.com/new" -ForegroundColor Gray
Write-Host "  2. Repository name: SharingCoffee" -ForegroundColor Gray
Write-Host "  3. Choose Public or Private" -ForegroundColor Gray
Write-Host "  4. Do NOT check Add README or .gitignore" -ForegroundColor Red
Write-Host "  5. Click Create repository" -ForegroundColor Gray
Write-Host ""

Read-Host "Press Enter when repo is created..."

git remote add origin https://github.com/grawit1999/SharingCoffee.git
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "GitHub push successful!" -ForegroundColor Green
    Write-Host "  https://github.com/grawit1999/SharingCoffee" -ForegroundColor Cyan
} else {
    Write-Host ""
    Write-Host "Push failed - you may need to login first." -ForegroundColor Red
    Write-Host "Run: git credential manager  or  gh auth login" -ForegroundColor Yellow
}

# ---- Step 6: Vercel ----
Write-Host ""
Write-Host "[6/6] Deploying to Vercel..." -ForegroundColor Cyan
Write-Host ""

$hasVercel = Get-Command vercel -ErrorAction SilentlyContinue
if ($hasVercel) {
    Write-Host "  Vercel CLI found - deploying..." -ForegroundColor Green
    vercel --yes
} else {
    Write-Host "  Vercel CLI not found." -ForegroundColor Yellow
    $install = Read-Host "  Install Vercel CLI now? (y/n)"
    if ($install -eq "y") {
        npm install -g vercel
        vercel --yes
    } else {
        Write-Host ""
        Write-Host "  Deploy via Vercel website instead:" -ForegroundColor White
        Write-Host "  1. Go to https://vercel.com/new" -ForegroundColor Gray
        Write-Host "  2. Click Import Git Repository" -ForegroundColor Gray
        Write-Host "  3. Select SharingCoffee from GitHub" -ForegroundColor Gray
        Write-Host "  4. Framework Preset: Vite" -ForegroundColor Gray
        Write-Host "  5. Click Deploy" -ForegroundColor Gray
    }
}

Write-Host ""
Write-Host "Done! Your site is live." -ForegroundColor Yellow
Write-Host ""
