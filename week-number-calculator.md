---
layout: default
last_modified_at: 2026-12-13
meta_title: "Week Number Calculator | What Week Is It Today?"
description: Find today's ISO week number or check any date. See the week-year, Monday-to-Sunday date range, day of the year, and number of weeks remaining.
permalink: /week-number-calculator/
breadcrumb: Week Number Calculator
schema: |
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "Week Number Calculator | AgeDateCalc",
        "url": "https://agedatecalc.com/week-number-calculator/",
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
            "name": "Does the week start on Monday or Sunday?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "ISO weeks start on Monday. Some calendars use Sunday or another starting day, so their week numbers and date ranges may differ."
            }
          },
          {
            "@type": "Question",
            "name": "Can January 1 belong to the previous year's week?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. If January 1 falls on a Friday, Saturday, or Sunday, it belongs to the last ISO week of the previous week-year. Similarly, December 29, 30, or 31 can fall in the next ISO week-year."
            }
          },
          {
            "@type": "Question",
            "name": "How do I calculate the ISO week number in Excel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "If cell A2 contains a valid date, use =ISOWEEKNUM(A2) or =WEEKNUM(A2,21) to find its ISO week number. To find its ISO week-year, use =YEAR(A2-WEEKDAY(A2,2)+4). Microsoft's ISOWEEKNUM and WEEKNUM documentation explains how the week-numbering systems differ."
            }
          },
          {
            "@type": "Question",
            "name": "Is week 53 always available in a leap year?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. Some common years have 53 ISO weeks, and many leap years have only 52. The weekday on which the year begins determines whether the ISO week-year has an extra week."
            }
          },
          {
            "@type": "Question",
            "name": "Can I use a week number for a work schedule?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, if your organization follows the ISO calendar. To count actual working days within that week, rather than its seven calendar days, use the Business Days Calculator and apply the holiday rules relevant to your workplace."
            }
          }
        ]
      }
    ]
  }
related_posts:
  - /blog/how-many-days-in-a-year/
  - /blog/how-to-count-days-between-dates/
---

<section class="hero" style="padding:48px 0 24px">
  <div class="wrap hero-inner">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="{{ '/' | relative_url }}">Home</a> <span>/</span>
      <a href="{{ '/tools/' | relative_url }}">Tools</a> <span>/</span>
      <span>{{ page.breadcrumb }}</span>
    </nav>
    <h1>Week Number <span class="accent">Calculator</span></h1>
    <p class="lead">What week of the year is it? Use this free week number calculator to find the ISO week number for today or a date you choose. See which Monday and Sunday mark the start and end of that week, the day of the year, and how many numbered weeks remain in the ISO week-year.</p>
    <p class="byline">By Daniel Carter, Date and Time Editor &amp; Calculator Reviewer. Every result on this page is checked against calendar math. <a href="/team/">How we check our tools</a></p>
    <div class="calc-card">
      <div class="field">
        <label for="wn-date">Date</label>
        <input type="date" id="wn-date" data-auto-today data-rerun-button="wn-btn" data-rerun-result="wn-result">
      </div>
      <button class="btn btn-primary btn-block" id="wn-btn" type="button">Find Week Number</button>
      <div id="wn-result" aria-live="polite"></div>
      <p class="result-note" style="font-size:.82rem;margin-top:12px">Select a date to find its ISO calendar week. Weeks run from Monday to Sunday.</p>
      <p class="result-note"><button type="button" class="btn btn-outline btn-sm" id="wn-share-btn">Copy share link</button> <span id="wn-share-msg" style="font-size:.85rem"></span></p>
    </div>
  </div>
</section>

<div class="prose" markdown="1">

<p class="result-note" style="font-size:.85rem">Guide updated December 2026.</p>

## Find the Current Week Number

The date defaults to today, so the answer on load is the current ISO week number. Choose another date to look up a past or future week for a project, appointment, or reporting period.

1. Choose the full date, including the year.
2. Select Find Week Number.
3. Read the week number together with its week-year and date range.

