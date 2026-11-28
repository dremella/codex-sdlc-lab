# Repository guidance

## Code layout

- `index.html` defines the calculator form and results.
- `styles.css` provides responsive styling and keyboard focus indicators.
- `app.mjs` handles form submission, display, and errors.
- `calculator.mjs` validates inputs and calculates the tip and total in integer cents.
- `calculator.test.mjs` covers the calculation and input validation.

## Verification

Run `node --test` from the repository root. For UI changes, use the local preview in the README and check keyboard submission, valid results, and errors that clear previous results.

## Review expectations

Keep changes focused and preserve the dependency-free setup. Review the entire diff, including new files listed by `git status`. Include the commands run, results, and any unverified behavior in the pull request. Update tests when calculation or validation behavior changes.
