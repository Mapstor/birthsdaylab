# births-by-month.csv — provenance

Average U.S. births per day and total share of all births, by calendar month, 1994–2014. Derived from the underlying daily-resolution file vendored for `/`.

## Source
- **Underlying:** FiveThirtyEight U.S. births by date, CC BY 4.0 — combining CDC/NCHS natality records (1994–2003) and U.S. Social Security Administration records (2004–2014). Repository: https://github.com/fivethirtyeight/data/tree/master/births
- **Aggregation:** computed by BirthdayLab in `scripts/build-rarity-data.ts`. The build script is sanity-gated against the dossier anchors (September 11,764/day; January 10,678/day; August 8.90% total; February 7.60% total) and refuses to ship on drift.

## Columns
- `month` — 1–12
- `month_name` — January … December
- `days_in_period` — count of calendar days the month occupies across 1994–2014 (i.e. 31 × 21 for January)
- `total_births` — sum of U.S. births falling in that month across 1994–2014
- `avg_births_per_day` — `total_births / days_in_period`, rounded
- `share_pct` — `total_births / 85,386,227 × 100`, two decimals

## Citation
"Birth-date frequency data: FiveThirtyEight, derived from CDC/NCHS (1994–2003) and SSA (2004–2014) records, used under CC BY 4.0. Monthly aggregation by BirthdayLab."
