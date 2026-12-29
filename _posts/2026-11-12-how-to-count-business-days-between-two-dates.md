---
layout: post
title: "Business Days Between Two Dates: Count Work Days Only"
slug: how-to-count-business-days-between-two-dates
date: '2026-11-12'
last_modified_at: '2026-12-29'
status: Published
author: Daniel Carter
category: Business Days
tags:
- business days calculator
- count business days
- NETWORKDAYS

primary_keyword: how to calculate business days between two dates
secondary_keywords:
- business days between two dates
- count workdays between dates
- NETWORKDAYS formula

meta_title: "Business Days Between Two Dates: Count Work Days Only"
meta_description: Count business days between two dates by hand or with NETWORKDAYS, excluding weekends and US federal holidays, with observed dates and WORKDAY examples.
excerpt: Count business days between two dates by hand or with NETWORKDAYS, excluding weekends and US federal holidays, with observed dates and WORKDAY examples.
featured_image: /assets/images/how-to-count-business-days-between-two-dates.webp
image_alt: A tidy office desk with a laptop, planner and calendar for planning workdays
read_time: 12 min read
faqs_raw: 'How many business days are there from December 21, 2026 to January 8, 2027?

  There are 13 business days from Monday, December 21, 2026, through Friday, January 8, 2027, counting both end dates. The range has 19 calendar days, 4 weekend days, and 15 weekdays, minus Christmas Day and New Year''s Day, which both fall on Fridays.

  ---

  Does NETWORKDAYS include both the start and end dates?

  Yes. NETWORKDAYS includes both the start date and the end date whenever they are working days. To count only the business days after the start date, subtract 1 when the start date is a business day, or use WORKDAY to move forward from it.

  ---

  How do I exclude holidays in NETWORKDAYS?

  Add the holiday dates as the third argument, for example =NETWORKDAYS(A2,B2,$D$2:$D$23), where D2:D23 holds the 2026 and 2027 federal holidays on their observed dates. Only holidays that fall on weekdays change the result.

  ---

  Do weekend holidays affect the count in 2027?

  Yes. In 2027, Juneteenth is observed on Friday, June 18, Independence Day on Monday, July 5, and Christmas Day on Friday, December 24. New Year''s Day 2028 is also observed early, on Friday, December 31, 2027. Counting only the official weekend dates would miss all four weekday closures.

  ---

  How do I count business days if the weekend is Friday and Saturday?

  Use NETWORKDAYS.INTL with weekend code 7, or the custom string 0000110, which marks Friday and Saturday as the weekend and counts Sunday as a working day. Add a holiday list as the last argument if holidays should also be removed.

  ---

  What is the difference between NETWORKDAYS and WORKDAY?

  NETWORKDAYS counts the business days between two dates, including both end dates. WORKDAY starts from one date and returns the date a given number of business days before or after it, without counting the start date. Use NETWORKDAYS to measure a range and WORKDAY to set a deadline.'
permalink: /blog/how-to-count-business-days-between-two-dates/

tool_url: /business-days-calculator/
tool_name: Business Days Calculator
---

<div class="prose" markdown="1">

To count business days between two dates, count the Monday-through-Friday weekdays in the range, then subtract any holidays that fall on those weekdays. From Monday, December 21, 2026, through Friday, January 8, 2027, there are 15 weekdays. Christmas Day and New Year's Day both fall on Fridays in that range, so the count is 15 - 2 = 13 business days when both the start and end dates are included.

That inclusive rule matters. Excel's NETWORKDAYS function includes both dates, so it returns 13 for the example above. A deadline phrased as a number of business days after a date works differently: the start date is day zero and is not counted. Our [Business Days Calculator]({{ '/business-days-calculator/' | relative_url }}) follows the deadline style by default, starting the count on the day after the earlier date; tick Count Both Dates to match the inclusive 13-day result.

## December 21, 2026 to January 8, 2027 at a Glance

