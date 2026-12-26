# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project adheres to Semantic Versioning.

## [1.0.0] - Initial Release

First complete release of the Blazing Onslaught 4 Guild Companion.

### Added

#### Guild Analytics
- Guild overview with total damage, average and median damage, best hit and boss lifetime.
- Guild rankings with sortable player statistics.
- Carry Factor visualization with Top-N selection and player comparisons.
- Activity analysis with hourly distribution and multi-day timeline.
- Timezone selection and 12h/24h display.
- Round-based hit and damage breakdown.

#### Team Finder & Boss Reference
- Interactive five-character team builder.
- Boss-specific team filtering.
- Historical team composition analysis.
- Player-adjusted team performance ranking.
- Boss information, stage effects and mechanics.
- Integration with the Loadout Builder.

#### Character Database
- Searchable character reference.
- Character roles, stats, skills, passives and upgrades.
- Ability descriptions and keyword tooltips.
- Character-specific reference information and annotations.

#### Scenes
- Scene set reference.
- Two-piece and four-piece bonus descriptions.
- Main and secondary stat recommendations.
- Integration with the Loadout Builder.

#### Badges
- Legendary, Epic and Rare badge reference.
- Badge effects and stat bonuses.
- Upgrade progression and stat values.
- Integration with the Loadout Builder.

#### Loadout Builder
- Five-slot character configuration.
- Character base stats and combined stat calculations.
- Scene and badge bonus integration.
- Local persistence of loadout configurations.

#### Meta & Roster Analytics
- Character, duo and five-character team analysis.
- Interactive Pick Rate vs. Average Team Damage matrix.
- Four meta quadrants.
- Character Focus Mode.
- R10+ and All Rounds analysis modes.
- Boss, minimum-run and text filters.
- Character tiers and performance statistics.
- Player-adjusted performance calculation with shrinkage.

#### Leaderboard & Run Log
- Sortable player leaderboard.
- Independent top-three highlights for multiple performance metrics.
- Filters for boss, event day and kill result.
- Searchable and sortable individual run records.

#### Application & Infrastructure
- Responsive desktop and mobile layouts.
- Static deployment using GitHub Pages.
- Vanilla JavaScript with ES Modules.
- Chart.js-based data visualization.
- LocalStorage persistence for supported user preferences and loadouts.
- Character and stage asset organization.

### Changed
- Established a clean, pseudonymized published dataset for the release.
- Consolidated guild analytics, character references and build-planning functionality into one application.

### Security
- Published player identifiers use pseudonyms.
- Real names are not intentionally included in the published application data.

---

## Release History Notes

This changelog starts with the clean 1.0.0 release. Earlier development iterations are not represented as public releases.

Future entries will document changes made after version 1.0.0.

[1.0.0]: https://github.com/BloodRedGoblin/BloodRedGoblin.github.io