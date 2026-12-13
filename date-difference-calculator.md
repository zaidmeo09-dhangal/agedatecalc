---
layout: "default"
last_modified_at: 2026-12-13
meta_title: "Date Difference Calculator | Days Between Two Dates"
description: "Calculate the days between two dates in years, months, weeks and days. Count weekdays, include both dates, or add and subtract calendar days."
permalink: "/date-difference-calculator/"
breadcrumb: "Date Difference Calculator"
schema: |
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "Date Difference Calculator | AgeDateCalc",
        "url": "https://agedatecalc.com/date-difference-calculator/",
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
            "name": "How many days are between the same date?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Zero elapsed days. Select Count both start and end dates (inclusive) to count that single calendar date, which gives one inclusive day."
            }
          },
          {
            "@type": "Question",
            "name": "Does the date difference calculator count weekends?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, the total calendar-day result includes weekends. The Business Days result counts Monday through Friday separately and does not deduct public holidays."
            }
          },
          {
            "@type": "Question",
            "name": "Can I use this as an age difference calculator?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can enter two birth dates to measure the gap between them in years, months, and days. To calculate someone's age today or at a particular past or future date, use the Age Calculator. Avoid sharing links or screenshots that contain anyone's full birth date."
            }
          },
          {
            "@type": "Question",
            "name": "How do I calculate days between two dates in Excel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Use =DAYS(B2,A2) when A2 contains the earlier date and B2 contains the later date. Add 1 to the result if you need to count both endpoints. See Microsoft's DAYS function documentation for the syntax."
            }
          },
          {
            "@type": "Question",
            "name": "Can I calculate the difference between two dates with hours and minutes?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "This calculator compares calendar dates without a time-of-day field. Use the Time Duration Calculator for the difference between clock times. For exact elapsed time across dates, you also need both times and their applicable time zones."
            }
          },
          {
            "@type": "Question",
            "name": "Why do some date calculators give different results in months?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Calendar months vary in length. Different tools may handle the last day of a short month differently, particularly when the starting date is the 29th, 30th, or 31st. The elapsed-day count is a useful way to compare results when the calendar-month breakdown differs."
            }
          }
        ]
      }
    ]
  }
related_posts:
  - /blog/how-to-count-days-between-dates/
  - /blog/how-many-days-in-a-year/
  - /blog/what-is-a-leap-year/
  - /blog/how-to-calculate-age/
---

<section class="hero" style="padding:48px 0 24px">
  <div class="wrap hero-inner">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="{{ '/' | relative_url }}">Home</a> <span>/</span>
      <a href="{{ '/tools/' | relative_url }}">Tools</a> <span>/</span>
      <span>{{ page.breadcrumb }}</span>
    </nav>
    <h1>Date Difference <span class="accent">Calculator</span></h1>
    <p class="lead">How many days are between two dates? Enter a start date and an end date to find the difference in calendar days, weeks, years, and months. Count weekdays separately or include both dates when you need to know the number of calendar dates in a period.</p>
    <p class="byline">By Daniel Carter, Date and Time Editor &amp; Calculator Reviewer. Every result on this page is checked against calendar math. <a href="/team/">How we check our tools</a></p>
    <div class="calc-card">
      <div class="field">
        <label for="dd-start">Start Date</label>
        <input type="date" id="dd-start">
      </div>
      <div class="field">
        <label for="dd-end">End Date</label>
        <input type="date" id="dd-end">
      </div>
      <div class="field">
        <label style="display:flex;align-items:center;gap:8px;font-weight:400"><input type="checkbox" id="dd-include-end" style="width:auto"> Count both start and end dates (inclusive)</label>
      </div>
      <button class="btn btn-primary btn-block" id="dd-btn" type="button">Calculate Difference</button>
      <div id="dd-result" aria-live="polite"></div>
      <p class="result-note" style="font-size:.82rem;margin-top:12px">The default result measures elapsed calendar days. Tick Count both start and end dates (inclusive) to count both days.</p>
      <p class="result-note" style="font-size:.82rem;margin-top:4px">Weekdays only, Monday through Friday. The default count excludes the earlier date and includes the later date. With Count both start and end dates (inclusive) selected, both dates are counted. Holidays are not deducted.</p>
      <hr style="border:0;border-top:1px solid var(--border);margin:24px 0">
      <h2 style="font-size:1.15rem;margin-bottom:12px">Add or Subtract Days From a Date</h2>
      <p class="result-note" style="margin-bottom:12px">Know the number of days instead of the end date? Choose a starting date and enter a whole number of days. Use a positive number to move forward or a negative number to move backward.</p>
      <div class="field">
        <label for="dd-base">Start from</label>
        <input type="date" id="dd-base">
      </div>
      <div class="field">
        <label for="dd-days">Days (use a negative number to subtract)</label>
        <input type="number" id="dd-days" placeholder="e.g. 90 or -30" step="1" min="-100000" max="100000" inputmode="numeric" aria-describedby="dd-days-hint">
        <p class="result-note" id="dd-days-hint" style="font-size:.82rem;margin-top:4px">Whole days only, from -100000 to 100000. Use a negative number to subtract.</p>
      </div>
      <button class="btn btn-outline btn-block" id="dd-add-btn" type="button">Calculate New Date</button>
      <div id="dd-add-result" aria-live="polite"></div>
    </div>
  </div>
