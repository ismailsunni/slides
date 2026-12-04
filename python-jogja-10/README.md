# One Piece of Data — Outline (draft v2)

**Event:** Python Jogja 10th anniversary
**Site:** https://onepieceofdata.com
**Previous talk (2023):** "Exploring the World of One Piece with Python" (`~/Downloads/One Piece of Data.pdf`): BeautifulSoup + notebooks + charts
**Length:** 20 min + 5 min Q&A, in English, built with Slidev (`slides.md`, run `npm run dev` in this folder)

Story arc: **One Piece** → **Why** → **The journey (2020 → now)** → **How: architecture, decisions, challenges** → **Results: web, visualizations, findings** → **Closing**

Use the 2023 talk as a "previously on…" episode: back then it was scripts + notebooks; now it is a pipeline that updates every week + a website. That contrast drives the technical part.

---

## 1. Opening (2 min)
- Title slide
- Who am I (short)
- "Mari having fun!": a spoiler warning joke, as in 2023, with updated spoilers

## 2. What is One Piece? (2–3 min)
- Some numbers, updated from 2023: 29 years, 116 volumes, ~1,199 chapters, 1,100+ episodes, 1,449 characters, Netflix live action season 2, ~3 pages per working day for 29 years
- 30-second plot: Luffy, Straw Hats, Grand Line, the One Piece
- Useful One Piece websites (Manga Plus, Fandom wiki, Library of Ohara) → the wiki is where the data lives

## 3. Why I built it (2 min)
- Fan questions that a re-read can't answer: Are arcs getting longer? When does Oda take breaks? Who appears most? When will it end?
- "Hmm, urang jadi penasaran…" → "Luffy also uses Python"

## 4. The journey: since when (3 min)
A git-activity chart by month, plus milestones:
- **2020**: first scraper (BeautifulSoup), CSV files
- **2023**: the previous talk: notebooks, multiprocessing, charts, Metabase
  - *Recap in one slide: "Kenyataan tak seindah harapan": slow, inconsistent, incomplete data*
- **Dec 2024**: refactor: scripts → `src/` package, parsing bounties, ages, blood types
- **Jul 2025**: v2 rewrite: Pydantic, DuckDB, `uv`, CLI; the old scraper got blocked by Cloudflare
- **Nov 2025**: onepieceofdata.com goes live
- **2026**: weekly automation, network and story graph, games, and more analytics
- Message: from "script on my laptop" to "pipeline that runs every week"

## 5. Architecture (3 min)
- One diagram: Fandom Wiki → **Scrape** → **Parse + validate** → **Post-process** → **DuckDB** → Export → **Supabase** → React website
- GitHub Actions runs it weekly when a new chapter comes out
- Python does all the data work; the website only reads

## 6. Technical decisions (5 min), "why X, not Y"
| Then (2023) | Now | Why |
|---|---|---|
| HTML scraping + `cloudscraper` | Fandom **MediaWiki API** | Cloudflare blocked the scraper; the API is stable and allowed |
| `multiprocessing`, all at once | Parallel workers + retries (`tenacity`) + status tracking | Re-run safely; know exactly what failed |
| dicts → CSV | **Pydantic** models | Bad data fails at the boundary, not in a chart |
| CSV + Metabase | **DuckDB** (source of truth) → **Supabase** (serving) | Analytical SQL in one file; free Postgres + API for the website |
| notebooks | package + `click` CLI + `make` | `make update-new-chapter`, a single command |
| requirements.txt | `uv`, `ruff`, `pytest` | Fast, modern, boring in a good way |

One slide each for the important ones (Pydantic model snippet, DuckDB query snippet, the CLI/Makefile).

## 7. Messy data: where fandom meets engineering (5 min, the heart of the talk)
"Datanya tidak seragam-seragam amat" (2023) → how it is handled now:
- **One character, many names**: Mr. 1 = Daz Bonez, Lucy = Sabo → an alias file
- **Bounties**: Buggy's special case, crown bounties, different number formats
- **Blood types**: "green blood", rhesus, Baskerville (three heads, one character)
- **Data the wiki never states**: arc/saga linking computed from chapter ranges, appearance analytics, importance score
- The 14 post-processing steps as one list slide

## 8. Challenges (3 min)
- Getting blocked → API migration
- The wiki changes under you (renames, edits, inconsistent infoboxes)
- **War story (Nov 2026):** chapters 1180–1190 silently disappeared from the site
  - The wiki moved them to volume 116 → the volume was computed from stale data → foreign key error → the code logged it and `continue`d → the sync deleted them → the run still reported **success**
  - Found by Google Search Console 404s
  - Lesson: **fail loudly**, and check that counts don't drop before syncing
- A manga that is still running = the pipeline is never "done"

## 9. Result: the website (3 min), live demo or screenshots
- Explore: characters, devil fruits, affiliations, arcs, chapters
- Analytics dashboards, character compare, timeline, per-character calendar
- Games: Guess the Character, Who Am I?
- (Keep screenshot backups in case the WiFi fails)

## 10. Visualizations (2 min)
- Character co-appearance network
- Appearance race, bounty charts, release predictor

## 11. Interesting findings (3 min), pick 3–5
- Arcs are getting longer: Enies Lobby ~56 chapters vs Wano 149
- The cast keeps growing: characters per chapter go up over time
- ~49% of characters are "one-arc wonders"
- Luffy is in 1,001 of ~1,176 chapters: the ~175 he misses
- Bounties are not linear: some jump by hundreds of times
- Updated 2023 favorites: Oda's long breaks, life status, birthdays
- Bonus: "So when will it end?"

## 12. Closing (2 min)
- Takeaways: build something around what you love; validate at the boundaries; fail loudly; boring tools are good tools
- "Python is fun, indeed", the callback to 2023
- QR code to onepieceofdata.com and the slides, then thanks

---

## If time is short (20 min)
Merge 2 and 3, show only 3 rows of the decisions table, keep 2 vignettes in section 7, merge 9 and 10, keep 3 findings.

## Open questions
- How long is the slot? Is there Q&A?
- Slide language: Indonesian, as in 2023?
- Slidev (as you said) or Marp (what this repo uses now)?
- Live demo, or screenshots only?
