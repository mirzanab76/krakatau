import building from './assets/building.jpg'
import img1 from './assets/images/WhatsApp Image 2026-06-11 at 14.56.28.jpeg'
import img2 from './assets/images/WhatsApp Image 2026-06-11 at 14.56.29.jpeg'
import img3 from './assets/images/WhatsApp Image 2026-06-11 at 14.56.30.jpeg'
import img4 from './assets/images/WhatsApp Image 2026-06-11 at 14.56.32.jpeg'
import img5 from './assets/images/WhatsApp Image 2026-06-11 at 14.56.33.jpeg'
import img6 from './assets/images/WhatsApp Image 2026-06-11 at 14.56.34.jpeg'
import img7 from './assets/images/WhatsApp Image 2026-06-11 at 14.56.35.jpeg'
import img8 from './assets/images/WhatsApp Image 2026-06-11 at 14.56.37.jpeg'
import img9 from './assets/images/WhatsApp Image 2026-06-11 at 14.56.40.jpeg'
import img10 from './assets/images/WhatsApp Image 2026-06-11 at 14.56.41.jpeg'
import img11 from './assets/images/WhatsApp Image 2026-06-11 at 14.56.52.jpeg'
import img12 from './assets/images/WhatsApp Image 2026-06-11 at 14.56.58.jpeg'
import img13 from './assets/images/WhatsApp Image 2026-06-11 at 14.57.00 (1).jpeg'
import img14 from './assets/images/WhatsApp Image 2026-06-11 at 14.57.00.jpeg'
import img15 from './assets/images/WhatsApp Image 2026-06-11 at 14.57.01 (1).jpeg'
import img16 from './assets/images/WhatsApp Image 2026-06-11 at 14.57.01.jpeg'
import img17 from './assets/images/WhatsApp Image 2026-06-11 at 14.57.02 (1).jpeg'
import img18 from './assets/images/WhatsApp Image 2026-06-11 at 14.57.02.jpeg'

export const images = { building }

export const MAPS = 'https://maps.app.goo.gl/bf2JTBzr2521L4pu8'
export const WA = 'https://wa.me/6281238993229'

export const navLinks = [
  ['#about', 'Cerita'],
  ['#why', 'Keistimewaan'],
  ['#menu', 'Menu'],
  ['#gallery', 'Galeri'],
  ['#visit', 'Lokasi'],
]

export const features = [
  { n: '01', ic: '⛩️', t: 'Atmosfer Jepang', d: 'Bangunan kayu bergaya rumah Jepang dengan lentera, shoji, dan taman kecil — sebuah pelarian tenang dari hiruk pikuk kota.' },
  { n: '02', ic: '📷', t: 'Koleksi Antik Fungsional', d: 'Kamera klasik, piringan hitam, radio tua, hingga teleskop — semua nyata, masih berfungsi, dan bisa kamu nikmati langsung.' },
  { n: '03', ic: '✨', t: 'Spot Estetik Tak Terbatas', d: 'Setiap sudut dirancang Instagramable. Cahaya hangat, tekstur kayu, dan detail yang membuat setiap foto terlihat sinematik.' },
  { n: '04', ic: '☕', t: 'Kopi Pilihan', d: 'Dari tubruk robusta hingga filter arabica dan signature kopi susu gula aren — diseduh oleh barista dengan penuh ketelitian.' },
  { n: '05', ic: '🥐', t: 'Bakery Segar Tiap Hari', d: 'Croissant, pastry, dan kudapan manis yang dipanggang segar untuk menemani setiap cangkir kopimu.' },
  { n: '06', ic: '🍃', t: 'Pengalaman, Bukan Sekadar Ngopi', d: 'Krakatau bukan hanya tempat minum kopi — ia adalah ruang untuk merasa, mendengar vinyl, dan melambat sejenak.' },
]

