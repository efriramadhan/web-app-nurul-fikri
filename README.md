# Web App Bimbel Nurul Fikri

Konsep web app sederhana untuk Bimbel Nurul Fikri, dibuat sebagai
tes teknis frontend magang. Isinya tiga halaman: beranda, daftar
program belajar, dan halaman detail program yang dilengkapi formulir
pendaftaran.

Tampilan dan warnanya mengikuti identitas Bimbel Nurul Fikri — diambil
dari logo dan situs resminya.

- **Demo:** https://web-app-nurul-fikri-git-main-atria15.vercel.app/
- **Rancangan (Figma):** https://www.figma.com/design/5xlqGGQKtvfBMWO9bcl2UB/Web-App-Nurul-Fikri?node-id=0-1&t=Eo59vIuFTBG1Td95-1

---

## Halaman

**Beranda**
Perkenalan singkat, empat jenjang program, keunggulan belajar di NF,
dan testimoni alumni.

**Program Belajar**
Enam program ditampilkan dalam bentuk kartu. Ada kolom pencarian dan
tombol filter jenjang (SD, SMP, SMA, Gap Year), sehingga pengunjung
bisa langsung menyaring program yang dicari.

**Detail Program**
Penjelasan satu program: cara belajarnya, gambaran jadwal, dan
formulir pendaftaran. Formulirnya memeriksa isian sebelum dikirim —
misalnya format email dan nomor WhatsApp.

Alamat yang tidak dikenali akan diarahkan ke halaman "tidak ditemukan".

---

## Dibuat dengan

- **React** — library untuk membangun tampilan
- **Vite** — alat bantu untuk menjalankan dan membangun proyek
- **React Router** — supaya pindah halaman terasa instan, tanpa
  memuat ulang seluruh halaman
- **CSS biasa** — tanpa framework tambahan. Warna, ukuran huruf, dan
  jarak disimpan sebagai variabel supaya konsisten
- **Rubik** dari Google Fonts — font yang dipakai situs resmi NF

---

## Cara menjalankan

Butuh Node.js versi 18 atau lebih baru.

```bash
git clone https://github.com/[username]/web-app-nurul-fikri.git
cd web-app-nurul-fikri
npm install
npm run dev
```

Lalu buka `http://localhost:5173` di browser.

Untuk membuat versi siap unggah:

```bash
npm run build
```

Hasilnya tersimpan di folder `dist`.

---

## Struktur folder

```
src/
├── components/   bagian yang dipakai di banyak halaman (navbar, footer, kartu)
├── sections/     bagian isi halaman (hero, daftar program, formulir)
├── pages/        satu file untuk satu halaman
├── data/         data program (statis)
└── styles/       warna, ukuran huruf, dan jarak
```

---

## Desain

Warna utama `#133699` diambil dari logo Nurul Fikri. Font mengikuti
situs resminya. Ukuran huruf dibatasi delapan pilihan dan semua jarak
memakai kelipatan delapan, supaya tampilannya rapi dan konsisten.

Nama warna di Figma dan di kode dibuat sama persis, jadi rancangan dan
kode memakai sistem yang sama.

Alasan lengkap tiap pilihan desain ada di catatan riset pada file Figma.

---

## Data

Semua data program disimpan langsung di dalam kode
(`src/data/programs.js`). Tidak ada database maupun server — sesuai
ketentuan soal.

Formulir pendaftaran memeriksa isian dan menampilkan konfirmasi, tetapi
datanya tidak dikirim ke mana pun.

---

## Asumsi

- Formulir pendaftaran ditambahkan karena diminta soal. Situs NF yang
  asli tidak punya formulir online, hanya tombol "Daftar Sekarang".
- Harga tidak dicantumkan, karena situs NF juga tidak mencantumkannya.
- Nama program, jadwal, dan daftar lokasi bersifat contoh, bukan
  penawaran resmi NF.
- Foto dan testimoni diambil dari situs resmi NF dan dicantumkan
  sumbernya di halaman.
- Menu "Tentang NF" ada pada rancangan, tetapi halamannya tidak
  termasuk dalam tiga halaman yang dirancang.

---

## Referensi

- Situs resmi Bimbel Nurul Fikri — bimbelnurulfikri.id (diakses 4–5 Desember 2026)
- Dokumentasi React — react.dev
- Dokumentasi React Router — reactrouter.com
- Dokumentasi Vite — vite.dev
- Font Rubik — fonts.google.com/specimen/Rubik
