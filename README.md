# Free Gig Worker Kit

Free, fillable, printable worksheets for gig and delivery drivers: a mileage log, an earnings tracker, an expense log, and a tax-savings worksheet.

No account, no signup, no tracking, no email address required. Just open an HTML file in your browser, fill it in as you work, and print or save it as a PDF. Everything stays on your device — nothing is uploaded anywhere.

Built and published by **Asdale Dynamics, LLC** (Indiana, formed October 2026).

## What's inside

| Worksheet | File | What it tracks |
|---|---|---|
| Mileage Log | `html/mileage-log.html` | Business miles by trip, odometer start/end, purpose, delivery app |
| Earnings Tracker | `html/earnings-tracker.html` | Gross pay, tips, and bonuses by platform and date |
| Expense Log | `html/expense-log.html` | Fuel, maintenance, phone, parking, tolls, and other costs |
| Tax-Savings Worksheet | `html/tax-savings-worksheet.html` | Income, deductions, and estimated quarterly tax set-aside |

Markdown versions of every worksheet live in `worksheets/` for offline reference and printing.

## Usage

1. Open a worksheet in your browser — no install, no account, no internet required:
   ```sh
   # Mileage log
   open html/mileage-log.html

   # Earnings tracker
   open html/earnings-tracker.html

   # Expense log
   open html/expense-log.html

   # Tax-savings worksheet
   open html/tax-savings-worksheet.html
   ```
   On Linux, replace `open` with `xdg-open`. On Windows, use `start`. Or just double-click any `.html` file.

2. Fill in the shaded fields as you work. Each sheet calculates totals for you (mileage, earnings, expenses, tax set-aside).

3. Print each sheet (Ctrl+P / Cmd+P) or save it as a PDF. Print styles hide the input borders and buttons so the paper copy looks clean.

4. Keep your completed sheets with your tax records. The mileage log, in particular, is the kind of contemporaneous record the IRS likes to see.

## Who this is for

Independent gig and delivery drivers (DoorDash, Uber, Instacart, Lyft, Amazon Flex, and similar) who file U.S. Schedule C taxes and want free, private, printable records without signing up for a paid mileage app.

## Why it exists

Today many gig workers track income in phone notes or from memory, which means missed deductions, missing receipts, and a stressful tax season. This kit is a free, no-account alternative you can use offline, built by Asdale Dynamics, LLC.

## Disclaimer

These worksheets are educational and organizational tools only. They are not tax, accounting, or legal advice. Tax rates, mileage allowances, and filing rules change — confirm current IRS figures and consult a qualified tax professional before filing.

## Tests

This kit includes offline tests that verify every worksheet exists, is fillable and printable, and that the license and README are correct:

```sh
npm test
```

Tests run with `node --test` and require no internet or installed packages beyond Node.js.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.

Published by Asdale Dynamics, LLC. Learn more at dylanasdale.github.io.
