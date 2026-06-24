# Helper script to add, commit, and push changes to GitHub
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
