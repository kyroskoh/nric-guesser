# NRIC Guesser

[![CI](https://github.com/kyroskoh/nric-guesser/actions/workflows/ci.yml/badge.svg)](https://github.com/kyroskoh/nric-guesser/actions/workflows/ci.yml)
[![Deploy](https://github.com/kyroskoh/nric-guesser/actions/workflows/deploy.yml/badge.svg)](https://github.com/kyroskoh/nric-guesser/actions/workflows/deploy.yml)
[![Web](https://img.shields.io/badge/web-HTML%20%2B%20JavaScript-F7DF1E?logo=javascript&logoColor=black)](src)
[![Hosting](https://img.shields.io/badge/hosting-GitHub%20Pages-222222?logo=github&logoColor=white)](https://kyroskoh.github.io/nric-guesser/)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE.md)

**Status:** Live · **Author:** [Kyros Koh](https://github.com/kyroskoh) · **Repository:** [kyroskoh/nric-guesser](https://github.com/kyroskoh/nric-guesser) · **Changelog:** [CHANGELOG.md](./CHANGELOG.md)

**Four characters left. How many guesses?** NRIC Guesser is a single-page web app that shows how little a masked
Singapore NRIC or FIN (like `S****418F`) actually hides. The check letter rules out 10 of every 11 guesses, and for
Singapore-born citizens the birth year fills in two more digits, so 10,000 possibilities shrink to about 9.
Everything runs in the browser and nothing you type is sent anywhere.
Website: [kyroskoh.github.io/nric-guesser](https://kyroskoh.github.io/nric-guesser/).

| Area | Status |
|---|---|
| Guess the rest for S, T, F, G and M, up to 4 unknown digits | ✅ |
| Birth date (DD/MM/YYYY) fills digits 1–2 for S and T | ✅ |
| Last-letter calculator with step-by-step working | ✅ |
| Quiz with Show answer, score and streak | ✅ |
| Checker with hints for common mistakes | ✅ |
| Test-number generator with types, year range, validity and formats | ✅ |
| 92 test cases in the page and in CI | ✅ |

## Features

- **Guess the rest.** Pick S, T, F, G or M, fill in the digits you know and leave up to four boxes empty. Every
  combination that lands on your letter is shown, and tapping one shows its full working.
- **Birth year shortcut.** For Singapore-born S and T numbers, an optional DD/MM/YYYY birth date fills digits 1–2 and
  marks the match closest to the birthday.
- **Last letter.** Type 7 digits or tap Random to get the check letter with a numbered explanation. The quiz hides
  the letter for you to guess, with a Show answer button, score and streak.
- **Check.** Validates a full NRIC or FIN. Accepts lowercase, spaces and dashes, and points out a missing prefix, a
  letter O typed for a zero, a wrong letter, or a letter that type never uses.
- **Generate.** Random numbers for testing forms: choose the types, birth-year range, how many (1–100), valid, invalid
  or a mix, the format (plain, lowercase, spaced or masked), and copy as lines, comma-separated, JSON or CSV.
- **Weights and letters by prefix.** A reference card for each prefix: the seven weights, the value added and the
  remainder-to-letter table.
- **Private by design.** No storage, no analytics, and nothing you type leaves the page. It's one self-contained HTML
  file.

## How the check letter works

1. Multiply the 7 digits by the weights `2 7 6 5 4 3 2` and add the results.
2. Add 4 for T and G, 3 for M, and nothing for S and F.
3. Take the remainder after dividing by 11.
4. Look the remainder up in the prefix's letter table:

| Prefix | Added | Remainder 0 → 10 |
|---|---|---|
| S | 0 | `J Z I H G F E D C B A` |
| T | 4 | `J Z I H G F E D C B A` |
| F | 0 | `X W U T R Q P N M L K` |
| G | 4 | `X W U T R Q P N M L K` |
| M | 3 | `X W U T R Q P N J L K` |

The official algorithm isn't published. The S/T and F/G tables are widely reverse-engineered; the M table is
community-derived and unconfirmed.

## Quick start

1. Open [the live app](https://kyroskoh.github.io/nric-guesser/), or open `index.html` directly in a browser.
2. To work on it, edit the files in `src/`, then rebuild:

   ```bash
   npm run build
   ```

There are no dependencies to install.

## Verification

With Node.js 19 or later:

```bash
npm test
```

This runs the same 92 test cases as the page's **Test cases** tab: check letters for every prefix, input handling,
birth-year edge cases, guessing, error detection, the generator and the batch generator. GitHub Actions runs them on
every push and pull request, checks that the committed `index.html` matches `src/`, and deploys to GitHub Pages on
every push to `main`.

## Repository layout

```
index.html                   Built page, served by GitHub Pages
src/core.js                  Check letter, validation, guessing and generator logic
src/tests.js                 Test cases, shown in the page and run by test.js
src/page.html                Page template; the scripts are inlined at build time
build.js                     Assembles index.html from src/
test.js                      Runs the test cases in Node
.github/workflows/ci.yml     Tests and build check on every push and pull request
.github/workflows/deploy.yml Tests, builds and deploys to GitHub Pages on pushes to main
```

## Documentation

- [CHANGELOG.md](CHANGELOG.md): notable changes
- [CONTRIBUTING.md](CONTRIBUTING.md): how to contribute
- [SECURITY.md](SECURITY.md): reporting vulnerabilities and responsible use
- [LICENSE.md](LICENSE.md): MIT licence

## Responsible use

Only try your own number. Generated numbers pass the check-letter rule but are random, so a valid one may belong to a
real person. Use them for testing, never as anyone's identity.

## Support

- 🐛 Issues: [GitHub Issues](https://github.com/kyroskoh/nric-guesser/issues)
- 🔒 Security: see [SECURITY.md](SECURITY.md)

---

Made with ❤️ by [Kyros Koh](https://github.com/kyroskoh)
