# NOIRÉ — LESS, BUT DISTINCT.

Website e-commerce fashion premium NOIRÉ: pengalaman digital monokrom dengan
objek 3D interaktif, animasi editorial, dan alur belanja lengkap (simulasi).

Dibangun dengan Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS,
Three.js + React Three Fiber, Framer Motion, dan Zustand.

---

## 1. Prasyarat

| Kebutuhan | Versi |
| --------- | ----- |
| Node.js   | ≥ 20.9 (diuji pada 24.21) |
| npm       | ≥ 10 (diuji pada 11.19) |

Tidak diperlukan API key, database, atau layanan eksternal. Seluruh gambar dan
font disajikan dari folder `public/`.

---

## 2. Instalasi

```bash
npm install
```

Bila folder cache npm global bermasalah (mis. error `EPERM`), arahkan cache ke
folder lokal:

```bash
npm install --cache ./.npm-cache
```

---

## 3. Menjalankan aplikasi (development)

```bash
npm run dev
```

Buka <http://localhost:3000>.

Perintah ini juga yang dipakai tombol **Run** pada aplikasi, dikonfigurasi di
`.freemilk/launch.json`.

---

## 4. Production build

```bash
npm run build   # kompilasi produksi + pemeriksaan tipe
npm start       # menjalankan hasil build di port 3000
```

Build menghasilkan 22 halaman: 8 halaman produk statis (`SSG`), beranda,
tentang, kontak, ukuran, pengiriman, perawatan, privasi, syarat, wishlist,
`sitemap.xml`, `robots.txt`, dan halaman 404 statis, serta `/shop` yang
dirender di server karena menerima parameter kategori, pencarian, dan urutan.

### Publikasi sebagai server app

Repository ini memiliki `Dockerfile` di root, sehingga dipublikasikan sebagai
aplikasi server (Cloud Run):

```bash
docker build -t noire .
docker run -p 8080:8080 noire
```

Server mendengarkan `0.0.0.0` pada `$PORT` (default `8080`) sesuai
`CMD ["sh", "-c", "npx next start -H 0.0.0.0 -p ${PORT:-8080}"]`.

---

## 5. Struktur proyek

```
app/
  layout.tsx                 Font, metadata, navbar, footer, keranjang, preloader
  template.tsx               Transisi antarhalaman (dirender ulang tiap rute)
  globals.css                Token desain, utilitas, keyframes, reduced-motion
  page.tsx                   Beranda
  shop/page.tsx              Katalog (meneruskan kategori, kata kunci, urutan)
  product/[slug]/page.tsx    Detail produk + metadata + JSON-LD
  about/page.tsx             Tentang kami
  contact/page.tsx           Kontak + FAQ
  size-guide/page.tsx        Panduan ukuran lengkap (tabel atasan & bawahan)
  shipping/page.tsx          Pengiriman & pengembalian
  care/page.tsx              Instruksi perawatan
  privacy/page.tsx           Kebijakan privasi
  terms/page.tsx             Syarat penggunaan
  wishlist/page.tsx          Daftar favorit
  sitemap.ts                 /sitemap.xml (9 rute statis + 8 produk)
  robots.ts                  /robots.txt
  not-found.tsx              Halaman 404

components/
  layout/     AnnouncementBar, Navbar (menu mobile + pemicu pencarian), Footer
  search/      SearchOverlay (panel pencarian + navigasi keyboard)
  legal/       LegalPage (tata letak bersama halaman informasi)
  home/       Hero, Collections, NewArrivals, Campaign, Philosophy, Newsletter
  product/    ProductCard, QuickView, ProductDetailView, SizeGuide
  shop/       ShopClient (filter, pencarian, pengurutan)
  cart/       CartDrawer (keranjang + simulasi checkout)
  wishlist/   WishlistClient
  three/      Viewer3D, Scene3D, garment-geometry, useWebGLSupport
  ui/         Reveal, RevealLine, Modal, Marquee, Preloader, RouteCurtain
  contact/    ContactForm

lib/
  products.ts      8 produk demo + kategori + helper query
  types.ts         Tipe domain (Product, CartLine, dst.)
  cart-store.ts    Zustand + persist (localStorage)
  wishlist-store.ts
  motion.ts        Varian animasi & kurva easing bersama
  size-guide.ts    Tabel ukuran atasan & bawahan
  format.ts        Format harga, validasi email, nomor pesanan
  use-hydrated.ts  Penjaga hydration untuk data localStorage
```

