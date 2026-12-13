---
layout: default
last_modified_at: 2026-12-13
meta_title: "Days From Today Calculator | Add or Subtract Days"
description: Find what date it will be in 7, 30, 60 or 90 days. Add or subtract days, weeks, months or years from today or another date.
permalink: /days-from-today-calculator/
breadcrumb: Days From Today Calculator
schema: |
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "Days From Today Calculator | AgeDateCalc",
        "url": "https://agedatecalc.com/days-from-today-calculator/",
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
            "name": "Can I calculate a date from a day other than today?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Select the date you want to use as your starting point. The calculation is based on that selected date, not necessarily the current date."
            }
          },
          {
            "@type": "Question",
            "name": "Is 90 days the same as three months?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Not always. Ninety days is a fixed period, while three calendar months depend on the lengths of the months involved. Choose Days or Months according to the period you actually need to measure."
            }
          },
          {
            "@type": "Question",
            "name": "Can I calculate days ago?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Enter a nonnegative whole number, select Days, and choose Ago. The result gives the date that number of days before your selected starting date."
            }
          },
          {
            "@type": "Question",
            "name": "What if the result crosses into another year?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The calculation follows the calendar across year boundaries. For example, one day after December 31, 2026, is January 1, 2027."
            }
          },
          {
            "@type": "Question",
            "name": "How do I find how many days remain until a specific date?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "If you already know the future date and want to count the days until it, use the Date Difference Calculator with today as the start date. To watch the hours, minutes, and seconds remaining until an event, use the Countdown Timer."
            }
          }
        ]
      }
    ]
  }
related_posts:
  - /blog/how-to-count-days-between-dates/
  - /blog/how-many-days-in-a-year/
  - /blog/how-to-count-business-days-between-two-dates/
---

<section class="hero" style="padding:48px 0 24px">
  <div class="wrap hero-inner">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="{{ '/' | relative_url }}">Home</a> <span>/</span>
      <a href="{{ '/tools/' | relative_url }}">Tools</a> <span>/</span>
      <span>{{ page.breadcrumb }}</span>
    </nav>
    <h1>Days From Today <span class="accent">Calculator</span></h1>
    <p class="lead">What date will it be in 30 days? What day was it 90 days ago? Enter the number of days you want to count forward or backward to find the exact calendar date and weekday. You can also add or subtract weeks, months, and years, using today or another date as your starting point.</p>
    <p class="byline">By Daniel Carter, Date and Time Editor &amp; Calculator Reviewer. Every result on this page is checked against calendar math. <a href="/team/">How we check our tools</a></p>
    <div class="calc-card">
      <div class="field">
        <label for="dft-start">Start Date</label>
        <input type="date" id="dft-start" data-auto-today data-rerun-button="dft-btn" data-rerun-if="dft-num" data-rerun-result="dft-result">
      </div>
      <div class="field">
        <label for="dft-num">Number</label>
        <input type="number" id="dft-num" placeholder="e.g. 7" min="0" max="10000" step="1" inputmode="numeric" aria-describedby="dft-helper">
      </div>
      <div class="field">
        <label for="dft-unit">Unit</label>
        <select id="dft-unit">
          <option value="days">Days</option>
          <option value="weeks">Weeks</option>
          <option value="months">Months</option>
          <option value="years">Years</option>
        </select>
      </div>
      <div class="field">
        <label for="dft-dir">Direction</label>
        <select id="dft-dir">
          <option value="from">From start date (forward)</option>
          <option value="ago">Ago (back)</option>
        </select>
      </div>
      <button class="btn btn-primary btn-block" id="dft-btn" type="button">Calculate Date</button>
      <div id="dft-result" aria-live="polite"></div>
      <p class="result-note" id="dft-helper" style="font-size:.82rem;margin-top:12px">Enter a whole number from 0 to 10,000. Choose Ago to count backward instead of entering a negative number. The result must be within years 1 to 9999.</p>
      <p class="result-note"><button type="button" class="btn btn-outline btn-sm" id="dft-share-btn">Copy share link</button> <span id="dft-share-msg" style="font-size:.85rem"></span></p>
      <hr style="border:0;border-top:1px solid var(--border);margin:24px 0">
      <h2 style="font-size:1.15rem;margin-bottom:12px">Quick picks (start from today)</h2>
      <p class="result-note">Tap one to fill the calculator and get the answer instantly.</p>
      <div id="dft-picks" style="display:flex;flex-wrap:wrap;gap:8px">
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="7" data-u="days" data-d="from">7 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="15" data-u="days" data-d="from">15 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="2" data-u="weeks" data-d="from">2 weeks from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="35" data-u="days" data-d="from">35 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="25" data-u="days" data-d="from">25 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="22" data-u="days" data-d="from">22 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="28" data-u="days" data-d="from">28 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="29" data-u="days" data-d="from">29 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="11" data-u="days" data-d="from">11 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="17" data-u="days" data-d="from">17 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="6" data-u="days" data-d="from">6 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="90" data-u="days" data-d="from">90 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="60" data-u="days" data-d="from">60 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="45" data-u="days" data-d="from">45 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="120" data-u="days" data-d="from">120 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="180" data-u="days" data-d="from">180 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="21" data-u="days" data-d="from">21 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="10" data-u="days" data-d="from">10 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="100" data-u="days" data-d="from">100 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="20" data-u="days" data-d="from">20 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="50" data-u="days" data-d="from">50 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="150" data-u="days" data-d="from">150 days from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="4" data-u="months" data-d="from">4 months from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="30" data-u="days" data-d="ago">30 days ago from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="60" data-u="days" data-d="ago">60 days before today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="120" data-u="days" data-d="ago">120 days ago</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="100" data-u="days" data-d="ago">100 days back from today</button>
        <button type="button" class="btn btn-outline btn-sm dft-pick" data-n="33" data-u="months" data-d="ago">33 months ago from today</button>
      </div>
    </div>
  </div>
