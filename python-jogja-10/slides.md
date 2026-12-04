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
layout: full
class: '!p-0 bg-[var(--navy)]!'
---

<div class="grid grid-cols-[1fr_15rem] h-full">
  <div class="relative h-full overflow-hidden">
    <img src="/images/chapter-863.jpg" class="absolute inset-0 h-full w-full object-cover" />
    <img v-click="1" src="/images/all-characters-2026.jpg" class="absolute inset-0 h-full w-full object-contain bg-[var(--navy)]" />
  </div>
  <div class="flex flex-col justify-center gap-6 px-6 text-[var(--paper)]">
    <div>
      <div class="kicker !text-[var(--straw)]">2017 poll</div>
      <div class="stat !text-[var(--paper)]">600+</div>
      <div class="opacity-80">characters on one poster</div>
    </div>
    <div v-click="1">
      <div class="kicker !text-[var(--straw)]">2026 poll</div>
      <div class="stat !text-[var(--straw)]">1,567</div>
      <div class="opacity-80">characters</div>
    </div>
  </div>
</div>

<!--
Chapter 863 color spread (2017, 20th anniversary): "ONE PIECE ALL CHARACTERS", for the 6th character popularity poll with 600+ characters.
Click: mosaic of all 1,567 characters in the 2026 WT100 poll, built from the onepieceofdata poll images (Luffy, rank 1, in the centre).
-->

---

# Why do people love it?

<div class="grid grid-cols-3 gap-5 pt-2">
  <div class="card"><div class="text-4xl">🏴‍☠️</div><div class="kicker pt-2">Nakama</div>Friendship and loyalty to the crew</div>
  <div class="card"><div class="text-4xl">🧑‍🤝‍🧑</div><div class="kicker pt-2">Characters</div>Every character has a detailed backstory</div>
  <div class="card"><div class="text-4xl">🧩</div><div class="kicker pt-2">Foreshadowing</div>Hints planted years before the payoff</div>
  <div class="card"><div class="text-4xl">🗺️</div><div class="kicker pt-2">World building</div>Islands, history, and Devil Fruits</div>
  <div class="card"><div class="text-4xl">😭</div><div class="kicker pt-2">Emotion</div>Scenes that make grown-ups cry</div>
  <div class="card"><div class="text-4xl">🌟</div><div class="kicker pt-2">Dreams</div>"I'm gonna be King of the Pirates!"</div>
</div>

<!--
No survey ranks the reasons. Reasons collected from:
- Mynavi Gakumado university student survey, Nov 2023 (500 students): backstories, unpredictable story, foreshadowing payoff (伏線回収), friendship (仲間の友情), emotional scenes.
- Sangyo Noritsu University 10,000-person survey, 2012 (Prof. Onoda): Devil Fruits amplify the characters' appeal and keep readers curious.
- Mynavi quote ranking, 2022: 「海賊王におれはなる!!!!」 is the No. 1 most memorable quote (19.8%).
-->


---

# More than a manga

<div class="grid grid-cols-[2fr_3fr] gap-6">
<div>
  <div class="kicker mb-2">🏴‍☠️ A protest flag, 2025</div>
  <div class="grid grid-cols-2 gap-3">
    <figure class="photo"><img src="/images/impact/flag-indonesia.jpg" class="object-[65%_0%]" /><figcaption>🇮🇩 Pati, Indonesia</figcaption></figure>
    <figure class="photo"><img src="/images/impact/flag-philippines.jpg" /><figcaption>🇵🇭 Manila, Philippines</figcaption></figure>
  </div>
  <div class="text-xs pt-2 opacity-70">Also 🇳🇵 Nepal · 🇲🇬 Madagascar · 🇲🇦 Morocco · 🇵🇪 Peru</div>
</div>
<div>
  <div class="kicker mb-2">🏅 Luffy's "Gear Second" at the Olympics</div>
  <figure class="photo photo-wide"><img src="/images/impact/tentoglou-gear-2.jpg" /><figcaption>🇬🇷 Miltiadis Tentoglou, before winning long jump gold, Tokyo 2020</figcaption></figure>
  <div class="text-xs pt-2 opacity-70">Also 🇮🇹 Massimo Stano (Gear Third) · 🇺🇸 Payton Otterdahl (Gear Fourth)</div>
</div>
</div>

<div class="absolute bottom-9 left-14 text-[0.55rem] opacity-50">
Flag photos: Wikimedia Commons · Wartakepri (CC BY 3.0) · Cyberneticboylol (CC BY-SA 4.0)
</div>