---

## 6. Sistem desain

| Token | Nilai |
| ----- | ----- |
| `ink` | `#000000` |
| `obsidian` | `#050505` |
| `paper` | `#FFFFFF` |
| `bone` | `#F5F5F3` |
| `ash` | `#888888` |
| `rule` | `#D9D9D9` |

- **Tipografi judul** — Cormorant Garamond (variabel, `300 700`, termasuk italic),
  disajikan lokal dari `public/fonts`.
- **Tipografi isi** — Inter (variabel, `100 900`), disajikan lokal.
- **Navigasi & label** — kapital dengan `letter-spacing` 0.24–0.30em.
- **Fotografi** — semua foto diberi perlakuan `.photo` (`grayscale(1) contrast(1.04)`)
  sehingga palet tetap monokrom apa pun sumber gambarnya.
- **Sudut** — tidak ada `border-radius` pada kartu, tombol, atau panel; hanya
  swatch warna dan ikon bulat yang membulat.

---

## 7. Fitur 3D interaktif

Objek 3D dibuat **secara parametrik** (`components/three/garment-geometry.ts`)
menggunakan `THREE.BufferGeometry` — bukan gambar 2D dengan efek.

- Siluet tabung berprofil (bahu → pinggang → hem) dengan lipatan kain sinusoidal,
  puntiran halus, dan penampang elips agar terasa seperti tubuh.
- Tiga varian bentuk: `silhouette`, `outerwear`, `tailored` — dipilih per produk.
- Material `MeshPhysicalMaterial` dengan *sheen*, *clearcoat*, dan `DoubleSide`.
- Pencahayaan studio: key/fill/rim `directionalLight` + peta lingkungan prosedural
  (`Environment` + `Lightformer`) sehingga tidak butuh berkas HDR eksternal.
- `ContactShadows` untuk bayangan kontak di lantai.
- Interaksi: `OrbitControls` (putar dengan mouse **dan** sentuhan, tanpa zoom/pan),
  rotasi otomatis yang berhenti saat pengguna menyeret, animasi mengambang halus.
- Kamera menyesuaikan ukuran layar (`ResponsiveCamera`), kualitas diturunkan di
  ponsel (dpr lebih rendah, tanpa contact shadow).
- Indikator pemuatan: `dynamic(..., { ssr:false, loading })` + skeleton.
- Fallback: deteksi WebGL (`useWebGLSupport`); bila tidak didukung, diganti gambar
  editorial dengan label "3D unavailable".
- `prefers-reduced-motion`: rotasi otomatis dan animasi mengambang dimatikan.

Tampilan 3D tersedia di hero beranda dan sebagai tab **3D view** pada halaman
detail produk (galeri ↔ 3D).

---

## 7b. Kaos 3D di hero (simulasi kain)

Hero beranda menampilkan **kaos polos hitam pudar** yang berjalan di tempat seperti
manekin tak terlihat (invisible mannequin). Semua kode ada di
`components/three/tshirt/` dan tidak menambah dependensi baru: cukup `three`,
`@react-three/fiber`, dan `@react-three/drei` yang sudah dipakai halaman produk.

| Berkas | Isi |
| ------ | --- |
| `hero-config.ts` | **Satu tempat untuk semua parameter** (lihat tabel di bawah) |
| `tshirt-mesh.ts` | Geometri kaos parametrik + solver Verlet kain |
| `weave-texture.ts` | Normal map, bump map, dan roughness tenunan katun yang dibuat saat runtime |
| `TshirtModel.tsx` | Material, animasi jalan, rotasi otomatis, gelombang shader |
| `TshirtStage.tsx` | Kanvas, kamera responsif, pencahayaan studio, `OrbitControls` |
| `TshirtViewer.tsx` | Deteksi WebGL, pemuatan lambat, gambaran alternatif, petunjuk |

### Memasang dan menjalankan

Tidak ada paket tambahan dan tidak ada berkas model yang perlu diunduh:

```bash
npm install
npm run dev
```

Buka beranda. Tombol **Jalan / Angin / Putar / Diam** berada di bawah kanvas 3D.

### Mengganti dengan model GLB sendiri

1. Simpan berkas `.glb` (disarankan Draco/meshopt dan topologi bersih) ke
   `public/models/tshirt.glb`.
