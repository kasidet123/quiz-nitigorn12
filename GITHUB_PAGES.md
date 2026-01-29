# 🚀 คู่มือ Deploy เว็บไซต์ขึ้น GitHub Pages

## 📋 สิ่งที่ต้องเตรียม

1. ✅ บัญชี GitHub (ถ้ายังไม่มี สมัครที่ https://github.com)
2. ✅ Git ติดตั้งในเครื่อง (ตรวจสอบด้วยคำสั่ง `git --version`)

---

## 🎯 วิธี Deploy แบบง่าย (3 ขั้นตอน)

### ขั้นตอนที่ 1: สร้าง Repository บน GitHub

1. ไปที่ https://github.com
2. Login เข้าบัญชี
3. คลิก **"+"** มุมขวาบน → **"New repository"**
4. ตั้งค่า:
   - **Repository name**: `quiz-nitigorn` (หรือชื่ออื่นที่ชอบ)
   - **Public** ✅ (เลือกนี้!)
   - **ไม่ต้อง** เลือก "Add a README file"
5. คลิก **"Create repository"**
6. **เก็บหน้านี้ไว้** จะใช้ในขั้นตอนถัดไป

---

### ขั้นตอนที่ 2: Upload ไฟล์ขึ้น GitHub

#### วิธีที่ 1: ใช้ PowerShell Script (แนะนำ - ง่ายที่สุด!)

1. เปิดไฟล์ `deploy.ps1` ด้วย Notepad
2. แก้ไขบรรทัดที่ 5-6:
   ```powershell
   $username = "ชื่อ_GitHub_ของคุณ"  # เช่น "johndoe"
   $repoName = "quiz-nitigorn"        # ชื่อ repo ที่สร้างไว้
   ```
3. บันทึกไฟล์
4. คลิกขวาที่ `deploy.ps1` → **"Run with PowerShell"**
5. ถ้าขึ้น error เรื่อง execution policy ให้รันคำสั่งนี้ใน PowerShell (Run as Administrator):
   ```powershell
   Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
   แล้วลองรัน `deploy.ps1` อีกครั้ง

#### วิธีที่ 2: ใช้คำสั่งทีละบรรทัด

1. เปิด PowerShell ในโฟลเดอร์ `เขียนโคด`
2. รันคำสั่งทีละบรรทัด:

```powershell
# 1. เริ่มต้น Git
git init

# 2. เพิ่มไฟล์ทั้งหมด
git add .

# 3. Commit
git commit -m "Initial commit - Quiz Nitigorn"

# 4. เปลี่ยน branch เป็น main
git branch -M main

# 5. เชื่อมต่อกับ GitHub (แก้ไข YOUR_USERNAME และ YOUR_REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 6. Push ขึ้น GitHub
git push -u origin main
```

**หมายเหตุ**: ถ้าถาม username/password:
- Username: ชื่อ GitHub ของคุณ
- Password: ใช้ **Personal Access Token** แทน (ไม่ใช่รหัสผ่านปกติ)
  - สร้าง Token ที่: https://github.com/settings/tokens
  - คลิก "Generate new token (classic)"
  - เลือก scope: `repo`
  - Copy token มาใช้แทนรหัสผ่าน

---

### ขั้นตอนที่ 3: เปิดใช้งาน GitHub Pages

1. ไปที่ Repository ของคุณ: `https://github.com/YOUR_USERNAME/YOUR_REPO_NAME`
2. คลิก **"Settings"** (แท็บด้านบน)
3. เลื่อนลงหา **"Pages"** ในเมนูด้านซ้าย
4. ที่ **"Source"**:
   - Branch: เลือก **`main`**
   - Folder: เลือก **`/ (root)`**
5. คลิก **"Save"**
6. รอสักครู่ (1-2 นาที)
7. Refresh หน้า จะเห็นข้อความ:
   ```
   Your site is live at https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
   ```

---

## 🎉 เสร็จแล้ว!

เว็บไซต์ของคุณพร้อมใช้งานแล้วที่:
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

### 📱 แชร์ลิงก์ให้เพื่อน:
- หน้าหลัก: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`
- หน้าทำข้อสอบ: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/quiz.html?set=1&start=1&end=40`
- Admin Mode: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/admin.html`

---

## 🔄 วิธีอัปเดตเว็บไซต์ (เมื่อแก้ไขไฟล์)

เมื่อคุณแก้ไขไฟล์ใดๆ และต้องการอัปเดตบนเว็บ:

```powershell
# 1. เพิ่มไฟล์ที่แก้ไข
git add .

# 2. Commit
git commit -m "Update: คำอธิบายการแก้ไข"

# 3. Push
git push
```

รอ 1-2 นาที เว็บจะอัปเดตอัตโนมัติ!

---

## 🐛 แก้ปัญหา

### ปัญหา: Git ไม่รู้จักคำสั่ง
**วิธีแก้**: ติดตั้ง Git จาก https://git-scm.com/download/win

### ปัญหา: ถาม username/password แต่ใส่แล้วไม่ผ่าน
**วิธีแก้**: ใช้ Personal Access Token แทนรหัสผ่าน
1. ไปที่ https://github.com/settings/tokens
2. Generate new token (classic)
3. เลือก scope: `repo`
4. Copy token มาใช้แทนรหัสผ่าน

### ปัญหา: หน้าเว็บแสดงแต่ไม่มี CSS/JavaScript
**วิธีแก้**: ตรวจสอบว่าไฟล์ทั้งหมด upload ครบหรือไม่
```powershell
git status  # ดูว่ามีไฟล์ที่ยังไม่ได้ commit หรือไม่
```

### ปัญหา: เว็บไม่อัปเดต
**วิธีแก้**: 
1. รอ 2-3 นาที
2. ลอง Hard Refresh: `Ctrl + Shift + R`
3. ลบ Cache ของเบราว์เซอร์

---

## 💡 Tips

1. **Custom Domain**: ถ้าต้องการใช้โดเมนของตัวเอง (เช่น quiz.example.com)
   - ไปที่ Settings → Pages → Custom domain
   - ใส่ชื่อโดเมน
   - ตั้งค่า DNS ที่ผู้ให้บริการโดเมน

2. **HTTPS**: GitHub Pages รองรับ HTTPS อัตโนมัติ (ปลอดภัย!)

3. **Analytics**: ถ้าต้องการดูสถิติผู้เข้าชม ใช้ Google Analytics

4. **Backup**: สำรองไฟล์ก่อน deploy ทุกครั้ง!

---

## 📞 ต้องการความช่วยเหลือ?

- GitHub Docs: https://docs.github.com/pages
- Git Tutorial: https://git-scm.com/docs/gittutorial

---

**สร้างโดย**: Antigravity AI  
**วันที่**: 28 มกราคม 2026