</section>

<div class="prose" markdown="1">

<p class="result-note" style="font-size:.85rem">Guide updated December 2026.</p>

## How to Calculate a Date From Today

1. Check that the starting date is today, or select a different date if you want to count from an earlier or later event.
2. Enter the number of days, weeks, months, or years you want to add or subtract.
3. Choose the unit and select From start date to move forward from that date, or Ago to move backward.
4. Calculate the result and check its full date and weekday.

Quick picks reset the start date to today. For a custom start date, enter the number, unit, and direction manually. Enter a whole number from 0 to 10,000. The result must fall within years 1 to 9999, so a very large month or year offset may be rejected. Enter a smaller number if the result falls outside the supported range.

The start date defaults to today's local date and rolls over at midnight if you have not manually changed it. Check the selected start date before making a calculation.

## Does Today Count as Day 1?

No. When calculating days from today, treat today as day zero. One day from today is tomorrow, seven days from today is the same weekday next week, and zero days from today is today itself. When counting backward, one day ago is yesterday.

For example, from Monday, January 5, 2026, three days later is Thursday, January 8. If a schedule instead counts January 5 as day one, its third day is Wednesday, January 7. Check which convention applies before calculating a deadline.

## Common Dates From a Starting Date

The examples below all use Monday, January 5, 2026, as a fixed start date. Enter your own start date above for an up-to-date answer.

- 7 days later: Monday, January 12, 2026.
- 14 days later: Monday, January 19, 2026.
- 21 days later: Monday, January 26, 2026.
- 30 days later: Wednesday, February 4, 2026.
- 45 days later: Thursday, February 19, 2026.
- 56 days later: Monday, March 2, 2026.
- 60 days later: Friday, March 6, 2026.
- 90 days later: Sunday, April 5, 2026.

These results count every calendar day, including weekends and holidays. A period of 56 days is exactly eight weeks, so it ends on the same weekday on which it begins.

## Add or Subtract Days, Weeks, Months, and Years

### Days and Weeks

Adding days moves forward through the calendar one date at a time. Each week contains seven days, so adding two weeks has the same result as adding 14 calendar days. Whole weeks always land on the starting weekday.

### Calendar Months

