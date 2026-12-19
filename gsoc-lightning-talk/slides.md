---
marp: true
theme: default
paginate: true
size: 16:9
header: "💰 Google Summer of Code 💰"
footer: "Ismail Sunni · Bancakan 2026 · 19 Desember 2026"
style: |
  section {
    font-size: 28px; color: #fff;
    background: radial-gradient(circle at 25% 15%, #6a1b9a 0%, #2a0845 55%, #12001f 100%);
  }
  header, footer { color: #ce93d8; }
  section::after { color: #ffd600; font-weight: 700; }
  h1 {
    color: #ffd600; text-transform: uppercase; font-weight: 900; font-size: 56px; letter-spacing: 1px;
    text-shadow: 3px 3px 0 #d50000, 6px 6px 0 rgba(0,0,0,.45);
  }
  h2 { color: #fff; border: none; }
  h3 { color: #ffab00; }
  strong { color: #ffd600; }
  em { font-style: normal; font-weight: 800; background: #d50000; color: #fff; padding: 0 10px; border-radius: 6px; }
  a { color: #80d8ff; }
  code { background: rgba(255,255,255,.15); color: #ffd600; }
  blockquote { border-left: 6px solid #ffd600; background: rgba(255,214,0,.1); color: #fff; padding: 12px 20px; border-radius: 0 12px 12px 0; }
  table { font-size: 24px; color: #fff; }
  table tr { background: rgba(255,255,255,.06) !important; }
  table tr:nth-child(2n) { background: rgba(255,255,255,.13) !important; }
  th { background: #ffd600 !important; color: #2a0845; }
  th, td { border-color: #8e24aa !important; }
  .burst {
    position: absolute; right: 60px; top: 80px; width: 210px; height: 210px; z-index: 5;
    background: #d50000; color: #fff; font-weight: 900; font-size: 26px; line-height: 1.15; text-align: center;
    display: flex; align-items: center; justify-content: center; padding: 30px;
    clip-path: polygon(100.0% 50.0%, 89.2% 57.8%, 96.2% 69.1%, 83.3% 72.2%, 85.4% 85.4%, 72.2% 83.3%, 69.1% 96.2%, 57.8% 89.2%, 50.0% 100.0%, 42.2% 89.2%, 30.9% 96.2%, 27.8% 83.3%, 14.6% 85.4%, 16.7% 72.2%, 3.8% 69.1%, 10.8% 57.8%, 0.0% 50.0%, 10.8% 42.2%, 3.8% 30.9%, 16.7% 27.8%, 14.6% 14.6%, 27.8% 16.7%, 30.9% 3.8%, 42.2% 10.8%, 50.0% 0.0%, 57.8% 10.8%, 69.1% 3.8%, 72.2% 16.7%, 85.4% 14.6%, 83.3% 27.8%, 96.2% 30.9%, 89.2% 42.2%);
    animation: pulse 1.2s ease-in-out infinite;
  }
  .burst.corner { top: 12px; right: 24px; width: 160px; height: 160px; font-size: 20px; padding: 20px; }
  .burst.onphoto { left: 30px; right: auto; top: 30px; }
  .burst.yellow { background: #ffd600; color: #2a0845; }
  @keyframes pulse { 0%,100% { transform: rotate(12deg) scale(1); } 50% { transform: rotate(12deg) scale(1.08); } }
  .stats { display: flex; justify-content: space-around; text-align: center; margin-top: 30px; }
  .stats div { font-size: 24px; color: #ce93d8; }
  .stats b { display: block; font-size: 76px; color: #ffd600; text-shadow: 3px 3px 0 #d50000; }
  .logos { display: flex; flex-wrap: wrap; gap: 14px 18px; align-items: center; justify-content: center; margin: 8px 0; }
  .logos img { height: 58px; max-width: 150px; object-fit: contain; background: #fff; padding: 6px 10px; border-radius: 10px; }
  .less { justify-content: flex-start; font-size: 24px; }
  .qrs { display: flex; justify-content: space-around; text-align: center; font-size: 22px; margin-top: 10px; }
  .qrs img { width: 210px; display: block; margin: 0 auto 8px; border: 6px solid #ffd600; border-radius: 12px; }
  .small { font-size: 18px; color: #ce93d8; }
  .center { text-align: center; }
  section.title h1 { font-size: 84px; }
---

<!-- _class: title -->

![bg right:32% 70%](images/gsoc.png)

# Anda ingin sukses?

## 💵 Penghasilan **dolar** · 🏠 Kerja dari **rumah** · 🆓 **Tanpa modal**

### Lightning Talk · Bancakan 2026 · 19 Desember 2026

**Ismail Sunni**

<!-- ~10 detik. Bawakan seperti presenter MLM: semangat, suara keras, tepuk tangan! -->

---

# Apakah Anda…

- 😩 Bosan bikin tugas yang **cuma dibaca dosen**?
- 📄 Sudah **apply kerja ke sana-sini**, tapi belum dapat juga?
- 📦 Baru saja **kena layoff**?
- 💸 Ingin **penghasilan dolar** tanpa keluar rumah?
- 🧑‍💻 Ingin kode Anda **dipakai ribuan orang**?
- 🌍 Ingin punya **relasi internasional**?

## 👉 Kami punya *SOLUSINYA!*

<!-- ~15 detik. Tanya ke audiens: "Siapa yang jawab YA?" -->

---

<div class="burst">100% LEGAL!<br>Bukan skema piramida</div>

# Perkenalkan…
## 🎉 **Google Summer of Code** 🎉

- Program **resmi dari Google** — sudah berjalan sejak **2005**!
- Anda mengerjakan **proyek open source** nyata
- Dibimbing langsung oleh **mentor** berpengalaman
- Dan… **DIBAYAR** oleh Google! 💰

<!-- ~15 detik. What. -->

---

# Bukti nyata! 📈

### Tahun 2026 saja…

<div class="stats">
<div><b>15.245</b>pendaftar</div>
<div><b>131</b>negara</div>
<div><b>184</b>organisasi</div>
<div><b>1.141</b>terpilih!</div>
</div>

<br>

> Hanya **~7%** pendaftar yang terpilih. Apakah Anda salah satunya? 🤔

<span class="small">Sumber: [Google Open Source Blog, April 2026](https://opensource.googleblog.com/2026/04/the-journey-begins-meet-the-2026-gsoc-contributors.html)</span>

<!-- ~15 detik. 1.141 / 15.245 ≈ 7,5%. -->

---

<div class="burst corner">s.d.<br>20×<br>UMP DIY!</div>

# Potensi penghasilan 💰

| Paket | Durasi | Stipend | ≈ IDR | × UMP DIY 2027 |
|---|---|---|---|---|
| 🥉 Small | ~90 jam · 8 minggu | **$750** | Rp13,8 juta | **~5×** |
| 🥈 Medium | ~175 jam · 12 minggu | **$1.500** | Rp27,7 juta | **~10×** |
| 🥇 Large | ~350 jam · 12 minggu | **$3.000** | *Rp55,3 juta* | **~20×** |

- Dibayar 2 tahap: **45%** evaluasi tengah, **55%** evaluasi akhir · durasi bisa diperpanjang s.d. 22 minggu

<span class="small">Kurs Rp18.448/USD (BI, 18 Des 2026) · UMP DIY 2027 Rp2.725.000/bulan · Sumber: [GSoC Contributor Stipends](https://developers.google.com/open-source/gsoc/help/student-stipends) · [FAQ](https://developers.google.com/open-source/gsoc/faq) · [UMP DIY 2027 (detik.com)](https://www.detik.com/jogja/bisnis/d-8763157/tok-ump-diy-2027-naik-jadi-rp-2-7-juta)</span>

<!-- ~20 detik. "Bayangkan, Bapak-Ibu sekalian…" -->

---

# Mitra resmi kami 🤝

<div class="logos">
  <img src="images/python.png" alt="Python Software Foundation">
  <img src="images/django.png" alt="Django">
  <img src="images/git.png" alt="Git">
  <img src="images/blender.png" alt="Blender">
  <img src="images/videolan.png" alt="VideoLAN (VLC)">
  <img src="images/wikimedia.png" alt="Wikimedia">
  <img src="images/kde.png" alt="KDE">
  <img src="images/postgresql.png" alt="PostgreSQL">
  <img src="images/rust.png" alt="Rust">
  <img src="images/apache.png" alt="Apache Software Foundation">
  <img src="images/debian.png" alt="Debian">
  <img src="images/cncf.png" alt="CNCF">
  <img src="images/gcc.png" alt="GCC">
  <img src="images/osm.png" alt="OpenStreetMap">
  <img src="images/osgeo.png" alt="OSGeo">
  <img src="images/qgis.png" alt="QGIS">
</div>

<div class="logos less">
  💎 Hidden gems:
  <img src="images/fossasia.png" alt="FOSSASIA"> FOSSASIA
  <img src="images/ccextractor.png" alt="CCExtractor"> CCExtractor
</div>

…dan **180+ organisasi** lainnya di GSoC 2026: [summerofcode.withgoogle.com/programs/2026/organizations](https://summerofcode.withgoogle.com/programs/2026/organizations)

<!-- ~15 detik. QGIS ikut lewat OSGeo. FOSSASIA: komunitas open source dari Asia. CCExtractor: ekstrak subtitle dari video. -->

---

<div class="burst yellow">GRATIS!<br>Tanpa biaya pendaftaran</div>

# Syaratnya mudah! ✅

- ✅ Usia **18+**
- ✅ **Pemula** di open source — *tidak harus mahasiswa!*
- ✅ Kerja **remote** — dari rumah, dari kos, dari mana saja
- ✅ Waktu fleksibel: **8–22 minggu**

### ⏰ Jadwal 2027 (perkiraan, berdasarkan 2026)

**Akhir Feb** organisasi diumumkan → **pertengahan–akhir Mar** *PENDAFTARAN* → **akhir Apr** pengumuman → **akhir Mei** mulai coding

<span class="small">Sumber: [Google Open Source Blog, Februari 2026](https://opensource.googleblog.com/2026/02/introducing-the-185-organizations-for-gsoc-2026.html)</span>

<!-- ~20 detik. Who / Where / When. Tekankan: pendaftaran cuma ±2 minggu! -->

---

# Bonus eksklusif! 🎁

| | |
|---|---|
| 🎁 **Bonus #1** | **Pengalaman nyata** — kode Anda dipakai banyak orang, bukan tugas kuliah |
| 🎁 **Bonus #2** | **Mentor senior** — code review dari maintainer proyek dunia |
| 🎁 **Bonus #3** | **Portofolio** — PR publik di GitHub, lebih kuat dari sertifikat |
| 🎁 **Bonus #4** | **Jaringan global** — kenal developer dari berbagai negara |
| 🎁 **Bonus #5** | **Pintu karier** — banyak alumni jadi maintainer, atau direkrut |

> Open source = tempat belajar paling jujur: semua kode di-review di depan umum.

<!-- ~30 detik. WHY — bagian terpenting. Uang hanya bonus; ini nilai sebenarnya. -->

---

![bg left:50%](images/upline-cruise.jpg)

<div class="burst corner onphoto">REWARD<br>KAPAL<br>PESIAR!*</div>

# Bonus #6?! 🛳️

## Prestasi upline Anda

Tergabung sejak **GSoC 2019**… dan lihat sekarang! 😎

### Anda juga bisa seperti ini!**

<p class="small">*Foto hanya ilustrasi. GSoC tidak memberi hadiah kapal pesiar.<br>**Kapalnya juga bukan punya upline. Cuma numpang foto. 😅</p>

<!-- ~10 detik. Murni lucu-lucuan. Pose bangga ala leader MLM. -->

---

# 6 langkah mudah bergabung 🚀

1. **Pilih organisasi** di [summerofcode.withgoogle.com](https://summerofcode.withgoogle.com) — sesuai minat & skill
2. **Kenalan dengan komunitas** — join chat / mailing list, perkenalkan diri
3. **Kontribusi kecil dulu** — cari issue `good first issue`, kirim PR
4. **Diskusi ide proyek** dengan calon mentor, minta feedback draf proposal
5. **Tulis proposal** — masalah, solusi, timeline mingguan yang realistis
6. **Submit** sebelum deadline (biasanya akhir Maret)

## 🔥 Mulai *1–2 bulan sebelum* pendaftaran dibuka!

<!-- ~35 detik. HOW. Tekankan: mulai SEKARANG. -->

---

<div class="burst">SLOT<br>TERBATAS!</div>

# Jangan tunda lagi! ⏰

### GSoC 2027 — organisasi diumumkan sekitar **Februari**

1. Buka [summerofcode.withgoogle.com](https://summerofcode.withgoogle.com)
2. Baca [Contributor Guide](https://google.github.io/gsocguides/student/) & [FAQ](https://developers.google.com/open-source/gsoc/faq)
3. Pilih 1–2 organisasi, **kirim PR pertama minggu ini!**

## Kesuksesan dimulai dari *satu pull request* 💪

<!-- ~10 detik. -->

---

<div class="burst corner yellow">Upline Anda<br>ikut GSoC<br>2019!</div>

# Hubungi upline Anda! 📞

<div class="qrs">
<div>
<img src="images/qr-medium.png" alt="QR tips GSoC">
<b>📖 Tips mengikuti GSoC</b><br>
<a href="https://ismailsunni.medium.com/tips-mengikuti-google-summer-of-code-cab68a04c1d7">ismailsunni.medium.com</a>
</div>
<div>
<img src="images/qr-gsoc.png" alt="QR GSoC">
<b>🌐 Website GSoC</b><br>
<a href="https://summerofcode.withgoogle.com">summerofcode.withgoogle.com</a>
</div>
<div>
<img src="images/qr-telegram.png" alt="QR Telegram">
<b>💬 Telegram</b><br>
<a href="https://t.me/ismailsunni">@ismailsunni</a>
</div>
</div>

<p class="center small">*Bukan MLM. Tidak ada downline. Tidak perlu rekrut teman. Tapi boleh ajak teman 😉 · <b>Terima kasih!</b> 🙏</p>

<!-- ~5 detik. Biarkan slide ini tampil saat tanya jawab. Total ±3 menit. -->
