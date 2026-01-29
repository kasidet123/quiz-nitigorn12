# สคริปต์ Deploy ขึ้น GitHub Pages
# วิธีใช้: แก้ไขค่า $username และ $repoName ด้านล่าง แล้วรันไฟล์นี้

# ⚠️ แก้ไขค่าเหล่านี้ก่อนรัน!
$username = "YOUR_GITHUB_USERNAME"  # เช่น "johndoe"
$repoName = "YOUR_REPO_NAME"        # เช่น "quiz-nitigorn"

Write-Host "🚀 เริ่มต้น Deploy ขึ้น GitHub Pages..." -ForegroundColor Cyan
Write-Host ""

# ตรวจสอบว่าแก้ไขค่าแล้วหรือยัง
if ($username -eq "YOUR_GITHUB_USERNAME" -or $repoName -eq "YOUR_REPO_NAME") {
    Write-Host "❌ กรุณาแก้ไขค่า username และ repoName ในไฟล์นี้ก่อน!" -ForegroundColor Red
    Write-Host "   เปิดไฟล์ deploy.ps1 แล้วแก้ไขบรรทัดที่ 5-6" -ForegroundColor Yellow
    pause
    exit
}

# ขั้นตอนที่ 1: เริ่มต้น Git
Write-Host "📦 ขั้นตอนที่ 1: เริ่มต้น Git..." -ForegroundColor Green
git init

# ขั้นตอนที่ 2: เพิ่มไฟล์ทั้งหมด
Write-Host "📁 ขั้นตอนที่ 2: เพิ่มไฟล์ทั้งหมด..." -ForegroundColor Green
git add .

# ขั้นตอนที่ 3: Commit
Write-Host "💾 ขั้นตอนที่ 3: Commit..." -ForegroundColor Green
git commit -m "Initial commit - Quiz Nitigorn System"

# ขั้นตอนที่ 4: เปลี่ยนชื่อ branch เป็น main
Write-Host "🌿 ขั้นตอนที่ 4: เปลี่ยน branch เป็น main..." -ForegroundColor Green
git branch -M main

# ขั้นตอนที่ 5: เชื่อมต่อกับ GitHub
Write-Host "🔗 ขั้นตอนที่ 5: เชื่อมต่อกับ GitHub..." -ForegroundColor Green
$repoUrl = "https://github.com/$username/$repoName.git"
git remote add origin $repoUrl

# ขั้นตอนที่ 6: Push ขึ้น GitHub
Write-Host "⬆️  ขั้นตอนที่ 6: Push ขึ้น GitHub..." -ForegroundColor Green
Write-Host "   (อาจต้องใส่ username และ password/token)" -ForegroundColor Yellow
git push -u origin main

Write-Host ""
Write-Host "✅ Upload เสร็จแล้ว!" -ForegroundColor Green
Write-Host ""
Write-Host "📌 ขั้นตอนถัดไป: เปิด GitHub Pages" -ForegroundColor Cyan
Write-Host "   1. ไปที่ https://github.com/$username/$repoName" -ForegroundColor White
Write-Host "   2. คลิก Settings → Pages" -ForegroundColor White
Write-Host "   3. ที่ Source เลือก 'main' branch" -ForegroundColor White
Write-Host "   4. คลิก Save" -ForegroundColor White
Write-Host "   5. รอสักครู่ เว็บจะพร้อมใช้งานที่:" -ForegroundColor White
Write-Host "      https://$username.github.io/$repoName/" -ForegroundColor Yellow
Write-Host ""

pause
