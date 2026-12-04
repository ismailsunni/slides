---
theme: seriph
title: One Piece of Data
info: Python Jogja — onepieceofdata.com
class: text-center
transition: slide-left
mdc: true
---

# One Piece of Data

From a BeautifulSoup script to a weekly Python pipeline

<div class="pt-8 opacity-70">
Ismail Sunni · Python Jogja · December 2026
</div>

<!--
~20 min talk + 5 min Q&A
-->

---

# Who am I?

<div class="grid grid-cols-[2fr_1fr] items-center h-3/4">
<div>

- Ismail Sunni
- Software engineer @ Camptocamp
- Open source geospatial (QGIS, Swiss Geo Admin)
- One Piece fan
- @ismailsunni

</div>
<div class="text-9xl text-center">🏴‍☠️</div>
</div>

---

# What is One Piece?

<div class="grid grid-cols-3 gap-y-10 pt-4 text-center">
  <div><div class="text-5xl font-bold">1997</div><div class="opacity-70">first chapter, still running</div></div>
  <div><div class="text-5xl font-bold">1,200</div><div class="opacity-70">chapters</div></div>
  <div><div class="text-5xl font-bold">116</div><div class="opacity-70">volumes</div></div>
  <div><div class="text-5xl font-bold">1,469</div><div class="opacity-70">characters</div></div>
  <div><div class="text-5xl font-bold">27,071</div><div class="opacity-70">character appearances</div></div>
  <div><div class="text-5xl font-bold">1</div><div class="opacity-70">One Piece</div></div>
</div>

<div class="pt-10 text-center opacity-80">
Luffy wants to become King of the Pirates by finding the treasure, the One Piece.
</div>

<!--
30-second plot. The point for non-fans: huge, long, LOTS of characters → a data problem.
-->

---

# Why?

Fan questions that a re-read can't answer:

- Are arcs getting longer?
- Who appears the most? Who disappeared the longest?
- How many characters show up once and never again?
- When will it end? 😭

<v-click>

The answers are in the **One Piece Fandom Wiki**, but spread across thousands of messy pages.

**→ So I reached for Python.**

</v-click>

---

# The journey

<div class="text-sm opacity-70 -mt-4 mb-2">Commits per year in the pipeline repo</div>

<div class="flex items-end justify-around h-52 border-b-2 border-gray-400 px-4">
  <div v-for="[y, n] in [[2020, 16], [2021, 0], [2022, 0], [2023, 36], [2024, 28], [2025, 69], [2026, 157]]" :key="y" class="flex flex-col items-center w-16">
    <div class="text-sm">{{ n }}</div>
    <div class="w-12 bg-[#5d8392] rounded-t" :style="{ height: n + 'px' }" />
  </div>
</div>
<div class="flex justify-around px-4 text-base pt-1">
  <div v-for="y in [2020, 2021, 2022, 2023, 2024, 2025, 2026]" :key="y" class="w-16 text-center">{{ y }}</div>
</div>

<div class="grid grid-cols-5 gap-4 text-base pt-6">
  <div><b>2020</b><br>first scraper, CSV</div>
  <div><b>2023</b><br>notebooks, multiprocessing, first talk</div>
  <div><b>Dec 2024</b><br>refactor into a package</div>
  <div><b>Jul 2025</b><br>v2: Pydantic, DuckDB, API</div>
  <div><b>Nov 2025 →</b><br>onepieceofdata.com, weekly runs</div>
</div>

<!--
Side projects come in bursts. The website repo has another ~500 commits since Nov 2025.
-->

---

# Previously on One Piece of Data (2023)

<div class="grid grid-cols-2 gap-8 pt-4">
<div>

### The plan
- BeautifulSoup
- Scrape chapters and characters
- Make charts in notebooks

</div>
<div>

### The reality
- Slow → `multiprocessing` everything
- Data is not consistent
- Data is not complete
- "Ya sudahlah…"

</div>
</div>

<v-click>

<div class="pt-8 text-center text-xl">
A script on my laptop → <b>a pipeline that runs every week</b>
</div>

</v-click>

---

# Architecture

<div class="flex items-center gap-2 pt-4 text-lg">
  <div class="box w-32">Fandom Wiki<br><span class="text-xs opacity-70">MediaWiki API</span></div>→
  <div class="flex-1 border-2 border-dashed border-[#5d8392] rounded-lg p-3 pt-1">
    <div class="text-sm text-center opacity-70 mb-1">Python · GitHub Actions, every Monday</div>
    <div class="flex items-center gap-2">
      <div class="box flex-1 bg-[#5d8392]/10">Scrape</div>→
      <div class="box flex-1 bg-[#5d8392]/10">Parse +<br>validate</div>→
      <div class="box flex-1 bg-[#5d8392]/10">Post-process<br><span class="text-xs opacity-70">14 steps</span></div>→
      <div class="box flex-1 bg-[#5d8392]/10">DuckDB</div>
    </div>
  </div>→
  <div class="box w-28">Supabase<br><span class="text-xs opacity-70">Postgres</span></div>→
  <div class="box w-24">React<br>website</div>
</div>

<div class="pt-8">

- Python does **all** the data work
- The website only reads from Supabase

</div>

---

# Technical decisions: then vs now

| 2023 | Now | Why |
|---|---|---|
| HTML + `cloudscraper` | **MediaWiki API** | Cloudflare blocked the scraper |
| `multiprocessing` | workers + `tenacity` + status tracking | safe re-runs, know what failed |
| dicts → CSV | **Pydantic** | bad data fails early |
| CSV + Metabase | **DuckDB** → **Supabase** | one-file analytics, free Postgres API |
| notebooks | package + `click` + `make` | one command per week |
| `requirements.txt` | `uv`, `ruff`, `pytest` | fast and boring (good boring) |