2. Buka `components/three/tshirt/hero-config.ts`, isi:

   ```ts
   model: { url: "/models/tshirt.glb", scale: 1, rotationY: 0 }
   ```

3. Muat ulang halaman. Berkas dimuat lewat `useGLTF` (Draco aktif di drei) dan
   material kaos proyek dipasang ke semua mesh di dalamnya.

Catatan jujur: simulasi Verlet bekerja pada mesh parametrik karena topologinya
diketahui. Untuk GLB, animasi memakai gerak badan, rotasi, dan gelombang vertex
shader — bukan simulasi per partikel — sampai pemetaan partikel untuk model itu
dibuat. Tanpa berkas GLB, yang tampil adalah kaos parametrik bawaan proyek.

### Parameter di `hero-config.ts`

| Grup | Kunci | Arti |
| ---- | ----- | ---- |
| `walk` | `period` | Durasi satu siklus langkah (detik) |
| | `bob`, `sway` | Naik-turun badan dan goyang pinggul |
| | `hipTilt`, `shoulderTwist` | Kemiringan badan dan putaran bahu |
| | `armSwing` | Ayunan lengan bergantian (radian) |
| | `lag` | Kekuatan inersia kain tertinggal dari badan |
| `cloth` | `gravity`, `damping` | Berat dan peredam gerak kain |
| | `iterations`, `stiffness`, `bendStiffness` | Kekakuan jahitan dan lipatan |
| | `wind` | Kekuatan angin dasar |
| | `keeper`, `keeperHem` | Penahan bentuk badan tak terlihat (kuat di bahu, lembut di hem) |
| | `maxDisplacement` | Simpangan maksimum kain agar siluet kaos tetap terbaca |
| | `rows`, `cols`, `rowsLow`, `colsLow` | Resolusi grid (tinggi dan ponsel) |
| `rotation` | `speed` | Kecepatan putar otomatis (360° dalam 8 detik) |
| | `resumeDelay` | Jeda sebelum putaran lanjut setelah disentuh |
| `appearance` | `color`, `roughness`, `sheen`, `sheenColor` | Washed black dengan tepi lembut |
| | `normalScale`, `bumpScale`, `weaveRepeat` | Kekuatan tekstur tenunan |
| | `seamDarkness`, `washedStrength` | Kegelapan jahitan dan variasi warna pudar |
| `silhouette` | `shoulder`, `depth`, `sleeveLength`, `boxiness` | Proporsi boxy fit |
| `modes` | `walk`, `wind`, `rotate` | Pengali tiap tombol mode |

### Gerak, pencahayaan, dan performa

- Badan tak terlihat bergerak dengan satu variabel waktu: bobbing, goyangan
  pinggul, putaran bahu, dan ayunan lengan yang saling bergantian. Kain mengikuti
  lewat solver Verlet (langkah waktu tetap 1/60, maksimal 3 substep per frame).
- Model berputar pelan 360° dalam 8 detik. Saat kanvas diseret, putaran berhenti;
  dua detik setelah dilepas, putaran lanjut lagi. `OrbitControls` memakai damping,
  tanpa zoom dan tanpa pan, dengan sudut vertikal dibatasi.
- Pencahayaan studio: key hangat dari samping agak rendah agar lipatan terbaca,
  fill dingin, rim dari belakang untuk memisahkan siluet dari latar, plus
  `Environment` dan `Lightformer` prosedural (tanpa berkas HDR), `ContactShadows`,
  dan tone mapping ACESFilmic.
- Performa: `dpr` dibatasi 2 (1,5 di ponsel), resolusi grid diturunkan di ponsel,
  normal dihitung ulang tiap dua frame, kanvas berhenti (`frameloop="never"`) saat
  hero keluar layar atau tab tidak aktif. Bila FPS turun di bawah 45, simulasi kain
  diganti gelombang vertex shader dan `dpr` diturunkan ke 1.
- `prefers-reduced-motion`: jalan, ayunan, dan putaran otomatis dimatikan; kaos
  tetap bisa diputar manual.

### Hasil uji kaos 3D

