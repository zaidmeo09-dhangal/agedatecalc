---
layout: post
title: "How to Calculate Age in Excel: DATEDIF Formula"
slug: how-to-calculate-age-in-excel
date: '2026-11-12'
last_modified_at: '2026-12-29'
status: Published
author: Daniel Carter
category: Age & Birthday
tags:
- calculate age in Excel
- DATEDIF formula
- Excel age formula

primary_keyword: how to calculate age in excel
secondary_keywords:
- DATEDIF age formula
- Excel age in years months days
- age from date of birth Excel

meta_title: "How to Calculate Age in Excel: DATEDIF Formula"
meta_description: Learn how to calculate age in Excel with DATEDIF. Copy formulas for years, months and days, see worked examples, YEARFRAC, and fixes for common errors.
excerpt: Learn how to calculate age in Excel with DATEDIF. Copy formulas for years, months and days, see worked examples, YEARFRAC, and fixes for common errors.
featured_image: /assets/images/how-to-calculate-age-in-excel.webp
image_alt: A laptop showing charts and data tables on a desk in a bright office
read_time: 11 min read
faqs_raw: 'What is the formula to calculate age in Excel?

  Put the date of birth in A2 and the end date in B2, then use =DATEDIF(A2,B2,"Y") for age in complete years. For age today, use =DATEDIF(A2,TODAY(),"Y").

  ---

  Why does DATEDIF not appear when I start typing it?

  Excel keeps DATEDIF for Lotus 1-2-3 compatibility and leaves it out of autocomplete and the function list. Type the full formula, including the unit in quotes, and it works normally.

  ---

  How do I show age in years, months and days in one cell?

  Use the full formula from the Quick Answer above: DATEDIF with "Y" for years, DATEDIF with "YM" for the remaining months, and B2 minus EDATE for the remaining days. Avoid the "MD" unit, which can return negative days at month ends.

  ---

  Should I use DATEDIF or YEARFRAC for age?

  Use DATEDIF for age as people state it, in complete years, months and days. Use YEARFRAC, such as =YEARFRAC(A2,B2,3), when you need a decimal age for averages or pro-rating.

  ---

  Why does my age formula return #NUM!, #VALUE! or #NAME??

  #NUM! usually means the end date is before the date of birth. #VALUE! usually means a date is stored as text, which =ISNUMBER(A2) will reveal. #NAME? usually means a misspelling or a unit without quotes. The error table above walks through each fix.

  ---

  How does Excel handle a February 29 birthday?

  DATEDIF treats March 1 as the birthday in non-leap years. Someone born February 29, 2000 is 24 on February 28, 2025 and turns 25 on March 1, 2025. If your organization observes February 28 instead, document that rule and apply it consistently.'
permalink: /blog/how-to-calculate-age-in-excel/

tool_url: /age-calculator/
tool_name: Age Calculator
---

<div class="prose" markdown="1">

To calculate age in Excel, put the date of birth in cell A2 and the end date in cell B2, then use DATEDIF to count the complete years between them. The same function can also return complete months, complete days, and the remaining months or days after the last birthday, so one setup can produce an age in years, months and days.

This guide gives copy-ready formulas, worked examples you can check by hand, and fixes for the errors that catch most people out. If you only need one age and do not want a spreadsheet, use our [Age Calculator]({{ '/age-calculator/' | relative_url }}) instead.

## Quick Answer: The Age Formula

```
=DATEDIF(A2,B2,"Y")
```

With a date of birth of June 15, 1990 in A2 and an end date of October 19, 2026 in B2, that formula returns 36. For the full age in years, months and days, combine the complete years and remaining complete months with the days left after EDATE moves the birth date forward by that many months:

```
=DATEDIF(A2,B2,"Y")&" years, "&DATEDIF(A2,B2,"YM")&" months, "&(B2-EDATE(A2,DATEDIF(A2,B2,"Y")*12+DATEDIF(A2,B2,"YM")))&" days"
```