| **Item** | **Count** | **Notes** |
|---|---|---|
| Calendar days | 19 | December 21-31 (11 days) plus January 1-8 (8 days) |
| Weekend days | 4 | Saturday and Sunday, December 26-27 and January 2-3 |
| Weekdays | 15 | 19 calendar days - 4 weekend days |
| Weekday holidays | 2 | Christmas Day (Friday, December 25) and New Year's Day (Friday, January 1) |
| Business days | 13 | 15 weekdays - 2 holidays, counting both December 21 and January 8 |

The method is always the same three steps:

1. Count every calendar day in the range, including both end dates.
1. Remove the Saturdays and Sundays to leave the weekdays.
1. Subtract each holiday that falls on a weekday. A holiday that falls on a weekend is already removed, so never subtract it twice.
## What Counts as a Business Day?

| **Term** | **Meaning** |
|---|---|
| Calendar day | Every date in the range, including weekends and holidays. |
| Weekday | A Monday, Tuesday, Wednesday, Thursday, or Friday, whether or not it is a holiday. |
| Business day | A weekday that is not a holiday or closure day for the organization doing the counting. |
| Holiday list | The specific dates removed from the weekdays, such as the US federal holidays. |
| Organization | The employer, bank, court, agency, or contract whose calendar decides which weekdays are not business days. |

There is no universal business-day calendar. A weekday can be a business day for one organization and a closure day for another, so the holiday list has to match the situation you are counting for.

<img src="{{ '/assets/images/how-to-count-business-days-between-two-dates-planner.webp' | relative_url }}" alt="An open desk planner with a monthly calendar grid, a pen and sticky notes" width="1200" height="630" loading="lazy">

## How to Count Business Days by Hand

For a longer range, count full weeks first. Every full Monday-through-Sunday week contains exactly 5 weekdays, so multiply the number of full weeks by 5, then add the weekdays in the leftover days at the start or end of the range. Finally, subtract the weekday holidays.

For example, Monday, June 29, 2026, through Friday, July 10, 2026, is two full Monday-through-Friday workweeks: 10 weekdays. Independence Day, July 4, falls on a Saturday in 2026, so it is observed on Friday, July 3. Subtract that one observed holiday and the range contains 9 business days.

The observed date is the trap. Counting only the official July 4 date would leave 10, because July 4 is already a Saturday. The weekday that actually closes is Friday, July 3, and that is the date your count has to remove.

## US Federal Holidays and Observed Dates in 2026 and 2027

For most federal employees on a Monday-through-Friday schedule, a holiday that falls on a Saturday is observed on the Friday before, and a holiday that falls on a Sunday is observed on the Monday after. The US Office of [Personnel Management (OPM)](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/) federal holiday schedule lists the official dates; the table below shows the weekday each holiday is observed in 2026 and 2027.

| **Holiday** | **2026** | **2027** |
|---|---|---|
| New Year's Day | Thursday, January 1 | Friday, January 1 |
| Birthday of Martin Luther King, Jr. | Monday, January 19 | Monday, January 18 |
| Washington's Birthday | Monday, February 16 | Monday, February 15 |
| Memorial Day | Monday, May 25 | Monday, May 31 |
| Juneteenth National Independence Day | Friday, June 19 | Friday, June 18 (observed; June 19 is a Saturday) |
| Independence Day | Friday, July 3 (observed; July 4 is a Saturday) | Monday, July 5 (observed; July 4 is a Sunday) |
| Labor Day | Monday, September 7 | Monday, September 6 |
| Columbus Day | Monday, October 12 | Monday, October 11 |
| Veterans Day | Wednesday, November 11 | Thursday, November 11 |
| Thanksgiving Day | Thursday, November 26 | Thursday, November 25 |
| Christmas Day | Friday, December 25 | Friday, December 24 (observed; December 25 is a Saturday) |

One more observed date sits at the edge of 2027: New Year's Day 2028 falls on a Saturday, so it is observed on Friday, December 31, 2027. A range that runs into late December 2027 has to remove that Friday as well. For a month-by-month breakdown, see How Many [Business Days Are in December 2026?]({{ '/blog/how-many-business-days-in-december-2026/' | relative_url }}).