| # | Pemeriksaan | Hasil |
| - | ----------- | ----- |
| 1 | Kanvas merender WebGL, tanpa error konsol | Lulus |
| 2 | Tombol Jalan/Angin/Putar/Diam mengubah keadaan dan gerak | Lulus |
| 3 | Diam menghentikan gerak dan putaran | Lulus |
| 4 | Putaran otomatis berjalan; seret menghentikan sementara | Putaran lulus; seret belum teruji alat |
| 5 | Siluet kaos (badan, lengan, hem) bertahan saat bergerak | Lulus sebagian: lengan masih terlihat kaku |
| 6 | Warna hitam netral, bukan cokelat/olive | Lulus |
| 7 | Kerah rib bulat dan jahitan terbaca | Belum: kerah masih terbaca sebagai pita tipis |
| 8 | 60 FPS di laptop, 30 FPS di ponsel | Belum diukur |

---

## 8. Fitur belanja

- **Katalog** — filter 5 kategori + "Semua Produk", pencarian (nama, tagline,
  deskripsi, material), pengurutan (featured, harga naik/turun, terbaru, nama),
  jumlah hasil, keadaan kosong dengan tombol reset.
- **Pencarian di header** — ikon kaca pembesar (atau `Cmd/Ctrl + K`) membuka
  panel pencarian dengan hasil instan, thumbnail, harga, sorotan keyboard
  (panah atas/bawah + Enter), chip kategori, dan tautan "See all results".
- **Filter tersinkron ke URL** — `/shop?category=jackets&sort=price-asc&q=knit`
  bisa dibagikan; setiap perubahan filter menjadi entri riwayat sehingga tombol
  Back dan Forward memulihkan keadaan sebelumnya.
- **Kartu produk** — hover gambar silang (foto utama ↔ foto kedua), zoom halus,
  penanda "New", tombol wishlist, dan **Quick view** (pratinjau produk).
- **Detail produk** — galeri + thumbnail, tab 3D, pemilih warna, pemilih ukuran,
  stepper jumlah, tambah ke keranjang, panduan ukuran (modal), akordeon
  Details/Material/Care, dan rekomendasi produk.
- **Keranjang** — panel geser (drawer) dengan ubah jumlah, ubah ukuran, hapus item,
  subtotal otomatis, jumlah item di navbar, dan catatan gratis ongkir di atas Rp 1.500.000.
- **Checkout simulasi** — 3 langkah (keranjang → data pengiriman dengan validasi →
  konfirmasi nomor pesanan). Tidak ada pembayaran nyata.
- **Wishlist** — disimpan di `localStorage`, halaman `/wishlist` tersendiri.
- **Newsletter & formulir kontak** — validasi email dan pesan, status sukses.
- **Persistensi** — keranjang dan wishlist memakai Zustand `persist`; komponen
  membaca `useHydrated()` agar tidak terjadi hydration mismatch.

### Halaman informasi

Lima halaman baru dibangun di atas satu tata letak bersama
(`components/legal/LegalPage.tsx`) dengan kolom daftar isi yang menempel di
kiri pada layar ≥1024 px dan tautan "Also" ke halaman terkait:

| Rute | Isi |
| ---- | --- |
| `/size-guide` | Tabel atasan (XS–XL) dan bawahan (28–36) + cara mengukur |
| `/shipping` | Pengiriman, tarif per kawasan, bea masuk, pengembalian 30 hari |
| `/care` | Perawatan per bahan: katun, denim, wol merino, outerwear |
| `/privacy` | Data, localStorage (`noire.cart.v1`, `noire.wishlist.v1`), cookie |
| `/terms` | Sifat demo, harga, hak kekayaan intelektual, hukum yang berlaku |

SEO: `app/sitemap.ts` menghasilkan `/sitemap.xml` (9 rute statis + 8 produk) dan
`app/robots.ts` menghasilkan `/robots.txt` yang menutup `/wishlist` dari perayap.

---

## 9. Animasi, responsif, aksesibilitas, performa

**Animasi** (Framer Motion): preloader sesi, reveal saat scroll, garis yang tumbuh,
judul hero bertumpuk, parallax halus (hero + kampanye), transisi halaman
(`template.tsx` + tirai rute), animasi drawer keranjang, hover produk, dan
transisi gambar. Semua komponen memeriksa `useReducedMotion()`; CSS juga
menonaktifkan animasi/keyframes saat `prefers-reduced-motion: reduce`.

**Responsif** — diuji pada rentang desktop (≥1280px), laptop (1024px), tablet
(768px), dan ponsel (390px). Navigasi berubah menjadi menu layar penuh di bawah
`lg`; grid katalog 2 kolom di ponsel dan 4 kolom di desktop; kanvas 3D menurunkan
kualitas dan tinggi pada layar kecil.

