# TODO

This file tracks planned improvements, technical debt and future extensions.

Items are grouped by priority and development area. The list is not a commitment to implement every item in the next release.

---

## Data & Event Expansion

- [ ] Import historical data from Blazing Onslaught 2 and Blazing Onslaught 3.
  - [ ] Collect and organize the available in-game screenshots.
  - [ ] Investigate batch image processing and screenshot segmentation.
  - [ ] Extract the four runs displayed per screenshot using OCR.
  - [ ] Normalize extracted values into the internal event data format.
  - [ ] Provide a manual review and correction step for OCR errors.
  - [ ] Export validated data into the event dataset.
- [ ] Add event selection and event comparison once historical events are available.
- [ ] Develop a reusable event import pipeline.
- [ ] Add data schema validation before accepting imported runs.
- [ ] Detect duplicate runs and invalid or incomplete records.
- [ ] Validate character references, player pseudonyms, rounds, days and damage values.

## Analytics & Statistics

- [ ] Add automated tests for analytical calculations.
  - [ ] Median and average calculations.
  - [ ] Pick Rate calculations.
  - [ ] Character and duo aggregation.
  - [ ] Team performance calculations.
  - [ ] Player-adjusted performance score.
  - [ ] Empty datasets and insufficient sample sizes.
  - [ ] Missing or invalid damage values.
  - [ ] Duplicate characters and malformed teams.
- [ ] Review the sample-count logic used for character tier eligibility.
  - [ ] Ensure the minimum sample count reflects the runs actually used by the adjusted score.
- [ ] Review and document the statistical interpretation of all analytics.
- [ ] Investigate boss- and round-adjusted baselines for duo performance.
- [ ] Consider more robust comparisons for team synergy analysis.

## Accessibility & UX

- [ ] Improve keyboard accessibility across the application.
  - [ ] Ensure all interactive elements can be reached using Tab and Shift + Tab.
  - [ ] Verify Enter and Space behavior for interactive controls.
  - [ ] Verify Escape behavior for dialogs and modals.
  - [ ] Implement appropriate arrow-key navigation where applicable.
- [ ] Add consistent and visible `:focus-visible` indicators.
- [ ] Review color contrast throughout the dark theme.
- [ ] Add accessible names and ARIA labels to icon-only buttons.
- [ ] Review semantic HTML structure, especially for tables.
- [ ] Improve screenreader support for tab navigation.
- [ ] Make chart data accessible through descriptive labels and alternative tabular representations.
- [ ] Verify modal focus management.
  - [ ] Move focus into the modal when opened.
  - [ ] Keep keyboard focus within the modal.
  - [ ] Restore focus to the triggering element when closed.
- [ ] Respect `prefers-reduced-motion` where animations are used.

## Architecture & Maintainability

- [ ] Separate analytical calculations from DOM rendering.
- [ ] Gradually extract reusable analytics functions from larger tab modules.
- [ ] Introduce dedicated analytics modules for character, duo and team statistics.
- [ ] Keep UI state and domain calculations independently testable.
- [ ] Review shared formatting and chart utilities for unnecessary coupling.

## Character & Team Features

- [ ] Add a "My Characters" filter to the Team Finder.
- [ ] Collect and document useful boss strategies and tips from guild members.
- [ ] Expand character-specific guild annotations where useful.
- [ ] Add custom character keywords with a separate visual style.
- [ ] Add a toggle between in-game terminology and guild-specific terminology.
- [ ] Improve the keyword glossary for status effects and debuffs (e.g. Electricity).

## Assets & Content

- [ ] Replace temporary raw images in `assets/raw/` with optimized assets where necessary.
- [ ] Review and refine avatar crop definitions.
- [ ] Ensure generated character avatars are used consistently.
- [ ] Review image sizes and loading performance.

---

## Future Considerations

These are potential extensions rather than committed release targets.

- Historical meta development across BO2, BO3 and BO4.
- Cross-event player and character performance comparisons.
- Long-term character and team usage trends.
- Improved statistical baselines for team and duo comparisons.
- More advanced team recommendation and composition analysis.
- A reusable screenshot-to-event-data extraction workflow.