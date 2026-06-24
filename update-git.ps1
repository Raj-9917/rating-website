# Helper script to add, commit, and push changes to GitHub, and optionally deploy to Vercel
$git = "C:\Users\rockr\.gemini\antigravity-ide\scratch\PortableGit\cmd\git.exe"

# Add all changes
Write-Host "Staging changes..." -ForegroundColor Cyan
& $git add .

# Get status
& $git status

# Commit changes
$msg = Read-Host "Enter commit message (default: 'Update')"
if ([string]::IsNullOrWhiteSpace($msg)) {
    $msg = "Update"
}

Write-Host "Committing changes..." -ForegroundColor Cyan
& $git commit -m $msg

# Push to GitHub
Write-Host "Pushing to GitHub..." -ForegroundColor Cyan
& $git push origin main

Write-Host "Successfully updated on GitHub!" -ForegroundColor Green

# Optional Vercel manual deploy
$deploy = Read-Host "Would you like to deploy manually to Vercel now? (y/N)"
if ($deploy -eq "y" -or $deploy -eq "Y") {
    Write-Host "Deploying to Vercel..." -ForegroundColor Cyan
    # Run vercel deploy from the rateme directory where it is linked
    Push-Location "rateme"
    npx vercel --prod --yes
    Pop-Location
    Write-Host "Successfully deployed to Vercel!" -ForegroundColor Green
} else {
    Write-Host "Skipping manual Vercel deploy. (Vercel will auto-deploy from GitHub if Root Directory is set to 'rateme' in Vercel settings)." -ForegroundColor Yellow
}