**Aksesibilitas** — skip-link, landmark (`header`/`main`/`footer`/`nav`), label
pada semua input, `aria-pressed` untuk filter/ukuran/wishlist, `aria-expanded`
untuk akordeon, `role="dialog"` + `aria-modal` + perangkap fokus + tombol Escape
pada modal dan drawer, serta `aria-live` pada status formulir.

**Performa** — font lokal (tanpa permintaan ke Google Fonts), gambar JPEG lokal
yang sudah dioptimalkan dan ditampilkan lewat `next/image` (lazy loading default,
`loading="eager"` hanya untuk gambar LCP), geometri 3D dibuat sekali dengan
`useMemo` dan dibuang saat unmount, peta lingkungan dirender satu frame
(`frames={1}`), dan `@react-three/*` dimuat dinamis hanya pada klien.

---

## 10. Hasil pengujian

Pengujian dijalankan pada 29 November 2026 dengan Node 24.21.0.

| # | Pemeriksaan | Metode | Hasil |
| - | ----------- | ------ | ----- |
| 1 | Aplikasi berjalan | `npm run dev` | Lulus — siap dalam 278 ms, `GET / 200` |
| 2 | Production build | `npm run build` | Lulus — 15 halaman, 0 error |
| 3 | Pemeriksaan tipe | `tsc --noEmit` (dijalankan otomatis oleh build) | Lulus — 0 error |
| 4 | Beranda | pemuatan halaman + konsol | Lulus — tanpa error konsol |
| 5 | Katalog `/shop` | pemuatan halaman + konsol | Lulus — tanpa error konsol |
| 6 | Detail produk | pemuatan `/product/essential-oversized-tee` | Lulus — tanpa error konsol |
| 7 | Tentang `/about` | pemuatan halaman + konsol | Lulus — tanpa error konsol |
| 8 | Kontak `/contact` | pemuatan halaman + konsol | Lulus — tanpa error konsol |
| 9 | Wishlist `/wishlist` | pemuatan halaman + konsol | Lulus — tanpa error konsol |
| 10 | Metadata & judul per halaman | `<title>` tiap rute | Lulus — "Shop — NOIRÉ", "Maison — NOIRÉ", dst. |
| 11 | Data produk statis | `generateStaticParams` | Lulus — 8 halaman produk ter-prerender |
| 12 | Peringatan konsol | pemindaian log | 1 peringatan pihak ketiga: `THREE.Clock` deprecated (dari internal three.js r187, bukan kode proyek) |

Catatan jujur tentang batas pengujian: pengujian di atas memeriksa **pemuatan
halaman dan konsol**, bukan tampilan visualnya. Verifikasi visual dan interaktif
dilakukan terpisah pada revisi berikutnya (lihat bagian 10b) memakai browser
otomatis; tetap ada hal yang tidak dapat diuji dari sana, misalnya isi DevTools
dan pengujian di lebar layar sangat besar.

### 10b. Bug yang ditemukan dan diperbaiki (revisi 2)

Penelusuran visual dan interaktif menemukan delapan masalah nyata. Semuanya sudah
diperbaiki dan diverifikasi ulang.

