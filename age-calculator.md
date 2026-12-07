---
layout: default
last_modified_at: 2026-12-07
meta_title: "Age Calculator - Exact Age in Years, Months and Days"
description: Calculate your exact age from your date of birth in years, months and days. See total days lived, your weekday born and days until your next birthday. Free.
permalink: /age-calculator/
breadcrumb: Age Calculator
schema: |
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "Age Calculator | AgeDateCalc",
        "url": "https://agedatecalc.com/age-calculator/",
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "Any",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "publisher": {
          "@type": "Organization",
          "name": "AgeDateCalc"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How is exact age calculated?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Subtract the birth date from the target date using calendar math: full years first, then full months, then leftover days. Months land on calendar anchors, so a month from January 31 lands on the last day of February and the day count never goes negative. Example: born June 15, 1990, measured October 19, 2026. That is 36 years, 4 months, and 4 days, or 13,275 days in total."
            }
          },
          {
            "@type": "Question",
            "name": "Can I find my age on a specific past or future date?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. This calculator always works from today. For the gap between any two dates, use the Date Difference Calculator."
            }
          },
          {
            "@type": "Question",
            "name": "Which day of the week was I born on?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The calculator shows the weekday of your birth date automatically. For example, June 15, 1990 was a Friday."
            }
          },
          {
            "@type": "Question",
            "name": "Why do two age calculators show different ages?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Three causes explain nearly every disagreement. First, month-end handling. Second, February 29 birthdays. Third, time-zone effects near midnight when a tool uses timestamps instead of calendar dates."
            }
          },
          {
            "@type": "Question",
            "name": "What happens if I was born on February 29?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Your age still increases every year, not every four years. In non-leap years this calculator counts your birthday on March 1, the most common legal convention. Example: born February 29, 2012, you are still 12 on February 28, 2025, turning 13 on March 1."
            }
          },
          {
            "@type": "Question",
            "name": "Why does subtracting birth years give the wrong age?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Because it ignores whether the birthday has happened yet this year. If this year's birthday has not arrived yet, subtract one from the year difference."
            }
          },
          {
            "@type": "Question",
            "name": "Is my date of birth stored anywhere?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. The calculation runs entirely in your browser. Your birth date is never sent to a server, saved in a database, or used for anything except producing your result on the page. The only exception is if you click Copy share link, which puts your birth date in the link URL."
            }
          },
          {
            "@type": "Question",
            "name": "How do I calculate age by hand in years, months, and days?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Count full years first, then full months on calendar anchors, then leftover days. A month from January 31 lands on the last day of February, so the day count never goes negative. Example: October 19, 2026 minus June 15, 1990 gives 36 years, 4 months, 4 days. Our step-by-step guide walks through harder cases like month ends."
            }
          },
          {
            "@type": "Question",
            "name": "What year was I born in to turn 21?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Subtract 21 from the year you want to turn 21. To turn 21 in 2026, you must be born in 2005. To turn 21 in 2027, you must be born in 2006. If you search for the date born to be 21, the rule is the same: your birth year is the target year minus 21. In the US, 21 is the legal age for buying alcohol."
            }
          },
          {
            "@type": "Question",
            "name": "How do I work out my exact age in years, months and days from my date of birth, including leap years and month ends?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Count full years from your birth date first, then full months on calendar anchors, then leftover days. A month from January 31 lands on the last day of February, so the day count never goes negative, and leap days are counted exactly because the count walks the real calendar. Example: born June 15, 1990, measured October 19, 2026, the answer is 36 years, 4 months, 4 days, or 13,275 days. Enter your birth date above and the calculator does the same counting for you."
            }
          }
        ]
      }
    ]
  }
related_posts:
  - /blog/how-to-calculate-age/
  - /blog/what-is-a-leap-year/
  - /blog/how-to-count-days-between-dates/
---

