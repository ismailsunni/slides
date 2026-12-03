---
marp: true
theme: default
paginate: true
size: 16:9
header: "Temu Bulanan QGIS Indonesia · Desember 2026"
footer: "id.qgis.org"
style: |
  section { font-size: 26px; }
  h1 { color: #589632; }
  h2 { color: #93b023; }
  a { color: #589632; }
  table { font-size: 22px; }
  .columns { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5em; }
  .small { font-size: 20px; color: #666; }
---

<!-- _header: "" -->
<!-- _paginate: false -->

![w:320](images/qgis-logo.png)

# Temu Bulanan QGIS Indonesia
## Desember 2026

Jumat, 4 Desember 2026 · 16:30–17:00 WIB · Google Meet

**Ismail Sunni**

---

# Agenda

<div class="columns">
<div>

### Rutin
- Update menarik seputar QGIS
- Silaturahmi antar anggota

### Spesial
- Hasil **AGM QGIS 2026**
- Bahas **QGIS 4.4**

</div>
<div>

![w:420](images/temu-bulanan-2026-12.png)

</div>
</div>

---

# Rilis bulan November

| Versi | Tanggal | Keterangan |
|---|---|---|
| **QGIS 4.4.0** | 20 Nov 2026 | Kandidat **LTR** berikutnya |
| QGIS 3.44.16 | 20 Nov 2026 | Bugfix seri 3.44 |

- 4.4 jadi LTR setelah beberapa rilis bugfix, lalu didukung ±1 tahun
- Masih pakai QGIS 3.44? Saatnya mulai coba QGIS 4 (Qt6) 🚀
- 📄 Changelog: [changelog.qgis.org/en/version/4.4](https://changelog.qgis.org/en/version/4.4/)
- ⬇️ Unduh: [qgis.org/download](https://qgis.org/download/) · rilis GitHub: [final-4_4_0](https://github.com/qgis/QGIS/releases/tag/final-4_4_0)

---

# QGIS 4.4 — Highlight (1/2)

- **Simbologi**: checkbox untuk on/off tiap *symbol layer*
- **Label**: label fitur terpilih diberi *buffer* warna seleksi; rotasi label horizontal di garis
- **Raster**: renderer *vector field* baru — panah, streamline, *wind barbs* di data raster
- **3D**: buat simbologi 3D langsung **dari simbologi 2D**; panel 3D lebih sederhana
- **Digitasi**: preview label langsung saat memindah/memutar fitur
- **Layout**: elemen **HTML** kembali di print layout (hilang di 4.0) — [grant report](https://lists.osgeo.org/pipermail/qgis-developer/2026-November/068710.html)

<p class="small">Detail & screenshot: <a href="https://changelog.qgis.org/en/version/4.4/">changelog.qgis.org/en/version/4.4</a></p>

---

# QGIS 4.4 — Highlight (2/2)

- **Processing**
  - Model designer "autocomplete": tarik socket → muncul algoritma yang cocok
  - Algoritma hidrologi native (porting dari SAGA): flow direction, Strahler order, drainage basin, upslope area
  - XYZ tiles → GeoPackage, WebP; algoritma *Clean coverage* (GEOS ≥ 3.14)
- **Data**: ekspor GeoJSON dengan profil RFC7946 / **JSON-FG**
- **Ekspresi**: `uuid()` bisa versi 4 atau 7
- **QGIS Server**: OGC API Features dukung JSON-FG & dimensi waktu

<p class="small">Detail & screenshot: <a href="https://changelog.qgis.org/en/version/4.4/">changelog.qgis.org/en/version/4.4</a></p>

---

# ⚠️ QGIS 4.4 — Yang perlu diperhatikan

- **DB Manager dihapus dari core**
  → pasang plugin [DB Manager (community)](https://plugins.qgis.org/plugins/db_manager_community/)
  (sudah 53 ribu unduhan dalam 30 hari!)
- Plugin yang masih pakai *Processing WidgetWrapper* lama perlu diperbarui
- Banyak perbaikan **Wayland** (Linux) — [grant report](https://lists.osgeo.org/pipermail/qgis-developer/2026-November/068709.html) — & kompatibilitas GEOS 3.15 / GDAL 3.12
- Developer sedang [koordinasi menuju LTR berikutnya](https://lists.osgeo.org/pipermail/qgis-developer/2026-November/068689.html)

---

# Hasil AGM QGIS.ORG 2026

- Virtual, 17 Agustus – 9 November 2026 (mailing list + Google Forms)
- **53 dari 67** voting member ikut memilih (**79%**)
- 🇮🇩 QGIS Indonesia ikut memilih sebagai *User group voting member*
- 📄 [Pengumuman hasil & notulen AGM](https://lists.osgeo.org/pipermail/qgis-developer/2026-November/068713.html)

<div class="columns">
<div>

### Pengurus (Board)
- **Chair**: Marco Bernasocchi (96,2%)
- **Vice Chair**: Raymond Nijssen
- **Treasurer**: Andreas Neumann

</div>
<div>

### Anggota PSC
- Anita Graser (46 suara)
- Alessandro Pasotti (37)
- Régis Haubourg (35)
- Jana Michalková (31)

</div>
</div>

---

# Hasil AGM — Keputusan lain

- ✅ Laporan keuangan 2025 disetujui ([qgis.org/community/foundation/finance](https://www.qgis.org/community/foundation/finance/))
- ✅ Laporan tahunan 2025 disetujui ([PDF](https://qgis.org/community/foundation/annual-project-reports/QGISAnnualReport2025.pdf))
- ✅ Auditor 2026: Andreas Voigt & Jeroen Hovens
- ✅ 3 *matters arising* disetujui:
  1. Pencegahan *double voting*
  2. Status voting member kembali setelah selesai bertugas di PSC
  3. Transparansi keputusan keuangan PSC

---

# Kabar komunitas QGIS (November)

- 🧊 [**Crowdfunding QGIS 3D**](https://planet.qgis.org/posts/bringing-3d-gaussian-splatting-and-a-new-animation-framework-to-qgis/) (Lutra Consulting): *Gaussian Splatting* + framework animasi
- 🗳️ [**Pemilihan Community Voting Members**](https://lists.osgeo.org/pipermail/qgis-developer/2026-November/068698.html) Nov–Des 2026 — call for nominations
- 🤖 **Kebijakan AI**: [QEP 430](https://github.com/qgis/QGIS-Enhancement-Proposals/pull/389) *merged* — larangan teks hasil AI di seluruh repo QGIS
- 🔌 [**QEP 431**](https://github.com/qgis/QGIS-Enhancement-Proposals/pull/390): rombak ekosistem plugin (terutama soal keamanan)
- 📝 QEP baru: [*Symbol parameter* di Processing (434)](https://github.com/qgis/QGIS-Enhancement-Proposals/pull/393), [selalu sertakan nilai Z saat transformasi (433)](https://github.com/qgis/QGIS-Enhancement-Proposals/pull/392)
- 🖱️ Fitur baru di master: aksi [**"Ungroup"**](https://github.com/qgis/QGIS/pull/67537) di panel Layers

<p class="small">Sumber: QGIS Monthly News November 2026 — <a href="https://timlinux.github.io/qgis-news-gatherer/reports/qgis-news-2026-11.pdf">PDF</a> · <a href="https://timlinux.github.io/qgis-news-gatherer/reports/">semua laporan</a></p>

---

# QGIS dalam angka (30 hari terakhir)

<div class="columns">
<div>

### Negara pengguna terbanyak
| # | Negara | QGIS dibuka |
|---|---|---|
| 1 | 🇧🇷 Brasil | 1,7 jt |
| 2 | 🇫🇷 Prancis | 1,7 jt |
| 3 | 🇩🇪 Jerman | 1,5 jt |
| 4 | 🇮🇳 India | 1,5 jt |
| 5 | 🇮🇹 Italia | 1,1 jt |
| **6** | **🇮🇩 Indonesia** | **1,0 jt** |

</div>
<div>

### Plugin terpopuler
1. QuickMapServices — 350K
2. QuickOSM — 132K
3. QField Sync — 61K
4. DB Manager (community) — 53K
5. HCMGIS — 41K

Total: **24 juta** kali QGIS dibuka

<p class="small">Sumber: <a href="https://timlinux.github.io/qgis-news-gatherer/reports/qgis-news-2026-11.pdf">QGIS Monthly News Nov 2026</a> · <a href="https://plugins.qgis.org/">plugins.qgis.org</a></p>

</div>
</div>

---

# 🎥 Tontonan bulan ini

<div class="videos">
<div>

[![](images/yt-_bGc5CPNpNs.jpg)](https://www.youtube.com/watch?v=_bGc5CPNpNs)
**[QGIS 4.4 Visual Changelog](https://www.youtube.com/watch?v=_bGc5CPNpNs)**
QGIS · ±7 menit

</div>
<div>

[![](images/yt-y6Ve3lagyV8.jpg)](https://www.youtube.com/watch?v=y6Ve3lagyV8)
**[Updates from the QGIS community](https://www.youtube.com/watch?v=y6Ve3lagyV8)**
QGIS Team · 27 Nov · ±45 menit

</div>
<div>

[![](images/yt-IRmM50j8buE.jpg)](https://www.youtube.com/live/IRmM50j8buE)
**[Automating QGIS with Agentic AI](https://www.youtube.com/live/IRmM50j8buE)**
Ujaval Gandhi · 27 Nov · ±58 menit

</div>
</div>

<!-- TODO: ringkasan video -->

<style scoped>
.videos { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1em; font-size: 20px; }
.videos img { width: 100%; border-radius: 6px; }
.videos p { margin: 0.3em 0; }
</style>

---

# Diskusi & silaturahmi ☕

- Sudah coba QGIS 4.4? Ada kendala?
- Plugin apa yang masih belum jalan di QGIS 4?
- Usulan topik untuk Temu Bulanan berikutnya?

**Temu Bulanan berikutnya**: Jumat pertama bulan Januari 2027

---

<!-- _header: "" -->

# Terima kasih! 🙏

- 🌐 [id.qgis.org](https://id.qgis.org)
- 📅 Event: [id.qgis.org/events](https://id.qgis.org/events/)
- 🖥️ Slide: [ismailsunni.id/slides/temu-bulanan-2026-12](https://ismailsunni.id/slides/temu-bulanan-2026-12)
- 📄 QGIS 4.4 changelog: [changelog.qgis.org/en/version/4.4](https://changelog.qgis.org/en/version/4.4/)
- 🗳️ Notulen AGM 2026: [lists.osgeo.org/…/068713](https://lists.osgeo.org/pipermail/qgis-developer/2026-November/068713.html)
- 📰 QGIS Monthly News: [timlinux.github.io/qgis-news-gatherer/reports](https://timlinux.github.io/qgis-news-gatherer/reports/)
