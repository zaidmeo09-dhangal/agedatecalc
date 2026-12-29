---
layout: post
title: "Count Days Between Dates by Hand: Manual Method"
slug: how-to-count-days-between-dates
date: '2026-10-23'
last_modified_at: '2026-12-29'
status: Published
author: Daniel Carter
category: Date Arithmetic
tags:
- days between dates
- date difference
- business days

primary_keyword: how to count days between two dates
secondary_keywords:
- inclusive vs exclusive counting

meta_title: "Count Days Between Dates by Hand: Manual Method"
meta_description: Learn how to count days between two dates by hand, inclusive vs exclusive, with month lengths, leap years, day-of-year math, and worked examples.
excerpt: Learn how to count days between two dates by hand, inclusive vs exclusive, with month lengths, leap years, day-of-year math, and worked examples.
featured_image: /assets/images/how-to-count-days-between-dates.webp
image_alt: A desk with two calendar pages side by side and a hand marking a date with a pen, counting the days between two dates
read_time: 11 min read
faqs_raw: 'Do I count both the start and end dates?

  Count both only for an inclusive count, such as the calendar dates covered by a trip or event. For elapsed time, age, and most deadlines, do not count both ends; the inclusive answer is always one more.

  ---

  How many days are there from March 5 to June 18, 2027?

  There are 105 elapsed days and 106 inclusive days. The month-by-month sum is 26 + 30 + 31 + 18 = 105, and adding 1 gives the inclusive count.

  ---

  What is the fastest way to count days by hand?

  For dates in the same year, subtract their day-of-year numbers. For dates in different months, add the rest of the start month, the whole months in between, and the end day. Add 1 only if you need an inclusive count.

  ---

  How does a leap year change the count?

  It adds one day only if February 29 falls inside the period. February 10 to March 10 is 29 elapsed days in leap year 2028, compared with 28 elapsed days in 2027.

  ---

  How do courts count days for a deadline?

  Under the federal Rule 6(a) approach described above, the trigger day is generally excluded, intermediate weekends and legal holidays are counted, and a last day that falls on a weekend or legal holiday moves to the next day that is not one. Other courts and contracts may use different rules, so this is general information, not legal advice.

  ---

  Why does a calculator give an answer one day different from mine?

  One of you is probably counting inclusively and the other is counting elapsed days. Check whether the calculator includes both endpoints, then compare like with like: inclusive is always elapsed plus 1.'
permalink: /blog/how-to-count-days-between-dates/

tool_url: /date-difference-calculator/
tool_name: Date Difference Calculator
---

<div class="prose" markdown="1">

How many days are there from March 5 to June 18, 2027? The elapsed count is 105 days, but the inclusive count is 106 days. Neither answer is wrong: they answer different questions. Elapsed counting measures the time that passes between the dates, so it is the count normally used for deadlines and age. Inclusive counting counts both the first and last calendar dates, so it is often used when someone asks how many dates a present, trip, or event covers. For an elapsed result without the manual work, use the [Date Difference Calculator]({{ '/date-difference-calculator/' | relative_url }}).

This guide shows two hand methods: adding month by month and subtracting day-of-year numbers. Both start with the same decision: decide whether the end date itself should be counted.

## March 5 to June 18, 2027 at a Glance

For March 5 to June 18, 2027, the four common answers are:

| **Question** | **Count** | **What it means** |
|---|---|---|
| How many days pass from March 5 to June 18? | 105 days | Elapsed (exclusive) counting |
| How many calendar dates are touched, counting both ends? | 106 dates | Inclusive counting |
| How many nights are there between the dates? | 105 nights | One night for each elapsed day |
| How many days away is a trip that leaves March 5 and returns June 18, counting departure and return days? | 106 days | Both travel dates count |

The same pair of dates can therefore have two correct answers. The important step is to name the count you need before you start adding.

## How to Count Days Between Two Dates by Hand

1. **Pick elapsed or inclusive first.** Use elapsed for time passed, age, and most deadlines. Use inclusive when both the starting and ending calendar dates should count, such as the dates covered by a trip or event.
1. **Add the rest of the start month, any whole months, and the end day.** This gives the elapsed count. The worked month-by-month example below shows the arithmetic.
1. **Adjust for February 29 if the period includes it.** In a leap year, February has 29 days. That extra day changes the answer only when February 29 falls inside the period you are counting.
Elapsed days = rest of start month + whole months in between + end day. Inclusive days = elapsed days + 1.