<section class="hero" style="padding:48px 0 24px">
  <div class="wrap hero-inner">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="{{ '/' | relative_url }}">Home</a> <span>/</span>
      <a href="{{ '/tools/' | relative_url }}">Tools</a> <span>/</span>
      <span>{{ page.breadcrumb }}</span>
    </nav>
    <h1>Age <span class="accent">Calculator</span></h1>
    <p class="lead">Enter your date of birth to get your exact age in years, months, and days, plus total days lived and your next birthday countdown.</p>
    <p class="byline">By Daniel Carter, Date and Time Editor &amp; Calculator Reviewer. Every result on this page is checked against calendar math. <a href="/team/">How we check our tools</a></p>
    <div class="calc-card">
      <div class="field">
        <label for="tool-dob">Date of birth</label>
        <input type="date" id="tool-dob">
      </div>
      <button class="btn btn-primary btn-block" id="tool-calc-btn" type="button">Calculate My Age</button>
      <div id="tool-age-result"></div>
      <p class="result-note" style="font-size:.82rem;margin-top:12px">Calendar dates only. No time-zone effects. Your birth date stays in your browser unless you click Copy share link, which puts it in the link URL.</p>
    </div>
  </div>
</section>

<div class="prose" markdown="1">

<p class="result-note" style="font-size:.85rem">Guide updated October 2026.</p>

## What is your exact age?

Your exact age is the time from your date of birth to today, counted in full years, then full months, then leftover days. It is more precise than subtracting birth years, because it accounts for whether your birthday has happened yet this year, plus leap years and varying month lengths.

## How to use the Age Calculator

1. Pick your date of birth using the date picker above.
2. Click **Calculate My Age**.
3. Read your exact age, total days lived, the weekday you were born on, and how many days remain until your next birthday. For a live ticking countdown to that day, use the [Birthday Countdown]({{ '/birthday-countdown/' | relative_url }}).

Comparing two dates instead of a birth date and today? The [Date Difference Calculator]({{ '/date-difference-calculator/' | relative_url }}) does that.

Want to save or share the result? Use the Copy share link button to get a link that reopens your exact calculation.

## What the date of birth input means

Enter the full date of birth: day, month and year. The calculator uses calendar dates only, so no time of day is needed and time zones cannot change the answer. A date in the future is not accepted, because an age from a future birth date does not exist yet, so the tool asks for a valid date in the past instead. Leaving the field blank shows a prompt to pick a date first. Your birth date stays in your browser and is never sent to a server, unless you click Copy share link, which puts it in the link URL.

## How the calculator counts your age

The tool counts whole calendar years, then whole calendar months, then leftover days:

1. Count full years from the birth date first.
2. Then count full months from where the years stopped.
3. Then count the leftover days.
4. Months land on calendar anchors: a month from January 31 lands on the last day of February, so the leftover days never go negative.

No approximations like 365.25 days per year, so month ends and leap years come out exact. The counting follows the Gregorian calendar, the same calendar your phone uses. The retirement ages in the table below come from the SSA, linked there. For the full manual method with harder cases, see our guide on [how to calculate your exact age]({{ '/blog/how-to-calculate-age/' | relative_url }}).

## Worked example, step by step

Born **June 15, 1990**, measured **October 19, 2026**:

1. 36 full years reach June 15, 2026.
2. 4 full months reach October 15, 2026.
3. 4 leftover days reach October 19, 2026.

The answer is **36 years, 4 months, 4 days**, or **13,275 days** in total. June 15, 1990 was a Friday. That total counts every day including leap days; see [how many days are in a year]({{ '/blog/how-many-days-in-a-year/' | relative_url }}) for why some years have 366 days.

Notice the same count one day earlier, on October 14: three full months reach September 15, and 29 leftover days reach October 14, giving 3 months and 29 days instead. Adding days to a date instead? Try the [Days From Today Calculator]({{ '/days-from-today-calculator/' | relative_url }}).

## Born on February 29?

Leap day birthdays are handled with the most common convention: in non-leap years, your birthday is counted on March 1. Your total days lived remain exact regardless.

