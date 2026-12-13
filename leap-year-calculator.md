---
layout: default
last_modified_at: 2026-12-13
meta_title: "Leap Year Calculator | Check & List Leap Years"
description: Check if a year is a leap year, find the next February 29, and count or list leap years between two years using the Gregorian calendar rules.
permalink: /leap-year-calculator/
breadcrumb: Leap Year Calculator
schema: |
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "Leap Year Calculator | AgeDateCalc",
        "url": "https://agedatecalc.com/leap-year-calculator/",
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
            "name": "How many days are in a leap year?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A leap year has 366 days, with 29 days in February. A common year has 365 days and 28 days in February."
            }
          },
          {
            "@type": "Question",
            "name": "Is every fourth year a leap year?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. Years divisible by 100 are excluded unless they are also divisible by 400. That is why there is no February 29 in 1900 or 2100, even though both years divide evenly by four."
            }
          },
          {
            "@type": "Question",
            "name": "Can the leap year calculator check past and future years?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Enter a whole-number year from 1 to 9999. The calculation uses Gregorian rules rather than switching to an earlier calendar system for historical years."
            }
          },
          {
            "@type": "Question",
            "name": "How do leap years affect the number of days between dates?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A date interval includes an additional day when it crosses February 29. For example, February 28 to March 1 is two elapsed days in 2024, but only one elapsed day in 2025. Use the Date Difference Calculator to measure a full date interval without manually counting leap days."
            }
          },
          {
            "@type": "Question",
            "name": "Are leap years and leap seconds the same thing?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. A leap year adds a calendar day to February to help align the calendar with the seasonal cycle. A leap second is an adjustment to timekeeping, not an additional calendar date."
            }
          }
        ]
      }
    ]
  }
related_posts:
  - /blog/what-is-a-leap-year/
  - /blog/how-many-days-in-a-year/
  - /blog/how-to-calculate-age/
---

<section class="hero" style="padding:48px 0 24px">
  <div class="wrap hero-inner">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="{{ '/' | relative_url }}">Home</a> <span>/</span>
      <a href="{{ '/tools/' | relative_url }}">Tools</a> <span>/</span>
      <span>{{ page.breadcrumb }}</span>
    </nav>
    <h1>Leap Year <span class="accent">Calculator</span></h1>
    <p class="lead">Is a particular year a leap year? Enter a year to check whether it has 365 or 366 days, learn which calendar rule applies, and find the next leap year. You can also generate a list of leap years between two years, with a count of how many fall within that period.</p>
    <p class="byline">By Daniel Carter, Date and Time Editor &amp; Calculator Reviewer. Every result on this page is checked against calendar math. <a href="/team/">How we check our tools</a></p>
    <div class="calc-card">
      <h2 style="font-size:1.15rem;margin-bottom:12px">Single-Year Calculator</h2>
      <div class="field">
        <label for="ly-year">Check a year</label>
        <input type="number" id="ly-year" placeholder="e.g. 2028" min="1" max="9999" step="1" inputmode="numeric" aria-describedby="ly-year-hint">
        <p class="result-note" id="ly-year-hint" style="font-size:.82rem;margin-top:4px">Enter a whole-number year from 1 to 9999.</p>
      </div>
      <button class="btn btn-primary btn-block" id="ly-check-btn" type="button">Check This Year</button>
      <div id="ly-check-result" aria-live="polite"></div>
      <hr style="border:0;border-top:1px solid var(--border);margin:24px 0">
      <h2 style="font-size:1.15rem;margin-bottom:12px">Find Leap Years Between Two Years</h2>
      <p class="result-note" style="font-size:.92rem;margin-bottom:12px">Enter a starting year and an ending year to see every leap year in the selected period. Both endpoints are included when they qualify as leap years. If you enter the years in reverse order, the calculator uses the earlier year as the beginning of the range.</p>
      <div class="field">
        <label for="ly-from">From year</label>
        <input type="number" id="ly-from" placeholder="e.g. 2024" min="1" max="9999" step="1" inputmode="numeric" aria-describedby="ly-range-hint">
      </div>
      <div class="field">
        <label for="ly-to">To year</label>
        <input type="number" id="ly-to" placeholder="e.g. 2040" min="1" max="9999" step="1" inputmode="numeric" aria-describedby="ly-range-hint">
        <p class="result-note" id="ly-range-hint" style="font-size:.82rem;margin-top:4px">Enter whole-number years from 1 to 9999. Keep the span to 200 years or less (end year minus start year). For example, 1900 to 2100 is allowed and lists 49 leap years.</p>
      </div>
      <button class="btn btn-outline btn-block" id="ly-list-btn" type="button">List Leap Years</button>
      <div id="ly-list-result" aria-live="polite"></div>
    </div>
  </div>
