# STATUS

## What was built

Free Gig Worker Kit — fillable, printable, no-account worksheets for gig and delivery drivers, published by Asdale Dynamics, LLC.

- `html/mileage-log.html` + `worksheets/mileage-log.md` — per-trip mileage log with odometer start/end, business miles, purpose, app; auto-calculates row miles and weekly/monthly totals
- `html/earnings-tracker.html` + `worksheets/earnings-tracker.md` — gross pay, tips, bonuses by platform and shift; auto-calculates row and monthly totals
- `html/expense-log.html` + `worksheets/expense-log.md` — expense log by category with receipt checkbox; auto-totals by fuel, maintenance, phone, parking/tolls, and grand total
- `html/tax-savings-worksheet.html` + `worksheets/tax-savings-worksheet.md` — monthly tax estimate (net profit, self-employment tax, income tax, set-aside, quarterly estimate) with IRS quarterly deadlines
- `LICENSE` — MIT, Copyright (c) 2026 Asdale Dynamics, LLC
- `README.md` — description, file list, Usage section with copy-paste commands, who it's for, why it exists, disclaimer, test command, credit
- `package.json` — `"test": "node --test"`, `"type": "module"`
- `test/kit.test.js` — 6 offline tests (license line, README usage section, no stubs/TODOs/placeholders, worksheet pairs exist, HTML fillable/printable/self-contained/credited, Markdown has tables + credit)
- `idea.md` — STEP 0 idea validation with VERDICT: BUILD
- `STATUS.md` — this file

## How to run it

Open any worksheet in a browser — no install, no account, no internet:

```sh
open html/mileage-log.html
open html/earnings-tracker.html
open html/expense-log.html
open html/tax-savings-worksheet.html
```

(Linux: `xdg-open`; Windows: `start`; or double-click the `.html` file.) Fill the shaded fields, then print (Ctrl+P / Cmd+P) or save as PDF. Print styles hide inputs and buttons.

Run the automated tests:

```sh
npm test
```

## Verification results

`npm test` (node --test, Node v24): 6 tests, 6 pass, 0 fail. Tests verify the exact MIT copyright line in LICENSE, the README Usage section and Asdale Dynamics credit, absence of stubs/TODOs/placeholders, matching Markdown + HTML for all four worksheets, and that each HTML file has a `<form>`, `<input>` fields, `@media print` styles, no external network resources, and an Asdale Dynamics, LLC credit.

Git initialized locally. Two commits:
- `b750ce3` — Add free gig worker kit: mileage log, earnings tracker, expense log, tax-savings worksheet
- `f49b369` (current HEAD) — Improve README and STATUS documentation

Identity: Dylan Asdale <dylanasdale@users.noreply.github.com>. Nothing pushed, no remote created, no `.github/workflows`.

## Known gaps

- Tax figures are rough estimates only (15.3% self-employment tax approximation, user-entered income tax); the worksheet states it is not tax advice and directs users to a tax professional and current IRS rates.
- Expense category totals in the HTML use keyword heuristics (fuel/gas, maintenance/repair/tire/oil, phone, park/toll); miscategorized entries fall into "other."
- No build step or bundler: plain HTML, Markdown, and vanilla JavaScript, intentionally dependency-free.
- Mileage deduction uses a user-entered IRS rate; the $0.70 example is illustrative only.
- Worksheets are forms rather than long-form guides; combined Markdown word count is under 3000 words. If treated as a "guide" project rather than a code project, additional long-form docs would be needed to satisfy the 3-docs/3000-words quality-gate path.
- Not reviewed by a tax professional; educational/organizational use only.