For June 15, 1990 to October 19, 2026, the full formula returns 36 years, 4 months, 4 days. To calculate age as of today instead of a fixed end date, replace B2 with TODAY(), as in `=DATEDIF(A2,TODAY(),"Y")`.

## Age Formulas at a Glance

| **What you want** | **Formula** | **Example result** |
|---|---|---|
| Age in complete years | `=DATEDIF(A2,B2,"Y")` | 36 |
| Age today | `=DATEDIF(A2,TODAY(),"Y")` | Updates daily |
| Age in complete months | `=DATEDIF(A2,B2,"M")` | 436 |
| Age in days | `=B2-A2` | 13,275 |
| Decimal age | `=YEARFRAC(A2,B2,3)` | 36.37 |
| Full breakdown | Full DATEDIF and EDATE formula above | 36 years, 4 months, 4 days |

DATEDIF counts complete intervals only, so it always rounds down. The day before the 36th birthday it still returns 35, and the result ticks up to 36 on the birthday itself. That is exactly how age is normally stated, which is why DATEDIF is the right tool for it.

## Why DATEDIF Does Not Appear in Autocomplete

If you start typing `=DATEDIF` and Excel offers no suggestion, nothing is wrong. Excel keeps DATEDIF for compatibility with old Lotus 1-2-3 workbooks, so it is left out of the function list and autocomplete. Type the whole formula yourself, including the unit in quotes, and it calculates normally.

