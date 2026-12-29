---
layout: post
title: What Is a Leap Year?
slug: what-is-a-leap-year
date: '2026-10-21'
last_modified_at: '2026-12-29'
status: Published
author: Daniel Carter
category: Calendar
tags:
- what is a leap year
- leap year rules
- february 29
- leap day

primary_keyword: what is a leap year
secondary_keywords:
- leap year rules
- why leap years exist
- how to calculate leap year
- 400 year rule
- next leap year

meta_title: 'What Is a Leap Year? Rules, Examples & February 29'
meta_description: Learn what a leap year is, why February has 29 days, the 4/100/400 rule, and how to identify leap years with worked examples.
excerpt: Learn what a leap year is, why February has 29 days, the 4/100/400 rule, and how to identify leap years with worked examples.
featured_image: /assets/images/what-is-a-leap-year.webp
image_alt: Infographic of a February calendar grid with the 29th day highlighted in a glowing circle and arrows showing the four year leap cycle
read_time: 6 min read
faqs_raw: 'Does a leap year happen every four years?

  Usually. Years divisible by 100 are common years unless divisible by 400.

  ---

  Is 2026 a leap year?

  No. It has 365 days, and February has 28 days.

  ---

  Why is February 29 the extra day?

  It is the conventional intercalary date in the Gregorian calendar. February is the only month whose normal length changes in leap years.

  ---

  How many leap years are there in a century?

  A 100-year span generally contains 24 or 25 Gregorian leap years, depending on its boundaries and whether a century exception applies. A complete 400-year cycle contains 97.

  ---

  Is a leap second the same as a leap day?

  No. Leap days are calendar dates; leap seconds are adjustments related to timekeeping. They address different issues.'
permalink: /blog/what-is-a-leap-year/
tool_url: /leap-year-calculator/
tool_name: Leap Year Calculator
---

<div class="prose" markdown="1">

A leap year is a calendar year with 366 days instead of 365. In the Gregorian calendar, the extra day is February 29. Leap years keep the dates of the calendar reasonably aligned with the annual cycle of the seasons.

Most years divisible by four are leap years, but century years have a special rule. A century year such as 1900 is not a leap year unless it is also divisible by 400, as 2000 is.

## How to Tell If a Year Is a Leap Year

