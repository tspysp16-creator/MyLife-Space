# MyLife Space v15 — แอพ Android

โปรเจกต์นี้ห่อไฟล์ HTML เดิมเป็นแอพ Android ด้วย Capacitor
ข้อมูลยังเก็บในเครื่อง (localStorage) เหมือนเดิม

## สิ่งที่แก้ไขในไฟล์ www/index.html
- โหลด Chart.js / SheetJS จากในแอพ (ออฟไลน์ได้) ถ้าไม่มีจะใช้ CDN แทน
- ปุ่มสำรองข้อมูล / Export Excel: บน Android จะบันทึกไฟล์แล้วเปิดหน้าต่างแชร์ (ในเว็บยังดาวน์โหลดตามปกติ)
- ปุ่ม Back ของ Android: ปิดหน้าต่างป๊อปอัพ → กลับหน้าหลัก → ออกจากแอพ
- รองรับขอบจอ/แถบนำทางของ Android (safe-area), ปิดเอฟเฟกต์แตะ/ดึงรีเฟรช
- เพิ่ม manifest + service worker + ไอคอน (ใช้เป็น PWA ได้ด้วย)

## วิธีสร้างไฟล์ APK

### ทางที่ 1: ไม่ต้องลงโปรแกรม (GitHub Actions)
1. สร้าง repository บน GitHub แล้วอัปโหลดทุกไฟล์ในโฟลเดอร์นี้ (รวมโฟลเดอร์ .github)
2. แท็บ **Actions** → **Build APK** → **Run workflow**
3. รอประมาณ 5–10 นาที แล้วดาวน์โหลด `MyLife-Space-apk` (ได้ app-debug.apk)
4. ส่งไฟล์เข้ามือถือ แล้วกดติดตั้ง (อนุญาต "ติดตั้งจากแหล่งที่ไม่รู้จัก")

### ทางที่ 2: ในคอมพิวเตอร์ (ต้องมี Node.js 18+ และ Android Studio)
```
npm install
npm run libs
npx cap add android
npm run assets
npx cap sync android
npx cap open android      # แล้วกด Build > Build APK(s)
```

## ทางลัด: ติดตั้งเป็นแอพโดยไม่ต้องทำ APK
อัปโหลดโฟลเดอร์ `www` ขึ้นเว็บที่เป็น HTTPS (เช่น GitHub Pages / Netlify)
เปิดด้วย Chrome บนมือถือ → เมนู ⋮ → **ติดตั้งแอป / เพิ่มลงหน้าจอหลัก**

## หมายเหตุ
- ข้อมูลอยู่ในแอพนั้น ๆ ถ้าถอนการติดตั้งข้อมูลจะหาย — ใช้ปุ่ม "สำรองข้อมูล" เป็นระยะ
- ข้อมูลในแอพ APK กับในเว็บเบราว์เซอร์แยกกัน ย้ายได้ด้วยไฟล์สำรอง .json
- ฟอนต์ Prompt โหลดจาก Google Fonts ถ้าออฟไลน์จะใช้ฟอนต์ไทยของเครื่องแทน
- APK ที่ได้เป็นแบบ debug ใช้ส่วนตัวได้ ถ้าจะลง Play Store ต้อง sign แบบ release