[Microsoft documents the function and its units](https://support.microsoft.com/en-us/excel/functions/datedif-function). If you get you get a #NAME? error instead, check the spelling and make sure the unit is in straight quotes, such as "Y".

## DATEDIF Units Explained

| **Unit** | **Meaning** | **Formula** | **Result: June 15, 1990 to October 19, 2026** |
|---|---|---|---|
| "Y" | Complete years | `=DATEDIF(A2,B2,"Y")` | 36 |
| "M" | Complete months | `=DATEDIF(A2,B2,"M")` | 436 |
| "D" | Complete days | `=DATEDIF(A2,B2,"D")` or `=B2-A2` | 13,275 |
| "YM" | Complete months after the complete years | `=DATEDIF(A2,B2,"YM")` | 4 |
| "YD" | Days after the complete years | `=DATEDIF(A2,B2,"YD")` | 126 |
| "MD" | Days after the complete months - use with care | `=DATEDIF(A2,B2,"MD")` | 4 |

Warning: do not rely on "MD" around month ends. From January 31, 2026 to March 1, 2026, `=DATEDIF` with "MD" returns -2, even though the correct remaining time after one complete month (to February 28) is 1 day. Negative or jumping day counts are a known DATEDIF quirk, not a problem with your dates.

The safer way to get the remaining days is `=B2-EDATE(A2,DATEDIF(A2,B2,"M"))`. EDATE moves June 15, 1990 forward by 436 complete months to October 15, 2026, and October 19 minus October 15 is 4 days. [Microsoft documents EDATE](https://support.microsoft.com/en-us/excel/functions/edate-function).

<img src="{{ '/assets/images/how-to-calculate-age-in-excel-calculator.webp' | relative_url }}" alt="A hand holding a phone with a calculator app open over paperwork" width="1200" height="630" loading="lazy">

## Worked Examples

| **Example** | **Date of birth** | **End date** | **Age** | **Total days** |
|---|---|---|---|---|
| 1 | June 15, 1990 | October 19, 2026 | 36 years, 4 months, 4 days | 13,275 |
| 2 | March 10, 1985 | January 1, 2027 | 41 years, 9 months, 22 days | 15,272 |
| 3 | September 5, 2010 | November 12, 2026 | 16 years, 2 months, 7 days | 5,912 |

Check example 2 by hand: March 10, 1985 plus 41 years is March 10, 2026, plus 9 complete months is December 10, 2026 (EDATE lands there), and December 10 to January 1 is 22 days. Example 1 works the same way: 36 years to June 15, 2026, 4 months to October 15, then 4 days to October 19.

Example 3 is a teenager: September 5, 2010 plus 16 years is September 5, 2026, plus 2 months is November 5, and November 5 to November 12 is 7 days. In each case `=B2-A2` gives the total days shown, which is a useful cross-check on the breakdown.

## Age as of Today vs a Fixed Date

For a list of people, put one fixed end date in cell B1 and lock it with dollar signs: `=DATEDIF(A2,$B$1,"Y")`. Copy the formula down the column and every row uses the same end date while each row keeps its own date of birth in column A. Change B1 once and the whole list updates.

Use TODAY() when the age should always be current, such as a membership list. Use a fixed date when the age must be reproducible, such as age on January 1, age at enrollment, or age on the day a report was run. TODAY() recalculates every day, so a workbook saved last month will show different ages when you reopen it.

## Decimal Age with YEARFRAC

When you need age as a decimal, for averages or pro-rating, use `=YEARFRAC(A2,B2,3)`. Basis 3 divides the actual number of days by 365. Basis 1 is actual/actual, which weights leap years differently. Leave the basis out and Excel defaults to basis 0, the US 30/360 convention, which treats every month as 30 days and makes adjustments around February and month ends, so it can shift an age by a few days.

For June 15, 1990 to October 19, 2026, `=YEARFRAC(A2,B2,3)` returns about 36.37, which is simply 13,275 days divided by 365. That is handy for pro-rating fees or averaging a group, but it is not a years-months-days breakdown, and 36.37 should never be read as 36 years and 37 of anything.

## Which Method Should You Use?

| **Method** | **Best for** | **Watch out for** |
|---|---|---|
| DATEDIF | Age in complete years, months or days | No autocomplete; avoid "MD" at month ends |
| EDATE | Remaining days after complete months | It shifts a date; it does not count age by itself |
| YEARFRAC | Decimal age for averages and pro-rating | Choose the basis; default 0 is US 30/360 |
| `=YEAR(B2)-YEAR(A2)` | Do not use for age | Ignores whether the birthday has happened |

The YEAR shortcut is the most common age mistake in Excel. For someone born December 25, 2000, on January 1, 2026, `=YEAR(B2)-YEAR(A2)` gives 26, but they turned 25 only a week earlier, so the correct age is 25. [Microsoft's own age guide](https://support.microsoft.com/en-us/excel/calculate-age) uses DATEDIF for this reason, and [YEARFRAC is documented](https://support.microsoft.com/en-us/excel/functions/yearfrac-function) by Microsoft.

## Leap-Day and Month-End Dates

For a February 29 birthday, DATEDIF treats March 1 as the birthday in non-leap years. Someone born February 29, 2000 is 24 on February 29, 2024, still 24 on February 28, 2025, and turns 25 on March 1, 2025:

| **Born February 29, 2000** | **End date** | **=DATEDIF(A2,B2,"Y")** |
|---|---|---|
| Leap year | February 29, 2024 | 24 |
| Day before the March 1 birthday | February 28, 2025 | 24 |
| Birthday in a non-leap year | March 1, 2025 | 25 |

The full breakdown shows the same jump: 24 years, 11 months, 30 days on February 28, 2025, then 25 years, 0 months, 1 day on March 1. That last day appears because EDATE moves February 29, 2000 forward by 300 months to February 28, 2025, since February 2025 has no 29th, leaving 1 day to March 1. Decide with your team whether February 28 or March 1 is the observed birthday, and be consistent.

Month-end birthdays have a similar quirk. From January 31, DATEDIF still returns 0 complete months on February 28 and only reaches 1 complete month on March 1, even though EDATE(January 31, 1) lands on February 28. If your rule is that a January 31 baby is one month old on February 28, say so in your notes and use the EDATE-based day count rather than "MD".

<img src="{{ '/assets/images/how-to-calculate-age-in-excel-charts.webp' | relative_url }}" alt="A computer screen showing a candlestick chart with green and red bars" width="1200" height="630" loading="lazy">

## Common Errors and Fixes

| **Error or symptom** | **Likely cause** | **Fix** |
|---|---|---|
| #NUM! | End date is before the date of birth | Swap the dates, or check for a future birth date or a mistyped year |
| #VALUE! | A date is stored as text | Test with `=ISNUMBER(A2)`; re-enter it as a real date or use `=DATE(1990,6,15)` |
| #NAME? | Misspelling, or the unit is missing quotes | Write `=DATEDIF(A2,B2,"Y")` with straight quotes around Y |
| Negative or odd days | The "MD" unit at a month end | Use `=B2-EDATE(A2,DATEDIF(A2,B2,"M"))` for remaining days |
| Age one too high | Using `=YEAR(B2)-YEAR(A2)` | Use DATEDIF so the birthday must have happened |
| Ages change when reopened | TODAY() recalculates daily | Use a fixed end date in `$B$1` for a reproducible report |
| Result looks like 1900 or a plain number | The result cell is formatted as a date or General | Format age results as Number with 0 decimal places; format A2 and B2 as dates |

## Dates Excel Misreads: Locale and Times

Date entry depends on your regional settings. In a US locale, 15/6/1990 is not a valid month-first date, so Excel may store it as text and DATEDIF then returns #VALUE!. Worse, 6/7/1990 is read as June 7 in the US but as 6 July in day-first locales, so the same file can give different ages on different computers. The unambiguous fix is `=DATE(1990,6,15)`, which always means June 15, 1990.

Times cause a quieter version of the same problem. If A2 or B2 includes a time, such as a birth timestamp, the fractional part can push a result across a boundary. Strip it with `=INT(A2)` and `=INT(B2)` inside the formula, or clean the source cells first. When in doubt, `=ISNUMBER(A2)` should return TRUE for a real Excel date.

## Excel or an Online Calculator?

Use Excel when you have a list of birth dates, need ages on a fixed reporting date, or want the result inside a workbook you already maintain. Use an online calculator for a one-off check, or to verify a spreadsheet result before you share it. Our [Date Difference Calculator]({{ '/date-difference-calculator/' | relative_url }}) counts the days between any two dates, and the Age Calculator gives the years, months and days breakdown.

## Frequently Asked Questions

**What is the formula to calculate age in Excel?**

Put the date of birth in A2 and the end date in B2, then use `=DATEDIF(A2,B2,"Y")` for age in complete years. For age today, use `=DATEDIF(A2,TODAY(),"Y")`.

**Why does DATEDIF not appear when I start typing it?**

Excel keeps DATEDIF for Lotus 1-2-3 compatibility and leaves it out of autocomplete and the function list. Type the full formula, including the unit in quotes, and it works normally.

**How do I show age in years, months and days in one cell?**

Use the full formula from the Quick Answer above: DATEDIF with "Y" for years, DATEDIF with "YM" for the remaining months, and B2 minus EDATE for the remaining days. Avoid the "MD" unit, which can return negative days at month ends.

**Should I use DATEDIF or YEARFRAC for age?**

Use DATEDIF for age as people state it, in complete years, months and days. Use YEARFRAC, such as `=YEARFRAC(A2,B2,3)`, when you need a decimal age for averages or pro-rating.

**Why does my age formula return #NUM!, #VALUE! or #NAME??**

#NUM! usually means the end date is before the date of birth. #VALUE! usually means a date is stored as text, which `=ISNUMBER(A2)` will reveal. #NAME? usually means a misspelling or a unit without quotes. The error table above walks through each fix.

**How does Excel handle a February 29 birthday?**

DATEDIF treats March 1 as the birthday in non-leap years. Someone born February 29, 2000 is 24 on February 28, 2025 and turns 25 on March 1, 2025. If your organization observes February 28 instead, document that rule and apply it consistently.

## Related guides

- [How to Calculate Exact Age]({{ '/blog/how-to-calculate-age/' | relative_url }})
- [What Is a Golden Birthday? Meaning and Dates]({{ '/blog/what-is-a-golden-birthday/' | relative_url }})

</div>
