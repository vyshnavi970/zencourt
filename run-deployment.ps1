# ZenCourt Production Cloud Deployer Script
Clear-Host

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "     ⚡ ZenCourt Production Cloud Deployment Utility ⚡    " -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "This utility will execute the Cloud Deployment (Option B) for you." -ForegroundColor White
Write-Host ""

$response = Read-Host "Ready to deploy your React Frontend to Vercel? (Y/N)"
if ($response -eq "Y" -or $response -eq "y") {
    Write-Host ""
    Write-Host "----------------------------------------------------------" -ForegroundColor Yellow
    Write-Host "🚀 Launching Vercel Authentication..." -ForegroundColor Yellow
    Write-Host "A browser window will open. Please log in using Google, GitHub, or Email." -ForegroundColor White
    Write-Host "----------------------------------------------------------" -ForegroundColor Yellow
    
    cd frontend
    npx vercel login
    
    Write-Host ""
    Write-Host "----------------------------------------------------------" -ForegroundColor Yellow
    Write-Host "📦 Deploying Frontend to Vercel..." -ForegroundColor Yellow
    Write-Host "Because we configured vercel.json, this will build and deploy instantly." -ForegroundColor White
    Write-Host "----------------------------------------------------------" -ForegroundColor Yellow
    
    npx vercel --prod
    cd ..
}

Write-Host ""
$responseGit = Read-Host "Ready to push your backend/frontend code to GitHub? (Y/N)"
if ($responseGit -eq "Y" -or $responseGit -eq "y") {
    Write-Host ""
    Write-Host "Ensure you have created a private repository named 'zencourt' on https://github.com/new" -ForegroundColor Yellow
    $username = Read-Host "Enter your GitHub Username"
    
    if ($username -ne "") {
        Write-Host ""
        Write-Host "----------------------------------------------------------" -ForegroundColor Yellow
        Write-Host "📤 Pushing code to GitHub..." -ForegroundColor Yellow
        Write-Host "----------------------------------------------------------" -ForegroundColor Yellow
        
        & "C:\Program Files\Git\cmd\git.exe" branch -M main
        & "C:\Program Files\Git\cmd\git.exe" remote remove origin 2>$null
        & "C:\Program Files\Git\cmd\git.exe" remote add origin "https://github.com/$username/zencourt.git"
        & "C:\Program Files\Git\cmd\git.exe" push -u origin main
        
        Write-Host "✔ Successfully pushed to GitHub!" -ForegroundColor Green
    } else {
        Write-Host "Skipped pushing due to empty username." -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "🎉 LOCAL STEPS COMPLETE! WHAT TO DO NEXT:" -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "1. Open Render (https://dashboard.render.com) and deploy your web service from GitHub." -ForegroundColor White
Write-Host "2. Link your Vercel project's VITE_API_URL environment variable to your Render URL." -ForegroundColor White
Write-Host "3. Map your Duck DNS domain (zencourt.duckdns.org) to Vercel IP (76.76.21.21)." -ForegroundColor White
Write-Host "4. Whitelist zencourt.duckdns.org inside your Firebase Console settings." -ForegroundColor White
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host ""
