---
layout: post
title: "How to Convert Time Zones"
slug: how-to-convert-time-zones
date: '2026-11-22'
last_modified_at: '2026-12-29'
status: Published
author: Daniel Carter
category: Time & Time Zones
tags:
- how to convert time zones
- time zone conversion
- convert time zones
- UTC method

primary_keyword: how to convert time zones
secondary_keywords:
- convert time to UTC
- time zone offset

meta_title: "How to Convert Time Zones: UTC Method and Examples"
meta_description: "Learn how to convert time zones through UTC: subtract the source offset, add the destination offset. Worked examples, DST traps, ISO 8601 format."
excerpt: "Learn how to convert time zones through UTC: subtract the source offset, add the destination offset. Worked examples, DST traps, ISO 8601 format."
featured_image: /assets/images/how-to-convert-time-zones.webp
image_alt: "Four wall clocks showing the time in London, New York, Tokyo and Moscow"
read_time: 8 min read
faqs_raw: 'What is the formula for converting time zones?

  Target time = source time - source offset + destination offset. Use the offsets in force on the exact date, because daylight saving time can change them.

  ---

  Do I add or subtract the offset?

  Subtract the offset to go from local time to UTC, then add the destination offset to go from UTC to local time. Subtracting a negative offset adds hours, which is why a New York afternoon is already evening in UTC.

  ---

  How do I convert a local time to UTC?

  Subtract the source offset. In New York on EST (UTC-5), 3:00 PM - (-5 hours) = 8:00 PM UTC. In Berlin on CET (UTC+1), 2:00 PM - 1 hour = 1:00 PM UTC.

  ---

  Why is New York sometimes 4 hours behind London and sometimes 5?

  Usually 5 hours, but only 4 hours during the mismatch weeks when one city has changed its clocks and the other has not. In 2027 that happens from March 14 to 27 and again from October 31 to November 6.

  ---

  Do some places use half-hour or 45-minute offsets?

  Yes. Newfoundland uses UTC-3:30 in standard time, India uses UTC+5:30, and Nepal uses UTC+5:45. Keep the minutes in the calculation instead of rounding to whole hours.

  ---

  Can I convert a time on a past or future date?

  Yes. Use the offsets that were, or will be, in force on that exact date, not today''s offsets. Rules and even zone boundaries have changed in the past and can change again, so select the date in a converter for historical or future conversions.'
permalink: /blog/how-to-convert-time-zones/

tool_url: /time-zone-converter/
tool_name: Time Zone Converter
---

<div class="prose" markdown="1">

The reliable way to convert a time is to go through UTC: target time = source time - source offset + destination offset. Always use the offset in force on the exact date, because daylight saving time can change it. Use our [Time Zone Converter]({{ '/time-zone-converter/' | relative_url }}) to check a conversion for a specific date.

## Converting Time Zones at a Glance

| **Step** | **What to do** | **Example** |
|---|---|---|
| 1 | Identify the source city, date, and offset on that date | New York in January: EST (UTC-5) |
| 2 | Subtract the source offset to get UTC | 3:00 PM - (-5 hours) = 8:00 PM UTC |
| 3 | Add the destination offset | London on GMT (UTC+0): 8:00 PM + 0 hours = 8:00 PM |
| 4 | Check the calendar date at the destination | Same day in London; crossing midnight would change the date |

The gap between two cities is not fixed all year. It changes when one place starts or ends daylight saving time and the other does not, so always convert using the offsets for the exact date.

## What a UTC Offset Means