Banks, state governments, schools, and private employers do not all follow the federal list. Some close on the official date rather than the observed weekday, some observe extra holidays, and some stay open on federal holidays. Use the calendar of the organization your deadline or schedule actually follows.

## The NETWORKDAYS Formula in Excel

In Excel, NETWORKDAYS counts whole working days between two dates, including both dates, and can remove a list of holidays. Microsoft's [NETWORKDAYS function reference explains](https://support.microsoft.com/en-us/excel/functions/networkdays-function) the syntax in detail. Set up the December-to-January example like this:

- A2: the start date, December 21, 2026.
- B2: the end date, January 8, 2027.
- D2:D23: the 22 US federal holidays for 2026 and 2027 from the table above, one observed date per cell.
Formula: `=NETWORKDAYS(A2,B2,$D$2:$D$23)`

The result is 13. Because NETWORKDAYS includes both December 21 and January 8, it matches the inclusive hand count at the start of this guide.

Set the list up carefully: enter the observed dates, not just the official dates, enter them as real Excel dates rather than text, and include every year your range touches. The 22 dates in D2:D23 cover January 1, 2026 through December 24, 2027. If a range runs into late December 2027, add Friday, December 31, 2027, the observed New Year's Day 2028, and extend the range to include it.

Two behaviors are worth knowing. If the end date is earlier than the start date, NETWORKDAYS returns a negative count. And a holiday that falls on a weekend has no effect, because that day was already excluded; it is never subtracted twice. Leave the holiday argument out entirely if you only want to remove weekends.

## NETWORKDAYS.INTL for a Different Weekend

If your workweek does not run Monday through Friday, NETWORKDAYS.INTL lets you choose which days count as the weekend. Microsoft's NETWORKDAYS.[INTL function reference](https://support.microsoft.com/en-us/excel/functions/networkdays-intl-function) lists every weekend code.

| **Weekend code** | **Weekend days** | **Notes** |
|---|---|---|
| 1 | Saturday and Sunday | The standard weekend, and the NETWORKDAYS default. |
| 7 | Friday and Saturday | Used where the weekend falls on Friday and Saturday. |
| 11 | Sunday only | Saturday counts as a working day. |
| 17 | Saturday only | Sunday counts as a working day. |
| `0000110` (custom string) | Friday and Saturday | The seven characters run Monday to Sunday; 1 marks a weekend day. |

For example, `=NETWORKDAYS.INTL(A2,B2,7,$D$2:$D$23)` treats Friday and Saturday as the weekend. From December 21, 2026 to January 8, 2027, the Friday-Saturday weekend days are December 25 and 26 and January 1, 2, and 8: 19 calendar days - 5 weekend days = 14 business days. Sundays, December 27 and January 3, count as working days, and Christmas Day and New Year's Day need no extra subtraction because they already fall on the Friday weekend.

## WORKDAY: Find a Date a Set Number of Business Days Later

WORKDAY answers the opposite question: given a start date, what date is a set number of business days later? The start date itself is not counted. Microsoft's WORKDAY [function reference gives](https://support.microsoft.com/en-us/excel/functions/workday-function) the full syntax.

Formula: `=WORKDAY(A2,10,$D$2:$D$23)`, where A2 is December 21, 2026 and D2:D23 is the same 22-holiday list used above.

The 10 counted days are December 22, 23, 24, 28, 29, 30, and 31, then January 4, 5, and 6, so the result is Wednesday, January 6, 2027. As a check, NETWORKDAYS from December 21 through January 6 returns 11, because it also counts the December 21 start date.

Because the start date is not counted, adding 1 business day to a Friday returns the following Monday, unless that Monday is a holiday. A negative number of days moves backward the same way, which is useful for finding a date a set number of business days before a deadline. If your weekend is not Saturday and Sunday, use WORKDAY.INTL with the same weekend codes as NETWORKDAYS.INTL.