</section>

<div class="prose" markdown="1">

## How to Calculate the Difference Between Two Dates
- Choose the date when your period begins.
- Choose the date when your period ends.
- Decide whether you need elapsed days or a count that includes both dates.
- Calculate the difference and read the result in the unit that suits your purpose.

For example, June 10 to June 24 is 14 elapsed days, or exactly two weeks. If you need to count every calendar date from June 10 through June 24, the answer is 15 days. Neither result is wrong; they answer different questions.

If you enter the dates in reverse order, the calculator uses the earlier date first. The result is the length of the interval, not a negative number.

## What the Date Difference Results Mean

### Total Calendar Days

This is the number of days separating the two dates, including weekends and any holidays that fall within the interval. It is useful for measuring a trip, a project schedule, or the length of time since an event.

### Weeks and Remaining Days

Each complete week contains seven days. Divide the total number of days by seven to find the full weeks, then keep the remainder as days. A period of 45 days, for instance, is 6 weeks and 3 days.

### Years, Months, and Days

This result describes the interval using calendar units rather than treating every month as 30 days or every year as 365 days. It is especially useful for longer periods, such as employment history or the time since an anniversary.

January 31 to March 1, 2026, is 29 elapsed days. With this calculator's month-end convention, the same interval is 1 month and 1 day: January 31 to February 28 is one calendar month, followed by one more day.

### Business Days

The business days result counts Monday through Friday only. It does not remove public holidays, company holidays, or other nonworking days. If your schedule follows US federal holidays, use the [Business Days Calculator]({{ '/business-days-calculator/' | relative_url }}) to calculate a holiday-adjusted interval and consult the [official federal holiday schedule](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/) when needed.

## Should You Include the Start and End Dates?

The difference between two dates and the number of dates in a period are not always the same. Choose the counting method based on what you need to measure.

### Elapsed Days (Default)

Subtract the earlier calendar date from the later one. If both dates are the same, the elapsed difference is zero. A hotel stay from July 10 to July 13 is three nights, even though the trip touches four calendar dates.

### Inclusive Days

Add one to the elapsed calendar-day count to include both the first and last date. A conference running from July 10 through July 13 takes place on four calendar dates. This method is useful for attendance records, vacation dates, and event schedules.

Quick comparison

July 10 to July 10: 0 elapsed days; 1 inclusive day.

July 10 to July 11: 1 elapsed day; 2 inclusive days.

July 10 to July 13: 3 elapsed days; 4 inclusive days.

July 10 to July 24: 14 elapsed days; 15 inclusive days.

For weekdays, the calculator uses its own stated endpoint convention. With the option off, it counts weekdays after the earlier date through the later date. With the option on, it also counts the earlier date if that date is a weekday.

## Worked Examples: Days Between Dates

### Example 1: Count Weekdays in a Work Schedule

From Monday, December 7, 2026, to Friday, December 11, 2026, there are 4 elapsed days and 5 inclusive calendar days. With both dates included, there are also 5 weekdays. This is the correct counting option when someone works every weekday from Monday through Friday of that week.

### Example 2: Measure a Period Across Several Years