<img src="{{ '/assets/images/how-to-count-days-between-dates-counting.webp' | relative_url }}" alt="Counting days on fingers with small calendar squares above each fingertip" width="1200" height="630" loading="lazy">

## Inclusive vs Exclusive Counting: The Fence-Post Rule

Think of dates as fence posts and the days between them as the spaces between posts. Elapsed counting counts the spaces. Inclusive counting counts the posts, so it is always one more. Starting on March 5, 2027:

| **Start date** | **End date** | **Elapsed days** | **Inclusive days** |
|---|---|---|---|
| March 5, 2027 | March 5, 2027 | 0 | 1 |
| March 5, 2027 | March 6, 2027 | 1 | 2 |
| March 5, 2027 | March 12, 2027 | 7 | 8 |
| March 5, 2027 | April 5, 2027 | 31 | 32 |

Wording matters in a contract or deadline. “30 days after March 5” points to April 4, because March 5 plus 30 elapsed days is April 4. By contrast, “March 5 through April 3, inclusive” names a 30-date inclusive period. If the exact wording is unclear, do not guess which count was intended; ask for clarification or follow the governing rule.

## Month Lengths You Need

Most months have 30 or 31 days. The knuckle method helps: count across your knuckles and the dips between them. July and August both land on knuckles, so both have 31 days. February is the exception, with 28 days in a common year and 29 in a leap year.

| **Month** | **Days** | **Month** | **Days** |
|---|---|---|---|
| January | 31 | July | 31 |
| February | 28 or 29 | August | 31 |
| March | 31 | September | 30 |
| April | 30 | October | 31 |
| May | 31 | November | 30 |
| June | 30 | December | 31 |

Seven months have 31 days: January, March, May, July, August, October, and December. April, June, September, and November have 30 days.

## Method 1: Count Month by Month

For dates in different months, subtract the start day from the number of days in the start month. Then add each whole month in between and the day number of the end date. From March 5 to June 18, 2027, March has 31 days, so the rest of March is 31 - 5 = 26 days:

| **Segment** | **Calculation** | **Days** |
|---|---|---|
| Rest of March | 31 - 5 | 26 |
| April | Whole month | 30 |
| May | Whole month | 31 |
| June | End day | 18 |
| **Total elapsed** | **26 + 30 + 31 + 18** | **105** |

So March 5 to June 18, 2027 is 105 elapsed days. Add 1 for the inclusive count: 105 + 1 = 106 calendar dates.

Same-month example: March 5 to March 20, 2027 is 20 - 5 = 15 elapsed days, or 16 days inclusive.

Longer example: January 15 to March 20, 2027 is (31 - 15) + 28 + 20 = 16 + 28 + 20 = 64 elapsed days, or 65 days inclusive. February has 28 days in 2027.

## Method 2: Use Day-of-Year Numbers

If both dates are in the same year, give each date its day-of-year number: January 1 is day 1, January 31 is day 31, February 1 is day 32, and so on. Subtract the start number from the end number to get elapsed days.

In 2027, March 5 is day 64 (31 + 28 + 5), and June 18 is day 169 (31 + 28 + 31 + 30 + 31 + 18). The difference is 169 - 64 = 105 elapsed days, or 106 days inclusive.

Across a year boundary, count to the end of the start year, then add the end date’s day-of-year number. December 20, 2026 is day 354, so 365 - 354 = 11 days remain after it in 2026. January 10, 2027 is day 10. The total is 11 + 10 = 21 elapsed days, or 22 days inclusive. If the start year is a leap year, subtract from 366 instead of 365.

## Leap Years and February 29

A leap year is divisible by 4, except that a century year must be divisible by 400. So 2028 is a leap year, 2100 is not, and 2000 was. February has 29 days in a leap year and 28 days in other years.

That extra day matters only if February 29 is inside your period. February 10 to March 10, 2028 is (29 - 10) + 10 = 29 elapsed days, or 30 inclusive. The same dates in 2027 are (28 - 10) + 10 = 28 elapsed days, or 29 inclusive.

## Court and Contract Deadlines Are Different

