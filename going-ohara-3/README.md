# Going Ohara III — Enjoying One Piece with onepieceofdata

**Event:** Going Ohara III
**Topic:** Enjoying One Piece through Numbers & Stats
**Duration:** 15 minutes
**Site:** https://onepieceofdata.com

---

## 📋 Outline

### [Slide 1 — langsung ditampilkan saat masuk] (2 min)
- Tampilkan QR code / link Mentimeter
- *"Join dulu sambil saya intro"*
- Sambil orang scan: perkenalan singkat — siapa saya, apa itu onepieceofdata, data dari mana

### [Mentimeter Quiz] (4–5 min)
- 5 pertanyaan, reveal satu-satu
- Komentari angka aktual setelah reveal
- Tujuan: audience sudah "invested" sebelum presentasi inti

### [5 Insights] (6–7 min, ~1.5 menit per insight)
1. **Cast makin gila** — karakter per chapter terus bertambah (Insight #1)
2. **Bounty bukan linear** — ada karakter yang bounty-nya naik ratusan kali lipat (Insight #3)
3. **Arc semakin panjang** — Enies Lobby ~56 ch vs Wano 149 ch (Insight #9)
4. **Sebagian besar karakter muncul sekali lalu menghilang** — ~49% one-arc wonders (Insight #6)
5. **Luffy hampir tidak pernah absen** — muncul di 1.001 dari ~1.176 chapter (live demo / data reveal)

### [Outro] (1 min)
- QR code ke onepieceofdata.com
- "Kalau mau contribute data atau feature, welcome"

---

## 🎯 Mentimeter Quiz — 10 Kandidat Pertanyaan

> Data diambil dari database onepieceofdata (DuckDB), April 2026.
> Total karakter: 1.449 | Total chapter: ~1.176

### Q1 — Number Estimate ⭐ *recommended*
**"Berapa total karakter yang pernah muncul di One Piece?"**
- Format: Number Estimate
- Jawaban: **1.449 karakter**
- Wow factor: kebanyakan orang tebak 300–500

### Q2 — Number Estimate ⭐ *recommended*
**"Berapa persen karakter One Piece yang hanya muncul di 1 arc?"**
- Format: Number Estimate (%)
- Jawaban: **49.3% (714 dari 1.449 karakter)**
- Wow factor: hampir separuh karakter hanya numpang lewat

### Q3 — Ranking
**"Urutkan arc ini dari paling panjang (chapter terbanyak): Wano, Dressrosa, Marineford, Skypiea"**
- Format: Ranking / Multiple Choice
- Jawaban: Wano (149) > Dressrosa (102) > Skypiea (66) > Marineford (~20)
- Wow factor: Marineford *terasa* epic tapi chapter-nya sedikit; Skypiea lebih panjang dari Marineford

### Q4 — Number Estimate ⭐ *recommended*
**"Berapa kali lipat bounty Luffy dari pertama kali sampai sekarang?"**
- Format: Number Estimate
- Jawaban: **100x** (30 juta → 3 miliar)
- Wow factor: orang biasanya tebak 10–50x
- Bonus: beberapa karakter lain naiknya lebih ekstrem

### Q5 — Word Cloud
**"Siapa karakter favorit kamu di One Piece?"**
- Format: Word Cloud
- Jawaban: tidak ada yang benar — visualnya seru sebagai pembuka
- Fungsi: ice breaker, hangatkan suasana

### Q6 — Number Estimate
**"Berapa karakter One Piece yang punya bounty?"**
- Format: Number Estimate
- Jawaban: **218 karakter** (hanya ~15% dari total 1.449)
- Wow factor: World Government hanya "mengincar" sebagian kecil

### Q7 — Multiple Choice ⭐ *recommended*
**"Golongan darah apa yang paling banyak di karakter One Piece?"**
- Format: Multiple Choice — A / B / F / S
- Jawaban: **F (112 karakter)**, diikuti S (109), X (106)
- Wow factor: Golongan darah F tidak ada di dunia nyata — khusus One Piece!

### Q8 — Number Estimate ⭐ *recommended*
**"Luffy muncul di berapa chapter dari total 1.000+ chapter?"**
- Format: Number Estimate
- Jawaban: **1.001 chapter** (~85% dari semua chapter)
- Wow factor: hampir tidak pernah absen dari cerita

### Q9 — Scale
**"Menurutmu, berapa persen data karakter One Piece yang LENGKAP (ada usia, asal, bounty)?"**
- Format: Scale 1–100%
- Jawaban: sangat rendah (bisa jadi segue ke Insight #20 Completeness Gap)
- Fungsi: membuka percakapan tentang tantangan data scraping manga

### Q10 — Open Answer
**"Arc mana yang menurutmu punya karakter baru paling banyak?"**
- Format: Open Answer / Word Cloud
- Jawaban: bisa dicek live di onepieceofdata.com saat presentasi
- Fungsi: segue ke live demo

---

## ⭐ Pilihan 5 Terbaik

**Q1 + Q2 + Q4 + Q7 + Q8**

Mix: number estimate + multiple choice, semua punya "wow moment" jelas dari angka nyata.

| # | Pertanyaan | Format | Jawaban |
|---|-----------|--------|---------|
| Q1 | Total karakter One Piece? | Number Estimate | 1.449 |
| Q2 | % karakter one-arc wonder? | Number Estimate | 49.3% |
| Q4 | Bounty Luffy naik berapa kali lipat? | Number Estimate | 100x |
| Q7 | Golongan darah terbanyak? | Multiple Choice | F |
| Q8 | Luffy muncul di berapa chapter? | Number Estimate | 1.001 |

---

## 📊 Key Data Points (dari DB, April 2026)

```
Total karakter (is_likely_character=true): 1.449
One-arc wonders:                           714 (49.3%)
Karakter dengan bounty:                    218 (15%)
Luffy appearance count:                    1.001 chapter
Nami appearance count:                     821 chapter
Zoro appearance count:                     786 chapter

Golongan darah:
  F    → 112 karakter
  S    → 109 karakter  
  X    → 106 karakter
  XF   →  60 karakter

Arc terpanjang:
  Wano Country    → 149 chapter
  Dressrosa       → 102 chapter
  Whole Cake Isl. →  78 chapter
  Egghead         →  68 chapter
  Skypiea         →  66 chapter
  Arabasta        →  63 chapter
  Marineford      →  ~20 chapter

Luffy bounty history:
  30.000.000 → 100.000.000 → 300.000.000 → 400.000.000
  → 500.000.000 → 1.500.000.000 → 3.000.000.000
  Multiplier: 100x
```

---

## 🔗 Links

- Site: https://onepieceofdata.com
- Mentimeter: *(tambahkan link sebelum presentasi)*
- Repo: https://github.com/ismailsunni/onepieceofdata-react