If you are planning a meeting with people in another time zone around midnight, first confirm which local calendar date you intend to use. The same instant can fall on different dates in different places.

## What Is an ISO Week Number?

An ISO week number identifies a seven-day period within a week-numbering year. The ISO 8601 system starts each week on Monday and ends it on Sunday. Week 1 contains January 4, which is also the week containing the year's first Thursday. See [Google's ISOWEEKNUM documentation](https://support.google.com/docs/answer/7368793?hl=en) for the week-numbering convention.

For example, January 4, 2021, is the first Monday of ISO week 1 of 2021. The week ends on Sunday, January 10. December 31, 2020, and January 1, 2021, both belong to ISO week 53 of 2020.

The week-year can therefore be different from the ordinary calendar year. When recording a week number, include the week-year so the result identifies a particular week rather than just a number from 1 to 53.

## Understand Your Week Number Results

### Week-Year and Week Date Range

A label such as 2026-W12 identifies ISO week 12 of 2026. In that system, Tuesday, March 17, 2026, falls in week 12, which begins on Monday, March 16, and ends on Sunday, March 22. Both endpoints belong to the same numbered week.

### Day of the Year

This is a separate count of the date's position within its calendar year, beginning with January 1 as day 1. February 29 is day 60 in a leap year. March 1 is day 60 in a common year and day 61 in a leap year.

The day-of-year result always refers to the selected date's calendar year, even if its ISO week belongs to the previous or next year. For instance, January 1, 2027, is day 1 of 2027 but belongs to ISO week 53 of 2026.

### Weeks Remaining in the ISO Week-Year

The remaining-weeks count includes the selected numbered week. To find only the complete numbered weeks that follow it, subtract one from that count.

For example, ISO week 50 of a 53-week year has four numbered weeks remaining when the selected week is included: weeks 50, 51, 52, and 53. There are three numbered weeks after week 50. This is not the same as the number of full seven-day periods until December 31.

## Why Week Numbers Can Change at New Year

ISO weeks stay together even when they cross a calendar-year boundary. The following fixed examples illustrate why December dates can belong to the next week-year and January dates can belong to the previous one.

- December 29, 2025: ISO 2026-W01, December 29 to January 4.
- December 31, 2026: ISO 2026-W53, December 28 to January 3.
- January 1, 2027: ISO 2026-W53, December 28 to January 3.
- January 4, 2027: ISO 2027-W01, January 4 to January 10.

Always use the full ISO week-year when comparing weeks near New Year. Subtracting week numbers alone does not give a reliable duration across years.

## ISO Weeks vs. US-Style Week Numbers

This calculator uses ISO 8601, not a Sunday-start or custom fiscal calendar. A common US-style convention starts the week on Sunday and labels the week containing January 1 as week 1. Some calendars use Monday as the first day but still number the week containing January 1 as week 1.

For example, January 1, 2021, is in ISO week 53 of 2020, while a Sunday-start system that treats the week containing January 1 as week 1 labels it week 1 of 2021. Neither result is inherently wrong; the calendars use different numbering rules. Confirm the convention used by your employer, school, or reporting system.

## How to Convert a Week Number to a Date

You can also work backward from an ISO week-year and week number. First find the Monday of the week containing January 4 of that week-year. Add seven days for each week after week 1. The resulting date is the Monday of your target week; add six more days to find its Sunday.

For example, ISO week 1 of 2026 starts December 29, 2025. To find week 12, add 77 days (11 × 7) to that Monday. The result is March 16, 2026, and the week ends March 22. You can use the [Days From Today Calculator]({{ '/days-from-today-calculator/' | relative_url }}) to add the days, then check the resulting date with this week number tool.

Before converting week 53, make sure it exists in the chosen week-year. Enter December 28 of that year above: it always belongs to the final ISO week.

## How Many Weeks Are in a Year?

An ISO week-year contains either 52 or 53 complete weeks. It has 53 if January 1 falls on a Thursday, or if it is a leap year beginning on a Wednesday. Otherwise it has 52. For example, 2026 has 53 ISO weeks, while 2027 has 52.

A calendar year is slightly different. Its 365 days equal 52 weeks and one day; a leap year's 366 days equal 52 weeks and two days. The extra ISO week is determined by the placement of weekdays at the year boundary, not simply by whether a year is a leap year.

## How Many Weeks Are Between Two Dates?

A week number labels a calendar week; it does not measure elapsed duration. To calculate the number of weeks between two dates, find the elapsed calendar days and divide by seven. For complete weeks, keep the whole-number quotient and report the leftover days separately.

For instance, April 1 to April 24 is 23 elapsed days, or 3 weeks and 2 days. If you need to count both dates, the interval covers 24 calendar dates, or 3 weeks and 3 days. Use the [Date Difference Calculator]({{ '/date-difference-calculator/' | relative_url }}) to measure an interval instead of subtracting the two week numbers.

## Frequently Asked Questions

</div>

<div class="faq">
<details>
<summary>Does the week start on Monday or Sunday?</summary>
<p>ISO weeks start on Monday. Some calendars use Sunday or another starting day, so their week numbers and date ranges may differ.</p>
</details>
<details>
<summary>Can January 1 belong to the previous year&#x27;s week?</summary>
<p>Yes. If January 1 falls on a Friday, Saturday, or Sunday, it belongs to the last ISO week of the previous week-year. Similarly, December 29, 30, or 31 can fall in the next ISO week-year.</p>
</details>
<details>
<summary>How do I calculate the ISO week number in Excel?</summary>
<p>If cell A2 contains a valid date, use =ISOWEEKNUM(A2) or =WEEKNUM(A2,21) to find its ISO week number. To find its ISO week-year, use =YEAR(A2-WEEKDAY(A2,2)+4). <a href="https://support.microsoft.com/en-us/excel/functions/isoweeknum-function">Microsoft&#x27;s ISOWEEKNUM</a> and <a href="https://support.microsoft.com/en-us/excel/functions/weeknum-function">WEEKNUM documentation</a> explains how the week-numbering systems differ.</p>
</details>
<details>
<summary>Is week 53 always available in a leap year?</summary>
<p>No. Some common years have 53 ISO weeks, and many leap years have only 52. The weekday on which the year begins determines whether the ISO week-year has an extra week.</p>
</details>
<details>
<summary>Can I use a week number for a work schedule?</summary>
<p>Yes, if your organization follows the ISO calendar. To count actual working days within that week, rather than its seven calendar days, use the <a href="{{ '/business-days-calculator/' | relative_url }}">Business Days Calculator</a> and apply the holiday rules relevant to your workplace.</p>
</details>
</div>

<div class="wrap">
<h2>Related Date and Time Calculators</h2>
<div class="tools-grid tools-grid-4">
  <a class="tool-card" href="{{ '/date-difference-calculator/' | relative_url }}">
    <div class="tool-icon">📅</div>
    <h3>Date Difference Calculator</h3>
    <p>Find the elapsed weeks and days between two dates.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/days-from-today-calculator/' | relative_url }}">
    <div class="tool-icon">➕</div>
    <h3>Days From Today Calculator</h3>
    <p>Add or subtract calendar days and weeks.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/business-days-calculator/' | relative_url }}">
    <div class="tool-icon">💼</div>
    <h3>Business Days Calculator</h3>
    <p>Count weekdays and exclude applicable holidays.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/leap-year-calculator/' | relative_url }}">
    <div class="tool-icon">📆</div>
    <h3>Leap Year Calculator</h3>
    <p>Check if a calendar year contains February 29.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
</div>
</div>

<script>
(function(){
  "use strict";
  var DAY = 86400000;

  function fmtDate(d){
    return d.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  }
  function isoWeek(d){
    var date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    var day = (date.getUTCDay() + 6) % 7;
    date.setUTCDate(date.getUTCDate() - day + 3);
    var year = date.getUTCFullYear();
    var jan4 = new Date(Date.UTC(year, 0, 4));
    var jan4day = (jan4.getUTCDay() + 6) % 7;
    var w1 = new Date(jan4);
    w1.setUTCDate(jan4.getUTCDate() - jan4day + 3);
    return { year: year, week: 1 + Math.round((date - w1) / 604800000) };
  }
  function mondayOf(d){
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var day = (x.getDay() + 6) % 7;
    x.setDate(x.getDate() - day);
    return x;
  }
  function weeksInYear(y){
    return isoWeek(new Date(y, 11, 28)).week;
  }

  function parseDateStrict(v){
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || "");
    if(!m){ return null; }
    var d = new Date(0); d.setFullYear(+m[1], +m[2] - 1, +m[3]); d.setHours(0, 0, 0, 0);
    if(d.getFullYear() !== +m[1] || d.getMonth() !== +m[2] - 1 || d.getDate() !== +m[3]){ return null; }
    return d;
  }
  function run(){
    var out = document.getElementById("wn-result");
    var v = document.getElementById("wn-date").value;
    var dateEl = document.getElementById("wn-date");
    dateEl.removeAttribute("aria-invalid");
    if(!v){ dateEl.setAttribute("aria-invalid", "true"); out.innerHTML = '<p class="result-note" role="alert">Please pick a date.</p>'; dateEl.focus(); return; }
    var d = parseDateStrict(v);
    if(!d){ dateEl.setAttribute("aria-invalid", "true"); out.innerHTML = '<p class="result-note" role="alert">Please enter a valid date.</p>'; dateEl.focus(); return; }
    var iso = isoWeek(d);
    var mon = mondayOf(d);
    var sun = new Date(mon); sun.setDate(sun.getDate() + 6);
    var doy = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 1)) / DAY) + 1;
    var yearLen = (d.getFullYear() % 4 === 0 && (d.getFullYear() % 100 !== 0 || d.getFullYear() % 400 === 0)) ? 366 : 365;
    var totalWeeks = weeksInYear(iso.year);
    var weeksLeft = totalWeeks - iso.week + 1;
    out.innerHTML =
      '<div class="result-grid">' +
      '<div class="result-box"><span class="num">Week ' + iso.week + '</span><span class="lbl">of ' + iso.year + '</span></div>' +
      '<div class="result-box"><span class="num">' + doy + '</span><span class="lbl">Day of ' + d.getFullYear() + ' (of ' + yearLen + ')</span></div>' +
      '<div class="result-box"><span class="num">' + weeksLeft + '</span><span class="lbl">Weeks remaining in ' + iso.year + ', including week ' + iso.week + '</span></div>' +
      '</div>' +
      '<p class="result-note"><strong>' + fmtDate(d) + '</strong> is in ISO week <strong>' + iso.week + ' of ' + iso.year + '</strong>. Week date range: <strong>' + fmtDate(mon) + '</strong> through <strong>' + fmtDate(sun) + '</strong>. The date range includes both Monday and Sunday.</p>';
  }

  document.getElementById("wn-btn").addEventListener("click", run);
  document.getElementById("wn-share-btn").addEventListener("click", function(){
    var msg = document.getElementById("wn-share-msg");
    function done(t){ if(msg){ msg.textContent = t; } }
    var link = window.location.href;
    try{
      var v = document.getElementById("wn-date").value;
      if(v && /^\d{4}-\d{2}-\d{2}$/.test(v)){
        var u = new URL(window.location.href);
        u.searchParams.set("date", v);
        window.history.replaceState(null, "", u.toString());
        link = u.toString();
      }
    }catch(e){}
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(link).then(function(){ done("Link copied!"); }, function(){ done("Copy failed, copy the URL manually."); });
    }else{ done("Copy this page URL to share."); }
  });

  try{
    var dateInput = document.getElementById("wn-date");
    var now = new Date();
    var todayStr = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    dateInput.value = todayStr;
    var qp = new URLSearchParams(window.location.search);
    var qd = qp.get("date");
    var dateRe = /^\d{4}-\d{2}-\d{2}$/;
    if(qd && dateRe.test(qd)){ dateInput.value = qd; }
    run();
  }catch(e2){}
})();
</script>

{% include related-guides.html %}