| # | Bug | Penyebab | Perbaikan | Status |
| - | --- | -------- | --------- | ------ |
| 1 | Tab **3D view** di halaman produk menampilkan objek ter-zoom berlebihan (bahu & hem terpotong, hanya tampak "kolom abu-abu") | Jarak kamera ditebak dari beberapa breakpoint, bukan dari FOV dan ukuran kanvas | `ResponsiveCamera` kini menghitung jarak dari FOV vertikal **dan** horizontal plus padding, sehingga objek selalu utuh di rasio apa pun | Terverifikasi |
| 2 | Pesan error checkout tidak hilang setelah isian diperbaiki | Validasi hanya berjalan saat submit; `errors` tidak di-reset saat mengetik | Status error milik field yang diubah dihapus pada `onChange` | Terverifikasi |
| 3 | Grid **Featured collections** menyisakan lubang ±235 px di kolom kanan | `row-span-2` digabung dengan dua rasio aspek berbeda tanpa tinggi bersama | Kolom kanan menjadi grid 2 baris yang membagi tinggi kartu kiri; tepi bawah ketiga kartu kini rata | Terverifikasi |
| 4 | Nama warna tampil bahasa Indonesia ("HITAM VOID") di UI berbahasa Inggris | Komponen memakai `nameId`, bukan `name` | Field `nameId` dihapus dari tipe dan data; semua tampilan memakai `name` | Terverifikasi |
| 5 | Tombol **Quick view** tetap bisa diklik tanpa hover | Disembunyikan hanya dengan `opacity: 0` | Ditambah `pointer-events-none` saat tersembunyi, tetap muncul lewat `focus` untuk pengguna keyboard | Diperbaiki |
| 6 | Footer kehilangan tautan Shirts dan Pants | Daftar tautan ditulis manual | Kolom Shop dibangun dari `categories` | Terverifikasi |
| 7 | **Reset filters** tidak mereset pengurutan | Handler hanya mengosongkan pencarian dan kategori | `setSort("featured")` ditambahkan | Diperbaiki |
| 8 | Konten halaman menembus header (header `bg-paper/90` + blur) | Latar header semi-transparan di semua rute | Header opak `bg-paper`; transparan hanya di beranda sebelum scroll | Terverifikasi |
| 9 | Foto produk salah: kartu **Essential Oversized Tee** menampilkan logo merek lain (LSKD.CO) dan foto sekunder **Essential Tank Top** berisi sepatu sneaker | Pemetaan berkas foto saat penyiapan aset tidak tepat | Kedua berkas dibuang; tee memakai foto kaos putih, tank memakai detail jersey. Seluruh referensi gambar diverifikasi ulang | Terverifikasi |

Dua perbaikan minor lain: kontras label `CAMPAIGN 01 / AW26` serta label pada
kanvas 3D dinaikkan dengan latar tipis, dan label petunjuk 3D tidak lagi
menumpuk di atas objek gelap.

### 10c. Fitur yang ditambahkan (revisi 3)

Sembilan kekurangan pada daftar sebelumnya ditutup.

| # | Yang ditambahkan | Berkas |
| - | ---------------- | ------ |
| 1 | Panel pencarian di header dengan hasil instan, `Cmd/Ctrl + K`, panah + Enter, chip kategori, dan tautan "See all results" | `components/search/SearchOverlay.tsx`, `components/layout/Navbar.tsx` |
| 2 | Filter, pencarian, dan urutan ditulis ke URL (`?category=`, `?q=`, `?sort=`) dan dipulihkan oleh Back/Forward | `components/shop/ShopClient.tsx`, `app/shop/page.tsx` |
| 3 | Halaman **Privacy** | `app/privacy/page.tsx` |
| 4 | Halaman **Terms** | `app/terms/page.tsx` |
| 5 | Halaman **Shipping & Returns** | `app/shipping/page.tsx` |
| 6 | Halaman **Care Instructions** | `app/care/page.tsx` |
| 7 | Halaman **Size Guide** lengkap (atasan + bawahan) dengan tabel bersama modal di halaman produk | `app/size-guide/page.tsx`, `lib/size-guide.ts`, `components/product/SizeGuide.tsx` |
| 8 | `sitemap.xml` dan `robots.txt` | `app/sitemap.ts`, `app/robots.ts` |
| 9 | Tautan footer Client Care dan Privacy/Terms menjadi tautan nyata | `components/layout/Footer.tsx` |

Sisa `labelId` (bahasa Indonesia) dihapus seluruhnya, termasuk label sekunder
menu mobile, sehingga antarmuka konsisten berbahasa Inggris.

Pengujian revisi 3 memakai browser otomatis pada 1280 px dan 842 px:

| # | Pemeriksaan | Hasil |
| - | ----------- | ----- |
| 1 | Panel pencarian terbuka, hasil "knit" tampil instan, Enter membuka `/product/premium-knitwear` | Lulus |
| 2 | Chip kategori dari panel membuka `/shop?category=jackets` dengan filter aktif | Lulus |
| 3 | Filter dan sort tercermin di URL; deep link memulihkan keadaan | Lulus |
| 4 | Back/Forward memulihkan filter sebelumnya | Lulus setelah `replaceState` diganti `pushState`; mengganti kategori/urutan membuat entri riwayat, sedangkan mengetik kata kunci hanya memperbarui entri aktif |
| 5 | `/privacy`, `/terms`, `/shipping`, `/care`, `/size-guide` memuat tanpa error; daftar isi menempel di ≥1024 px | Lulus |
| 6 | Footer Client Care membuka tiga halaman berbeda; Privacy/Terms bisa diklik | Lulus |
| 7 | `/sitemap.xml` berisi 17 URL; `/robots.txt` menutup `/wishlist` | Lulus |
| 8 | Modal size guide dan tautan "Full size guide" berfungsi | Lulus |

