---
theme: default
title: One Piece of Data
info: Python Jogja — onepieceofdata.com
layout: cover
transition: slide-left
colorSchema: light
mdc: true
fonts:
  sans: Inter
  serif: Bricolage Grotesque
  mono: JetBrains Mono
  weights: '400,600,700,800'
---

<div class="-mt-16">
<img src="/header.png" class="mx-auto w-[70%]" />

<div class="text-2xl pt-6 text-[var(--navy)]">From a BeautifulSoup script to a weekly Python pipeline</div>

<div class="pt-6 opacity-70">Ismail Sunni · Python Jogja · December 2026</div>
</div>

<!--
~20 min talk + 5 min Q&A
-->

---

# Who am I?

<div class="grid grid-cols-[3fr_2fr] gap-10 items-center pt-4">
<div>

- **Ismail Sunni**
- *Macul* @ [Camptocamp](https://camptocamp.com), Germany
- Open source geospatial contributor
- Python Jogja · QGIS ID
- Presenter kuis
- <carbon-logo-github class="inline-block align-[-0.15em]" /> <ri-twitter-x-fill class="inline-block align-[-0.15em]" /> @ismailsunni
- <carbon-earth class="inline-block align-[-0.15em]" /> [ismailsunni.id](https://ismailsunni.id)

</div>
<img src="/images/me.jpg" class="w-64 h-64 mx-auto rounded-full object-cover border-6 border-white shadow-xl" />
</div>

---

# What is One Piece?

<div class="relative h-[400px]">
  <div v-click.hide="2" class="absolute inset-0 flex justify-center">
    <div class="relative">
      <img src="/images/one-peace.jpg" class="h-[380px] rounded-xl shadow-xl" />
      <div v-click="1" class="absolute inset-0 flex items-center justify-center">
        <div class="stamp">NO</div>
      </div>
    </div>
  </div>
  <div v-click="2" class="absolute inset-0 flex items-center justify-center">
    <img v-for="(v, i) in [92, 100, 104, 108, 111, 115]" :key="v" :src="`/images/covers/o${v}.jpg`"
      class="h-[280px] rounded-lg shadow-xl border-4 border-white -mx-6"
      :style="{ transform: `rotate(${(i - 2.5) * 6}deg) translateY(${Math.abs(i - 2.5) * 14}px)`, zIndex: i }" />
  </div>
</div>

---

# One Piece in numbers

<div class="grid grid-cols-3 gap-5 pt-2 text-center">
  <div class="card"><div class="stat">1997</div><div class="pt-2 opacity-70">first chapter, still running</div></div>
  <div class="card"><div class="stat">1,200+</div><div class="pt-2 opacity-70">chapters</div></div>
  <div class="card"><div class="stat">116</div><div class="pt-2 opacity-70">volumes</div></div>
  <div class="card"><div class="stat text-[var(--ocean)]">1,500+</div><div class="pt-2 opacity-70">characters</div></div>
  <div class="card"><div class="stat text-[var(--ocean)]">600M+</div><div class="pt-2 opacity-70">copies sold</div></div>
  <div class="card"><div class="stat text-[var(--red)]">?</div><div class="pt-2 opacity-70">One Piece</div></div>
</div>

<div class="pt-8 text-center">
Luffy wants to become <strong>King of the Pirates</strong> by finding the treasure, the One Piece.
</div>

<!--
30-second plot. The point for non-fans: huge, long, LOTS of characters → a data problem.

1,500+ characters: based on the 2026 popularity poll.
-->

---

# Why?

<div class="kicker">Fan questions that a re-read can't answer</div>

<div class="grid grid-cols-2 gap-4 pt-4">
  <div class="card">📏 Are arcs getting longer?</div>
  <div class="card">👀 Who appears the most?</div>
  <div class="card">👻 Who disappeared the longest?</div>
  <div class="card">😭 When will it end?</div>
</div>

<v-click>

<div class="pt-8 text-center text-xl">
The answers are in the <strong>One Piece Fandom Wiki</strong>, spread across thousands of messy pages.<br>
<span class="inline-block pt-3 text-2xl font-bold text-[var(--red)]">→ So I reached for Python.</span>
</div>

</v-click>

---

# The journey

<div class="kicker -mt-2 mb-4">Commits per year in the pipeline repo</div>

<div class="flex items-end justify-around h-48 border-b-2 border-[var(--navy)] px-4">
  <div v-for="[y, n] in [[2020, 16], [2021, 0], [2022, 0], [2023, 36], [2024, 28], [2025, 69], [2026, 157]]" :key="y" class="flex flex-col items-center w-16">
    <div class="text-sm font-semibold">{{ n }}</div>
    <div class="w-12 rounded-t" :class="y === 2026 ? 'bg-[var(--red)]' : 'bg-[var(--ocean)]'" :style="{ height: n + 'px' }" />
  </div>
</div>
<div class="flex justify-around px-4 text-base pt-1">
  <div v-for="y in [2020, 2021, 2022, 2023, 2024, 2025, 2026]" :key="y" class="w-16 text-center">{{ y }}</div>
</div>

<div class="grid grid-cols-5 gap-3 text-sm pt-6">
  <div class="card !p-3"><div class="kicker">2020</div>first scraper, CSV</div>
  <div class="card !p-3"><div class="kicker">2023</div>notebooks, multiprocessing, first talk</div>
  <div class="card !p-3"><div class="kicker">Dec 2024</div>refactor into a package</div>
  <div class="card !p-3"><div class="kicker">Jul 2025</div>v2: Pydantic, DuckDB, API</div>
  <div class="card !p-3"><div class="kicker">Nov 2025 →</div>onepieceofdata.com, weekly runs</div>
</div>

<!--
Side projects come in bursts. The website repo has another ~500 commits since Nov 2025.
-->

---

# Previously on One Piece of Data <span class="opacity-50">(2023)</span>

<div class="grid grid-cols-2 gap-6 pt-2">
<div class="card border-t-6 border-[var(--ocean)]">

### 🗺️ The plan
- BeautifulSoup
- Scrape chapters and characters
- Make charts in notebooks

</div>
<div class="card border-t-6 border-[var(--red)]">

### 🌊 The reality
- Slow → `multiprocessing` everything
- Data is not consistent
- Data is not complete
- "Ya sudahlah…"

</div>
</div>

<v-click>

<div class="pt-8 text-center text-2xl">
A script on my laptop → <strong class="text-[var(--red)]!">a pipeline that runs every week</strong>
</div>

</v-click>

---

# Architecture

<div class="flex items-center gap-2 pt-6 text-lg">
  <div class="box w-32">Fandom Wiki<br><span class="text-xs opacity-70">MediaWiki API</span></div>→
  <div class="flex-1 border-2 border-dashed border-[var(--navy)] rounded-xl p-3 pt-1 bg-white/50">
    <div class="kicker text-center mb-2">🐍 Python · GitHub Actions, every Monday</div>
    <div class="flex items-center gap-2">
      <div class="box py flex-1">Scrape</div>→
      <div class="box py flex-1">Parse +<br>validate</div>→
      <div class="box py flex-1">Post-process<br><span class="text-xs opacity-70">14 steps</span></div>→
      <div class="box py flex-1">DuckDB</div>
    </div>
  </div>→
  <div class="box w-28">Supabase<br><span class="text-xs opacity-70">Postgres</span></div>→
  <div class="box w-24">React<br>website</div>
</div>

<div class="grid grid-cols-2 gap-6 pt-10">
  <div class="card"><div class="kicker">Python</div>does <strong>all</strong> the data work</div>
  <div class="card"><div class="kicker">The website</div>only reads from Supabase</div>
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

<div class="grid grid-cols-[3fr_2fr] gap-8 items-center">

```python
@retry(
    stop=stop_after_attempt(3),
    wait=wait_exponential(multiplier=1, min=2, max=10),
    retry=retry_if_exception_type(
        (urllib3.exceptions.HTTPError, Exception)
    ),
)
def _make_request(self, params: dict) -> dict:
    params["format"] = "json"
    url = f"{self.base_url}?{urlencode(params)}"
    self._rate_limit()  # back off on 429
    ...
```

<div>

- Official API instead of fighting Cloudflare
- Rate limit + exponential backoff
- Only 2 workers on GitHub Actions. No rush, it's weekly

</div>
</div>

---

# Pydantic as the contract

<div class="grid grid-cols-[3fr_2fr] gap-8 items-center">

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

<div class="text-center">
  <div class="box">Scraper</div>
  <div class="py-1">↓</div>
  <div class="box py">Pydantic</div>
  <div class="py-1">↓</div>
  <div class="box">DuckDB</div>
  <div class="pt-5">Wrong data stops <strong>at the door</strong>, not in a chart.</div>
</div>
</div>

---

# DuckDB: the source of truth

<div class="grid grid-cols-[3fr_2fr] gap-8 items-center">

```sql
-- Who appears the most?
SELECT character, count(*) AS chapters
FROM coc  -- character of chapter: 27,071 rows
GROUP BY character
ORDER BY chapters DESC
LIMIT 5;
```

<div>

- One file, no server, fast analytical SQL
- Each weekly run restores the last snapshot from a GitHub release
- Exported to Supabase (Postgres) for the website

</div>
</div>

---
layout: section
---

# Messy data
## where being a fan matters

---

# One character, many names

<div class="grid grid-cols-[2fr_3fr] gap-8 items-center">

```json
{
  "\"Lucy\"": "Sabo",
  "Mr._1": "Daz_Bonez",
  "Mr._3": "Galdino",
  ...
}
```

<div>

- The wiki has separate pages for disguises and code names
- Without merging, "Lucy" is a different character from Sabo
- `make merge-characters` moves appearances to the real character
- Only a fan knows that **Lucy is Sabo**

</div>
</div>

---

# Real data breaks your regex

<div class="grid grid-cols-2 gap-6 pt-2">
<div class="card">

### 💰 Bounties
- Buggy: a "special case"
- Crown bounties
- Bounty history: several values per character

</div>
<div class="card">

### 🩸 Blood types <span class="text-base font-normal opacity-60">raw values</span>
- `F`, `S`, `X`, `XF`
- `S (RH-)`
- `X (, Green Blood, )`
- `Bas: X, And: XF, Kerville: F` 🤔

</div>
</div>

---

# Data the wiki never states

<div class="grid grid-cols-2 gap-5">
  <div class="card"><div class="kicker">Structure</div>Arc ↔ saga ↔ chapter links, computed from chapter ranges</div>
  <div class="card"><div class="kicker">Appearances</div>First and last appearance, longest gap, streaks</div>
  <div class="card"><div class="kicker">Importance score</div>Weighted from appearances, covers, bounty, affiliation</div>
  <div class="card"><div class="kicker">And more</div>Birth dates, devil fruits, haki, occupations, origin region…</div>
</div>

<div class="pt-8 text-center">
<strong>14 post-processing steps</strong>, each one a <code>make</code> target with a <code>--dry-run</code>.
</div>

---

# Challenge: a manga that never stops

<div class="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-x-3 gap-y-6 pt-2 text-base">
  <div class="box">⏰ Monday 22:00 WIB<br><span class="text-xs opacity-70">retry on Tuesday</span></div><span>→</span>
  <div class="box">new chapter on the wiki?<br><span class="text-xs opacity-70">check_new_chapter.py</span></div><span>→</span>
  <div class="box py">make update-new-chapter</div>
  <div class="col-start-5 text-center -my-5">↓</div>
  <div class="box">rebuild site</div><span>←</span>
  <div class="box">sync Supabase</div><span>←</span>
  <div class="box">commit data + DB release</div>
</div>

<div class="pt-8">

- New chapter every week → the pipeline is never "done"
- The wiki changes under you: renames, edits, new infobox formats

</div>

---

# War story: the missing 11 chapters

<div class="kicker -mt-2 mb-4">November 2026</div>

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

<div class="grid grid-cols-[3fr_2fr] gap-8 items-center">

```python
# simplified, before
for chapter in chapters:
    try:
        insert(chapter)
    except Exception as e:
        logger.error(f"Failed: {chapter}: {e}")
        continue  # 🙈
```

<div>

- A partial database must **never** be synced
- Check counts before syncing: chapters must not go down
- Logs nobody reads are not monitoring

</div>
</div>

---
layout: section
---

# The result
## onepieceofdata.com

---

# onepieceofdata.com

<div class="browser h-[400px]">
  <div class="browser-bar"><i /><i /><i /><span>onepieceofdata.com</span></div>
  <iframe src="https://onepieceofdata.com" class="w-full border-0" />
</div>

<!--
Characters, devil fruits, affiliations, arcs, chapters, analytics, games.
-->

---

# Cast keeps growing

<div class="browser h-[400px]">
  <iframe src="https://onepieceofdata.com/embed/insights/cast-complexity" class="w-full border-0" />
</div>

---

# Arcs are getting longer

<div class="browser h-[400px]">
  <iframe src="https://onepieceofdata.com/embed/insights/saga-pacing" class="w-full border-0" />
</div>

---

# One-arc wonders

<div class="browser h-[400px]">
  <iframe src="https://onepieceofdata.com/embed/insights/wonders-distribution" class="w-full border-0" />
</div>

---

# Bounties are not linear

<div class="browser h-[400px]">
  <iframe src="https://onepieceofdata.com/embed/insights/bounty-jumps" class="w-full border-0" />
</div>

---

# Longest disappearances

<div class="browser h-[400px]">
  <iframe src="https://onepieceofdata.com/embed/insights/gap-analysis" class="w-full border-0" />
</div>

---

# Takeaways

<div class="grid grid-cols-2 gap-4">
  <div class="card"><div class="kicker">01</div>Build something around a thing you love</div>
  <div class="card"><div class="kicker">02</div>Validate at the boundaries (Pydantic)</div>
  <div class="card"><div class="kicker">03</div>Fail loudly</div>
  <div class="card"><div class="kicker">04</div>Boring tools (DuckDB, uv, make) are good tools</div>
  <div class="card col-span-2 text-center"><div class="kicker">05</div>Domain knowledge shapes the data model</div>
</div>

---
layout: center
class: end-slide text-center
---

# Python is fun, indeed

<div class="text-2xl pt-2">onepieceofdata.com</div>

<div class="pt-8 opacity-80">Thank you! · @ismailsunni</div>
