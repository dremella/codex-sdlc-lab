# codex-sdlc-lab

A dependency-free tip calculator built with HTML, CSS, and JavaScript. Enter a bill in USD and a tip percentage. Both fields accept nonnegative numbers with up to two decimal places. Tips round to the nearest cent, with half cents rounding up.

## Run tests

From the repository root with Node.js installed:

```sh
node --test
```

## Preview in a browser

From the repository root with Python 3 installed:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000 and try these cases:

- A bill of 50 at 20% shows a $10.00 tip and a $60.00 total.
- A bill of 50 at 0% shows a $0.00 tip and a $50.00 total.
- A bill of 0.05 at 10% shows a $0.01 tip and a $0.06 total.
- After a valid calculation, blank or negative values in either field show an error and clear the results.
- Tab through the form and press Enter to submit.