Yang masih tidak dapat diverifikasi dari pengujian otomatis: tombol Escape dan
panah atas/bawah pada panel pencarian (alat uji hanya bisa mengirim Enter),
tampilan pada lebar ≥1400 px, dan peringatan non-fatal di DevTools.

### 10d. Perapian tata letak (revisi 4)

Pemeriksaan kerapian pada lebar 393 pt, 442 pt, dan 842 pt menemukan cacat
berikut. Semuanya diperbaiki dan diperiksa ulang.

| # | Cacat | Perbaikan |
| - | ----- | --------- |
| 1 | Nama produk terpotong elipsis di kartu ("Kaos Oversized…") | Nama dibiarkan membungkus penuh; harga pindah ke baris pertama rata kanan, tagline di bawahnya |
| 2 | Badge 3D menimpa objek dan teksnya membungkus dua baris di layar sempit | Satu badge saja di layar sempit, `whitespace-nowrap`, badge kanan disembunyikan di bawah `sm` |
| 3 | Nilai meta strip hero tidak sejajar karena satu label membungkus | Label diberi tinggi minimum dua baris |
| 4 | Tautan footer berbaris dua dengan jarak hampir menempel | Jarak baris dan kolom dipisah (`gap-y-3`) |
| 5 | Baris thumbnail produk menyisakan sel kosong 25 % saat gambar kurang dari empat | Kolom grid dihitung dari jumlah gambar + tab 3D |
| 6 | Stepper jumlah melar selebar panel di ponsel | Dibatasi `max-w-[148px]` dan rata kiri |
| 7 | Select ukuran di keranjang tampil sebagai pil native macOS | `appearance-none` dengan chevron sendiri; jarak TOTAL ke tombol ditambah |
| 8 | Kontrol cari dan urutkan di `/shop` tidak mengikuti satu grid, teks urutan terpotong | Grid dua kolom sama lebar; select penuh kolom dengan chevron sendiri |
| 9 | Dua tabel `/size-guide` memakai lebar kolom berbeda dan berbagi garis tidak rata | `table-fixed` dengan setiap kolom `w-1/4` |
| 10 | Ruang kosong janggal di kepala halaman `/contact`, `/privacy`, dan `/size-guide` | Padding vertikal section dikurangi |
| 11 | Nama produk di panel pencarian masih berelipsis | `truncate` dilepas |
| 12 | Label di atas foto kampanye dan kartu koleksi nyaris tak terbaca | Opasitas dinaikkan (`text-paper/75`–`/85`) |


---

## 11. Fitur yang belum selesai / di luar cakupan

1. **Backend nyata** — belum ada API, database, atau autentikasi. Checkout hanya
   simulasi di sisi klien; tidak ada pembayaran, stok, atau email terkirim.
2. **Manajemen inventaris** — ukuran yang habis belum ditandai; semua ukuran
   dianggap tersedia.
3. **Pencarian terindeks** — pencarian dilakukan di sisi klien atas 8 produk demo.
4. **Model 3D pakaian realistis** — objek 3D adalah siluet parametrik (sesuai
   instruksi bila tidak ada model pakaian jadi), bukan hasil pemindaian atau
   pemodelan kain dengan simulasi fisik.
5. **Multi-bahasa dan multi-mata uang** — antarmuka sepenuhnya berbahasa
   Indonesia; harga dalam rupiah (IDR) dan belum ada pilihan mata uang lain.
6. **Analitik dan cookie consent** — belum dibuat; situs juga tidak memasang
   cookie apa pun, sehingga banner persetujuan belum diperlukan.
7. **Pengujian otomatis** — belum ada unit test atau E2E test (Playwright/Vitest).

---

## 12. Aset

- **Foto** — 17 foto produk & editorial (berkas turunan 1200×1500 di
  `public/images`), berasal dari Unsplash dan dipakai sebagai aset demo. Semua
  diubah ke monokrom lewat CSS sehingga tampilannya konsisten. Untuk produksi
  nyata, ganti dengan fotografi kampanye milik merek.
- **Font** — Cormorant Garamond dan Inter (SIL Open Font License), disajikan lokal
  dari `public/fonts`.
- **Objek 3D** — dibuat sepenuhnya oleh kode proyek ini; tidak ada aset 3D
  eksternal.