A negative offset means local time is behind UTC, and a positive offset means it is ahead of UTC. When it is 12:00 PM UTC, it is 7:00 AM in New York on EST (UTC-5), 12:00 PM in London on GMT (UTC+0), 1:00 PM in Berlin on CET (UTC+1), and 5:30 PM in India (UTC+5:30). To convert local time to UTC, subtract the offset; to convert UTC to local time, add the offset. For background on UTC, see the [National Institute of Standards and Technology (NIST)](https://www.nist.gov/pml/time-and-frequency-division) for how UTC is realized and kept.

## Worked Examples

**Example 1: New York to London in winter**

On Friday, January 15, 2027, New York is on EST (UTC-5), so 3:00 PM there is 8:00 PM UTC. London is on GMT (UTC+0), so it is also 8:00 PM in London. The gap is 5 hours.

**Example 2: Los Angeles to Berlin in winter**

On January 15, 2027, Los Angeles is on PST (UTC-8), so 2:00 PM there is 10:00 PM UTC. Berlin is on CET (UTC+1), so add 1 hour to get 11:00 PM in Berlin. The gap is 9 hours.

**Example 3: New York to London in the March mismatch weeks**

On Saturday, March 20, 2027, New York is already on EDT (UTC-4), but London is still on GMT (UTC+0). So 3:00 PM in New York is 7:00 PM UTC and 7:00 PM in London, a gap of only 4 hours. The same 3:00 PM New York time is 8:00 PM in London in February, 7:00 PM in mid-March, and 8:00 PM again after March 28, when London moves to BST.

## The Daylight Saving Time Trap

The most common conversion error is using today's gap for a different date. In 2027, United States daylight saving time starts on March 14, while the United Kingdom and European Union start on March 28. See [When Does Daylight Saving Time Start in 2027?]({{ '/blog/when-does-daylight-saving-time-start-2027/' | relative_url }}) for the 2027 start dates. The gap between New York and London changes during the year, as the table below shows.

| **Period in 2027** | **New York** | **London** | **Gap** |
|---|---|---|---|
| January 1 to March 13, 2027 | EST (UTC-5) | GMT (UTC+0) | 5 hours |
| March 14 to 27, 2027 | EDT (UTC-4) | GMT (UTC+0) | 4 hours |
| March 28 to October 30, 2027 | EDT (UTC-4) | BST (UTC+1) | 5 hours |
| October 31 to November 6, 2027 | EDT (UTC-4) | GMT (UTC+0) | 4 hours |
| November 7 to December 31, 2027 | EST (UTC-5) | GMT (UTC+0) | 5 hours |

Always state the date and the offset, not just the city. Most of Arizona stays on MST (UTC-7) all year, so Phoenix matches Los Angeles on PDT (UTC-7) in summer but is 1 hour ahead of Los Angeles on PST (UTC-8) in winter. Hawaii stays on HST (UTC-10) and does not observe daylight saving time.

## Half-Hour and 45-Minute Offsets

Not every offset is a whole number of hours, so never round the minutes away. The same UTC moment looks like this in three places with half-hour or 45-minute offsets:

| **Place** | **UTC offset** | **Local time at 12:00 PM UTC** |
|---|---|---|
| Newfoundland, Canada | UTC-3:30 (standard time) | 8:30 AM |
| India | UTC+5:30 | 5:30 PM |
| Nepal | UTC+5:45 | 5:45 PM |

## Crossing the International Date Line

A conversion can also change the calendar day. At 3:00 PM on Monday, July 20, 2026, in Honolulu (HST, UTC-10), it is 1:00 AM UTC on Tuesday, July 21. Adding Auckland's NZST offset of UTC+12 gives 1:00 PM on Tuesday in Auckland, a 22-hour gap. New Zealand is in the Southern Hemisphere, so its daylight saving time runs from late September to early April, which is why July uses standard time there.

## Why Abbreviations Can Mislead

The same abbreviation can mean different offsets. CST is Central Standard Time (UTC-6) in the United States, China Standard Time (UTC+8) in China, and Cuba Standard Time (UTC-5) in Cuba. IST is India Standard Time (UTC+5:30), Irish Standard Time (UTC+1), and Israel Standard Time (UTC+2). Write the city and the numeric offset, such as Chicago (UTC-6), instead of relying on the abbreviation alone.

## Writing a Time in ISO 8601 Format

Write the moment as 2027-03-20T15:00:00-04:00. The parts are the date (2027-03-20), the letter T separating date and time, the 24-hour time (15:00:00), and the offset from UTC (-04:00). The same instant in UTC is 2027-03-20T19:00:00Z, where Z means UTC. This format removes AM/PM and abbreviation ambiguity.

## Common UTC Offsets

| **City** | **Standard time** | **Daylight time** |
|---|---|---|
| New York | EST (UTC-5) | EDT (UTC-4) |
| Chicago | CST (UTC-6) | CDT (UTC-5) |
| Denver | MST (UTC-7) | MDT (UTC-6) |
| Los Angeles | PST (UTC-8) | PDT (UTC-7) |
| Toronto | EST (UTC-5) | EDT (UTC-4) |
| London | GMT (UTC+0) | BST (UTC+1) |
| Paris | CET (UTC+1) | CEST (UTC+2) |
| Berlin | CET (UTC+1) | CEST (UTC+2) |

Use this table as a starting point, not as a substitute for checking the date: daylight saving start and end dates differ by country, and some regions do not observe daylight saving time at all.

## How to Schedule Across Time Zones

1. Write down the full date, source city, local time, and its UTC offset on that date.
1. Convert through UTC: subtract the source offset, then add the destination offset.
1. Check daylight saving time in both places on that date, especially during the mismatch weeks in March and in late October or early November.
1. Check whether the result falls on the previous or next calendar day, and confirm the weekday in each place.
1. Share the result with the date, both local times, and the UTC or ISO 8601 time so nobody has to guess which offset you used.

## Frequently Asked Questions

**What is the formula for converting time zones?**

Target time = source time - source offset + destination offset. Use the offsets in force on the exact date, because daylight saving time can change them.

**Do I add or subtract the offset?**

Subtract the offset to go from local time to UTC, then add the destination offset to go from UTC to local time. Subtracting a negative offset adds hours, which is why a New York afternoon is already evening in UTC.

**How do I convert a local time to UTC?**

Subtract the source offset. In New York on EST (UTC-5), 3:00 PM - (-5 hours) = 8:00 PM UTC. In Berlin on CET (UTC+1), 2:00 PM - 1 hour = 1:00 PM UTC.

**Why is New York sometimes 4 hours behind London and sometimes 5?**

Usually 5 hours, but only 4 hours during the mismatch weeks when one city has changed its clocks and the other has not. In 2027 that happens from March 14 to 27 and again from October 31 to November 6.

**Do some places use half-hour or 45-minute offsets?**

Yes. Newfoundland uses UTC-3:30 in standard time, India uses UTC+5:30, and Nepal uses UTC+5:45. Keep the minutes in the calculation instead of rounding to whole hours.

**Can I convert a time on a past or future date?**

Yes. Use the offsets that were, or will be, in force on that exact date, not today's offsets. Rules and even zone boundaries have changed in the past and can change again, so select the date in a converter for historical or future conversions.

## Related guides

- [Time Zones Explained: UTC, GMT, and Offsets]({{ '/blog/time-zones-explained/' | relative_url }})
- [AM/PM vs 24-Hour Clock: What Is the Difference?]({{ '/blog/am-pm-vs-24-hour-clock/' | relative_url }})
- [When Does Daylight Saving Time End in 2027?]({{ '/blog/when-does-daylight-saving-time-end/' | relative_url }})

</div>
