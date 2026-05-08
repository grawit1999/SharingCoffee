# ☕ SharingCoffee — React Website

เว็บไซต์ร้านกาแฟสไตล์ Warm & Cozy สร้างด้วย React + Vite + Bootstrap

## 🚀 วิธีเริ่มใช้งาน

```bash
# 1. เข้าโฟลเดอร์โปรเจ็ค
cd SharingCoffee

# 2. ติดตั้ง dependencies
npm install

# 3. รัน development server
npm run dev
```

จากนั้นเปิด browser ที่ `http://localhost:5173`

## 📦 Packages ที่ใช้

| Package          | เวอร์ชัน  | ใช้ทำอะไร                        |
|------------------|-----------|----------------------------------|
| react            | ^18.3.1   | UI library หลัก                  |
| react-dom        | ^18.3.1   | Render React ใน DOM              |
| react-router-dom | ^6.24.0   | Routing ระหว่างหน้า              |
| bootstrap        | ^5.3.3    | CSS framework                    |
| react-bootstrap  | ^2.10.4   | Bootstrap components สำหรับ React|
| react-icons      | ^5.2.1    | ไอคอนสวยๆ (FaCoffee ฯลฯ)        |
| vite             | ^5.3.1    | Build tool (dev server)          |

## 📁 โครงสร้างโปรเจ็ค

```
SharingCoffee/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx      ← Navigation bar
│   │   └── Footer.jsx      ← Footer
│   ├── pages/
│   │   ├── Home.jsx        ← หน้าแรก
│   │   ├── Menu.jsx        ← เมนูกาแฟ (พร้อม filter)
│   │   ├── About.jsx       ← เกี่ยวกับเรา
│   │   └── Contact.jsx     ← ติดต่อ + ฟอร์ม
│   ├── App.jsx             ← Router setup
│   ├── main.jsx            ← Entry point
│   └── index.css           ← Global styles + CSS variables
├── index.html
├── vite.config.js
└── package.json
```

## 🎨 Color Palette (Warm & Cozy)

| ชื่อ         | HEX       | ใช้ที่ไหน        |
|--------------|-----------|-----------------|
| Coffee Dark  | `#3b1f0e` | Navbar, Footer  |
| Coffee Medium| `#6f3d1f` | Buttons, Accent |
| Coffee Light | `#a0622a` | Icons           |
| Cream        | `#f5e6d3` | Background alt  |
| Latte        | `#d4a97a` | Dividers, Text  |
| Warm White   | `#fdf6ee` | Page background |