Example: born February 29, 2012, you are still 12 on February 28, 2025, and turn 13 on March 1. A leap year is any year divisible by 4, except century years, which must also be divisible by 400. Learn more in [what is a leap year]({{ '/blog/what-is-a-leap-year/' | relative_url }}), or check any year with the [Leap Year Calculator]({{ '/leap-year-calculator/' | relative_url }}). The next February 29 is in 2028; see [Is 2028 a Leap Year?]({{ '/blog/is-2028-a-leap-year/' | relative_url }}) for the full 2028 list.

## Why age calculators sometimes disagree

Three causes explain nearly every disagreement:

1. **Month-end handling.** January 31 to February 28 is counted as one month by some tools and 28 days by others.
2. **February 29 birthdays.** Some tools advance the birthday on February 28 in non-leap years, others on March 1.
3. **Time-zone effects near midnight.** Tools that use timestamps instead of calendar dates can flip the result by a day around midnight. This calculator uses calendar dates only, so time zones cannot move its answers.

## What this tool does not do

- It always measures from your birth date to today. To find your age on a specific past or future date, use the [Date Difference Calculator]({{ '/date-difference-calculator/' | relative_url }}).
- It counts whole calendar days only. It does not count hours, minutes or seconds of age, and it does not use the time of day you were born.
- It does not give legal advice. The retirement and legal ages on this page are general US milestones; the SSA counts you as reaching an age the day before your birthday, and local rules can differ.

## Your age and US retirement milestones

