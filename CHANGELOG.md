# Changelog

All notable changes to this project are documented in this file.

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
Versioning: [Semantic Versioning](https://semver.org/)

> No version has been tagged yet. The entries below summarize the git history up to the first release.

---

## [Unreleased]

### Added
- The web version can be added to the home screen with its own icon and opens full screen; there, CSV export uses the share sheet.
- Svelte app that simulates one month of food costs for eating out, bento and home cooking.
- Quick simulation screen and an always-visible summary bar.
- Monthly living cost simulation with rent, utilities and telecom costs.
- Switchable source for food costs (calendar or quick simulation).
- Month selector with previous/next navigation; state is kept per month.
- State is saved in `localStorage` (calendar, quick simulation, living cost settings).
- Prices updated to 2026 levels; drink items added.
- CSV export with error handling, validation and a date in the file name (#3).
- Vitest and Testing Library setup (#2).
- Static deployment to GitHub Pages.
- Tests for day counts, CSV export, month switching, category costs and the README price list; they run in CI (#22, #23, #24, #25).
- iPhone app project built with Capacitor (`ios/`); CSV export opens the share sheet in the app.

### Changed
- The iPhone app's web code is built for iOS 16.0, matching the app's minimum version, so it covers iPhone X.
- The iPhone app stores data in Preferences (UserDefaults) instead of `localStorage`, which iOS may clear; existing data is carried over on first launch.
- The app opens on the current month instead of July 2026, and the year list extends to next year.
- The summary bar no longer wraps on narrow screens.
- Calculations live in `src/domain/` and persistence in `src/storage.js`; the UI no longer computes totals itself. Saved data keeps the same keys and format.
- CI and deployment use Node 22 instead of Node 20 (#17).
- README price list matches the prices used in the app and includes drinks (#25).

### Fixed
- The date in the CSV file name uses local time; it was one day behind in the morning in Japan.
- Day counts and CSV export follow the number of days in the selected month; day 31 is no longer missing from the CSV (#22).
- Applying the quick simulation to a month shorter than 30 days no longer adds days past the end of the month (#22).
- Category costs no longer add up again each time a meal changes (#23).
- Svelte plugin configuration in `vite.config.js`.
- CI: reusable workflow pins point at commits reachable from the qa-workflows default branch (#13).
