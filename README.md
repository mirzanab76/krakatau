# Krakatau — Japanese Coffee & Bakery

Website company profile premium untuk **Krakatau Coffee & Bakery** (Banyuwangi), dibangun dengan **React + Vite** dan animasi 3D scroll-driven memakai **React Three Fiber (Three.js)**, **GSAP ScrollTrigger**, dan **Lenis** smooth scroll.

## Teknologi

- **React 18** + **Vite 5** (build tool & dev server modern)
- **@react-three/fiber** + **three** — scene 3D (biji kopi, kelopak sakura, uap kopi, torii) yang merespons scroll & gerak kursor
- **GSAP + ScrollTrigger** — reveal animation tiap section + kontrol opacity canvas
- **Lenis** — smooth scrolling premium
- CSS bespoke bertema Jepang (warna kayu, emas, sakura, matcha)

## Cara menjalankan

Butuh Node.js 18+.

```bash
# 1. masuk folder project
cd krakatau-react

# 2. install dependency (butuh koneksi internet)
npm install

# 3. jalankan dev server
npm run dev

# 4. build untuk production
npm run build
npm run preview
```

Dev server berjalan di `http://localhost:5173`.

## Struktur

```
krakatau-react/
├─ index.html            # entry HTML (Vite)
├─ vite.config.js        # config + plugin React, base relatif
├─ package.json
└─ src/
   ├─ main.jsx           # bootstrap React
   ├─ App.jsx            # setup Lenis + GSAP, susunan section
   ├─ styles.css         # tema & layout
   ├─ data.js            # konten (menu, fitur, galeri, ulasan, dll)
   ├─ scroll.js          # state scroll/pointer global untuk 3D
   ├─ util.js            # helper smooth-scroll
   ├─ three/
   │  └─ Scene.jsx       # canvas 3D React Three Fiber
   ├─ components/        # Nav, Hero, About, Why, Menu, Gallery, dll
   └─ assets/            # gambar (foto bangunan asli + ambiance)
```

## Catatan

- Foto fasad bangunan adalah foto asli yang kamu unggah. Gambar ambiance lain (interior, latte, bakery, pour-over, sudut vinyl) adalah ilustrasi suasana — silakan ganti dengan foto asli Krakatau di folder `src/assets/` (pertahankan nama file yang sama).
- Animasi 3D otomatis menurunkan jumlah partikel di layar mobile, dan dimatikan halus bila pengguna mengaktifkan *reduce motion*.
- Embed peta memakai kueri nama tempat; klik tombol “Buka di Google Maps” untuk tautan asli.
