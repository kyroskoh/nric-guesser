# Contributing

Bug reports, fixes and new features are welcome.

1. Open an issue for substantial changes, then create a branch named `<type>/<short-kebab-description>`, for example
   `feature/share-link` or `fix/date-entry`.
2. Edit the files in `src/`, never `index.html` directly, and run `npm run build` to regenerate it. CI fails if the
   committed `index.html` doesn't match `src/`.
3. Code rules:
   - Keep the page self-contained: no network requests, analytics or storage of anything the user types.
   - Keep logic in `src/core.js` as plain functions without DOM access, so it can be tested in Node.
   - Treat anything shown from input as text, never markup.
   - Check layouts at phone width (360 px) as well as desktop.
4. Add or update tests in `src/tests.js` with the change and run `npm test`. Never use a real person's NRIC or FIN in
   tests, presets or examples; use made-up numbers.
5. Add an entry under **[Unreleased]** in `CHANGELOG.md`.
6. Commit as yourself with a short imperative subject and a wrapped body that explains what changed and why.
7. Open a pull request with a `## Changes` section of up to three bullets and a `## Verification` paragraph that
   states which checks ran and what remains untested. CI runs the same tests.