Your birth date also determines your Social Security timeline. Under current law ([SSA.gov](https://www.ssa.gov/benefits/retirement/planner/ageincrease.html)):

| Birth year | Full retirement age |
|---|---|
| 1943-1954 | 66 |
| 1955-1959 | 66 and 2-10 months (graduated) |
| 1960 or later | 67 |

Key ages: **62** is the earliest you can claim (with a permanent reduction), **67** is full retirement age for anyone born in 1960 or later, and **70** is the maximum benefit age, with benefits growing about 8 percent per year past full retirement age. Born in 1990? Your full retirement age is 67, landing in 2057.

Social Security note: the SSA counts you as reaching an age the day before your birthday. If you turn 62 on June 15, the SSA treats you as 62 on June 14, so your earliest claiming month starts a day earlier than the birthday itself.

## US legal age milestones at a glance

| Age | Milestone |
|---|---|
| 16 | Driving age in most states |
| 18 | Legal majority, voting age |
| 21 | Alcohol purchase age |
| 62 | Earliest Social Security claiming age |
| 65 | Medicare eligibility |
| 67 | Full Social Security retirement age (born 1960+) |
| 70 | Maximum Social Security benefit age |

## Calculate age in Excel or Google Sheets

For a spreadsheet, the DATEDIF function does the same borrowing math:

`=DATEDIF(birth_date, TODAY(), "Y") & " years, " & DATEDIF(birth_date, TODAY(), "YM") & " months, " & (TODAY() - EDATE(birth_date, DATEDIF(birth_date, TODAY(), "Y") * 12 + DATEDIF(birth_date, TODAY(), "YM"))) & " days"`

Replace birth_date with the cell holding the date of birth. Microsoft warns against the "MD" unit because it can return a negative number, a zero, or an inaccurate result, so the days part above uses EDATE instead: EDATE moves the birth date forward by the completed years and months, and subtracting that date from today leaves the remaining days. See our full [how to calculate age in Excel]({{ '/blog/how-to-calculate-age-in-excel/' | relative_url }}) guide for three worked examples. Note that Excel intentionally treats 1900 as a leap year for old compatibility reasons, so avoid dates before March 1, 1900 in spreadsheets.

## Frequently asked questions

</div>

<div class="faq">
<details>
<summary>How is exact age calculated?</summary>
<p>Subtract the birth date from the target date using calendar math: full years first, then full months, then leftover days. Months land on calendar anchors, so a month from January 31 lands on the last day of February and the day count never goes negative. Example: born June 15, 1990, measured October 19, 2026. That is 36 years, 4 months, and 4 days, or 13,275 days in total.</p>
</details>
<details>
<summary>Can I find my age on a specific past or future date?</summary>
<p>No. The Age Calculator always works from today, so it answers "how old am I right now?" For the gap between any two dates, including a future or past target date, the <a href="/date-difference-calculator/">Date Difference Calculator</a> is the faster tool.</p>
</details>
<details>
<summary>Which day of the week was I born on?</summary>
<p>The calculator shows the weekday of your birth date automatically. For example, June 15, 1990 was a Friday. The weekday comes from the proleptic Gregorian calendar, the same system your phone's calendar app uses, so it matches any standard calendar.</p>
</details>
<details>
<summary>Why do two age calculators show different ages?</summary>
<p>Three causes explain nearly every disagreement. First, month-end handling: January 31 to February 28 is counted as one month by some tools and 28 days by others. Second, February 29 birthdays, which some tools advance on February 28 and others on March 1. Third, time-zone effects near midnight when a tool uses timestamps instead of calendar dates.</p>
</details>
<details>
<summary>What happens if I was born on February 29?</summary>
<p>Your age still increases every year, not every four years. In non-leap years this calculator counts your birthday on March 1, the most common legal convention (some regions use February 28, so check local rules for official documents). Example: born February 29, 2012, you are still 12 on February 28, 2025, turning 13 on March 1.</p>
</details>
<details>
<summary>Why does subtracting birth years give the wrong age?</summary>
<p>Because it ignores whether the birthday has happened yet this year. Someone born in October 1990 asking in March 2026 gets 36 by subtraction but is actually 35. Always check the month and day: if this year's birthday has not arrived yet, subtract one from the year difference.</p>
</details>
<details>
<summary>Is my date of birth stored anywhere?</summary>
<p>No. The calculation runs entirely in your browser. Your birth date is never sent to a server, saved in a database, or used for anything except producing your result on the page. The only exception is if you click Copy share link, which puts your birth date in the link URL. Closing the tab erases it.</p>
</details>
<details>
<summary>How do I calculate age by hand in years, months, and days?</summary>
<p>Count full years first, then full months on calendar anchors, then leftover days. A month from January 31 lands on the last day of February, so the day count never goes negative. Example: October 19, 2026 minus June 15, 1990 gives 36 years, 4 months, 4 days. Our <a href="/blog/how-to-calculate-age/">step-by-step guide</a> walks through harder cases like month ends.</p>
</details>
<details>
<summary>What year was I born in to turn 21?</summary>
<p>Subtract 21 from the year you want to turn 21. To turn 21 in 2026, you must be born in 2005. To turn 21 in 2027, you must be born in 2006. If you search for the date born to be 21, the rule is the same: your birth year is the target year minus 21. In the US, 21 is the legal age for buying alcohol, and it is also the age on the milestones table above.</p>
</details>
<details>
<summary>How do I work out my exact age in years, months and days from my date of birth, including leap years and month ends?</summary>
<p>Count full years from your birth date first, then full months on calendar anchors, then leftover days. A month from January 31 lands on the last day of February, so the day count never goes negative, and leap days are counted exactly because the count walks the real calendar. Example: born June 15, 1990, measured October 19, 2026, the answer is 36 years, 4 months, 4 days, or 13,275 days. Enter your birth date above and the calculator does the same counting for you.</p>
</details>
</div>

<div class="wrap">
<h2>Related tools</h2>
<div class="tools-grid tools-grid-4">
  <a class="tool-card" href="{{ '/date-difference-calculator/' | relative_url }}">
    <div class="tool-icon">📅</div>
    <h3>Date Difference Calculator</h3>
    <p>Days, weeks, months between any two dates.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/countdown-timer/' | relative_url }}">
    <div class="tool-icon">⏳</div>
    <h3>Countdown Timer</h3>
    <p>Live countdown to any future date and time.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/stopwatch/' | relative_url }}">
    <div class="tool-icon">⏱️</div>
    <h3>Stopwatch</h3>
    <p>Online stopwatch with lap times.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/time-zone-converter/' | relative_url }}">
    <div class="tool-icon">🌍</div>
    <h3>Time Zone Converter</h3>
    <p>Convert times across world time zones.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
</div>
</div>

<script>
(function(){
  "use strict";
  function isLeap(y){ return (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0); }
  function bday(dob, year){
    var m = dob.getMonth(), d = dob.getDate();
    if(m === 1 && d === 29 && !isLeap(year)){ m = 2; d = 1; }
    return new Date(year, m, d);
  }
  /* Shared date decomposition (same code in age-calculator.md, date-difference-calculator.md, assets/js/main.js).
     Whole years, then whole months, then leftover days, counted on calendar anchors.
     Adding months clamps to the last day of the target month, and a Feb 29
     anniversary falls on Mar 1 in non-leap years, so no component ever goes negative. */
  function isLeapYear(y){ return (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0); }
  function makeDate(y, m, d){ var dt = new Date(0); dt.setFullYear(y, m, d); dt.setHours(0, 0, 0, 0); return dt; }
  function daysInMonth(y, m){ return makeDate(y, m + 1, 0).getDate(); }
  function utcDayNumber(d){ return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000; }
  function addMonthsClamped(d, n){
    var total = d.getFullYear() * 12 + d.getMonth() + n;
    var y = Math.floor(total / 12), m = total - y * 12;
    return makeDate(y, m, Math.min(d.getDate(), daysInMonth(y, m)));
  }
  function anniversaryOf(from, year){
    var m = from.getMonth(), d = from.getDate();
    if(m === 1 && d === 29 && !isLeapYear(year)){ return makeDate(year, 2, 1); }
    return makeDate(year, m, Math.min(d, daysInMonth(year, m)));
  }
  function decomposeDates(from, to){
    /* from must be on or before to; returns { years, months, days }, all >= 0. */
    var y = 0;
    while(anniversaryOf(from, from.getFullYear() + y + 1) <= to){ y += 1; }
    var anchor = anniversaryOf(from, from.getFullYear() + y);
    var mo = 0;
    while(mo < 11 && addMonthsClamped(anchor, mo + 1) <= to){ mo += 1; }
    anchor = addMonthsClamped(anchor, mo);
    var d = Math.round(utcDayNumber(to) - utcDayNumber(anchor));
    return { years: y, months: mo, days: d };
  }
  function run(){
    var input = document.getElementById("tool-dob");
    var out = document.getElementById("tool-age-result");
    if(!input.value){ out.innerHTML = '<p class="result-note">Please pick your date of birth first.</p>'; return; }
    var dob = new Date(input.value + "T00:00:00");
    var now = new Date();
    if(isNaN(dob.getTime()) || dob > now){ out.innerHTML = '<p class="result-note">Please enter a valid date of birth in the past.</p>'; return; }

    var parts = decomposeDates(dob, now);
    var y = parts.years, mo = parts.months, d = parts.days;

    var totalDays = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(dob.getFullYear(), dob.getMonth(), dob.getDate())) / 86400000);
    var totalMonths = y * 12 + mo;
    var totalWeeks = Math.floor(totalDays / 7);
    var weekday = dob.toLocaleDateString("en-US", { weekday: "long" });
    var todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var next = bday(dob, now.getFullYear());
    if(next < todayStart){ next = bday(dob, now.getFullYear() + 1); }
    var daysTo = Math.round((Date.UTC(next.getFullYear(), next.getMonth(), next.getDate()) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
    var nextStr = next.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

    out.innerHTML =
      '<div class="result-grid">' +
      '<div class="result-box"><span class="num">' + y + 'y ' + mo + 'm ' + d + 'd</span><span class="lbl">Exact age</span></div>' +
      '<div class="result-box"><span class="num">' + totalDays.toLocaleString() + '</span><span class="lbl">Total days lived</span></div>' +
      '<div class="result-box"><span class="num">' + totalMonths.toLocaleString() + '</span><span class="lbl">Total months</span></div>' +
      '<div class="result-box"><span class="num">' + totalWeeks.toLocaleString() + '</span><span class="lbl">Total weeks</span></div>' +
      '<div class="result-box"><span class="num">' + weekday + '</span><span class="lbl">Day you were born</span></div>' +
      '<div class="result-box"><span class="num">' + daysTo + '</span><span class="lbl">Days to next birthday</span></div>' +
      '</div>' +
      '<p class="result-note">Your next birthday is on <strong>' + nextStr + '</strong>.</p>' +
      (daysTo === 0 ? '<p class="result-note"><strong>Happy birthday!</strong> Today is your birthday.</p>' : '') +
      '<h3 style="margin:20px 0 4px;font-size:1.05rem">Your life in numbers</h3>' +
      '<div class="stat-grid">' +
      '<div class="stat-box"><span class="num" data-count="' + (totalDays * 24).toLocaleString() + '">0</span><span class="lbl">Hours lived</span></div>' +
      '<div class="stat-box"><span class="num" data-count="' + Math.round(totalDays * 24 * 60 / 1000) + 'k">0</span><span class="lbl">Minutes lived (thousands)</span></div>' +
      '<div class="stat-box"><span class="num" data-count="' + Math.round(totalDays * 100800 / 1000000) + 'M">0</span><span class="lbl">Heartbeats, estimate (millions)</span></div>' +
      '<div class="stat-box"><span class="num" data-count="' + Math.round(totalDays * 23040 / 1000000) + 'M">0</span><span class="lbl">Breaths, estimate (millions)</span></div>' +
      '</div>' +
      '<p class="result-note">Heartbeats and breaths are estimates based on 70 heartbeats per minute and 16 breaths per minute.</p>' +
      '<p class="result-note"><button type="button" class="btn btn-outline btn-sm" id="age-share-btn">Copy share link</button> <span id="age-share-msg" style="font-size:.85rem"></span></p>';
    /* Animated count-up for life-in-numbers */
    setTimeout(function(){
      var nums = out.querySelectorAll('.stat-box .num');
      nums.forEach(function(el){
        var target = el.getAttribute('data-count');
        var numEnd = parseFloat(target.replace(/[^0-9.]/g, ''));
        var suffix = target.replace(/[0-9.,]/g, '');
        var start = null, dur = 1200;
        function step(ts){
          if(!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          var val = Math.round(numEnd * eased);
          el.textContent = val.toLocaleString() + suffix;
          if(p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, 50);
    var shareBtn = document.getElementById("age-share-btn");
    if(shareBtn){
      shareBtn.addEventListener("click", function(){
        var link;
        try{
          var u = new URL(window.location.href);
          u.searchParams.set("dob", input.value);
          window.history.replaceState(null, "", u.toString());
          link = u.toString();
        }catch(e){ link = window.location.href; }
        var msg = document.getElementById("age-share-msg");
        function done(t){ if(msg){ msg.textContent = t; } }
        if(navigator.clipboard && navigator.clipboard.writeText){
          navigator.clipboard.writeText(link).then(function(){ done("Link copied!"); }, function(){ done("Copy failed, copy the URL manually."); });
        }else{ done("Copy this page URL to share."); }
      });
    }
  }
  document.getElementById("tool-calc-btn").addEventListener("click", function(){ run(); });
  try{
    var qp = new URLSearchParams(window.location.search);
    var qdob = qp.get("dob");
    if(qdob && /^\d{4}-\d{2}-\d{2}$/.test(qdob)){
      var di = document.getElementById("tool-dob");
      di.value = qdob;
      var test = new Date(qdob + "T00:00:00");
      if(!isNaN(test.getTime()) && test <= new Date()){ run(); }
    }
  }catch(e){}
})();
</script>

{% include related-guides.html %}
