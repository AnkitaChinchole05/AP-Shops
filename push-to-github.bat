@echo off
echo ===================================================
echo Pushing AP Shops to GitHub...
echo Repository: https://github.com/AnkitaChinchole05/AP-Shops.git
echo ===================================================
echo.

:: Initialize git if not already initialized
if not exist .git (
    echo Initializing new Git repository...
    git init
)

:: Ensure main branch
git branch -M main

:: Add the remote repository (ignores error if it already exists)
git remote add origin https://github.com/AnkitaChinchole05/AP-Shops.git 2>nul
git remote set-url origin https://github.com/AnkitaChinchole05/AP-Shops.git

:: Add all files and commit
echo Adding files...
git add .
echo Committing files...
git commit -m "Deploying CyberArchitect AP Shops to Vercel"

:: Push to GitHub
echo.
echo Pushing code to GitHub...
git push -u origin main --force

echo.
echo ===================================================
echo Done! If there were no errors above, your code is now on GitHub.
echo You can now go to Vercel and import the AP-Shops repository!
echo ===================================================
pause
