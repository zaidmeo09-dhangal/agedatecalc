---
layout: post
title: How Many Days Until Christmas?
slug: how-many-days-until-christmas
date: '2026-11-12'
last_modified_at: '2026-12-18'
status: Published
author: Daniel Carter
category: Countdowns
tags:
- days until Christmas
- Christmas countdown
- Christmas 2026

primary_keyword: how many days until Christmas
secondary_keywords:
- days until Christmas
- Christmas countdown
- how many sleeps until Christmas
- how many weeks until Christmas
- days until Christmas Eve
- workdays until Christmas

meta_title: How Many Days Until Christmas? Days, Weeks & Sleeps
meta_description: See how many days, weeks and sleeps until Christmas. Check the live countdown, Christmas Eve, remaining workdays and upcoming Christmas dates.
excerpt: See how many days, weeks and sleeps until Christmas. Check the live countdown, Christmas Eve, remaining workdays and upcoming Christmas dates.
featured_image: /assets/images/how-many-days-until-christmas.webp
image_alt: Pine branches, holly berries and eucalyptus arranged in a frame on a light background
read_time: 11 min read
faqs_raw: 'Does the countdown include today?

  No. Today is day zero. On December 24, there is one calendar day until Christmas Day. The live clock, however, still counts the time remaining today.

  ---

  Why does the clock show fewer days than the calendar countdown?

  The clock shows complete 24-hour periods plus hours, minutes and seconds. The calendar count compares dates, regardless of what time it is today. At noon on December 24 in a place without an offset change, Christmas is one calendar day away but only 12 hours away.

  ---

  What happens to the countdown on December 25?

  The calendar count reaches zero and the page marks Christmas Day. On December 26, the countdown begins tracking December 25 of the following year.

  ---

  How many days are there between Thanksgiving and Christmas?

  In the United States, Thanksgiving is the fourth Thursday of November. In 2026, Thanksgiving falls on November 26, so Christmas comes 29 calendar days later. This interval varies by year because Thanksgiving moves while Christmas stays on December 25.

  ---

  How many days are there between Christmas and New Year''s Day?

  There are seven calendar days between December 25 and January 1. Check the New Year countdown for the number of days remaining from your current date.'
permalink: /blog/how-many-days-until-christmas/
redirect_from:
- /blog/how-many-weeks-until-christmas/

tool_url: /countdown-timer/
tool_name: Countdown Timer
---

<div class="prose" markdown="1">

As of December 18, 2026, there are 7 days until Christmas, or 1 week. Christmas Day is Friday, December 25, 2026. The countdown below updates using your local date and time.

Whether you're counting sleeps with your family or working out how many days you have to finish your holiday preparations, the live figures below help you choose the right count.

## Live Christmas Countdown

<p id="xmas-live-count" class="result-note" style="text-align:center"><strong>Loading live count...</strong></p>

<script>
(function(){
  "use strict";
  var el=document.getElementById("xmas-live-count");
  function tick(){
    var now=new Date(), today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
    var target=new Date(today.getFullYear(),11,25);
    if(today.getMonth()===11&&today.getDate()===25){el.innerHTML="<strong>Merry Christmas. Christmas Day is today.</strong>";return;}
    if(target<today){target=new Date(today.getFullYear()+1,11,25);}
    var diff=Math.round((target-today)/86400000);
    var ms=target-now, s=Math.floor(ms/1000), d=Math.floor(s/86400), h=Math.floor(s%86400/3600), m=Math.floor(s%3600/60), sec=s%60;
    el.innerHTML="<strong>"+diff+(diff===1?" day":" days")+" until Christmas "+target.getFullYear()+" ("+Math.floor(diff/7)+(Math.floor(diff/7)===1?" week":" weeks")+" and "+(diff%7)+(diff%7===1?" day":" days")+"). Live clock: "+d+"d "+h+"h "+m+"m "+sec+"s.</strong>";
  }
  tick(); setInterval(tick,1000);
})();
</script>

### Christmas at a glance

