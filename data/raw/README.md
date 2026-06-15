# U.S. Births by Date — Raw Data

Two CSVs from the FiveThirtyEight `data` GitHub repository, redistributed here
under the original CC BY 4.0 license for offline reproducibility of the
BirthdayLab rarity calculator.

## Files

- `US_births_1994-2003_CDC_NCHS.csv` — U.S. births 1994–2003, from CDC/NCHS
  natality records.
- `US_births_2000-2014_SSA.csv` — U.S. births 2000–2014, from Social Security
  Administration records.

Columns (both files): `year, month, date_of_month, day_of_week, births`.
`day_of_week` encoding: 1 = Monday, …, 7 = Sunday.

## Provenance

- Source repository: https://github.com/fivethirtyeight/data/tree/master/births
- File URLs:
  - https://raw.githubusercontent.com/fivethirtyeight/data/master/births/US_births_1994-2003_CDC_NCHS.csv
  - https://raw.githubusercontent.com/fivethirtyeight/data/master/births/US_births_2000-2014_SSA.csv
- Retrieved: 2026-06-14
- Original derivation: CDC/NCHS natality (1994–2003) and SSA records (2000–2014),
  prepared by FiveThirtyEight.

## How BirthdayLab uses these files

The two files overlap on 2000–2003. We use CDC/NCHS for 1994–2003 and SSA for
2004–2014 — a continuous 21-year series with no overlap. See
`scripts/build-rarity-data.ts` for the aggregation; the script throws if the
computed anchor figures deviate more than ±1% from the dossier-verified
numbers.

## License

Creative Commons Attribution 4.0 International (CC BY 4.0). Required
attribution string (printed on every page that uses these figures):

> "Birth-date frequency data: FiveThirtyEight, derived from CDC/NCHS
> (1994–2003) and SSA (2004–2014) records, used under CC BY 4.0. Figures
> computed by BirthdayLab."

Full license text: `LICENSE-CC-BY-4.0.txt`.
