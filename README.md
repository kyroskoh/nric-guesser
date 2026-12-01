# NRIC Guesser

[![CI](https://github.com/kyroskoh/nric-guesser/actions/workflows/ci.yml/badge.svg)](https://github.com/kyroskoh/nric-guesser/actions/workflows/ci.yml)
[![Deploy](https://github.com/kyroskoh/nric-guesser/actions/workflows/deploy.yml/badge.svg)](https://github.com/kyroskoh/nric-guesser/actions/workflows/deploy.yml)

**Live app: https://kyroskoh.github.io/nric-guesser/**

A single-page web app that shows how little a masked Singapore NRIC or FIN (like `S****418F`) actually hides.

The last letter of every NRIC/FIN is a checksum. It rules out 10 of every 11 guesses. For citizens born in Singapore since 1968, the first two digits are also the birth year. Together, these narrow 10,000 possibilities down to about 9.

Everything runs in the browser. Nothing you type is sent anywhere.

## Features

- **Guess the rest**: pick S, T, F, G or M, fill in the digits you know, and leave the rest empty (up to 4 unknown). The app lists every combination that matches the letter. For S and T, an optional birth date fills in digits 1–2 and marks the likeliest match.
- **Last letter**: type 7 digits to get the check letter, with a step-by-step explanation. Includes a quiz with a Show answer button.
- **Check**: validates a full NRIC/FIN. Accepts lowercase, spaces and dashes. Points out common mistakes, such as a missing prefix, the letter O typed instead of a zero, or a letter that type never uses.
- **Generate**: random numbers for testing forms. You choose the types, birth-year range, how many (1–100), valid, invalid or a mix, the format, and how to copy them (lines, comma, JSON, CSV).
- **Test cases**: 92 checks that run on every page load.
- **Reference**: weights, added value and letter table for each prefix.

## How the check letter works

1. Multiply the 7 digits by the weights `2 7 6 5 4 3 2` and add the results.
2. Add 4 for T and G, 3 for M, and nothing for S and F.
3. Take the remainder after dividing by 11.
4. Look the remainder up in the prefix's letter table:

| Prefix | Added | Remainder 0 → 10 |
| ------ | ----- | ---------------- |
| S      | 0     | `J Z I H G F E D C B A` |
| T      | 4     | `J Z I H G F E D C B A` |
| F      | 0     | `X W U T R Q P N M L K` |
| G      | 4     | `X W U T R Q P N M L K` |
| M      | 3     | `X W U T R Q P N J L K` |

The official algorithm isn't published. The S/T and F/G tables are widely reverse-engineered. The M table comes from the community and hasn't been confirmed.

## Project layout

```
index.html      built page, open it directly or host it anywhere
src/core.js     check-letter, validation, guessing and generator logic
src/tests.js    test cases (shown in the page and run by test.js)
src/page.html   page template, with the scripts inlined at build time
build.js        assembles index.html from src/
test.js         runs the tests in Node
```

## Usage

```
npm test        # run the test cases
npm run build   # rebuild index.html after editing src/
```

No dependencies. Needs Node 19 or later for the tests.

## CI/CD

- **CI** (`.github/workflows/ci.yml`) runs on every push and pull request. It runs the test cases, rebuilds `index.html`, and fails if the committed `index.html` doesn't match `src/`.
- **Deploy** (`.github/workflows/deploy.yml`) runs on every push to `main`. It tests, builds and publishes the page to GitHub Pages.

## A note on use

Only try your own number. Generated numbers pass the check-letter rule but are random, so a valid one may belong to a real person. Use them for testing, never as anyone's identity.