- **Calendar days left:** <span id="xmas-calendar-days-left">Loading</span>
- **Weeks and days left:** <span id="xmas-weeks-and-days-left">Loading</span>
- **Sleeps until Christmas:** <span id="xmas-sleeps-until-christmas">Loading</span>
- **Weekdays left:** <span id="xmas-weekdays-left">Loading</span>
- **Weekend days left:** <span id="xmas-weekend-days-left">Loading</span>
- **US business days left** (standard observed federal holidays excluded): <span id="xmas-us-business-days-left-standard-observed-federal-holidays-excluded">Loading</span>
- **Days until Christmas Eve:** <span id="xmas-days-until-christmas-eve">Loading</span>

The calendar counts exclude today and include the target date. Sleeps count the nights from tonight through Christmas Eve. The clock measures the actual time remaining until December 25 begins in your time zone.

<script>
(function(){
  "use strict";
  var now=new Date(), today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  var target=new Date(today.getFullYear(),11,25);
  if(target<today){target=new Date(today.getFullYear()+1,11,25);}
  var diff=Math.round((target-today)/86400000), weekdays=0, weekend=0, business=0;
  for(var i=1;i<=diff;i++){var d=new Date(today.getFullYear(),today.getMonth(),today.getDate()+i);var wd=d.getDay();
    if(wd===0||wd===6){weekend++;}else{weekdays++; var hol={"2026-11-26":1,"2026-12-25":1,"2027-1-1":1,"2027-1-18":1,"2027-2-15":1,"2027-5-31":1,"2027-6-18":1,"2027-7-5":1,"2027-9-6":1,"2027-10-11":1,"2027-11-11":1,"2027-11-25":1,"2027-12-24":1,"2027-12-31":1};
    var key=d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
    if(!hol[key]){business++;}}}
  function set(id,v){var el=document.getElementById(id); if(el){el.textContent=v;}}
  set("xmas-calendar-days-left",diff);
  set("xmas-weeks-and-days-left",Math.floor(diff/7)+" weeks and "+(diff%7)+" days");
  set("xmas-sleeps-until-christmas",diff);
  set("xmas-weekdays-left",weekdays);
  set("xmas-weekend-days-left",weekend);
  set("xmas-us-business-days-left-standard-observed-federal-holidays-excluded",business);
  set("xmas-days-until-christmas-eve",Math.max(diff-1,0));
})();
</script>

## How Many Hours, Minutes and Seconds Until Christmas?

The live clock at the top of this page measures the time until 12:00 AM on December 25, when Christmas Day begins. It breaks the remaining time into full days, hours, minutes, and seconds rather than rounding to the next calendar date.

For example, at 6:00 PM on December 24, Christmas is still one calendar day away. In a location without a clock change that evening, the live countdown has 6 hours, 360 minutes, or 21,600 seconds left.

If you need to count down to breakfast, a gift exchange, or a family video call instead of midnight, choose the exact date and time in the [Countdown Timer]({{ '/countdown-timer/' | relative_url }}). Confirm your device's local time zone before starting.

### Christmas in different time zones

Christmas begins at local midnight, not at one simultaneous moment around the world. For example, when it reaches midnight on December 25 in New York, it is still 9:00 PM on December 24 in Los Angeles. If you are coordinating a celebration between cities, use the [Time Zone Converter]({{ '/time-zone-converter/' | relative_url }}) to find the equivalent local time.

## How Many Weeks Until Christmas?

A full week contains seven days. Divide the days remaining by seven to find the number of complete weeks and the leftover days. For example, 10 days until Christmas means 1 week and 3 days, not two full weeks.

### Christmas countdown dates and milestones

Use this reference to find the number of days left on common dates before Christmas. These month-and-day intervals are the same every year. The table counts the difference from the date shown to December 25.

| **Starting date** | **Days left** | **Weeks and days** |
|---|---|---|
| **September 26** | **90** | **12 weeks, 6 days** |
| **October 26** | **60** | **8 weeks, 4 days** |
| **November 25** | **30** | **4 weeks, 2 days** |
| **December 1** | **24** | **3 weeks, 3 days** |
| **December 4** | **21** | **3 weeks** |
| **December 11** | **14** | **2 weeks** |
| **December 18** | **7** | **1 week** |
| **December 24** | **1** | **1 day** |
| **December 25** | **0** | **Christmas Day** |

If you need an uninterrupted week for travel or preparations, use the full-week count rather than rounding the countdown up.

## How Many Sleeps Until Christmas?

