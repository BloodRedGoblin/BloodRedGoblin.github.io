# Blazing Onslaught 4 – Guild Event Archive & Meta Dashboard

Interactive static web dashboard for analyzing **Blazing Onslaught 4** guild events (21 Rounds · 583 Runs · 46 Players), covering overall performance, boss mechanics, character/duo/team meta, leaderboard rankings, and run logs.

> **Live Dashboard:** The dashboard is hosted directly via **GitHub Pages**—no local installation is required to view or use it.

## Current Features (Trial Phase)

### 1. Overview (`js/tabs/overview.js`)

* **Key Insights:** Total guild damage, single best hit, average/median hit, and boss lifetime (round duration from first hit to kill across R2–R20).

* **Guild Rankings:** Top 5 players by default with a toggle to show all 46.

* **Carry Factor (Doughnut Chart):** Share of total guild damage with a stepper (`Top N`), single-player highlight, and head-to-head comparison.

* **Activity by Hour:** Switch between **24h Prime Time** and **5-Day Timeline** with timezone selector (default: `CET (UTC+1)`) and `24h`/`12h` toggle.

* **Round Breakdown:** Switch between **Hits** and **Damage** per round, optionally filtered by a single player.

### 2. Bosses & Stages (`js/tabs/stages.js`)

* Cards for **Chaka**, **Hol Horse**, **N'doul**, **Rubber Soul**, and **Pet Shop** showing stage screenshots, adds, weather, base stats, and guild averages.

* Lightbox modal with keyboard navigation (`←` / `→` / `Esc`) and collapsible **Boss Kit** breakdown.

### 3. Meta & Roster (`js/tabs/meta.js`)

* **Matrix View (Bubble Chart):** Plots **Pick Rate (%)** against **Avg Team DMG** and automatically groups characters or duos into four quadrants (*Meta Core*, *Niche Carry / Scaler*, *Staple Glue / Flex*, *Situational*).

* **Focus Mode:** Clicking a character (in the chart, quadrant, or table) filters Teams & Duos to that character.

* **Filter Bar:** Switch between **R10+ (Scaled)** and **All Rounds**, boss filter, `Min Runs` threshold, text search, and avatar toggle (persisted in `localStorage`).

* **Unified Roster Table** with three views:

  * **Characters:** Tier rating (S–D), role tag, Runs, Pick %, Avg DMG, Median (Min–Max on hover), Delta vs. guild average, Best Hit, and Kills.

  * **Teams (5-man):** Clean standard table with a sortable **`Runs`** column, Share, Avg DMG, Median, and Best Hit (with a "Show all" toggle beyond 60 entries).

  * **Duos:** Synergies including lift vs. expected average, Pick %, Avg DMG, Median, Best Hit, and enabler tag.

### 4. Leaderboard (`js/tabs/tables.js`)

* **Sortable by Column Header:** Click `Player`, `Runs`, `Total DMG`, `Avg DMG / Run`, `Best Hit`, or `Kills` to sort ascending/descending (`↑` / `↓`, default: `Total DMG` descending).

* **Positive Reinforcement (No Low-Sample Shaming):** All players remain visible; the top 3 in each category (`Total DMG`, `Avg DMG / Run`, `Best Hit`, `Kills`) independently earn **👑 Gold / 🥈 Silver / 🥉 Bronze** medals (ties are rewarded fairly).

* Filterable by boss, day, and player name.

### 5. Run Log (`js/tabs/tables.js`)

* **Sortable by Column Header:** Click `Day`, `Round`, `Boss`, `Player`, `Damage`, `Result`, or `Lineup`.

* Filterable by boss, day, Kill/No-Kill, and search by player or character.

* Displays the first 200 matches by default (along with the total count).

## Project Structure

```text
.
├── index.html              # Entry point, layout, tabs, stage modal & Chart.js CDN
├── README.md
├── css/
│   └── styles.css          # Dark-theme layout, tables, modals, badges & responsive rules
├── js/
│   ├── app.js              # Bootstrapping, filter dropdowns & tab navigation
│   ├── config.js           # EVENT_META, STAGE_CONFIG, CHARACTER_CONFIG & avatar mapping
│   ├── data.js             # EVENT_DATA (exported event runs)
│   ├── core/
│   │   ├── avatars.js      # Avatar caching, canvas rendering & raw-screenshot fallback crop
│   │   └── format.js       # Number/duration formatting, Chart.js helpers & timezone logic
│   └── tabs/
│       ├── overview.js     # Overview tab (KPIs, rankings, carry factor, activity & rounds)
│       ├── stages.js       # Bosses & Stages cards and lightbox modal
│       ├── meta.js         # Meta matrix, focus mode & unified roster table
│       └── tables.js       # Sortable Leaderboard (Top-3 medals) & Run Log
├── tools/
│   └── build_avatars.py    # Python (Pillow) script to generate 256×256 avatars from raw assets
└── assets/
    ├── avatars/            # Generated character avatars (*.png)
    ├── cards/              # Card assets
    ├── raw/                # Raw character screenshots / portraits (*.png)
    └── stages/             # Boss stage screenshots (chaka.jpg, hol_horse.jpg, ...)
```

## Optional: Local Development

You **do not** need to run anything locally just to use the dashboard—the hosted GitHub Page handles that automatically.

Only follow these steps if you want to **tweak the code, test changes locally, or experiment on your own**. Because this project uses ES Modules (`import`/`export`), serve it via a local web server instead of opening `index.html` directly via `file://`:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Optional: Asset Pipeline (`tools/build_avatars.py`)

If you want to rebuild standardized `256×256` character avatars from `assets/raw/` into `assets/avatars/` (requires `Pillow`):

```bash
python tools/build_avatars.py
```

Optional flags: `--raw-dir`, `--out-dir`, `--crops` (`tools/avatar_crops.json`), `--size`, and `--use-overrides`.

## Privacy & Deployment Notes

* **Static Hosting Limitation:** `index.html` includes `<meta name="robots" content="noindex, nofollow" />` to discourage search engine indexing, but client-side data (`js/data.js`) is always downloadable by anyone who can access the site.

* For restricted trial access with guild leaders and commanders, keep the GitHub repository **private** and deploy behind authentication (e.g., Cloudflare Pages + Access) or anonymize player names before publishing.

* **Timezone & Reset:** Daily boundaries follow the `05:00 AM` server reset; timestamps default to `CET (UTC+1)`.

* **Cache-Busting:** CSS and ES module imports currently use `?v=7`.

## Notes for the Trial Phase

* **Open Questions for Feedback (Leaders & Commanders):**

  * Handling of the **Run Log** (visibility / potential misuse vs. usefulness for lineup research)

  * Default sorting on the **Leaderboard** (`Total DMG` descending vs. alphabetical)

  * Fine-tuning thresholds for `Tier` & `Min Runs`