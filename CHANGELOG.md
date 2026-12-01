# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project
uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Nothing has been released as a version yet; the live
site tracks `main`.

## [Unreleased]

### Added
- **Guess the rest:** works for S, T, F, G and M. Fill in the known digits in seven boxes and leave up to four empty.
  One or two unknowns show a full grid of combinations; three or four list the matches.
- **Birth date shortcut:** for S and T, an optional birth date fills digits 1–2, picks S or T from the year and marks
  the match closest to the birthday. Editing digits 1–2 clears a birth date that no longer matches.
- **Last letter:** calculator for any prefix with a Random button, plus a quiz with Show answer, score and streak.
- **Check:** validator for full numbers with hints for a missing prefix, a letter O for zero, wrong lengths, wrong
  letters and letters the type never uses.
- **Generate:** test numbers by type, birth-year range, count (1–100), validity (valid, invalid or mix) and format
  (plain, lowercase, spaced, masked), copied as lines, comma-separated, JSON or CSV. No duplicates in a batch.
- **Step-by-step working:** every answer explains the prefix, each weighted digit, the total, the added value, the
  remainder and the letter lookup.
- **Reference:** weights, added value and letter table for each prefix.
- **Test cases:** 92 checks shown in the page and run by `npm test`.
- **CI/CD:** GitHub Actions tests every push and pull request, checks `index.html` matches `src/`, and deploys to
  GitHub Pages from `main`.
- **Footer:** "Made with ❤️ by Kyros Koh" with a link to the source.

### Changed
- **Birth date format:** entered as DD/MM/YYYY whatever the device locale, with slashes added as you type, a check
  for dates that don't exist and a calendar button.
- **Digit entry:** typing into a filled box replaces its digit, so digits 1–2 can be changed on phone keyboards.
- **Workflow actions:** updated to versions that run on Node 24.
