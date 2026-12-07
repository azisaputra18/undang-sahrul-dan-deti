<div align="center">

# 💍 The Wedding of **Sahrul & Deti**

**Undangan Pernikahan Digital** — Kamis, 24 Desember 2026 • Tasikmalaya, Jawa Barat

Desain mewah bertema *dusty rose* & emas dengan sentuhan estetik Islami dan ornamen Jawa.

<img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
<img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
<img src="https://img.shields.io/badge/Vercel-Siap%20Deploy-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel">
<img src="https://img.shields.io/badge/Mobile--First-Responsif-9c5f66?style=flat-square" alt="Responsive">

**[🌐 Undangan Online](https://undang-sahrul-dan-deti.vercel.app/)** • **[🚀 Cara Online-kan](#-cara-menampilkan-website-online)** • **[✏️ Cara Mengubah Data](#%EF%B8%8F-cara-mengubah-data-undangan)**

</div>

---

## 📑 Daftar Isi

1. [Tentang Proyek Ini](#-tentang-proyek-ini)
2. [Fitur Utama](#-fitur-utama)
3. [Struktur Proyek](#-struktur-proyek)
4. [Cara Menampilkan Website Online](#-cara-menampilkan-website-online)
5. [Cara Mengubah Data Undangan](#%EF%B8%8F-cara-mengubah-data-undangan)
6. [Cara Mengirim Undangan ke Tamu](#-cara-mengirim-undangan-ke-tamu)
7. [Tentang Musik Latar](#-tentang-musik-latar)
8. [Menyimpan Ucapan Tamu ke Google Sheets (Opsional)](#-menyimpan-ucapan-tamu-ke-google-sheets-opsional)
9. [Pertanyaan yang Sering Diajukan](#-pertanyaan-yang-sering-diajukan)
10. [Kredit](#-kredit)

---

## 📖 Tentang Proyek Ini

Website undangan pernikahan digital yang dirancang **khusus untuk dibuka lewat HP** (tetap rapi di
layar komputer). Tamu cukup menerima sebuah **tautan (link)** — saat dibuka, mereka melihat sampul
undangan dengan **nama mereka sendiri**, menekan tombol *Buka Undangan*, dan musik langsung berbunyi.

Dibangun **tanpa framework** (HTML + CSS + JavaScript murni) sehingga ringan, cepat, dan bisa
di-online-kan **gratis** lewat Vercel — tanpa perlu mengerti coding sama sekali.

| Detail | Informasi |
|---|---|
| Mempelai Wanita | Deti Srifatimah |
| Mempelai Pria | Sahrul Gunawan |
| Hari Pernikahan | **Kamis, 24 Desember 2026** |
| Akad Nikah | Pukul 08.00 – 10.00 WIB |
| Resepsi | Pukul 11.00 – 14.00 WIB |
| Lokasi | Rumah Mempelai Wanita — Kp. Cijambu, Desa Cikawung, Kec. Pancatengah, Kab. Tasikmalaya, Jawa Barat 46194 |
| Titik Peta | 7°40'24.7"S · 108°17'50.6"E |
| Tema Desain | Dusty rose 🌸 + emas ✨ + ornamen Islami, gunungan & kawung Jawa |

## ✨ Fitur Utama

| Fitur | Penjelasan Singkat |
|---|---|
| 💌 **Nama tamu otomatis** | Link yang dikirim ke tiap tamu menampilkan nama tamu itu, contoh: `undangan.com/?to=Budi` → sampul tertulis "Kepada Yth. … Budi" |
| 🎵 **Musik otomatis** | Musik latar dari file `music/Musik.mp3`, diputar saat undangan dibuka, lengkap dengan tombol putar/jeda melayang |
| ⏳ **Hitung mundur** | Penghitung hari/jam/menit/detik menuju akad, berjalan langsung |
| 🌸 **Animasi halus** | Setiap bagian muncul perlahan saat digulir + kelopak bunga berjatuhan |
| 🗺️ **Lokasi & peta** | Alamat, peta Google Maps tersemat, tombol *Buka Google Maps*, dan tombol simpan ke Google Calendar |
| 📝 **RSVP & ucapan** | Tamu mengisi kehadiran dan doa; ucapan tersimpan di perangkat tamu (bisa juga dikirim ke Google Sheets) |
| 💳 **Amplop digital** | 2 kartu QRIS (masing-masing bisa diperbesar & diunduh), 2 rekening bank, 2 e-wallet, dan alamat kirim kado — semua dengan tombol **salin** |
| 📱 **Menu navigasi** | Dock melayang di bawah layar untuk lompat antar-bagian |

## 📁 Struktur Proyek

```
undang-sahrul-dan-deti/
├── index.html      ← Seluruh isi halaman (teks, foto, section)
├── style.css       ← Desain tampilan (warna, font, animasi)
├── script.js       ← Logika interaktif + DATA yang sering diedit (CONFIG)
├── vercel.json     ← Pengaturan link nama tamu (site.com/NamaTamu)
├── favicon.svg     ← Ikon kecil di tab browser
├── img/            ← Foto sampul, kedua mempelai, dan poster QRIS
├── music/          ← Musik latar (Musik.mp3)
└── README.md       ← File panduan yang sedang Anda baca
```

## 🚀 Cara Menampilkan Website Online

> 💡 *Istilah **"deploy"** = meng-online-kan website supaya bisa dibuka orang lain lewat link.
> Semua cara di bawah **gratis**.*

### Cara 1 — Tanpa GitHub (paling cepat, ±2 menit)

1. Buka **[vercel.com/new](https://vercel.com/new)** lalu login (bisa dengan akun GitHub/Email).
2. Seret (**drag & drop**) seluruh folder proyek ini ke area bertuliskan *deploy*.
3. Tunggu ±30 detik sampai muncul tulisan **Congratulations**.
4. Selesai! Link website Anda contohnya: `https://undang-sahrul-dan-deti.vercel.app`

### Cara 2 — Lewat GitHub + Vercel (bisa update otomatis)

Cocok jika website sudah ada di GitHub (seperti repo ini):

1. Buka **[vercel.com/new](https://vercel.com/new)**.
2. Klik **Import Git Repository** → pilih repo `undang-sahrul-dan-deti`.
3. Biarkan semua pengaturan apa adanya → klik **Deploy**.
4. Selesai. **Bonus:** setiap kali file di GitHub diubah, website otomatis ikut ter-update.

> 🌐 **Ingin domain sendiri?** Misal `undangan.sahruldeti.com` — atur di
> *Project → Settings → Domains* di dashboard Vercel (domain berbayar, sekitar ±150 ribu/tahun).

## ✏️ Cara Mengubah Data Undangan

Buka file terkait dengan editor teks apa pun (Notepad pun bisa, tapi disarankan
[VS Code](https://code.visualstudio.com)), cari teks yang mau diubah, simpan, lalu unggah ulang.

| Yang Ingin Diubah | File | Petunjuk |
|---|---|---|
| 🖼️ **Poster QRIS** | `img/Qris Sahrul.png` & `img/Qris Deti.png` | Ganti filenya (nama & lokasi sama), lalu sesuaikan `CONFIG.qris` (array) di `script.js` |
| 🔢 **Rekening bank & e-wallet** | `script.js` | Bagian `CONFIG.bankAccounts` dan `CONFIG.ewallets` |
| 🏠 **Alamat kirim kado** | `script.js` | Bagian `CONFIG.giftAddress` |
| 🕐 **Jam akad & resepsi** | `index.html` | Cari `Pukul 08.00` dan `Pukul 11.00` |
| 📅 **Tanggal countdown** | `script.js` | `CONFIG.weddingDateISO` (format ISO + offset `+07:00`) |
| 📝 **Nama & biodata mempelai** | `index.html` | Cari nama `Sahrul` / `Deti` |
| 🖼️ **Foto sampul & mempelai** | folder `img/` | Ganti `foto utama.png`, `Pengantin Pria.png`, `Pengantin wanita.png` (nama & lokasi sama), atau ubah `src` di `index.html` |
| 🎵 **Lagu** | `music/Musik.mp3` | Ganti file MP3-nya (nama & lokasi sama), atau ubah `CONFIG.musicSrc` |
| 🗺️ **Peta & tombol Maps** | `index.html` | Cari bagian `map-card` — ganti `iframe` (embed) dan link `google.com/maps?q=...` |
| 🎨 **Warna tema** | `style.css` | Bagian `:root` paling atas (`--rose-500`, `--gold-500`, dst.) |

> ⚠️ **Penting sebelum disebar:** pastikan nomor rekening, nomor e-wallet, dan alamat kado sudah
> benar-benar milik mempelai. Nomor yang salah tidak bisa ditarik kembali setelah tamu mentransfer.

## 💌 Cara Mengirim Undangan ke Tamu

Tinggal tambahkan nama tamu di belakang link. Dua format sama hasilnya:

| Format | Contoh |
|---|---|
| **Dengan `?to=`** *(disarankan, paling aman)* | `https://undang-sahrul-dan-deti.vercel.app/?to=Budi%20Santoso` |
| **Dengan garis miring** | `https://undang-sahrul-dan-deti.vercel.app/Budi-Santoso` |

Keterangan ringkas:

- Spasi ditulis `%20` (format 1) atau gunakan tanda hubung `-` (format 2) — keduanya otomatis
  tampil sebagai spasi di undangan.
- Gunakan **satu link per tamu** agar nama di sampul benar.
- Contoh untuk WhatsApp:
  `Kepada Yth. Bapak Budi, mohon kesediaan hadir pada pernikahan kami 🌸 https://undang-sahrul-dan-deti.vercel.app/?to=Bapak%20Budi`
- Jika link dibuka **tanpa** nama, sampul menampilkan tulisan "Tamu Undangan".

## 🎵 Tentang Musik Latar

Musik diputar dari **file MP3 lokal** (`music/Musik.mp3`) memakai elemen `<audio>` — tidak perlu
internet tambahan dan tidak bergantung pada YouTube. File musik sengaja **baru diunduh saat tamu
menekan tombol "Buka Undangan"**, sehingga halaman tetap ringan saat pertama dibuka.

Catatan kecil: sebagian HP (terutama iPhone) membatasi bunyi otomatis — karena itu musik sengaja
dimulai tepat saat tamu **menekan tombol "Buka Undangan"** (tindakan menekan tombol dianggap
izin oleh browser). Tombol **putar/jeda** melayang tetap tersedia di kanan atas.

## 📊 Menyimpan Ucapan Tamu ke Google Sheets (Opsional)

Saat ini setiap ucapan tamu tersimpan di HP tamu itu sendiri. Jika ingin **semua ucapan terkumpul
dalam satu spreadsheet**:

1. Buat Google Sheet baru → menu **Extensions → Apps Script**.
2. Tempel kode berikut, ganti `GANTI_ID_SHEET` dengan ID Sheet Anda (deretan huruf di URL sheet
   antara `/d/` dan `/edit`):

   ```js
   function doPost(e) {
     const sh = SpreadsheetApp.openById('GANTI_ID_SHEET').getSheets()[0];
     const d = JSON.parse(e.postData.contents);
     sh.appendRow([new Date(), d.name, d.attend, d.guests, d.message]);
     return ContentService.createTextOutput(JSON.stringify({ ok: true }))
       .setMimeType(ContentService.MimeType.JSON);
   }
   ```

3. Klik **Deploy → New deployment → Web app** → *Who has access* pilih **Anyone** → salin URL `/exec`.
4. Buka `script.js`, tempel URL tersebut di `CONFIG.rsvpWebAppUrl` (awali `https://`), lalu deploy ulang.

Selesai — setiap ucapan tamu otomatis masuk ke sheet berisi waktu, nama, kehadiran, jumlah tamu, dan isinya.

## ❓ Pertanyaan yang Sering Diajukan

<details>
<summary><b> Musik tidak bunyi, kenapa?</b></summary>

Pastikan volume HP menyala dan tidak dalam mode senyap. Di iPhone, musik mulai setelah tombol
"Buka Undangan" ditekan. Jika tetap tidak bunyi, tekan tombol musik (ikon nada) di kanan atas.
</details>

<details>
<summary><b> Nama tamu tidak muncul di sampul?</b></summary>

Periksa penulisan link — harus ada <code>?to=Nama</code> di belakang alamat, contoh:
<code>?to=Budi%20Santoso</code>. Tanpa itu, sampul menampilkan "Tamu Undangan".
</details>

<details>
<summary><b> Apakah website ini gratis selamanya?</b></summary>

Ya. Vercel menyediakan hosting gratis untuk website statis seperti ini tanpa batas waktu.
Yang berbayar hanya jika Anda membeli domain kustom.
</details>

<details>
<summary><b> Bagaimana mengubah nama tamu menjadi "Keluarga Bapak X"?</b></summary>

Tinggal tulis lengkap di link: <code>?to=Keluarga%20Bapak%20X</code> — semua karakter huruf dan
angka aman digunakan.
</details>

## 🙏 Kredit

- **Font** — [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond),
  [Great Vibes](https://fonts.google.com/specimen/Great+Vibes),
  [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans),
  [Amiri](https://fonts.google.com/specimen/Amiri) via Google Fonts.
- **Musik** — *Janji Kita* — Mahalini x Nuca (file MP3 lokal di folder `music/`).
- **Foto** — dokumentasi mempelai; silakan ganti dengan foto pilihan Anda sendiri.
- **Ikon & ornamen** — SVG buatan sendiri: gunungan, motif tenun, dan batik kawung.

---

<div align="center">

**Sahrul ❤️ Deti** — 24 . 12 . 2026

*Undangan ini dibuat dengan penuh cinta dan doa.* 🤍

</div>