export const menu = [
  {
    jp: 'メインコース', cat: 'Main Course', items: [
      { n: 'Torikotsu Ramen (No Duck)', h: null, c: '45' },
      { n: 'Torikotsu Ramen (With Duck)', h: null, c: '55', star: true },
      { n: 'Curry Rice (Beef Slice)', h: null, c: '42' },
      { n: 'Curry Rice (Chicken Katsu)', h: null, c: '42', star: true },
      { n: 'Curry Udon (A Bowl)', h: null, c: '45' },
      { n: 'Creamed Spinach (Half)', h: null, c: '55' },
      { n: 'Creamed Spinach (Whole)', h: null, c: '95' },
    ]
  },
  {
    jp: 'サイドメニュー', cat: 'Sweet & Salty Sides', items: [
      { n: 'Matcha Burnt Cheesecake', h: null, c: '30', star: true },
      { n: 'Uji Matcha Tiramisu', h: null, c: '30' },
      { n: 'Burnt Cheesecake', h: null, c: '25' },
      { n: 'Tiramisu', h: null, c: '25' },
      { n: 'Chocolate Banana Cake', h: null, c: '25' },
      { n: 'Peach Matcha Ice Cream', h: null, c: '20' },
      { n: 'Red Bean Affogato', h: null, c: '22' },
      { n: 'Kentang Goreng', h: null, c: '18' },
      { n: 'Gyoza', h: null, c: '18', star: true },
    ]
  },
  {
    jp: 'コーヒー', cat: 'Coffee Based', items: [
      { n: 'Kopi Susu Karamel', h: null, c: '20' },
      { n: 'Kopi Susu Original', h: null, c: '18' },
      { n: 'Kopi Susu Gula Aren', h: null, c: '20', star: true },
      { n: 'Kopi Susu Oat', h: null, c: '22' },
      { n: 'Brown Sugar Cinnamon', h: null, c: '22' },
      { n: 'Oat Coffee Cube', h: null, c: '22' },
      { n: 'Vietnam Drip', h: '15', c: null },
      { n: 'Arabica Coffee Filter', h: '18', c: '18' },
      { n: 'Robusta Coffee Filter', h: '15', c: '16' },
      { n: 'Iced Black Coffee', h: null, c: '15' },
    ]
  },
  {
    jp: 'ミルク', cat: 'Milk Based', items: [
      { n: 'Matcha Latte', h: '22', c: '22', star: true },
      { n: 'Hojicha Latte', h: '22', c: '22' },
      { n: 'Chocolate', h: '20', c: '20' },
      { n: 'Strawberry Latte', h: null, c: '20' },
      { n: 'Peach Latte', h: null, c: '18' },
      { n: 'White Lotus', h: null, c: '22' },
      { n: 'White Berry Lotus', h: null, c: '25' },
    ]
  },
  {
    jp: 'ソーダ', cat: 'Sweet & Sour', items: [
      { n: 'Soda Peach', h: null, c: '17' },
      { n: 'Matcha Soda Sour', h: null, c: '18' },
      { n: 'Hojicha Soda Sour', h: null, c: '18' },
      { n: 'Sweet Sour Tamarind', h: '15', c: '15' },
    ]
  },
  {
    jp: 'お茶', cat: 'Tea & Tisane', items: [
      { n: 'Tea & Tisane (All Variants)', h: '18', c: '18' },
    ]
  }
]

export const gallery = [
  { src: building, cap: 'Fasad Utama Krakatau', cat: 'suasana', cls: 'wide' },
  { src: img1, cap: 'Kari Jepang & Katsu Khas Kyoto', cat: 'menu', cls: 'tall' },
  { src: img2, cap: 'Sudut Hangat Bernuansa Retro', cat: 'suasana', cls: '' },
  { src: img3, cap: 'Pasta Carbonara Gurih & Creamy', cat: 'menu', cls: '' },
  { src: img4, cap: 'Matcha Parfait & Ramen Otentik', cat: 'menu', cls: 'wide' },
  { src: img5, cap: 'Sudut Duduk Jendela Shoji Kayu', cat: 'suasana', cls: 'tall' },
  { src: img6, cap: 'Malam Hangat di Area Semi-Outdoor', cat: 'suasana', cls: '' },
  { src: img7, cap: 'Sesi Musik Akustik Santai', cat: 'detail', cls: '' },
  { src: img8, cap: 'Detail Alunan Melodi Piano & Biola', cat: 'detail', cls: 'wide' },
  { src: img9, cap: 'Dekorasi Klasik Radio & TV Tabung', cat: 'detail', cls: '' },
  { src: img10, cap: 'Telepon Putar Retro & Cassette Tape', cat: 'detail', cls: '' },
  { src: img11, cap: 'Pajangan Antik Radio Tape Jadul', cat: 'detail', cls: 'tall' },
  { src: img12, cap: 'Sajian Minuman Signature Krakatau', cat: 'menu', cls: '' },
  { src: img13, cap: 'Bincang Santai Pengunjung Mancanegara', cat: 'suasana', cls: '' },
  { src: img14, cap: 'Gaya Fasad Pintu Masuk Tradisional', cat: 'suasana', cls: 'wide' },
  { src: img15, cap: 'Siluet Cahaya di Balik Jendela Shoji', cat: 'suasana', cls: '' },
  { src: img16, cap: 'Barista & Estetika Seduh Manual', cat: 'detail', cls: 'tall' },
  { src: img17, cap: 'Simetri Jendela Bundar Khas Jepang', cat: 'detail', cls: '' },
  { src: img18, cap: 'Origami Coffee Dripper Presisi', cat: 'detail', cls: '' },
]

export const quotes = [
  { s: '★★★★★', q: 'Berasa lagi di Kyoto. Bangunannya estetik banget, kopinya enak, dan barang-barang antiknya bikin betah berlama-lama.', w: 'Dimas A.', m: 'Pengunjung' },
  { s: '★★★★★', q: 'Tempat paling cozy di Banyuwangi. Cocok buat kerja, foto, atau sekadar dengerin piringan hitam sambil ngopi susu gula aren.', w: 'Sasha R.', m: 'Coffee lover' },
  { s: '★★★★★', q: 'Setiap sudut layak difoto. Suasananya tenang, pelayanannya ramah, dan pastry-nya selalu fresh. Pasti balik lagi!', w: 'Bagus W.', m: 'Food blogger' },
]

export const stats = [
  { v: '117+', l: 'Ulasan Pengunjung' },
  { v: '25–50K', l: 'Rupiah / Orang' },
  { v: '08.00', l: 'Buka Setiap Hari' },
  { v: '∞', l: 'Spot Estetik' },
]