---

# Scraping politely

```python
@retry(
    stop=stop_after_attempt(3),
    wait=wait_exponential(multiplier=1, min=2, max=10),
    retry=retry_if_exception_type((urllib3.exceptions.HTTPError, Exception)),
)
def _make_request(self, params: dict) -> dict:
    params["format"] = "json"
    url = f"https://onepiece.fandom.com/api.php?{urlencode(params)}"
    self._rate_limit()  # wait between requests, back off on 429
    ...
```

- Official API instead of fighting Cloudflare
- Rate limit + retry with exponential backoff
- Runs on GitHub Actions with only 2 workers. No rush, it's weekly

---

# Pydantic as the contract

```python
class ChapterModel(BaseModel):
    chapter_number: int
    title: str
    volume: int | None = None
    pages: int | None = None
    release_date: str | None = None
    characters: list[str] = []

    @field_validator("pages")
    @classmethod
    def validate_pages(cls, v):
        if v is not None and v <= 0:
            raise ValueError("Pages must be positive")
        return v
```

Scraper → **Pydantic** → DuckDB. Wrong data stops at the door, not in a chart.

---

# DuckDB: the source of truth

```sql
-- Who appears the most?
SELECT character, count(*) AS chapters
FROM coc            -- character of chapter: 27,071 rows
GROUP BY character
ORDER BY chapters DESC
LIMIT 5;
```

- One file, no server, very fast analytical SQL
- Released as a GitHub release asset, so each weekly run restores the last snapshot
- Exported to Supabase (Postgres) for the website

---
layout: section
---

# Messy data
## where being a fan matters

---

# One character, many names

```json
{
  "\"Lucy\"": "Sabo",
  "Mr._1": "Daz_Bonez",
  "Mr._3": "Galdino",
  ...
}
```

- The wiki has separate pages for disguises and code names
- Without merging, "Lucy" becomes a different character from Sabo
- `make merge-characters` → appearances are moved to the real character
- Only a fan knows that Lucy is Sabo

---

# Real data breaks your regex

<div class="grid grid-cols-2 gap-8">
<div>

### Bounties
- Buggy: a "special case"
- Crown bounties
- Bounty history: several values per character

</div>
<div>

### Blood types (raw values)
- `F`, `S`, `X`, `XF`
- `S (RH-)`
- `X (, Green Blood, )`
- `Bas: X, And: XF, Kerville: F` 🤔

</div>
</div>

---

# Data the wiki never states

- **Arc ↔ saga ↔ chapter** links computed from chapter ranges
- **Appearance analytics**: first and last appearance, longest gap, streaks
- **Importance score**: weighted from appearances, covers, bounty, affiliation (weights in YAML)
- Plus: birth dates, devil fruits, haki, occupations, affiliations, origin region…

<div class="pt-6 opacity-80">
14 post-processing steps, each one a <code>make</code> target with a <code>--dry-run</code>.
</div>

---

# Challenge: a manga that never stops

- New chapter every week → the pipeline is never "done"
- GitHub Actions: Monday 22:00 WIB, retry on Tuesday
- `check_new_chapter.py` → `make update-new-chapter` → commit data → sync Supabase → rebuild site
- The wiki changes under you: renames, edits, new infobox formats

---

# War story: the missing 11 chapters (Nov 2026)

<v-clicks>

- Google Search Console: `/chapters/1188` → **404**
- The wiki moved chapters 1180–1190 into the new **volume 116**
- My script computed the last volume from **stale** data → only scraped up to 115
- Inserting the chapters → foreign key error
- The code logged it and moved on → the sync deleted them
- The run still reported ✅ **success**

</v-clicks>

---

# Lesson: fail loudly

```python
# simplified, before
for chapter in chapters:
    try:
        insert(chapter)
    except Exception as e:
        logger.error(f"Failed to insert chapter {chapter}: {e}")
        continue   # 🙈
```

- A partial database must **never** be synced
- Check counts before syncing: the chapter count must not go down
- Logs nobody reads are not monitoring

---
layout: section
---

# The result
## onepieceofdata.com

---
layout: iframe
url: https://onepieceofdata.com
---

<!--
Characters, devil fruits, affiliations, arcs, chapters, analytics, games.
-->

---

# Cast keeps growing

<iframe src="https://onepieceofdata.com/embed/insights/cast-complexity" class="w-full h-[85%] rounded border-0 bg-white" />

---

# Arcs are getting longer

<iframe src="https://onepieceofdata.com/embed/insights/saga-pacing" class="w-full h-[85%] rounded border-0 bg-white" />

---

# One-arc wonders

<iframe src="https://onepieceofdata.com/embed/insights/wonders-distribution" class="w-full h-[85%] rounded border-0 bg-white" />

---

# Bounties are not linear

<iframe src="https://onepieceofdata.com/embed/insights/bounty-jumps" class="w-full h-[85%] rounded border-0 bg-white" />

---

# Longest disappearances

<iframe src="https://onepieceofdata.com/embed/insights/gap-analysis" class="w-full h-[85%] rounded border-0 bg-white" />

---

# Takeaways

- Build something around a thing you love; it keeps you going for years
- Validate at the boundaries (Pydantic)
- Fail loudly
- Boring tools (DuckDB, uv, make) are good tools
- Domain knowledge shapes the data model

---
layout: center
class: text-center
---

# Python is fun, indeed

**onepieceofdata.com**

Thank you! · @ismailsunni
