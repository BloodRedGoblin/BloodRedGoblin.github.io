# Blazing Onslaught 4 – Guild Companion

An interactive, mobile-friendly guild companion for **Blazing Onslaught 4**. It combines guild event analytics, team discovery, character reference data, build planning and performance analysis in one static web application.

The dashboard is designed to help guild members understand event performance, explore team compositions, compare character usage and plan their own loadouts.

**Live Dashboard:** [Open the Guild Companion](https://bloodredgoblin.github.io/BloodRedGoblin.github.io/)

---

## Features

### 1. Overview & Guild Analytics

A consolidated view of the guild's event performance.

- **Key Insights:** Total guild damage, best individual hit, average and median damage, recorded boss kills and boss lifetime.
- **Guild Rankings:** Player rankings by total damage, with an option to display the full roster.
- **Carry Factor:** Visualizes each player's share of total guild damage. Includes adjustable Top-N views, individual player highlights and head-to-head comparisons.
- **Activity Analysis:** Explore activity by hour, either as a 24-hour prime-time distribution or a multi-day timeline.
- **Timezone Selection:** Adjust the displayed time to different time zones.
- **Round Breakdown:** Compare hits or damage per round, with optional player filtering.

### 2. Teams & Bosses

An interactive team finder for exploring recorded team compositions.

- Select a boss and build a team using up to five character slots.
- Filter recorded teams by selected characters.
- Explore compatible team compositions based on actual event data.
- Compare teams by player-adjusted performance and number of recorded runs.
- Inspect boss information, stage effects and relevant mechanics.
- Send a selected team directly to the Loadout Builder.

The team finder uses historical event data rather than theoretical team simulations. A recommended team is therefore a team supported by recorded runs, not necessarily the mathematically optimal possible composition.

### 3. Character Database

A searchable reference for the available characters and their abilities.

- Browse characters by role.
- Search character names, abilities and keywords.
- Inspect character stats, skills, passives and upgrades.
- View ability descriptions and level-dependent values.
- Explore relevant effects and terminology through contextual tooltips.
- Switch between game-related information and guild-specific annotations where available.

### 4. Scenes

A reference for scene sets and their bonuses.

- Browse available scene sets.
- Inspect two-piece and four-piece set bonuses.
- Explore recommended main stats and secondary stat combinations.
- Send scene configurations to individual Loadout Builder slots.

### 5. Badges

A reference for badge effects and progression.

- Browse Legendary, Epic and Rare badges.
- Inspect badge effects and stat bonuses.
- Compare progression and upgrade values.
- Explore badge configurations and send them to the Loadout Builder.

### 6. Loadout Builder

A central workspace for planning character builds.

- Configure up to five character slots.
- Combine character base stats with scene and badge bonuses.
- View the resulting Attack, Defense and HP values.
- Transfer configurations from the Team Finder, Scenes and Badges sections.
- Preserve the current loadout locally in the browser.

The Loadout Builder is intended as a planning aid. Displayed values depend on the underlying reference data and configured bonuses.

### 7. Meta & Roster Analytics

An interactive analysis of character, duo and team performance.

**Meta Matrix**
- Bubble chart comparing Pick Rate (%) and Average Team Damage.
- Four performance quadrants:
  - Meta Core
  - Niche Carry / Scaler
  - Staple Glue / Flex
  - Situational
- Separate views for characters and duos.

**Focus Mode**
- Select a character to focus the analysis.
- Automatically filter the associated team and duo views.
- Explore relevant combinations without manually searching the entire roster.

**Filters**
- R10+ Scaled or All Rounds.
- Boss selection.
- Minimum run threshold.
- Text search.
- Optional character avatars.
- Low-sample filtering.

**Roster Tables**

Three perspectives are available:

- **Characters:** Tier, role, run count, pick rate, average and median team damage, performance delta, best hit and kills.
- **Teams:** Five-character compositions, run count, share, average damage, median and best hit.
- **Duos:** Pair frequency, pick rate, average damage, median, best hit and observed performance lift.

### 8. Leaderboard

A sortable overview of individual player performance.

- Sort by player, runs, total damage, average damage per run, best hit and kills.
- Filter by boss and event day.
- Search for individual player pseudonyms.
- Highlight the top three positions independently for different performance metrics.
- Ties are handled fairly.

The leaderboard is designed to show multiple aspects of participation rather than reducing player contribution to a single ranking.

### 9. Run Log

A searchable and sortable view of individual recorded runs.

- Filter by boss, event day and kill result.
- Search by player pseudonym or character.
- Sort by day, round, boss, player, damage, result and team composition.
- Inspect the underlying runs behind aggregate statistics.

---

## Analytics & Methodology

The dashboard uses recorded guild event data to calculate its statistics. Different views use different populations and filters, depending on the metric.

### Average Team Damage

Character and duo performance views attribute the complete run damage to each character or duo present in that run.

**This is not individual character damage.**

The resulting metric represents the average team damage of runs in which a character or duo appeared. It is useful for comparing observed performance, but does not isolate an individual character's contribution.

### Duo Performance Lift

The duo lift compares the observed average team damage of a duo against an expected baseline derived from the individual characters' average team damage.

This is an observed performance difference, not a causal synergy measurement. Team composition, boss selection, progression and other factors can influence the result.

### Player-adjusted Performance Score

The player-adjusted score aims to compare individual performance while accounting for differences in players' usual damage levels and boss difficulty.

The current calculation uses:

- R10+ runs.
- Non-kill runs.
- Complete five-character teams.
- Boss-specific median damage baselines.
- Player-specific median performance residuals.
- Shrinkage with a constant of K = 5 to reduce the influence of small samples.

Runs without sufficient player baseline data are not included in the score.

The result should be interpreted as a relative performance indicator, not as a definitive measure of player skill.

### Sample Size

Statistics based on few runs are less reliable than statistics supported by larger samples. Minimum-run filters and low-sample indicators are provided to make this limitation more visible.

---

## Data & Privacy

Player identities in the published dataset use pseudonyms. Real names are not intentionally included in the dashboard data or displayed by the application.

The application is statically hosted using GitHub Pages.

**Important technical note:** Static hosting does not provide access control for client-side data. Files delivered to the browser, including JavaScript data files, can be inspected and downloaded by visitors.

The published dataset should therefore only contain information intended for the application's audience. Pseudonyms reduce direct identification but should not be confused with cryptographic anonymization.

---

## Technical Overview

The application is built with:

- HTML5
- CSS3
- Vanilla JavaScript using ES Modules
- [Chart.js](https://www.chartjs.org/) for data visualization
- LocalStorage for selected local preferences and loadout persistence
- GitHub Pages for static hosting

No application backend or database is required for normal usage.

### Project Structure

```text
.
├── index.html
├── README.md
├── CHANGELOG.md
├── TODO.md
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── config.js
│   ├── data.js
│   ├── characters.js
│   ├── upgrades.js
│   ├── core/
│   │   ├── avatars.js
│   │   ├── format.js
│   │   ├── score.js
│   │   ├── tags.js
│   │   └── team.js
│   └── tabs/
│       ├── overview.js
│       ├── stages.js
│       ├── finder.js
│       ├── characters.js
│       ├── scenes.js
│       ├── badges.js
│       ├── loadout.js
│       ├── meta.js
│       ├── tables.js
│       └── effects.js
├── tools/
└── assets/
    ├── avatars/
    ├── cards/
    ├── faces/
    ├── roles/
    ├── scenes/
    ├── skills/
    └── stages/
```

---

## Local Development

The hosted GitHub Pages version can be used directly without installation.

For local development, testing or experimentation, a local web server is required because the application uses JavaScript ES Modules.

With Python installed:

```bash
python -m http.server 8080
```

Open the following address in your browser:

```text
http://localhost:8080
```

No build step is required.

### Asset Generation

The repository includes tooling for generating standardized character assets.

Some asset-generation scripts require Python and additional dependencies such as Pillow. Refer to the individual scripts for their available options.

---

## Event Data & Future Development

The current release focuses on Blazing Onslaught 4.

Earlier event data from Blazing Onslaught 2 and Blazing Onslaught 3 is not yet integrated. Historical event comparison and long-term meta development therefore remain future extensions.

Importing older event data is particularly challenging because the available in-game source consists of screenshots containing multiple runs. A reliable extraction and validation workflow is needed before these events can be integrated.

For planned improvements and known open tasks, see [TODO.md](TODO.md).

For release history, see [CHANGELOG.md](CHANGELOG.md).

---

## Version

**Current release: 1.0.0**

This release establishes the first complete version of the Guild Companion, with a focus on practical functionality, interactive analysis and usability across desktop and mobile devices.