<!--
Flag: first seen at the August 2025 Indonesian protests (before Independence Day), then Nepal (Sept), Madagascar, Morocco, Peru, Philippines. Symbol: fighting a corrupt World Government, freedom.
Sources: NPR 2025-10-05, Fortune 2025-09-24, Wikipedia "Straw Hat Pirates insurgence".
Poses: Tentoglou did Gear Second before winning gold; Stano did a Gear Third-style pose; Otterdahl did Gear Fourth in Paris and Franky's "SUPER" in Tokyo. The official One Piece account congratulated them.
-->

---

# Why?

<div class="kicker">Fan questions that a re-read can't answer</div>

<div class="grid grid-cols-3 gap-3 pt-3 text-base">
  <div class="card !py-2.5">📏 Are arcs getting longer?</div>
  <div class="card !py-2.5">🧠 How complex is the story?</div>
  <div class="card !py-2.5">📅 What is the release pattern?</div>
  <div class="card !py-2.5">👀 Who appears the most?</div>
  <div class="card !py-2.5">🔁 Who keeps coming back?</div>
  <div class="card !py-2.5">👻 Who vanished the longest?</div>
  <div class="card !py-2.5">💰 How are bounties spread?</div>
  <div class="card !py-2.5">🌍 Which region is strongest?</div>
  <div class="card !py-2.5">🩸 Does blood type matter?</div>
  <div class="card !py-2.5">⚔️ Who is stronger, A or B?</div>
  <div class="card !py-2.5">📈 How do appearances look?</div>
  <div class="card !py-2.5">😭 When will it end?</div>
</div>

<v-click>

<div class="pt-6 text-center text-lg">
The answers are in the <strong>One Piece Fandom Wiki</strong>, spread across thousands of messy pages.<br>
<span class="inline-block pt-3 text-2xl font-bold text-[var(--red)]">→ So I reached for Python.</span>
</div>

</v-click>

---

# The source: One Piece Wiki

<div class="grid grid-cols-[2fr_3fr] gap-8">
<div class="browser h-[400px]">
  <div class="browser-bar"><i /><i /><i /><span>onepiece.fandom.com</span></div>
  <div class="overflow-y-auto flex-1"><img src="/images/wiki-luffy-infobox.png" class="w-full" /></div>
</div>
<div>

<div class="grid grid-cols-2 gap-3 text-center">
  <div class="card !p-3"><div class="stat !text-3xl">8,173</div><div class="text-sm opacity-70">articles</div></div>
  <div class="card !p-3"><div class="stat !text-3xl">2.1M</div><div class="text-sm opacity-70">edits</div></div>
</div>

<div class="pt-4">

- Written by fans, on MediaWiki (Fandom)
- A page for every chapter, volume, character, arc
- **Infobox** = semi-structured data
- …with footnotes, "(former)", aliases, and typos

</div>
</div>
</div>

<!--
Numbers from the wiki's MediaWiki API (siteinfo statistics), Dec 2026.
Scroll the infobox on the left while talking.
-->

---

<div class="kicker">The idea</div>

# One Piece of Data

<div class="text-2xl pb-6">Turn the fan wiki into <strong>structured data</strong> you can query.</div>

<div class="grid grid-cols-[auto_auto_1fr] gap-4 items-center">

```text
{{Char Box
| jname   = モンキー・D・ルフィ
| first   = Chapter 1; Episode 1
| bounty  = {{B|3,000,000,000}}<ref>…</ref>
| blood   = F<ref>…</ref>
| status  = Alive
}}
```

<div class="text-4xl text-[var(--red)] font-bold">→</div>

<div v-click class="whitespace-nowrap [&_table]:!text-sm [&_th]:!px-3 [&_td]:!px-3">

| name | debut | bounty | blood |
|---|---|---|---|
| Monkey D. Luffy | 1 | 3,000,000,000 | F |
| Roronoa Zoro | 3 | 1,111,000,000 | XF |
| Nami | 8 | 366,000,000 | X |

</div>
</div>

<!--
One sentence: the wiki is written for humans to read; I want tables for code to query.
Every question on the previous slides becomes a SQL query.
-->

---

# Why Python, initially?

<div class="kicker -mt-3 mb-4">2020: I just wanted to scrape a wiki</div>