Use the Gregorian calendar rule described by the [US Naval Observatory](https://aa.usno.navy.mil/faq/leap_years):

1. If the year is divisible by 400, it is a leap year.
1. Otherwise, if it is divisible by 100, it is not a leap year.
1. Otherwise, if it is divisible by 4, it is a leap year.
1. All remaining years are common years.

Divisible means the division has no remainder. Testing 400 first makes the century exception easy to remember.

| **Year** | **Rule applied** | **Result** |
|---|---|---|
| 1900 | Divisible by 100, not 400 | Common year |
| 2000 | Divisible by 400 | Leap year |
| 2026 | Not divisible by 4 | Common year |
| 2028 | Divisible by 4, not 100 | Leap year |
| 2100 | Divisible by 100, not 400 | Common year |
| 2400 | Divisible by 400 | Leap year |

Check any supported year with the [Leap Year Calculator]({{ '/leap-year-calculator/' | relative_url }}). For the upcoming leap year, see [is 2028 a leap year?]({{ '/blog/is-2028-a-leap-year/' | relative_url }}).

<img src="{{ '/assets/images/what-is-a-leap-year-rules.webp' | relative_url }}" alt="Three calendar pages being checked against the leap year rules with checkmarks and a cross" width="1200" height="630" loading="lazy">

## Why Do We Need Leap Years?

The cycle of the seasons takes about 365.2422 days, according to the US Naval Observatory. A calendar that used exactly 365 days each year would gradually move out of step with that cycle. After about 100 years, the difference would amount to roughly 24 days.

Adding a leap day periodically corrects most of that drift. Adding one every four years without an exception would create a calendar averaging 365.25 days, slightly longer than the seasonal cycle. The Gregorian century rule provides a closer average.

<img src="{{ '/assets/images/what-is-a-leap-year-orbit.webp' | relative_url }}" alt="Earth at four positions in its orbit around the sun, showing why a year is about 365.2422 days and leap years exist" width="1200" height="630" loading="lazy">

## The 400-Year Leap Year Cycle

Over 400 consecutive Gregorian years, there are 100 multiples of four. Four are century years, and one of those four is divisible by 400. Removing the other three gives 97 leap years.

| **Calculation** | **Value** |
|---|---|
| Years per cycle | 400 |
| Leap years | 97 |
| Common years | 303 |
| Total days | 146,097 |
| Average days per year | 365.2425 |

Because 146,097 is exactly divisible by seven, the pattern of Gregorian weekdays and dates repeats after 400 years. That does not mean time zones, public holidays, or political rules repeat with it.

## What Happens in February?

In a common year, February has 28 days. In a leap year, it has 29. The other eleven months retain their normal lengths.

An ordinary year has 52 complete weeks plus one day. A leap year has 52 complete weeks plus two days. Those extra days cause the weekday of a fixed calendar date to shift across years. A leap day affects dates after February 29 within that year.

For a month-by-month reference, see [how many days in a year]({{ '/blog/how-many-days-in-a-year/' | relative_url }}).

## When Are the Next Leap Years?

| **Year** | **February length** | **February 29 weekday** |
|---|---|---|
| 2028 | 29 days | Tuesday |
| 2032 | 29 days | Sunday |
| 2036 | 29 days | Friday |
| 2040 | 29 days | Wednesday |
| 2044 | 29 days | Monday |

The next leap year after 2096 is 2104, not 2100. This is a reminder that four years is the usual interval, not an absolute guarantee.

## Leap Years in History

The Julian calendar used a leap day every four years. Its average year was slightly too long relative to the cycle of the seasons. The Gregorian reform introduced the additional century rule in 1582. Different regions adopted the calendar at different times, so historical dates may require knowledge of the calendar then in use.

The [US Naval Observatory's introduction to calendars](https://aa.usno.navy.mil/faq/calendars) explains the difference between the systems. Calculations on this page use Gregorian calendar rules, including for historical examples; they are not a reconstruction of local adoption dates.

## How Do Leap-Day Birthdays Work?

A person born on February 29 gains another year of age each year, not only when February 29 returns. In a common year, a celebration may take place on February 28 or March 1.

AgeDateCalc treats March 1 as the common-year anniversary for leap-day birthdays. Legal eligibility can follow jurisdiction-specific rules, so do not use a general calculator as legal proof of the applicable birthday date.

## How to Test a Leap Year in a Spreadsheet

If a Gregorian year is in A2, this formula returns TRUE for a leap year:

=OR(MOD(A2,400)=0,AND(MOD(A2,4)=0,MOD(A2,100)<>0))

Use a whole, positive year number. The formula checks the arithmetic rule directly rather than relying on whether spreadsheet software can represent a historical date. This also avoids confusing Excel's historical 1900 date-system compatibility behavior with the Gregorian rule.

## Frequently Asked Questions

**Does a leap year happen every four years?**

Usually. Years divisible by 100 are common years unless divisible by 400.

**Is 2026 a leap year?**

No. It has 365 days, and February has 28 days.

**Why is February 29 the extra day?**

It is the conventional intercalary date in the Gregorian calendar. February is the only month whose normal length changes in leap years.

**How many leap years are there in a century?**

A 100-year span generally contains 24 or 25 Gregorian leap years, depending on its boundaries and whether a century exception applies. A complete 400-year cycle contains 97.

**Is a leap second the same as a leap day?**

No. Leap days are calendar dates; leap seconds are adjustments related to timekeeping. They address different issues.

</div>