This section is general information, not legal advice. Under Rule 6(a) of the Federal Rules of Civil Procedure, when a period is stated in days, you generally exclude the day of the event that triggers the period, count every day including intermediate Saturdays, Sundays, and legal holidays, and if the last day is a Saturday, Sunday, or legal holiday, the period continues to the next day that is not one. Read [Rule 6 on GovInfo](https://www.govinfo.gov/app/details/USCODE-2024-title28/USCODE-2024-title28-app-federalru-dup1-rule6).

Example: if Friday, March 5, 2027 is the trigger day, a 14-day period ends Friday, March 19, 2027. A 15-day period would nominally end Saturday, March 20, so under that federal rule it would continue to Monday, March 22, 2027, if March 22 is not a legal holiday.

State, local, agency, and contract rules can differ, including whether weekends and holidays count and what happens when the last day falls on one. Always follow the exact rule or wording that governs your deadline.

## Worked Examples

| **Dates** | **Elapsed days** | **Inclusive days** | **Quick check** |
|---|---|---|---|
| March 5 to March 5, 2027 | 0 | 1 | Same date |
| March 5 to March 20, 2027 | 15 | 16 | 20 - 5 |
| January 15 to March 20, 2027 | 64 | 65 | 16 + 28 + 20 |
| March 5 to June 18, 2027 | 105 | 106 | 26 + 30 + 31 + 18 |
| December 20, 2026 to January 10, 2027 | 21 | 22 | 11 + 10 |
| February 10 to March 10, 2027 | 28 | 29 | 18 + 10 |
| February 10 to March 10, 2028 | 29 | 30 | 19 + 10, includes February 29 |

Sanity check: 105 days is exactly 15 weeks (15 × 7 = 105), so the start and end dates fall on the same weekday. March 5, 2027 and June 18, 2027 are both Fridays. In general, if the elapsed count is a multiple of 7, both dates share a weekday.

<img src="{{ '/assets/images/how-to-count-days-between-dates-business.webp' | relative_url }}" alt="A bright office desk with an open weekly planner showing the five weekdays, a laptop and a coffee cup" width="1200" height="630" loading="lazy">

## Common Mistakes

- **Counting both ends by accident.** That gives the inclusive count, which is one more than elapsed. It is right for dates covered, but usually wrong for time passed, age, and deadlines.
- **Using 30 days for every month.** Seven months have 31 days. Treating January, March, May, July, August, October, or December as a 30-day month makes the total too small.
- **Forgetting February 29.** In a leap year, add the extra day only when February 29 falls inside the period. A period that starts after February 29 does not include it.
- **Treating every deadline as business days.** Calendar days include Saturdays and Sundays. Business days usually exclude weekends and may exclude holidays, so check which count the rule or contract requires.
- **Misreading the date format, such as 03/05.** In the United States, 03/05 usually means March 5. In many other places, it means 3 May. Write the month as a word when the date matters.
## Frequently Asked Questions

**Do I count both the start and end dates?**

Count both only for an inclusive count, such as the calendar dates covered by a trip or event. For elapsed time, age, and most deadlines, do not count both ends; the inclusive answer is always one more.

**How many days are there from March 5 to June 18, 2027?**

There are 105 elapsed days and 106 inclusive days. The month-by-month sum is 26 + 30 + 31 + 18 = 105, and adding 1 gives the inclusive count.

**What is the fastest way to count days by hand?**

For dates in the same year, subtract their day-of-year numbers. For dates in different months, add the rest of the start month, the whole months in between, and the end day. Add 1 only if you need an inclusive count.

**How does a leap year change the count?**

It adds one day only if February 29 falls inside the period. February 10 to March 10 is 29 elapsed days in leap year 2028, compared with 28 elapsed days in 2027.

**How do courts count days for a deadline?**

Under the federal Rule 6(a) approach described above, the trigger day is generally excluded, intermediate weekends and legal holidays are counted, and a last day that falls on a weekend or legal holiday moves to the next day that is not one. Other courts and contracts may use different rules, so this is general information, not legal advice.

**Why does a calculator give an answer one day different from mine?**

One of you is probably counting inclusively and the other is counting elapsed days. Check whether the calculator includes both endpoints, then compare like with like: inclusive is always elapsed plus 1.

## Related guides

- [Business Days Calculator]({{ '/business-days-calculator/' | relative_url }})
- [Leap Year Calculator]({{ '/leap-year-calculator/' | relative_url }})
- [How Many Days Are in a Year?]({{ '/blog/how-many-days-in-a-year/' | relative_url }})

</div>