A sleep means one night before Christmas morning. Tonight is the first sleep, and Christmas Eve is the last. Under this convention, the number of sleeps equals the number of calendar days remaining.

For example, on December 22, there are three sleeps left: the nights of December 22, 23, and 24. On Christmas Eve, there is one sleep left. On Christmas Day, there are none.

## How Many Working Days Until Christmas?

Calendar days tell you how long you have to wait. Working days are more useful when you need to finish a project, arrange a delivery, or request time off. Which count applies depends on your schedule.

- **Calendar days:** Every day after the starting date, including Saturdays, Sundays, and holidays.
- **Weekdays:** Monday through Friday, even when a holiday falls on one of those days.
- **Standard US business days:** Monday through Friday, excluding regularly scheduled observed US federal holidays.

For example, from December 15 through December 25, 2026, excluding December 15, there are 10 calendar days, 8 weekdays, and 7 standard US business days. Christmas Day accounts for the difference between the weekday and standard business-day counts.

The regularly scheduled federal holidays come from the [US Office of Personnel Management (OPM)](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/). Private employers, schools, delivery companies, and government agencies may observe additional closures or follow different schedules.

### Christmas Eve closure in 2026

A [December 11, 2026 executive order](https://www.whitehouse.gov/presidential-actions/2026/12/providing-for-the-closing-of-executive-departments-and-agencies-of-the-federal-government-on-december-24-2026/) directs federal executive departments and agencies to close on Thursday, December 24, subject to exceptions for essential operations. If that additional closure applies to your work schedule, the December 15 to December 25 example has 6 business days instead of 7. It does not make Christmas Eve a regularly scheduled annual federal holiday or automatically close private businesses.

Use the [Business Days Calculator]({{ '/business-days-calculator/' | relative_url }}) with the actual dates and select Exclude US Federal Holidays. Add any additional days off, such as December 24, to the custom holidays field when they apply to you.

## How Many Weekends Are Left Until Christmas?

If you work during the week, the number of weekends left may be more useful than the total day count. A weekend day is an individual Saturday or Sunday. A full weekend is a Saturday and the following Sunday that both fall within the remaining date range.

For example, on December 15, 2026, there is one complete weekend before Christmas: Saturday, December 19, and Sunday, December 20. That gives you two weekend days. If you check the countdown on a Saturday afternoon, the remaining weekend-day count excludes that Saturday, even though you still have some time left that day.

Use the weekend-day total above to plan your remaining days off. Check the calendar for complete weekends if you need two consecutive days for travel or a longer task.

## How Many Days Until Christmas Eve?

Christmas Eve is December 24, the day before Christmas Day. It falls on Thursday in 2026. Before Christmas Eve, its calendar countdown is one day shorter than the Christmas Day countdown.

For gift shopping, December 24 is often the more practical target. The number of shopping days is not necessarily the same as the number of business days: many stores open on weekends. See our guide to [shopping days until Christmas 2026]({{ '/blog/how-many-shopping-days-until-christmas-2026/' | relative_url }}) for a separate counting method. Check your retailer or carrier for actual opening hours and delivery deadlines.

<img src="{{ '/assets/images/how-many-days-until-christmas-stocking.webp' | relative_url }}" alt="A red Christmas stocking and shiny red ornaments hanging on a Christmas tree" width="1200" height="630" loading="lazy">

## Plan Your Remaining Time Before Christmas

Once you know how many days are left, work backward from the date you actually need something completed. Christmas Day may not be your deadline if you need to mail a gift, travel on Christmas Eve, or finish work before an office closes.

- **Four weeks or more:** Set your budget, book travel if needed, and identify orders with long lead times.
- **Two to three weeks:** Confirm family plans, check delivery estimates, and schedule any work that needs several business days.
- **One week:** Complete tasks that depend on retailers or businesses being open. Check whether a holiday closure affects your schedule.
- **Christmas Eve:** Focus on local pickup or preparation, and double-check opening hours instead of relying on a normal weekday schedule.

For instance, if a retailer tells you an order needs five business days, start with its actual ordering cutoff and count forward through the eligible dates. Do not assume five calendar days will be enough. Holidays, processing times, and carrier schedules can change the delivery date.

If you need to identify a date a certain number of calendar days before Christmas, use the [Days From Today Calculator]({{ '/days-from-today-calculator/' | relative_url }}). Enter December 25 as the starting date, select Days, and choose Ago.

<img src="{{ '/assets/images/how-many-days-until-christmas-lights.webp' | relative_url }}" alt="A gold glitter Christmas ornament hanging on a tree branch with warm lights glowing behind it" width="1200" height="630" loading="lazy">

## When Is Christmas in the Coming Years?

Christmas Day falls on December 25 in the Gregorian calendar. The weekday changes from year to year, as shown below.

| **Year** | **Christmas Day** | **Weekday** |
|---|---|---|
| 2026 | December 25 | Friday |
| 2027 | December 25 | Saturday |
| 2028 | December 25 | Monday |
| 2029 | December 25 | Tuesday |
| 2030 | December 25 | Wednesday |

When Christmas falls on a Saturday or Sunday, the standard observed federal holiday for most federal employees is the preceding Friday or following Monday, respectively. For example, Christmas Day 2027 falls on a Saturday, so the standard federal observance is Friday, December 24. The actual Christmas date remains December 25.

## How to Calculate Days Until Christmas

Follow these steps to calculate the countdown for any calendar date:

1. Write down the starting date. Use today's local date if you want the current count.
1. Choose December 25 of the same year if the holiday has not passed. Otherwise, choose December 25 of the following year.
1. Find the difference between the two calendar dates, treating the starting date as day zero.
1. For weeks, divide the result by seven and keep the remainder as days. To find workdays, exclude the weekends and holidays that apply to your schedule.

For example, from December 18 to December 25, the difference is seven calendar days. You can use the [Date Difference Calculator]({{ '/date-difference-calculator/' | relative_url }}) to check the interval without including both endpoints.

Do not simply divide the remaining seconds by 86,400 to calculate calendar days. A daylight saving transition or a partly elapsed day can make the elapsed-time count different from the calendar count.

## How to Make a Christmas Countdown in Excel

If you keep a holiday planning spreadsheet, you can calculate the days until Christmas with a formula that automatically moves to next year's holiday after December 25.

Enter this formula in a cell:

=DATE(YEAR(TODAY())+IF(TODAY()>DATE(YEAR(TODAY()),12,25),1,0),12,25)-TODAY()

Format the result as a whole number rather than a date. The formula uses Excel's [TODAY function](https://support.microsoft.com/en-us/excel/functions/today-function) to find the current date and its [DATE function](https://support.microsoft.com/en-us/excel/functions/date-function) to construct the next Christmas date.

On December 24 the result is 1, on December 25 it is 0, and on December 26 it switches to the following year's Christmas. In Excel, the date refreshes when the workbook recalculates. It is not a continuously ticking clock.

## Frequently Asked Questions

**Does the countdown include today?**

No. Today is day zero. On December 24, there is one calendar day until Christmas Day. The live clock, however, still counts the time remaining today.

**Why does the clock show fewer days than the calendar countdown?**

The clock shows complete 24-hour periods plus hours, minutes and seconds. The calendar count compares dates, regardless of what time it is today. At noon on December 24 in a place without an offset change, Christmas is one calendar day away but only 12 hours away.

**What happens to the countdown on December 25?**

The calendar count reaches zero and the page marks Christmas Day. On December 26, the countdown begins tracking December 25 of the following year.

**How many days are there between Thanksgiving and Christmas?**

In the United States, Thanksgiving is the fourth Thursday of November. In 2026, Thanksgiving falls on November 26, so Christmas comes 29 calendar days later. This interval varies by year because Thanksgiving moves while Christmas stays on December 25.

**How many days are there between Christmas and New Year's Day?**

There are seven calendar days between December 25 and January 1. Check the [New Year countdown]({{ '/blog/how-many-days-until-new-year/' | relative_url }}) for the number of days remaining from your current date.


## Related guides

- [How to Count Days Between Two Dates]({{ '/blog/how-to-count-days-between-dates/' | relative_url }})
- [How to Count Business Days Between Two Dates]({{ '/blog/how-to-count-business-days-between-two-dates/' | relative_url }})
- [When Does Daylight Saving Time End in 2027?]({{ '/blog/when-does-daylight-saving-time-end/' | relative_url }})

</div>