Adding calendar months is different from adding a fixed number of days. Months have different lengths, and the target month might not contain the starting day of the month. In that case, this calculator uses the last valid date in the target month.

For example, January 31, 2026, plus one month is February 28, 2026. Adding 30 calendar days to January 31 instead gives March 2, 2026. Adding three months to June 1 gives September 1, but adding 90 days to June 1 gives August 30.

### Calendar Years and Leap Days

Adding a year normally keeps the same month and day in the target year. If that date does not exist, the calculator uses the last valid day of that month. February 29, 2028, plus one year is February 28, 2029, under this date-arithmetic convention. This is not the birthday convention used by the [Age Calculator]({{ '/age-calculator/' | relative_url }}) and [Birthday Countdown]({{ '/birthday-countdown/' | relative_url }}), which count February 29 birthdays on March 1 in non-leap years.

The Gregorian calendar includes February 29 in leap years, as explained by the [US Naval Observatory](https://aa.usno.navy.mil/faq/leap_years). When adding days, February 28, 2024, plus one day gives February 29, but February 28, 2025, plus one day gives March 1. Use the [Leap Year Calculator]({{ '/leap-year-calculator/' | relative_url }}) to check other years.

## Business Days From Today: What Changes?

A calendar-day calculation includes Saturdays, Sundays, and public holidays. A business-day calculation normally counts only the days on which an organization operates. For a Monday-through-Friday schedule, three business days from a Friday would be the following Wednesday if there are no intervening holidays.

For calculations that need to exclude weekends or holidays, use the [Business Days Calculator]({{ '/business-days-calculator/' | relative_url }}). It counts working days between a start and an end date, with options for US federal holidays and custom nonworking dates. Leave its option to count both dates off when counting business days after the starting date, then adjust the end date until the result matches your target. Make sure the ending date is an eligible working day.

### Example: 3, 5, 7, 10, or 15 Business Days From a Date

Suppose the starting date is Monday, December 21, 2026, and the workweek is Monday through Friday. Exclude the starting day, Christmas Day (December 25), New Year's Day (January 1), and weekends. Under that schedule, the results are:

- 3 business days later: Thursday, December 24, 2026.
- 5 business days later: Tuesday, December 29, 2026.
- 7 business days later: Thursday, December 31, 2026.
- 10 business days later: Wednesday, January 6, 2027.
- 15 business days later: Wednesday, January 13, 2027.

These examples are based on the specified schedule, not the current date. For US federal observances, consult the [official federal holiday calendar from the Office of Personnel Management](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/). Your employer, bank, or delivery company may use a different holiday schedule.

## When to Use a Future or Past Date Calculation

Use a date calculation to plan a study schedule, set a personal target, work out a subscription renewal window, or estimate when a project will reach its next milestone. Counting backward can also help you find the date a particular period began.

For instance, to find the date 30 days before January 5, 2026, select January 5, 2026 as the start date, enter 30, choose Days, and choose Ago. The result is Saturday, December 6, 2025.

For formal deadlines, check the original policy or agreement for the applicable start date, counting method, holiday rules, and cutoff time. A general date calculation does not determine an official deadline by itself.

## Frequently Asked Questions

</div>

<div class="faq">
<details>
<summary>Can I calculate a date from a day other than today?</summary>
<p>Yes. Select the date you want to use as your starting point. The calculation is based on that selected date, not necessarily the current date.</p>
</details>
<details>
<summary>Is 90 days the same as three months?</summary>
<p>Not always. Ninety days is a fixed period, while three calendar months depend on the lengths of the months involved. Choose Days or Months according to the period you actually need to measure.</p>
</details>
<details>
<summary>Can I calculate days ago?</summary>
<p>Yes. Enter a nonnegative whole number, select Days, and choose Ago. The result gives the date that number of days before your selected starting date.</p>
</details>
<details>
<summary>What if the result crosses into another year?</summary>
<p>The calculation follows the calendar across year boundaries. For example, one day after December 31, 2026, is January 1, 2027.</p>
</details>
<details>
<summary>How do I find how many days remain until a specific date?</summary>
<p>If you already know the future date and want to count the days until it, use the <a href="{{ '/date-difference-calculator/' | relative_url }}">Date Difference Calculator</a> with today as the start date. To watch the hours, minutes, and seconds remaining until an event, use the <a href="{{ '/countdown-timer/' | relative_url }}">Countdown Timer</a>.</p>
</details>
</div>

<div class="wrap">
<h2>Related Date and Time Calculators</h2>
<div class="tools-grid tools-grid-4">
  <a class="tool-card" href="{{ '/date-difference-calculator/' | relative_url }}">
    <div class="tool-icon">📅</div>
    <h3>Date Difference Calculator</h3>
    <p>Find the number of days between two known dates.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/business-days-calculator/' | relative_url }}">
    <div class="tool-icon">💼</div>
    <h3>Business Days Calculator</h3>
    <p>Count workdays while excluding weekends and selected holidays.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/countdown-timer/' | relative_url }}">
    <div class="tool-icon">⏳</div>
    <h3>Countdown Timer</h3>
    <p>Count down to a particular future date and time.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/leap-year-calculator/' | relative_url }}">
    <div class="tool-icon">📆</div>
    <h3>Leap Year Calculator</h3>
    <p>Check whether a year has 365 or 366 days.</p>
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
  function makeDate(y, m, d){
    var dt = new Date(0); dt.setFullYear(y, m, d); dt.setHours(0, 0, 0, 0); return dt;
  }
  function addMonths(d, n){
    var y = d.getFullYear(), m = d.getMonth() + n;
    var ny = y + Math.floor(m / 12), nm = ((m % 12) + 12) % 12;
    var last = makeDate(ny, nm + 1, 0).getDate();
    return makeDate(ny, nm, Math.min(d.getDate(), last));
  }
  function addUnits(d, n, unit){
    if(unit === "weeks"){ return makeDate(d.getFullYear(), d.getMonth(), d.getDate() + n * 7); }
    if(unit === "months"){ return addMonths(d, n); }
    if(unit === "years"){ return addMonths(d, n * 12); }
    return makeDate(d.getFullYear(), d.getMonth(), d.getDate() + n);
  }
  function todayString(){
    var now = new Date();
    return now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
  }
  function isToday(d){
    var now = new Date();
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
  }
  function unitLabel(n, unit){
    if(n === 1){ return unit === "days" ? "day" : unit.slice(0, -1); }
    return unit;
  }

  function parseDateStrict(v){
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || "");
    if(!m){ return null; }
    var d = new Date(0); d.setFullYear(+m[1], +m[2] - 1, +m[3]); d.setHours(0, 0, 0, 0);
    if(+m[1] < 1 || d.getFullYear() !== +m[1] || d.getMonth() !== +m[2] - 1 || d.getDate() !== +m[3]){ return null; }
    return d;
  }
  function fail(out, input, msg){
    if(input){ input.setAttribute("aria-invalid", "true"); }
    out.innerHTML = '<p class="result-note" role="alert">' + msg + '</p>';
    if(input){ input.focus(); }
  }
  function parseCount(raw){
    if(!/^\d+$/.test((raw || "").trim())){ return null; }
    var n = Number(raw.trim());
    if(n < 0 || n > 10000){ return null; }
    return n;
  }
  function run(){
    var out = document.getElementById("dft-result");
    var startEl = document.getElementById("dft-start");
    var numEl = document.getElementById("dft-num");
    var s = startEl.value;
    var n = parseCount(numEl.value);
    var unit = document.getElementById("dft-unit").value;
    var dir = document.getElementById("dft-dir").value;
    startEl.removeAttribute("aria-invalid"); numEl.removeAttribute("aria-invalid");
    if(!s){ fail(out, startEl, "Please pick a start date."); return; }
    var start = parseDateStrict(s);
    if(!start){ fail(out, startEl, "Please enter a valid start date."); return; }
    if(n === null){ fail(out, numEl, "Please enter a whole number from 0 to 10000, with no decimal part. Use Direction for past dates."); return; }
    var signed = dir === "ago" ? -n : n;
    var result = addUnits(start, signed, unit);
    if(isNaN(result.getTime()) || result.getFullYear() < 1 || result.getFullYear() > 9999){
      fail(out, numEl, "That result falls outside the supported year range of 1 to 9999. Please use a smaller number.");
      return;
    }
    var daysAway = Math.round((result - start) / DAY);
    var away = Math.abs(daysAway);
    var startIsToday = isToday(start);
    var phrase;
    if(n === 0){
      phrase = startIsToday ? "Today" : "Start date";
    }else if(startIsToday){
      phrase = n + " " + unitLabel(n, unit) + (dir === "ago" ? " ago" : " from now");
    }else{
      phrase = n + " " + unitLabel(n, unit) + (dir === "ago" ? " before " : " after ") + fmtDate(start);
    }
    var awayLabel;
    if(n === 0){
      awayLabel = "Days from the start date";
    }else if(startIsToday){
      awayLabel = dir === "ago" ? "Days in the past" : "Days away";
    }else{
      awayLabel = dir === "ago" ? "Days before the start date" : "Days after the start date";
    }
    out.innerHTML =
      '<div class="result-grid">' +
      '<div class="result-box"><span class="num">' + fmtDate(result) + '</span><span class="lbl">' + phrase + '</span></div>' +
      '<div class="result-box"><span class="num">' + away.toLocaleString() + '</span><span class="lbl">' + awayLabel + '</span></div>' +
      '</div>' +
      '<p class="result-note">' + n + " " + unitLabel(n, unit) + (dir === "ago" ? " before " : " after ") + "<strong>" + fmtDate(start) + "</strong> is <strong>" + fmtDate(result) + "</strong>.</p>";
  }

  document.getElementById("dft-btn").addEventListener("click", run);
  document.querySelectorAll(".dft-pick").forEach(function(btn){
    btn.addEventListener("click", function(){
      document.getElementById("dft-start").value = todayString();
      document.getElementById("dft-num").value = btn.getAttribute("data-n");
      document.getElementById("dft-unit").value = btn.getAttribute("data-u");
      document.getElementById("dft-dir").value = btn.getAttribute("data-d");
      run();
    });
  });
  document.getElementById("dft-share-btn").addEventListener("click", function(){
    var msg = document.getElementById("dft-share-msg");
    function done(t){ if(msg){ msg.textContent = t; } }
    var link = window.location.href;
    try{
      var s = document.getElementById("dft-start").value;
      var n = parseCount(document.getElementById("dft-num").value);
      var unit = document.getElementById("dft-unit").value;
      var dir = document.getElementById("dft-dir").value;
      if(s && parseDateStrict(s) && n !== null &&
         ["days", "weeks", "months", "years"].indexOf(unit) !== -1 && ["from", "ago"].indexOf(dir) !== -1){
        var u = new URL(window.location.href);
        u.searchParams.set("start", s);
        u.searchParams.set("n", String(n));
        u.searchParams.set("unit", unit);
        u.searchParams.set("dir", dir);
        window.history.replaceState(null, "", u.toString());
        link = u.toString();
      }
    }catch(e){}
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(link).then(function(){ done("Link copied!"); }, function(){ done("Copy failed, copy the URL manually."); });
    }else{ done("Copy this page URL to share."); }
  });

  try{
    var startInput = document.getElementById("dft-start");
    startInput.value = todayString();
    var qp = new URLSearchParams(window.location.search);
    var qs = qp.get("start"), qn = qp.get("n"), qu = qp.get("unit"), qd = qp.get("dir");
    var dateRe = /^\d{4}-\d{2}-\d{2}$/;
    if(qs && dateRe.test(qs)){ startInput.value = qs; }
    if(qn && /^\d+$/.test(qn) && parseInt(qn, 10) <= 10000){ document.getElementById("dft-num").value = qn; }
    if(qu && ["days", "weeks", "months", "years"].indexOf(qu) !== -1){ document.getElementById("dft-unit").value = qu; }
    if(qd && ["from", "ago"].indexOf(qd) !== -1){ document.getElementById("dft-dir").value = qd; }
    if(qn){ run(); }
  }catch(e2){}
})();
</script>

{% include related-guides.html %}
