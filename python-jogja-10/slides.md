---
theme: default
title: One Piece of Data
info: Python Jogja 10th Anniversary — onepieceofdata.com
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
<img :src="$img('header.png')" class="mx-auto w-[70%]" />

<div class="text-2xl pt-6 text-[var(--navy)]">From a BeautifulSoup script to a weekly Python pipeline</div>

<div class="pt-6 opacity-70">Ismail Sunni · Python Jogja 10th Anniversary · December 2026</div>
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
- Admin Telegram @ QGIS ID
- Presenter kuis @ Python Jogja
- <carbon-logo-github class="inline-block align-[-0.15em]" /> <ri-twitter-x-fill class="inline-block align-[-0.15em]" /> @ismailsunni
- <carbon-earth class="inline-block align-[-0.15em]" /> [ismailsunni.id](https://ismailsunni.id)

</div>
<img :src="$img('images/me.jpg')" class="w-64 h-64 mx-auto rounded-full object-cover border-6 border-white shadow-xl" />
</div>


<!--
30 seconds. Macul at Camptocamp, QGIS, and yes, the kuis presenter.
-->

---

# What is One Piece?

<div class="relative h-[400px]">
  <div v-click.hide="2" class="absolute inset-0 flex justify-center">
    <div class="relative">
      <img :src="$img('images/one-peace.jpg')" class="h-[380px] rounded-xl shadow-xl" />
      <div v-click="1" class="absolute inset-0 flex items-center justify-center">
        <div class="stamp">NO</div>
      </div>
    </div>
  </div>
  <div v-click="2" class="absolute inset-0 flex items-center justify-center">
    <img v-for="(v, i) in [92, 100, 104, 108, 111, 115]" :key="v" :src="$img(`images/covers/o${v}.jpg`)"
      class="h-[280px] rounded-lg shadow-xl border-4 border-white -mx-6"
      :style="{ transform: `rotate(${(i - 2.5) * 6}deg) translateY(${Math.abs(i - 2.5) * 14}px)`, zIndex: i }" />
  </div>
</div>


<!--
Click 1: "No, not One Peace." Click 2: the real covers. Ask who reads One Piece, show of hands.
-->

---

# One Piece in numbers

<div class="grid grid-cols-3 gap-5 pt-2 text-center">
  <div class="card"><div class="stat">1997</div><div class="pt-2 opacity-70">first chapter, still running</div></div>
  <div class="card"><div class="stat">1,200</div><div class="pt-2 opacity-70">chapters</div></div>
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
    <img :src="$img('images/chapter-863.jpg')" class="absolute inset-0 h-full w-full object-cover" />
    <img v-click="1" :src="$img('images/all-characters-2026.jpg')" class="absolute inset-0 h-full w-full object-contain bg-[var(--navy)]" />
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
    <figure class="photo"><img :src="$img('images/impact/flag-indonesia.jpg')" class="object-[65%_0%]" /><figcaption>🇮🇩 Pati, Indonesia</figcaption></figure>
    <figure class="photo"><img :src="$img('images/impact/flag-philippines.jpg')" /><figcaption>🇵🇭 Manila, Philippines</figcaption></figure>
  </div>
  <div class="text-xs pt-2 opacity-70">Also 🇳🇵 Nepal · 🇲🇬 Madagascar · 🇲🇦 Morocco · 🇵🇪 Peru</div>
</div>
<div>
  <div class="kicker mb-2">🏅 Luffy's "Gear Second" at the Olympics</div>
  <figure class="photo photo-wide"><img :src="$img('images/impact/tentoglou-gear-2.jpg')" /><figcaption>🇬🇷 Miltiadis Tentoglou, before winning long jump gold, Tokyo 2020</figcaption></figure>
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
  <div class="card !py-2.5 !px-3 whitespace-nowrap">🏴‍☠️ When will we find One Piece?</div>
</div>

<v-click>

<div class="pt-6 text-center text-lg">
The answers are in the <strong>One Piece Fandom Wiki</strong>, spread across thousands of messy pages.<br>
<span class="inline-block pt-3 text-2xl font-bold text-[var(--red)]">→ So I reached for Python.</span>
</div>

</v-click>


<!--
These are real fan debates. A re-read cannot answer them; data can. Click: "So I reached for Python."
-->

---

# The source: One Piece Wiki

<div class="grid grid-cols-[2fr_3fr] gap-8">
<div class="browser h-[400px]">
  <div class="browser-bar"><i /><i /><i /><span>onepiece.fandom.com</span></div>
  <div class="overflow-y-auto flex-1"><img :src="$img('images/wiki-luffy-infobox.png')" class="w-full" /></div>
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

<div class="kicker">The idea, live</div>

# Every character in one table

<div class="browser">
  <div class="browser-bar"><i /><i /><i /><span>onepieceofdata.com/characters</span></div>
  <div class="overflow-hidden" style="width:868px;height:350px">
    <iframe src="https://onepieceofdata.com/characters" class="border-0" style="width:1290px;height:1000px;transform:scale(0.673) translateY(-235px);transform-origin:0 0" />
  </div>
</div>

<!--
The idea from the previous slide, live: 1,500+ characters with region, status, appearances, sagas, covers, first/last chapter, bounty, age. Sortable, filterable, searchable.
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
<img v-click="1" :src="$img('images/luffy-python.jpg')" class="h-[370px] w-full object-cover object-[50%_50%] rounded-lg shadow-lg" />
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
  <image :href="$img('images/pycon-id-bandung-sm.jpg')" x="70" y="-10" width="240" height="180" preserveAspectRatio="xMidYMid slice" />
  <image :href="$img('images/going-ohara-sm.jpg')" x="480" y="-10" width="240" height="180" preserveAspectRatio="xMidYMid slice" />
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
2023 at PyCon ID Bandung: plan was BeautifulSoup + notebooks; reality was slow, inconsistent, incomplete data ("ya sudahlah").
Punchline: a script on my laptop → a pipeline that runs every week.
-->

---

# Architecture

<div class="flex items-center gap-2 -mt-2 text-base">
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
  <div class="border-2 border-dashed border-[var(--navy)] rounded-xl p-2 pt-1 bg-white/50 w-36">
    <div class="kicker text-center mb-1 !text-[0.65rem]">Outputs</div>
    <div class="flex flex-col gap-1.5 text-sm">
      <div class="box !py-1">🌐 Website</div>
      <div class="box !py-1">🎮 Games</div>
      <div class="box !py-1">📝 Content</div>
      <div class="box !py-1">📦 DuckDB</div>
    </div>
  </div>
</div>

<div class="grid grid-cols-2 gap-5 pt-5 text-sm [&_li]:!my-1">
<div v-click class="card !p-4">
  <div class="kicker">✅ Parse + validate</div>
  <ul class="!mt-1">
    <li><strong>Pydantic</strong> per row: chapter &gt; 0, name not empty</li>
    <li><strong>Complete?</strong> Every chapter from 1 to the latest exists</li>
    <li><strong>Shrunk?</strong> 2% fewer rows than last week fails the run</li>
  </ul>
</div>
<div v-click class="card !p-4">
  <div class="kicker">🛠️ Post-process</div>
  <ul class="!mt-1">
    <li>Status "Destroyed"? <strong>Not a character</strong>, it's the Going Merry</li>
    <li><code>Gomu Gomu no Mi (Hito Hito no Mi, Model: Nika)</code> → one fruit; Blackbeard → two</li>
    <li><code>Grand Line (Dressrosa)</code> → region <strong>New World</strong></li>
    <li><strong>Importance tier</strong> S–D: appearances, sagas, bounty…</li>
  </ul>
</div>
</div>

<!--
Python does all the data work; the website only reads from Supabase.
The DuckDB file is published every week as a GitHub release: github.com/ismailsunni/onepieceofdata/releases. Grab it and query it yourself.
Validation came from the missing-chapters war story (later).
-->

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

<div v-click class="pt-6 flex justify-center">
  <ClaudeSpinner />
</div>


<!--
One line per row, do not read the table. Click: the spinner. "Yes, Claude helped write a lot of this."
-->

---
layout: section
---

# Under the hood
## three decisions, up close

---

<div class="kicker">Decision 1 · MediaWiki API + tenacity</div>

# Scraping politely

<div class="grid grid-cols-[3fr_2fr] gap-8 items-center">

```python
@retry(
    stop=stop_after_attempt(3),
    wait=wait_exponential(multiplier=1, min=2, max=10),
    retry=retry_if_exception_type(
        (urllib3.exceptions.HTTPError, Exception)  # 🙈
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


<!--
Cloudflare blocked the old scraper; the official API is allowed and stable. The 🙈: catching Exception makes the HTTPError redundant. I know.
-->

---

<div class="kicker">Decision 2 · Pydantic</div>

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


<!--
Bad data fails at the boundary, before it reaches a chart.
-->

---

<div class="kicker">Decision 3 · DuckDB → Supabase</div>

# DuckDB: the source of truth

<div class="grid grid-cols-[3fr_2fr] gap-8 items-center">

```sql
-- Who appears the most?
SELECT character, count(*) AS chapters
FROM coc  -- character of chapter: 27,098 rows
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


<!--
One file, no server. The weekly run restores the last snapshot from a GitHub release.
-->

---
layout: section
---

<div class="grid grid-cols-[1fr_1.3fr] gap-10 items-center text-left">
<div>

# Messy data
## where being a fan matters

</div>
<img :src="$img('images/messi-mural.jpg')" class="rounded-xl shadow-2xl" />
</div>

<div class="absolute bottom-3 right-14 text-[0.55rem] opacity-50">TV BOY mural, Barcelona · photo: Aniol (CC BY-SA 4.0)</div>

<!--
Messi, messy. Sorry. (TV BOY's "Barcelona, I'll be back" mural.)
-->

---

# One character, many names

<div class="grid grid-cols-3 gap-4">
<div class="card !p-4">
  <div class="kicker">🎭 Disguises & code names</div>
  <div class="text-xs opacity-60 pb-2">wiki: separate pages, one person</div>
  <div class="flex flex-col gap-1.5 text-sm">
    <div><code>"Lucy"</code> → Sabo</div>
    <div><code>Corazon</code> → Donquixote Rosinante</div>
    <div><code>Mr._1</code> → Daz Bonez</div>
    <div><code>Fake_Luffy</code> → Demalo Black</div>
    <div><code>Bull_Masked_Man</code> → Rob Lucci</div>
    <div><code>Brahm · Arrow · Hyota</code> → Barrel</div>
  </div>
</div>
<div class="card !p-4">
  <div class="kicker">✍️ Typos</div>
  <div class="text-xs opacity-60 pb-2">wiki: links to the wrong spelling</div>
  <div class="flex flex-col gap-1.5 text-sm">
    <div><code>Belldonna</code> → Belladonna</div>
    <div><code>Dalmation</code> → Dalmatian</div>
    <div><code>Collun</code> → Colon</div>
    <div><code>Dogura</code> → Dogra</div>
    <div><code>Bellemere</code> → Bell-mère</div>
    <div><code>Bentham\u200e</code> → Bentham 👻</div>
  </div>
</div>
<div class="card !p-4">
  <div class="kicker">🗳️ Poll vs wiki</div>
  <div class="text-xs opacity-60 pb-2">2026 poll: official romanization</div>
  <div class="flex flex-col gap-1.5 text-sm">
    <div><code>ALADDIN</code> → Aladine</div>
    <div><code>DAEDALUS</code> → Daidalos</div>
    <div><code>CUB</code> → Kabu</div>
    <div><code>SPEED JIL</code> → Speed Jiru</div>
    <div class="flex items-center gap-1.5"><code>MERRY</code> → <img :src="$img('images/faces/merry.png')" class="w-6 h-6 rounded-full" /> Merry, the butler</div>
    <div class="flex items-center gap-1.5"><code>GOING MERRY</code> → <img :src="$img('images/faces/going-merry.png')" class="w-6 h-6 rounded-full" /> the ship 🚢</div>
  </div>
</div>
</div>

<div v-click class="pt-5 text-center text-base">
<strong>185</strong> aliases + <strong>32</strong> poll overrides, kept as JSON. Only a fan knows that…
<div class="flex justify-center gap-8 pt-3">
  <div v-for="[img, a, b] in [['usopp', 'Sogeking', 'Usopp'], ['denjiro', 'Kyoshiro', 'Denjiro'], ['law', 'Trafalgar Law', 'Trafalgar D. Water Law']]" :key="img" class="flex items-center gap-3 text-left">
    <img :src="$img(`images/faces/${img}.png`)" class="w-16 h-16 rounded-full object-cover bg-white shadow" />
    <div class="leading-tight"><span class="opacity-70">{{ a }} is</span><br><strong>{{ b }}</strong></div>
  </div>
</div>
</div>

<!--
data/character_aliases.json: 185 entries; `make merge-characters` moves appearances to the real character.
data/poll_overrides.json: 32 poll names that fuzzy matching couldn't resolve. Going Merry (the ship) ranked #45 in the 2026 poll; Merry (Kaya's butler, the one who gave the ship) ranked #493. Same word, very different entities.
-->

---

# Real data breaks your regex

<div class="grid grid-cols-[3fr_2fr] gap-6 pt-2">
<div class="card text-base">

### 💰 Bounties
- `if name == "Buggy": bounty = 3_189_000_000` 😅
- Marines get stars: `At least ★★★★★ (500,000,000)`
- Switching sides: Jango, pirate ¥9M → Marine "at least ¥1M"
- History: Luffy has **7** bounties in one field

</div>
<div class="card text-base">

### 🩸 Blood types <span class="text-base font-normal opacity-60">raw values</span>
- `F`, `S`, `X`, `XF`
- `S (RH-)`
- `X (, Green Blood, )`
- `Bas: X, And: XF, Kerville: F` 🤔

</div>
</div>


<!--
Buggy: when the data is too messy, hardcode it. Jango: same field holds his Marine rating and old pirate bounty. Baskerville: three heads, three blood types.
-->

---

# Why not just ask AI?

<div class="grid grid-cols-2 gap-5 pt-1">
<div class="card !p-4 border-t-4 border-[var(--straw)]">
  <div class="kicker">🐍 Python + rules</div>
  <div class="text-sm opacity-70 pb-2">for structured fields: infobox, chapter lists</div>
  <ul class="text-base !mt-0 [&_li]:!my-1">
    <li><strong>Exact:</strong> a bounty is a number, not a guess</li>
    <li><strong>Repeatable:</strong> same wiki → same rows, every Monday</li>
    <li><strong>Testable:</strong> Pydantic + <code>pytest</code>, diff week to week</li>
    <li><strong>Free and fast:</strong> 1,200 chapters, no tokens</li>
  </ul>
</div>
<div class="card !p-4 border-t-4 border-[#d97757]">
  <div class="kicker !text-[#d97757]">🤖 LLM</div>
  <div class="text-sm opacity-70 pb-2">for prose: what happens in a chapter</div>
  <ul class="text-base !mt-0 [&_li]:!my-1">
    <li><strong>Story graph:</strong> who fights, allies, betrays whom</li>
    <li><strong>Chat:</strong> ask the data in plain language</li>
    <li><strong>Writing the code</strong> (✻ Bamboozling…)</li>
    <li>Output still goes through a validation gate</li>
  </ul>
</div>
</div>

<div class="pt-2 text-center text-sm opacity-80">🎤 More in the afternoon session: Sigit, <em>"Web Scraping di Era LLM dan Agentic AI"</em></div>

<div v-click class="pt-3 text-center text-lg">
"How many chapters is Luffy in?" An LLM <em>estimates</em>. SQL <em>counts</em>: <strong>1,022 of 1,200</strong>.
</div>

<div v-click class="pt-3 flex justify-center">
  <div class="bg-[#d97757] text-white rounded-xl px-7 py-2 shadow-lg -rotate-1 text-center leading-tight">
    <div class="text-base">💸 But the <strong class="!text-white">Claude API</strong> is expensive. The story graph alone:</div>
    <div class="text-3xl font-bold pt-1">150+ USD ≈ one month of UMR Jogja</div>
  </div>
</div>

<!--
Counting and aggregating is a database job. LLMs are great at reading prose, bad at exact counts over 27k rows.
Story graph: graph/anthropic_extract.py and llm_extract.py, triples checked by _valid_triple. Chat: rag/.
Luffy count from coc table, Dec 2026.
-->

---
layout: section
---

# Lessons learned

---

# War story: the missing 11 chapters

<div class="kicker -mt-2 mb-4">Last Tuesday 😱</div>

<v-clicks>

- Google Search Console: `/chapters/1188` → **404**
- The wiki moved chapters 1180–1190 into the new **volume 116**
- My script computed the last volume from **stale** data → only scraped up to 115
- Inserting the chapters → foreign key error
- The code logged it and moved on → the sync deleted them
- The run still reported ✅ **success**

</v-clicks>


<!--
Context first: it runs every Monday 22:00 WIB; new chapter → scrape → validate → DB release → sync Supabase → rebuild site. Never "done".
Tell it like a detective story, one click per clue. Pause on the last one: it still said success.
-->

---

# Lesson: fail loudly

<div class="grid grid-cols-2 gap-5">
<div>
<div class="kicker pb-1">Before</div>

```python
for ch in chapters:
    try:
        insert(ch)
    except Exception as e:
        log.error(f"{ch}: {e}")
        continue  # 🙈 still "success"
```

</div>
<div v-click>
<div class="kicker pb-1">After · validate_scrape.py, simplified</div>

```python
missing = set(range(1, last + 1)) - seen
if missing:
    errors.append(f"{len(missing)} missing")
if new < old * 0.98:
    errors.append(f"{name} shrank")
if errors:
    sys.exit(1)  # 🚨 no sync
```

</div>
</div>

<div class="pt-5 text-center text-lg">A partial database is <strong>never</strong> synced. Logs nobody reads are not monitoring.</div>

<!--
The fix runs before release and sync: every chapter 1..latest must exist, and no data file may shrink more than 2% vs the last commit.
Pydantic Q&A: `characters: list[str] = []` is safe, Pydantic copies defaults per instance.
-->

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

<div class="kicker">🔁 Who keeps coming back?</div>

# One-arc wonders

<div class="browser h-[370px]">
  <iframe src="https://onepieceofdata.com/embed/insights/wonders-distribution" class="w-full border-0" />
</div>

---

<div class="kicker">💰 How are bounties spread?</div>

# Bounty as power level

<div class="browser h-[370px]">
  <iframe src="https://onepieceofdata.com/embed/insights/bounty-distribution" class="w-full border-0" />
</div>

---

<div class="kicker">👻 Who vanished the longest?</div>

# Longest disappearances

<div class="browser h-[370px]">
  <iframe src="https://onepieceofdata.com/embed/insights/gap-analysis" class="w-full border-0" />
</div>

---

<div class="kicker">😭 The last fan question</div>

# When will we find the One Piece?

<div class="grid grid-cols-2 gap-3 text-sm -mt-2">
  <div class="card !p-3">
    <div class="kicker">Signal 1 · The rate</div>
    <div class="font-bold text-[var(--navy)] pb-1.5">Oda found his floor</div>
    <div class="flex gap-1.5 text-center text-xs">
      <div v-for="[w, r] in [[26, '33.1'], [52, '33.5'], [104, '33.7'], [156, '33.4'], [260, '34.2']]" :key="w" class="flex-1 rounded bg-[var(--paper)] py-1"><div class="opacity-60">last {{ w }}</div><div class="font-bold text-sm">{{ r }}</div></div>
    </div>
    <div class="text-xs opacity-60 pt-1.5">chapters/year over the last N chapters. Forecast at the slowest: <strong>33.1</strong></div>
  </div>
  <div class="card !p-3">
    <div class="kicker">Signal 2 · Arc inflation</div>
    <div class="font-bold text-[var(--navy)] pb-1.5">Arcs keep getting longer</div>
    <div class="grid grid-cols-[5.5rem_1fr_2.2rem] gap-x-2 gap-y-0.5 items-center text-xs">
      <div class="contents"><span class="text-right opacity-70">ch 1–300</span><div class="h-2.5 rounded-r bg-[var(--ocean)]" style="width:31%"></div><span class="opacity-70">23.2</span></div>
      <div class="contents"><span class="text-right opacity-70">ch 301–600</span><div class="h-2.5 rounded-r bg-[var(--ocean)]" style="width:37%"></div><span class="opacity-70">27.3</span></div>
      <div class="contents"><span class="text-right opacity-70">ch 601–900</span><div class="h-2.5 rounded-r bg-[var(--ocean)]" style="width:81%"></div><span class="opacity-70">60.0</span></div>
      <div class="contents"><span class="text-right opacity-70">ch 901–1200</span><div class="h-2.5 rounded-r bg-[var(--red)]" style="width:100%"></div><span class="font-bold text-[var(--red)]">74.5</span></div>
    </div>
    <div class="text-xs opacity-60 pt-1.5">average chapters per arc · Wano alone: 149 chapters, 4.1 years</div>
  </div>
  <div class="card !p-3">
    <div class="kicker">Signal 3 · Saga size</div>
    <div class="font-bold text-[var(--navy)] pb-1.5">The Final Saga is already huge</div>
    <div class="grid grid-cols-[5.5rem_1fr_2.2rem] gap-x-2 gap-y-0.5 items-center text-xs">
      <div class="contents"><span class="text-right opacity-70">Wano</span><div class="h-2.5 rounded-r bg-[var(--ocean)]" style="width:100%"></div><span class="opacity-70">149</span></div>
      <div class="contents"><span class="text-right opacity-70">Dressrosa</span><div class="h-2.5 rounded-r bg-[var(--ocean)]" style="width:99%"></div><span class="opacity-70">148</span></div>
      <div class="contents"><span class="text-right opacity-70">Final</span><div class="h-2.5 rounded-r bg-[var(--red)]" style="width:96%"></div><span class="font-bold text-[var(--red)]">143</span></div>
      <div class="contents"><span class="text-right opacity-70">Water 7</span><div class="h-2.5 rounded-r bg-[var(--ocean)]" style="width:93%"></div><span class="opacity-70">139</span></div>
      <div class="contents"><span class="text-right opacity-70">average</span><div class="h-2.5 rounded-r bg-[var(--ocean)]" style="width:71%"></div><span class="opacity-70">106</span></div>
    </div>
    <div class="text-xs opacity-60 pt-1.5">3rd longest saga ever, and nowhere near done</div>
  </div>
  <div class="card !p-3">
    <div class="kicker">Signal 4 · Endgame tell</div>
    <div class="font-bold text-[var(--navy)] pb-1.5">He stopped opening threads</div>
    <div class="grid grid-cols-[5.5rem_1fr_2.2rem] gap-x-2 gap-y-0.5 items-center text-xs">
      <div class="contents"><span class="text-right opacity-70">Dressrosa</span><div class="h-2.5 rounded-r bg-[var(--ocean)]" style="width:100%"></div><span class="opacity-70">3.8</span></div>
      <div class="contents"><span class="text-right opacity-70">Zou</span><div class="h-2.5 rounded-r bg-[var(--ocean)]" style="width:68%"></div><span class="opacity-70">2.6</span></div>
      <div class="contents"><span class="text-right opacity-70">Whole Cake</span><div class="h-2.5 rounded-r bg-[var(--ocean)]" style="width:63%"></div><span class="opacity-70">2.4</span></div>
      <div class="contents"><span class="text-right opacity-70">Wano</span><div class="h-2.5 rounded-r bg-[var(--ocean)]" style="width:26%"></div><span class="opacity-70">1.0</span></div>
      <div class="contents"><span class="text-right opacity-70">Egghead</span><div class="h-2.5 rounded-r bg-[var(--ocean)]" style="width:39%"></div><span class="opacity-70">1.5</span></div>
      <div class="contents"><span class="text-right opacity-70">Elbaph</span><div class="h-2.5 rounded-r bg-[var(--red)]" style="width:11%"></div><span class="font-bold text-[var(--red)]">0.4</span></div>
    </div>
    <div class="text-xs opacity-60 pt-1.5">new major characters per 10 chapters · closing, not opening</div>
  </div>
</div>

<!--
Finding the One Piece = the story is (almost) over, so this is "when does it end", said nicely.
Recomputed on the db-chapter-1200 snapshot (Nov 30, 2026); the Instagram carousel used data through ch. 1190.
Signal 1: chapters/year over the last 26, 52, 104, 156, 260 chapters.
Signal 2: mean arc length, arcs grouped by start chapter into four equal slices of 1–1200.
Signal 3: saga lengths from the saga table; average of finished sagas ≈ 106.
Signal 4: characters whose first appearance is in the arc and importance tier S/A/B, per 10 chapters (arcs ≥ 20 chapters, Dressrosa onward).
-->

---

# So… how many chapters left?

<div class="grid grid-cols-[3fr_2fr] gap-8">
<div class="flex flex-col gap-2.5 text-base">
  <div class="text-sm opacity-70">Each scenario is a different structure, converted to a date at 33.1 chapters/year</div>
  <div class="flex items-center gap-3 "><span class="flex-1">Elbaph wraps, one short finale</span><span class="font-mono text-xs opacity-60">ch 1290</span><span class="w-12 text-right font-bold text-[var(--red)]">2029</span></div>
  <div class="h-1 rounded bg-[#ece3cc] -mt-1.5"><div class="h-1 rounded bg-[var(--straw)]" style="width:30%"></div></div>
  <div class="flex items-center gap-3 "><span class="flex-1">Final Saga = 2× Wano</span><span class="font-mono text-xs opacity-60">ch 1355</span><span class="w-12 text-right font-bold text-[var(--red)]">2031</span></div>
  <div class="h-1 rounded bg-[#ece3cc] -mt-1.5"><div class="h-1 rounded bg-[var(--straw)]" style="width:51%"></div></div>
  <div class="flex items-center gap-3 font-bold text-[var(--ocean)]"><span class="flex-1">▸ Elbaph + 2 major arcs + epilogue</span><span class="font-mono text-xs opacity-60">ch 1385</span><span class="w-12 text-right font-bold text-[var(--ocean)]">2032</span></div>
  <div class="h-1 rounded bg-[#ece3cc] -mt-1.5"><div class="h-1 rounded bg-[var(--ocean)]" style="width:61%"></div></div>
  <div class="flex items-center gap-3 "><span class="flex-1">Elbaph + 3 major arcs</span><span class="font-mono text-xs opacity-60">ch 1429</span><span class="w-12 text-right font-bold text-[var(--red)]">2033</span></div>
  <div class="h-1 rounded bg-[#ece3cc] -mt-1.5"><div class="h-1 rounded bg-[var(--straw)]" style="width:75%"></div></div>
  <div class="flex items-center gap-3 "><span class="flex-1">Final Saga = 3× Wano</span><span class="font-mono text-xs opacity-60">ch 1504</span><span class="w-12 text-right font-bold text-[var(--red)]">2036</span></div>
  <div class="h-1 rounded bg-[#ece3cc] -mt-1.5"><div class="h-1 rounded bg-[var(--straw)]" style="width:100%"></div></div>
  <div class="text-xs opacity-60 pt-1">Elbaph ends ~ch 1207 · a post-timeskip major arc ≈ 74 chapters · epilogue ≈ 30</div>
</div>
<div v-click class="card !p-5 text-center flex flex-col justify-center">
  <div class="kicker">The verdict</div>
  <div class="font-[Bricolage_Grotesque] font-extrabold text-7xl text-[var(--ocean)] leading-none py-2">2032</div>
  <div class="text-sm opacity-70">realistic band 2031–2034</div>
  <div class="flex justify-center gap-4 pt-3 text-sm"><div><div class="stat !text-2xl">~1385</div>final chapter</div><div><div class="stat !text-2xl">~185</div>to go</div></div>
  <div class="text-xs pt-3 text-left border-l-4 border-[var(--straw)] pl-2">Every estimate so far, including Oda's "about five more years", landed <strong>short</strong>. Treat 2032 as a floor; bet on <strong>2033</strong>.</div>
</div>
</div>

<!--
Rate barely matters; the arc count is everything.
Weak link: the pick implies a Final Saga of ~328 chapters, 2.2× Wano, the longest saga Oda has finished.
Full version: the onepieceofdata Instagram carousel.
-->

---

# Games

<div class="grid grid-cols-[auto_1fr_9rem] gap-5 items-center">
<div class="relative">
  <img :src="$img('images/poneglyph.png')" class="h-[390px] rounded-xl shadow-xl border-4 border-white" />
  <div class="absolute -top-3 -left-3 bg-[var(--red)] text-white text-xs font-bold rounded-full px-3 py-1 shadow">🧩 Poneglyph · daily</div>
</div>
<div>
  <div class="text-sm opacity-70 pb-2">Swap the scrambled tiles back into character names. And 6 more:</div>
  <div class="grid grid-cols-2 gap-2 text-sm">
    <div class="card !p-2"><strong>Mystery Character</strong><div class="text-xs opacity-70">daily, 8 guesses, compare stats</div></div>
    <div class="card !p-2"><strong>Chop-Chop Hangman</strong><div class="text-xs opacity-70">daily name, letter by letter</div></div>
    <div class="card !p-2"><strong>Guess the Character</strong><div class="text-xs opacity-70">portrait quiz, timed</div></div>
    <div class="card !p-2"><strong>Who Am I?</strong><div class="text-xs opacity-70">progressive hints</div></div>
    <div class="card !p-2"><strong>One-Chapter Wonders</strong><div class="text-xs opacity-70">where did they show up?</div></div>
    <div class="card !p-2"><strong>Name Them All</strong><div class="text-xs opacity-70">every character in an arc</div></div>
  </div>
</div>
<div class="text-center">
  <img :src="$img('images/qr-games.png')" class="w-36 mx-auto rounded-lg shadow" />
  <div class="pt-2 text-xs font-semibold">onepieceofdata.com/games</div>
  <div class="pt-4 text-lg font-bold text-[var(--red)] -rotate-3">It's actually more fun than it looks 😄</div>
</div>
</div>

<!--
"And since we have the data… games." Every game reads the character and chapter tables. Poneglyph, Mystery Character and Chop-Chop are daily.
Screenshot: today's Poneglyph (East Blue). Invite people to scan and try it during the break.
-->

---

# And there's more on the site

<div class="text-base pb-3 -mt-2"><strong class="text-[var(--red)]">35 charts</strong> and <strong class="text-[var(--red)]">7 interactive tools</strong>, all from the same DuckDB file</div>

<div class="grid grid-cols-5 gap-2.5">
  <div class="card !p-3">
    <div class="kicker !text-[0.7rem] pb-1">💰 Bounty & power</div>
    <div class="flex flex-col gap-0.5 text-xs"><div>Top 10 highest bounties</div><div>Bounty distribution by power tier</div><div>Bounty jumps</div><div>Bounty vs appearance count</div><div>Age vs bounty</div><div>Bounty by region</div><div>Bounty tier by blood type</div></div>
  </div>
  <div class="card !p-3">
    <div class="kicker !text-[0.7rem] pb-1">👀 Appearances</div>
    <div class="flex flex-col gap-0.5 text-xs"><div>Longest disappearances</div><div>One-arc wonders vs recurring cast</div><div>Most consistent presence</div><div>Appearance concentration</div><div>Main character moments</div><div>Top characters per arc / saga</div></div>
  </div>
  <div class="card !p-3">
    <div class="kicker !text-[0.7rem] pb-1">📖 Story & publication</div>
    <div class="flex flex-col gap-0.5 text-xs"><div>Saga pacing comparison</div><div>Cast complexity over time</div><div>New vs returning per arc / saga</div><div>Cumulative character debuts</div><div>Yearly publication statistics</div><div>Interactive story timeline</div></div>
  </div>
  <div class="card !p-3">
    <div class="kicker !text-[0.7rem] pb-1">🌍 World & covers</div>
    <div class="flex flex-col gap-0.5 text-xs"><div>Origin region distribution</div><div>Blood type distribution</div><div>Age distribution by status</div><div>Largest crews & organizations</div><div>Crew loyalty vs turnover</div><div>Cover stars · covers vs story</div></div>
  </div>
  <div class="card !p-3">
    <div class="kicker !text-[0.7rem] pb-1">🧭 Interactive tools</div>
    <div class="flex flex-col gap-0.5 text-xs"><div>Character network</div><div>Story graph</div><div>Character timeline</div><div>Character compare</div><div>Appearance race</div><div>Chapter release predictor</div><div>Word clouds</div></div>
  </div>
</div>

<div class="pt-4 text-center text-sm opacity-80">onepieceofdata.com/analytics · plus a data quality page that admits what's missing</div>

<!--
Don't read the list. Point at a few: story graph, character network, release predictor. "Everything I wondered about, one chart each."
-->

---

# Content: reels & carousels

<div class="flex items-center justify-between gap-4">
<div class="browser">
  <div class="browser-bar"><i /><i /><i /><span>viz.onepieceofdata.com</span></div>
  <div class="overflow-hidden" style="width:640px;height:380px">
    <iframe src="https://viz.onepieceofdata.com/#TopBounties" class="border-0" style="width:1280px;height:760px;transform:scale(0.5);transform-origin:0 0" />
  </div>
</div>
<div class="text-center w-[9rem]">
  <img :src="$img('images/ig-avatar.png')" class="w-32 h-32 mx-auto rounded-full shadow" />
  <div class="pt-2 text-base font-bold">@onepieceofdata</div>
  <div class="text-xs opacity-70 pb-3">on Instagram</div>
  <img :src="$img('images/qr-instagram.png')" class="w-32 mx-auto rounded-lg shadow" />
</div>
</div>

<!--
The Studio (viz.onepieceofdata.com) builds every reel and carousel; every chart, ranking and number comes straight from the DuckDB data.
Live page: click a reel to play it right on the slide. The ending analysis was a carousel too.
-->

---

# Takeaways <span class="text-[var(--red)] text-2xl align-middle">(fafifu was wes wos)</span>

<div class="grid grid-cols-[2fr_3fr] gap-x-4 gap-y-4 pt-2">
  <div class="card !p-4 font-semibold text-[var(--navy)] flex items-center gap-3"><span class="kicker">01</span>Build something around a thing you love</div>
  <div class="card !p-4 text-base !bg-[#fcefc4] flex items-center"><div>2020 → today: a BeautifulSoup script became a weekly pipeline and a website. Still fun after 6 years.</div></div>
  <div class="card !p-4 font-semibold text-[var(--navy)] flex items-center gap-3"><span class="kicker">02</span>Fail loudly</div>
  <div class="card !p-4 text-base !bg-[#fcefc4] flex items-center"><div><code>except: continue</code> reported ✅ success while 11 chapters vanished. Last Tuesday.</div></div>
  <div class="card !p-4 font-semibold text-[var(--navy)] flex items-center gap-3"><span class="kicker">03</span>Domain knowledge shapes the data model</div>
  <div class="card !p-4 text-base !bg-[#fcefc4] flex items-center"><div>Only a fan knows <strong>Sogeking is Usopp</strong>: 185 aliases no library would guess.</div></div>
</div>


<!--
Point back to each scene: the journey, last Tuesday, Sogeking.
-->

---
layout: center
class: end-slide text-center
---

# Still looking for the One Piece

<div class="text-2xl opacity-90">Haven't found it yet, but I'm having a lot of fun on the way. 🏴‍☠️</div>

<div class="flex items-center justify-center gap-8 pt-6">
  <img :src="$img('images/qr-onepieceofdata.png')" class="w-36 h-36 rounded-lg bg-white p-2" />
  <div class="text-left">
    <div class="text-2xl">onepieceofdata.com</div>
    <div class="pt-4 opacity-80">Thank you! · @ismailsunni</div>
  </div>
</div>

<!--
Close on the One Piece: still looking, having fun. Scan the QR. Then Q&A: "Why not scrape with AI?", hosting cost, is the data open, can I contribute.
-->

