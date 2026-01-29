# คำสั่งสำหรับ Deploy ขึ้น GitHub Pages
# ⚠️ แก้ไข YOUR_USERNAME และ YOUR_REPO_NAME ก่อนรัน!

# ขั้นตอนที่ 1: เริ่มต้น Git
git init

# ขั้นตอนที่ 2: เพิ่มไฟล์ทั้งหมด
git add .

# ขั้นตอนที่ 3: Commit
git commit -m "Initial commit - Quiz Nitigorn"

# ขั้นตอนที่ 4: เปลี่ยนชื่อ branch เป็น main
git branch -M main

# ขั้นตอนที่ 5: เชื่อมต่อกับ GitHub Repository
# ⚠️ แก้ไข YOUR_USERNAME เป็นชื่อ GitHub ของคุณ
# ⚠️ แก้ไข YOUR_REPO_NAME เป็นชื่อ Repository ที่สร้างไว้
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# ขั้นตอนที่ 6: Push ขึ้น GitHub
git push -u origin main

# เสร็จแล้ว! ไปเปิด GitHub Pages ในขั้นตอนถัดไป