<div class="grid grid-cols-[1fr_17rem] gap-8">
<div class="flex flex-col justify-between">
<div class="grid gap-3 text-base content-start">
  <div class="card !p-3 !bg-[var(--straw)]"><h3 class="!text-lg !mb-1">🕸️ The go-to for scraping</h3><code>requests</code> + <code>BeautifulSoup</code>: a page to a dict in 10 lines</div>
  <div class="card !p-3"><h3 class="!text-lg !mb-1">📓 Explore in notebooks</h3><code>pandas</code> + charts, right next to the scraper</div>
  <div class="card !p-3"><h3 class="!text-lg !mb-1">❤️ I already know it, and I like it</h3>A side project should be fun, not a new stack to learn</div>
</div>
<div v-click="1" class="self-end pb-4 text-2xl font-bold text-[var(--red)]">Even Luffy uses it <span class="text-4xl">⟶</span></div>
</div>
<img v-click="1" src="/images/luffy-python.jpg" class="h-[370px] w-full object-cover object-[50%_50%] rounded-lg shadow-lg" />
</div>

<!--
Luffy (Gear Fourth, vs Katakuri) shouting "After him, Python!!": his snake-man form is literally called Python.
-->

---

# The journey

<div class="kicker -mt-2 mb-4">Commits per year in the pipeline repo</div>

<svg viewBox="0 -45 860 385" class="w-full h-[400px] overflow-visible">
  <defs>
    <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
      <path d="M1 1 L9 5 L1 9" fill="none" stroke="#12324f" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
    </marker>
    <marker id="arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
      <path d="M1 1 L9 5 L1 9" fill="none" stroke="#d62828" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
    </marker>
  </defs>
  <line x1="20" y1="300" x2="840" y2="300" stroke="#12324f" stroke-width="2" />
  <polygon points="40,300 40,280 170,300 300,300 430,255 560,265 690,214 820,104 820,300" fill="#1f6fb2" opacity=".12" />
  <polyline points="40,280 170,300 300,300 430,255 560,265 690,214 820,104" fill="none" stroke="#1f6fb2" stroke-width="4" stroke-linejoin="round" />
  <g fill="#1f6fb2" stroke="#fbf6ea" stroke-width="3">
    <circle cx="40" cy="280" r="7" /><circle cx="170" cy="300" r="7" /><circle cx="300" cy="300" r="7" />
    <circle cx="430" cy="255" r="8" fill="#d62828" /><circle cx="560" cy="265" r="7" /><circle cx="690" cy="214" r="7" />
    <circle cx="820" cy="104" r="9" fill="#d62828" />
  </g>
  <g style="font-size:15px" fill="#1d2733" text-anchor="middle">
    <text v-for="(y, i) in [2020, 2021, 2022, 2023, 2024, 2025, 2026]" :key="y" :x="40 + i * 130" y="325" style="font-weight:600">{{ y }}</text>
  </g>
  <g fill="white" stroke="#12324f" stroke-opacity=".15">
    <rect x="66" y="-14" width="248" height="188" rx="6" /><rect x="476" y="-14" width="248" height="188" rx="6" />
  </g>
  <image href="/images/pycon-id-bandung-sm.jpg" x="70" y="-10" width="240" height="180" preserveAspectRatio="xMidYMid slice" />
  <image href="/images/going-ohara-sm.jpg" x="480" y="-10" width="240" height="180" preserveAspectRatio="xMidYMid slice" />
  <g fill="none" stroke-width="2" stroke-linecap="round">
    <g stroke="#12324f" stroke-opacity=".55" marker-end="url(#arr)">
      <path d="M48 230 Q30 250 40 268" />
      <path d="M205 258 Q215 282 238 292" />
      <path d="M552 212 Q546 234 557 252" />
      <path d="M706 252 Q688 244 689 227" />
    </g>
    <g stroke="#d62828" marker-end="url(#arr-red)">
      <path d="M318 100 Q420 110 428 242" />
      <path d="M728 70 Q800 60 815 92" />
    </g>
  </g>
  <g style="font-size:15px" fill="#1d2733" text-anchor="middle">
    <text x="190" y="-24" style="font-weight:700" fill="#d62828">🎤 PyCon ID, Bandung</text>
    <text x="190" y="194">notebooks, charts</text>
    <text x="600" y="-24" style="font-weight:700" fill="#d62828">🎤 Going Ohara, Jogja</text>
    <text x="60" y="222">first scraper, CSV</text>
    <text x="190" y="252" opacity=".7">busy with life 😅</text>
    <text x="570" y="205">refactor into a package</text>
    <text x="752" y="268">v2: Pydantic, DuckDB</text><text x="752" y="288" style="font-weight:700" fill="#12324f">🌐 website live</text>
    <text x="795" y="200">weekly runs</text>
  </g>
</svg>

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