From February 29, 2000, to February 29, 2024, the elapsed difference is 24 years, or 8,766 days. That is 1,252 complete weeks and 2 days. Counting only 365 days per year would miss the six leap days that occur after the starting date and on or before the ending date.

### Example 3: Add Days to a Starting Date

Adding 30 calendar days to January 31, 2026, gives March 2, 2026. February has only 28 days that year, so the result continues into March. Adding one calendar month to January 31 under a month-end adjustment convention would instead give February 28. Adding days and adding months are different operations.

## Why Leap Years and Month Lengths Matter

The Gregorian calendar has 365 days in an ordinary year and 366 in a leap year. Most years divisible by four are leap years, except century years that are not divisible by 400. The US Naval Observatory explains the [Gregorian leap-year rule](https://aa.usno.navy.mil/faq/leap_years) in more detail.

February 28 to March 1 is two elapsed days in 2024 and one elapsed day in 2025. The extra day in 2024 is February 29. The calculator accounts for the actual calendar dates rather than using an average month or year length.

These are date-based calculations, not measurements of elapsed clock hours. In places that observe daylight saving time, the time between two local midnights can be 23 or 25 hours even when the calendar-date difference is one day.

## When a Date Calculator Is Useful

Use a date difference calculator when you already know both endpoints and want to measure the period between them. For example:
- Travel: compare arrival and departure dates to work out the number of nights.
- Project planning: measure the calendar duration between a kickoff and a delivery date.
- Employment or personal records: express a long interval in years, months, and days.
- Event attendance: count every date in a multi-day schedule using inclusive counting.

If you are calculating a legal, filing, payment, or application deadline, confirm the applicable counting rules first. Some deadlines exclude particular days or move when they fall on a weekend or holiday. A general calendar calculator cannot determine which rule applies.

## Frequently Asked Questions

</div>

<div class="faq">
<details>
<summary>How many days are between the same date?</summary>
<p>Zero elapsed days. Select Count both start and end dates (inclusive) to count that single calendar date, which gives one inclusive day.</p>
</details>
<details>
<summary>Does the date difference calculator count weekends?</summary>
<p>Yes, the total calendar-day result includes weekends. The Business Days result counts Monday through Friday separately and does not deduct public holidays.</p>
</details>
<details>
<summary>Can I use this as an age difference calculator?</summary>
<p>You can enter two birth dates to measure the gap between them in years, months, and days. To calculate someone's age today or at a particular past or future date, use the <a href="/age-calculator/">Age Calculator</a>. Avoid sharing links or screenshots that contain anyone's full birth date.</p>
</details>
<details>
<summary>How do I calculate days between two dates in Excel?</summary>
<p>Use =DAYS(B2,A2) when A2 contains the earlier date and B2 contains the later date. Add 1 to the result if you need to count both endpoints. See <a href="https://support.microsoft.com/en-us/excel/functions/days-function">Microsoft&#x27;s DAYS function documentation</a> for the syntax.</p>
</details>
<details>
<summary>Can I calculate the difference between two dates with hours and minutes?</summary>
<p>This calculator compares calendar dates without a time-of-day field. Use the <a href="/time-duration-calculator/">Time Duration Calculator</a> for the difference between clock times. For exact elapsed time across dates, you also need both times and their applicable time zones.</p>
</details>
<details>
<summary>Why do some date calculators give different results in months?</summary>
<p>Calendar months vary in length. Different tools may handle the last day of a short month differently, particularly when the starting date is the 29th, 30th, or 31st. The elapsed-day count is a useful way to compare results when the calendar-month breakdown differs.</p>
</details>
</div>

<section class="section" style="padding-top:0">
  <div class="wrap">
    <h2 class="section-title">Related Date and Time Calculators</h2>
    <div class="tools-grid">
      <a class="tool-card" href="{{ '/days-from-today-calculator/' | relative_url }}">
        <div class="tool-icon">➕</div>
        <h3>Days From Today Calculator</h3>
        <p>Find the date a certain number of days before or after today.</p>
        <span class="go">Use tool &rarr;</span>
      </a>
      <a class="tool-card" href="{{ '/business-days-calculator/' | relative_url }}">
        <div class="tool-icon">💼</div>
        <h3>Business Days Calculator</h3>
        <p>Count working days with holiday options.</p>
        <span class="go">Use tool &rarr;</span>
      </a>
      <a class="tool-card" href="{{ '/age-calculator/' | relative_url }}">
        <div class="tool-icon">🎂</div>
        <h3>Age Calculator</h3>
        <p>Calculate age from your birth date and a selected reference date.</p>
        <span class="go">Use tool &rarr;</span>
      </a>
      <a class="tool-card" href="{{ '/time-duration-calculator/' | relative_url }}">
        <div class="tool-icon">⏲️</div>
        <h3>Time Duration Calculator</h3>
        <p>Measure the difference between two clock times.</p>
        <span class="go">Use tool &rarr;</span>
      </a>
      <a class="tool-card" href="{{ '/leap-year-calculator/' | relative_url }}">
        <div class="tool-icon">📆</div>
        <h3>Leap Year Calculator</h3>
        <p>Check whether a year contains 365 or 366 days.</p>
        <span class="go">Use tool &rarr;</span>
      </a>
    </div>
  </div>
</section>


<script>
(function(){
  "use strict";
  var DAY = 86400000;

  function fmtDate(d){
    return d.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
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

  document.getElementById("dd-btn").addEventListener("click", function(){
    var out = document.getElementById("dd-result");
    var s = document.getElementById("dd-start").value;
    var e = document.getElementById("dd-end").value;
    var startEl = document.getElementById("dd-start"), endEl = document.getElementById("dd-end");
    startEl.removeAttribute("aria-invalid"); endEl.removeAttribute("aria-invalid");
    if(!s){ fail(out, startEl, "Please pick a start date."); return; }
    if(!e){ fail(out, endEl, "Please pick an end date."); return; }
    var d1 = parseDateStrict(s), d2 = parseDateStrict(e);
    if(!d1){ fail(out, startEl, "Please enter a valid start date."); return; }
    if(!d2){ fail(out, endEl, "Please enter a valid end date."); return; }
    if(d2 < d1){ var t = d1; d1 = d2; d2 = t; }

    var inc = document.getElementById("dd-include-end").checked;
    var d2e = new Date(d2);
    if(inc){ d2e.setDate(d2e.getDate() + 1); }

    function businessDays(a, b, includeStart){
      var n = 0;
      var cur = new Date(a);
      if(!includeStart){ cur.setDate(cur.getDate() + 1); }
      while(cur <= b){
        var wd = cur.getDay();
        if(wd !== 0 && wd !== 6){ n += 1; }
        cur.setDate(cur.getDate() + 1);
      }
      return n;
    }

    var days = Math.round((d2e - d1) / DAY);
    var weeks = Math.floor(days / 7), remDays = days % 7;
    var biz = businessDays(d1, d2, inc);

    var parts = decomposeDates(d1, d2e);
    var y = parts.years, mo = parts.months, dd = parts.days;

    out.innerHTML =
      '<div class="result-grid">' +
      '<div class="result-box"><span class="num">' + days.toLocaleString() + '</span><span class="lbl">Days</span></div>' +
      '<div class="result-box"><span class="num">' + weeks + 'w ' + remDays + 'd</span><span class="lbl">Weeks</span></div>' +
      '<div class="result-box"><span class="num">' + y + 'y ' + mo + 'm ' + dd + 'd</span><span class="lbl">Years / Months / Days</span></div>' +
      '<div class="result-box"><span class="num">' + biz.toLocaleString() + '</span><span class="lbl">Business days</span></div>' +
      '</div>' +
      '<p class="result-note">From <strong>' + fmtDate(d1) + '</strong> to <strong>' + fmtDate(d2) + '</strong>' + (inc ? ' (both dates included)' : '') + '.</p>' +
      '<p class="result-note">Weekdays only, Monday through Friday. The default count excludes the earlier date and includes the later date. With Count both start and end dates (inclusive) selected, both dates are counted. Holidays are not deducted.</p>' +
      '<p class="result-note"><button type="button" class="btn btn-outline btn-sm" id="dd-share-btn">Copy Share Link</button> <span id="dd-share-msg" style="font-size:.85rem"></span></p>';
    var dshare = document.getElementById("dd-share-btn");
    if(dshare){
      dshare.addEventListener("click", function(){
        var msg = document.getElementById("dd-share-msg");
        function done(t){ if(msg){ msg.textContent = t; } }
        var link = window.location.href;
        try{
          var u = new URL(window.location.href);
          u.searchParams.set("from", s); u.searchParams.set("to", e);
          if(document.getElementById("dd-include-end").checked){ u.searchParams.set("inc", "1"); } else { u.searchParams.delete("inc"); }
          u.searchParams.delete("base"); u.searchParams.delete("days");
          window.history.replaceState(null, "", u.toString());
          link = u.toString();
        }catch(e2){}
        if(navigator.clipboard && navigator.clipboard.writeText){
          navigator.clipboard.writeText(link).then(function(){ done("Link copied!"); }, function(){ done("Copy failed, copy the URL manually."); });
        }else{ done("Copy this page URL to share."); }
      });
    }
  });

  document.getElementById("dd-add-btn").addEventListener("click", function(){
    var out = document.getElementById("dd-add-result");
    var baseEl = document.getElementById("dd-base");
    var daysEl = document.getElementById("dd-days");
    var b = baseEl.value;
    var nRaw = daysEl.value.trim();
    baseEl.removeAttribute("aria-invalid"); daysEl.removeAttribute("aria-invalid");
    if(!b){ fail(out, baseEl, "Please pick a start date."); return; }
    var d = parseDateStrict(b);
    if(!d){ fail(out, baseEl, "Please enter a valid start date."); return; }
    if(!/^-?\d+$/.test(nRaw)){
      fail(out, daysEl, "Please enter a whole number of days, with no decimal part. Use a negative number to subtract, for example -30.");
      return;
    }
    var n = Number(nRaw);
    if(!isFinite(n) || n < -100000 || n > 100000){
      fail(out, daysEl, "Please enter a whole number of days from -100000 to 100000.");
      return;
    }
    d.setDate(d.getDate() + n);
    if(isNaN(d.getTime()) || d.getFullYear() < 1 || d.getFullYear() > 9999){
      fail(out, daysEl, "That result falls outside the supported year range of 1 to 9999. Please use a smaller number of days.");
      return;
    }
    out.innerHTML = '<p class="result-note">Result: <strong>' + fmtDate(d) + '</strong></p>' +
      '<p class="result-note"><button type="button" class="btn btn-outline btn-sm" id="dd-add-share-btn">Copy Share Link</button> <span id="dd-add-share-msg" style="font-size:.85rem"></span></p>';
    var daddShare = document.getElementById("dd-add-share-btn");
    if(daddShare){
      daddShare.addEventListener("click", function(){
        var msg = document.getElementById("dd-add-share-msg");
        function done(t){ if(msg){ msg.textContent = t; } }
        var link = window.location.href;
        try{
          var u2 = new URL(window.location.href);
          u2.searchParams.set("base", b); u2.searchParams.set("days", String(n));
          u2.searchParams.delete("from"); u2.searchParams.delete("to");
          window.history.replaceState(null, "", u2.toString());
          link = u2.toString();
        }catch(e3){}
        if(navigator.clipboard && navigator.clipboard.writeText){
          navigator.clipboard.writeText(link).then(function(){ done("Link copied!"); }, function(){ done("Copy failed, copy the URL manually."); });
        }else{ done("Copy this page URL to share."); }
      });
    }
  });

  try{
    var qp = new URLSearchParams(window.location.search);
    var qfrom = qp.get("from"), qto = qp.get("to");
    var qbase = qp.get("base"), qdays = qp.get("days");
    var dateRe = /^\d{4}-\d{2}-\d{2}$/;
    if(qfrom && qto && dateRe.test(qfrom) && dateRe.test(qto)){
      document.getElementById("dd-start").value = qfrom;
      document.getElementById("dd-end").value = qto;
      if(qp.get("inc") === "1"){ document.getElementById("dd-include-end").checked = true; }
      document.getElementById("dd-btn").click();
    }else if(qbase && qdays && dateRe.test(qbase) && /^-?\d+$/.test(qdays) && Math.abs(Number(qdays)) <= 100000){
      document.getElementById("dd-base").value = qbase;
      document.getElementById("dd-days").value = qdays;
      document.getElementById("dd-add-btn").click();
    }
  }catch(e4){}
})();
</script>

{% include related-guides.html %}