## How Deadline Wording Changes the Count

The same dates can give two different answers depending on how the deadline is worded. The table below shows the usual reading of each phrase; a contract, court rule, or company policy that defines business days differently overrides it.

| **Wording** | **How to count** | **Example or caution** |
|---|---|---|
| "Business days between" two dates | Count both end dates if they are business days | NETWORKDAYS(start, end, holidays) matches this reading. |
| "5 business days after" a date | The start date is day 0 and is not counted | WORKDAY(start, 5, holidays) gives the deadline date. |
| "Within 5 business days" of a date | Usually the next business day is day 1 and the fifth business day is the deadline | Check the contract or policy; some count the trigger date itself if it is a business day. |
| Assumption to state | Monday-through-Friday week, named holiday list, both dates counted or not | Write the assumption next to the result so the count can be checked. |
| Whose holidays? | The organization named in the contract or policy | Federal, bank, state, and employer calendars can all give different counts for the same dates. |

<img src="{{ '/assets/images/how-to-count-business-days-between-two-dates-planning.webp' | relative_url }}" alt="A laptop and paper documents on a desk during business planning" width="1200" height="630" loading="lazy">

## Common Mistakes When Counting Business Days

- Removing the official date instead of the observed date. When July 4 falls on a Saturday, the weekday that closes is Friday, July 3; removing July 4 changes nothing because it is already a weekend day.
- Using last year's holiday list. A range that crosses into a new year needs that year's holidays too, including an observed date such as Friday, December 31, 2027.
- Counting the start date in a deadline. "Five business days after Monday" does not count Monday, while "business days between Monday and Friday" usually counts both. Mixing the two rules shifts the answer by one.
- Storing dates as text in Excel. NETWORKDAYS and WORKDAY need real date values; a date typed as text can return an error or a wrong count. Check that the cell holds a date serial, not a label.
- Forgetting employer closures. Company shutdowns, school breaks, and state holidays are not federal holidays, so they have to be added to your own list.
## Frequently Asked Questions

**How many business days are there from December 21, 2026 to January 8, 2027?**

There are 13 business days from Monday, December 21, 2026, through Friday, January 8, 2027, counting both end dates. The range has 19 calendar days, 4 weekend days, and 15 weekdays, minus Christmas Day and New Year's Day, which both fall on Fridays.

**Does NETWORKDAYS include both the start and end dates?**

Yes. NETWORKDAYS includes both the start date and the end date whenever they are working days. To count only the business days after the start date, subtract 1 when the start date is a business day, or use WORKDAY to move forward from it.

**How do I exclude holidays in NETWORKDAYS?**

Add the holiday dates as the third argument, for example `=NETWORKDAYS(A2,B2,$D$2:$D$23)`, where D2:D23 holds the 2026 and 2027 federal holidays on their observed dates. Only holidays that fall on weekdays change the result.

**Do weekend holidays affect the count in 2027?**

Yes. In 2027, Juneteenth is observed on Friday, June 18, Independence Day on Monday, July 5, and Christmas Day on Friday, December 24. New Year's Day 2028 is also observed early, on Friday, December 31, 2027. Counting only the official weekend dates would miss all four weekday closures.

**How do I count business days if the weekend is Friday and Saturday?**

Use NETWORKDAYS.INTL with weekend code 7, or the custom string `0000110`, which marks Friday and Saturday as the weekend and counts Sunday as a working day. Add a holiday list as the last argument if holidays should also be removed.

**What is the difference between NETWORKDAYS and WORKDAY?**

NETWORKDAYS counts the business days between two dates, including both end dates. WORKDAY starts from one date and returns the date a given number of business days before or after it, without counting the start date. Use NETWORKDAYS to measure a range and WORKDAY to set a deadline.

## Related guides

- [Count Days Between Dates by Hand]({{ '/blog/how-to-count-days-between-dates/' | relative_url }})
- [How Many Work Days Are in a Year?]({{ '/blog/how-many-work-days-in-a-year/' | relative_url }})

</div>