</section>

<div class="prose" markdown="1">

## How to Calculate a Leap Year

The Gregorian calendar has 366 days in a leap year and 365 days in a common year. February 29 is the additional date. Although leap years usually occur every four years, years ending in 00 follow a special rule.

Use these three checks, based on the [US Naval Observatory's Gregorian leap-year rules](https://aa.usno.navy.mil/faq/leap_years):

1. Divide the year by 4. If there is a remainder, it is a common year.
2. If the year is divisible by 4 but not by 100, it is a leap year.
3. If the year is divisible by 100, it is a leap year only when it is also divisible by 400.

### Leap Year Calculation Examples

- 2026: Not divisible by 4. It has 365 days.
- 2028: Divisible by 4, but not by 100. It has 366 days.
- 1900: Divisible by 100, but not by 400. It has 365 days.
- 2000: Divisible by 400. It has 366 days.
- 2100: Divisible by 100, but not by 400. It has 365 days.

For spreadsheet or programming calculations, the equivalent logical rule is: (year divisible by 4 AND not divisible by 100) OR year divisible by 400. All other years are common years.

## When Is the Next Leap Year?

Neither 2026 nor 2027 is a leap year. The next leap year after either of those years is 2028, with February 29 falling on a Tuesday. The following leap years are 2032, 2036, and 2040.

To find the next leap year after any other year, use the single-year checker above. Do not simply add four to a leap year without checking the century rule. For instance, the next leap year after 2096 is 2104, an eight-year gap, because 2100 is a common year.

If the selected year is a leap year, the weekday refers to February 29 of that year, and the next leap year is the one after it. For a common year, the weekday refers to February 29 of the next leap year.

## List of Leap Years From 1900 to 2100

There are 49 leap years in this inclusive period. Use the following reference list to check a birth year or calendar year quickly.

**1900–1999 (24 leap years)**

1904, 1908, 1912, 1916, 1920, 1924, 1928, 1932, 1936, 1940, 1944, 1948, 1952, 1956, 1960, 1964, 1968, 1972, 1976, 1980, 1984, 1988, 1992, 1996.

**2000–2100 (25 leap years)**

2000, 2004, 2008, 2012, 2016, 2020, 2024, 2028, 2032, 2036, 2040, 2044, 2048, 2052, 2056, 2060, 2064, 2068, 2072, 2076, 2080, 2084, 2088, 2092, 2096.

Notice that 1900 and 2100 are excluded but 2000 is included. For a shorter or different period, enter your own endpoints in the range calculator.

## How Many Leap Years Are Between Two Years?

Counting multiples of four alone can produce the wrong total when the range crosses a century boundary. For example, the range from 1896 through 1904 contains two leap years, not three: 1896 and 1904. The year 1900 is skipped.

A range from 1952 through 2024 contains 19 leap years, including both 1952 and 2024. If you mean the years after 1952, start the range at 1953 instead, which gives 18 leap years through 2024.

### The 400-Year Rule

Every complete 400-year Gregorian cycle contains 97 leap years and 303 common years. The reason is that 100 years in the cycle are divisible by 4, but three century years do not qualify. The fourth century year qualifies because it is divisible by 400.

This also explains why the 20th century (1901 through 2000) had 25 leap years, while the 21st century (2001 through 2100) has 24.

## Why Do We Have Leap Years?

The cycle of the seasons lasts approximately 365.2422 days, according to the US Naval Observatory. A calendar with exactly 365 days every year would gradually fall out of step with the seasons. Adding 97 days across 400 years gives the Gregorian calendar an average year length of 365.2425 days, a close approximation to the seasonal cycle.

The calculator applies Gregorian rules to every supported year, including years before the calendar was historically adopted. This is known as the proleptic Gregorian calendar. For historical records, remember that [different regions changed calendars at different times](https://aa.usno.navy.mil/faq/calendars); consult the calendar system used in the original record.

## What Happens if You Are Born on February 29?

A person born on leap day ages normally, including in years when February 29 does not exist. The number of times their exact birth date occurs is not their age.

For example, someone born on February 29, 2000, turned 24 on February 29, 2024. Their exact birthday date had returned six times since birth, but they were 24 years old, not six.

In common years, our age and birthday countdown tools use March 1 for February 29 birthdays. The legal birthday date varies by jurisdiction, so check local rules for official documents. For your current age, use the [Age Calculator]({{ '/age-calculator/' | relative_url }}). To find the time until a birthday, use the [Birthday Countdown]({{ '/birthday-countdown/' | relative_url }}).

## Frequently Asked Questions

</div>

<div class="faq">
<details>
<summary>How many days are in a leap year?</summary>
<p>A leap year has 366 days, with 29 days in February. A common year has 365 days and 28 days in February.</p>
</details>
<details>
<summary>Is every fourth year a leap year?</summary>
<p>No. Years divisible by 100 are excluded unless they are also divisible by 400. That is why there is no February 29 in 1900 or 2100, even though both years divide evenly by four.</p>
</details>
<details>
<summary>Can the leap year calculator check past and future years?</summary>
<p>Yes. Enter a whole-number year from 1 to 9999. The calculation uses Gregorian rules rather than switching to an earlier calendar system for historical years.</p>
</details>
<details>
<summary>How do leap years affect the number of days between dates?</summary>
<p>A date interval includes an additional day when it crosses February 29. For example, February 28 to March 1 is two elapsed days in 2024, but only one elapsed day in 2025. Use the <a href="{{ '/date-difference-calculator/' | relative_url }}">Date Difference Calculator</a> to measure a full date interval without manually counting leap days.</p>
</details>
<details>
<summary>Are leap years and leap seconds the same thing?</summary>
<p>No. A leap year adds a calendar day to February to help align the calendar with the seasonal cycle. A leap second is an adjustment to timekeeping, not an additional calendar date.</p>
</details>
</div>

<div class="wrap">
<h2>Related Date and Time Tools</h2>
<div class="tools-grid tools-grid-4">
  <a class="tool-card" href="{{ '/age-calculator/' | relative_url }}">
    <div class="tool-icon">🎂</div>
    <h3>Age Calculator</h3>
    <p>Calculate your age in years, months, and days.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/birthday-countdown/' | relative_url }}">
    <div class="tool-icon">🎉</div>
    <h3>Birthday Countdown</h3>
    <p>Find the time remaining until your next birthday.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/date-difference-calculator/' | relative_url }}">
    <div class="tool-icon">📅</div>
    <h3>Date Difference Calculator</h3>
    <p>Calculate calendar days and other date differences.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/days-from-today-calculator/' | relative_url }}">
    <div class="tool-icon">📆</div>
    <h3>Days From Today Calculator</h3>
    <p>Find a date a specified number of days before or after today.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
</div>
</div>

<script>
(function(){
  "use strict";
  function isLeap(y){ return (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0); }
  function ruleText(y){
    if(y % 400 === 0){ return "divisible by 400, so Rule 3 applies"; }
    if(y % 100 === 0){ return "a century year not divisible by 400, so Rule 2 applies"; }
    if(y % 4 === 0){ return "divisible by 4 and not a century year, so Rule 1 applies"; }
    return "not divisible by 4, so no rule makes it a leap year";
  }
  function nextLeap(fromYear){
    var y = fromYear;
    while(!isLeap(y)){ y += 1; }
    return y;
  }
  function feb29Weekday(y){
    /* setUTCFullYear handles years 0-99 exactly; the Date constructor and
       Date.UTC would both map them to 1900-1999. Noon UTC keeps the civil date. */
    var d = new Date(0);
    d.setUTCFullYear(y, 1, 29, 12);
    return ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d.getUTCDay()];
  }

  function parseYear(el){
    var raw = el.value.trim();
    if(!/^\d+$/.test(raw)){ return null; }
    var y = Number(raw);
    if(y < 1 || y > 9999){ return null; }
    return y;
  }
  function fail(out, input, msg){
    if(input){ input.setAttribute("aria-invalid", "true"); }
    out.innerHTML = '<p class="result-note" role="alert">' + msg + '</p>';
    if(input){ input.focus(); }
  }
  document.getElementById("ly-check-btn").addEventListener("click", function(){
    var out = document.getElementById("ly-check-result");
    var yearEl = document.getElementById("ly-year");
    yearEl.removeAttribute("aria-invalid");
    var y = parseYear(yearEl);
    if(y === null){ fail(out, yearEl, "Please enter a whole-number year from 1 to 9999."); return; }
    var leap = isLeap(y);
    var next = nextLeap(y + 1);
    var leapDayYear = leap ? y : next;
    out.innerHTML =
      '<div class="result-grid">' +
      '<div class="result-box"><span class="num">' + (leap ? "Leap Year" : "Common Year") + '</span><span class="lbl">Leap Year or Common Year</span></div>' +
      '<div class="result-box"><span class="num">' + (leap ? 366 : 365) + '</span><span class="lbl">Days in the Year</span></div>' +
      '</div>' +
      '<p class="result-note">Rule Explanation: <strong>' + y + '</strong> is ' + ruleText(y) + '.</p>' +
      '<p class="result-note">Leap Day Weekday: February 29, ' + leapDayYear + ' falls on a <strong>' + feb29Weekday(leapDayYear) + '</strong>.</p>' +
      '<p class="result-note">Next Leap Year: <strong>' + next + '</strong>.</p>';
  });

  document.getElementById("ly-list-btn").addEventListener("click", function(){
    var out = document.getElementById("ly-list-result");
    var fromEl = document.getElementById("ly-from"), toEl = document.getElementById("ly-to");
    fromEl.removeAttribute("aria-invalid"); toEl.removeAttribute("aria-invalid");
    var a = parseYear(fromEl), b = parseYear(toEl);
    if(a === null){ fail(out, fromEl, "Enter whole-number years from 1 to 9999. Keep the span to 200 years or less (end year minus start year)."); return; }
    if(b === null){ fail(out, toEl, "Enter whole-number years from 1 to 9999. Keep the span to 200 years or less (end year minus start year)."); return; }
    if(b < a){ var t = a; a = b; b = t; }
    if(b - a > 200){ fail(out, toEl, "Please keep the range to a span of 200 years or less."); return; }
    var list = [];
    for(var y = a; y <= b; y++){ if(isLeap(y)){ list.push(y); } }
    out.innerHTML =
      '<div class="result-grid">' +
      '<div class="result-box"><span class="num">' + list.length + '</span><span class="lbl">Number of Leap Years</span></div>' +
      '<div class="result-box"><span class="num">' + nextLeap(b + 1) + '</span><span class="lbl">Next Leap Year (after the end year)</span></div>' +
      '</div>' +
      '<p class="result-note">Leap Years in Range: ' + (list.length ? '<strong>' + list.join(", ") + '</strong>' : 'No leap years between <strong>' + a + '</strong> and <strong>' + b + '</strong>') + '.</p>';
  });
})();
</script>

{% include related-guides.html %}
