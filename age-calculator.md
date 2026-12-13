---
layout: "default"
last_modified_at: 2026-12-13
meta_title: "Age Calculator | Calculate Age Today or on Any Date"
description: "Calculate your age today or on a past or future date. See your age in years, months and days, total days, birth weekday and next birthday."
permalink: "/age-calculator/"
breadcrumb: "Age Calculator"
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
            "name": "Can I calculate my age using only my birth year?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can estimate your age within a one-year range. Subtract the birth year from the reference year. If the birthday has not occurred by the reference date, the person is one year younger. The full birth date is needed for an exact calendar age."
            }
          },
          {
            "@type": "Question",
            "name": "How many days old am I?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Enter your birth date, keep today's reference date (or clear the field), and check Total days lived. For another reference date, check Total days to reference date. These counts use actual calendar days, including leap days."
            }
          },
          {
            "@type": "Question",
            "name": "Is my age in months the same as the months in my exact age?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. If your calendar age is 3 years and 5 months, you have completed 41 months in total. The 5 months are only the part of your age beyond the three completed years."
            }
          },
          {
            "@type": "Question",
            "name": "Why does the calculator reject my date of birth?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Check that you entered a real calendar date and the correct birth year. A date such as February 30 is invalid, a birth date cannot be in the future, and the reference date cannot be before the birth date."
            }
          },
          {
            "@type": "Question",
            "name": "What if my birthday is today?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "With today selected as the reference date, the calculator shows your newly completed age in years, with zero remaining months and days. The days-to-birthday result is zero for that day."
            }
          },
          {
            "@type": "Question",
            "name": "Why might two age calculators show slightly different ages?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "They may use different conventions for February 29 birthdays or month-end dates. They can also use different reference dates. Check the date each tool is calculating for and how it handles these exceptions."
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
    <p class="lead">How old am I today, or how old will I be on another date? Enter your date of birth and choose a reference date if you need your age at a particular time. This free online age calculator shows your calendar age in years, months, and days, total months, weeks and days elapsed, birth weekday, and the next birthday relative to your selected date.</p>
    <p class="byline">By Daniel Carter, Date and Time Editor &amp; Calculator Reviewer. Every result on this page is checked against calendar math. <a href="/team/">How we check our tools</a></p>
    <div class="calc-card">
      <div class="field">
        <label for="tool-dob">Date of Birth</label>
        <input type="date" id="tool-dob">
      </div>
      <div class="field" id="age-on-date">
        <label for="tool-ref">Age on this date (optional)</label>
        <input type="date" id="tool-ref" data-auto-today data-rerun-button="tool-calc-btn" data-rerun-if="tool-dob" data-rerun-result="tool-age-result" aria-describedby="tool-ref-hint">
        <p class="result-note" id="tool-ref-hint" style="font-size:.82rem;margin-top:4px">Age on this date defaults to today. Choose a past or future date, or clear it to use today.</p>
      </div>
      <button class="btn btn-primary btn-block" id="tool-calc-btn" type="button">Calculate My Age</button>
      <div id="tool-age-result" aria-live="polite"></div>
    </div>
  </div>
</section>

<div class="prose" markdown="1">

## How to Calculate Your Age Today or on a Specific Date

Your current age is the time between your birth date and today's date. You can also use a past or future reference date to calculate your age at that point. You gain one full year of age when your birthday anniversary arrives, not on January 1.

To calculate your age from your date of birth:
- Enter your birth month, day, and year in the date field.
- Keep the prefilled date for your current age, or choose the past or future reference date you need. You can also clear the field to use today. Select Calculate My Age.
- Read your age on the displayed reference date and the additional results.

You can enter your own birth date or someone else's. Use the full date rather than just a birth year to get the correct answer.

## Understand Your Age Calculator Results

The same age can be expressed in several ways. The years, months, and days result tells you your calendar age on the selected date, while the totals measure the interval from your birth date to that date.

### Age in Years, Months, and Days

Years represent completed birthday anniversaries. Months and days show the remaining calendar time. If your result is 28 years, 4 months, and 9 days, you are 28 years old on the selected date.

### Total Months, Weeks, and Days Elapsed

Total months count completed calendar months across the entire interval, not just the months shown next to your age in years. Total weeks are groups of seven completed days. Total days count the actual calendar days from birth through the selected date, without counting the birth date as an extra day.

For example, an age of 1,000 days is also 142 full weeks and 6 additional days. The number of days does not include an extra day for the birth date itself.

### Birth Weekday and Next Birthday

Your birth weekday never changes. The days-to-birthday result counts the calendar days from your selected reference date to the birthday on or after that date. If the selected date is your birthday, the count is zero. These values describe the reference date, not necessarily today.

## A Worked Age Calculation Example

Imagine you were born on June 15, 1990, and checked your age on December 13, 2026. You would have turned 36 on June 15 of that year. Five more calendar months take you to November 15, and another 28 days take you to December 13.

Here is the complete result for those dates:
- Calendar age: 36 years, 5 months, and 28 days
- Total months: 437
- Total weeks: 1,904 full weeks
- Total days lived: 13,330
- Day of birth: Friday
- Next birthday: June 15, 2027
- Days until that birthday: 184

These figures use December 13, 2026, as a fixed reference date. Select your own date for a calculation that applies to you.

## How to Calculate Age by Birth Date Manually

For most birthdays, subtract your birth year from the reference year, then check whether your birthday has occurred by the reference date. If it has not, subtract one from the answer.

To get the remaining months and days, count the completed calendar months since your last birthday and then count the days left over. Do not assume every month has 30 days. February and other short months need to be handled according to their actual length.

### What Happens With Leap Years and Short Months?

This age calculator uses the Gregorian calendar. When a month does not have the original day of the month, it uses the last available day for the monthly calculation. For example, someone born January 31, 2025, is 1 year and 1 month old on February 28, 2026.

In non-leap years, this calculator counts a February 29 birthday on March 1. The legal birthday date varies by jurisdiction, so check local rules for official documents. Total day counts use real calendar days and are unaffected. This birthday convention differs from the month-end adjustment used for adding calendar months or years.

## Calculate a Baby's or Child's Age in Months

A whole number of years often leaves out information that parents and caregivers need. A child who is one year old could be anywhere from 12 to nearly 24 months old. Use the total months result when a form or record asks for age in months.

For example, a child born August 20, 2024, was 1 year, 4 months, and 16 days old on January 5, 2026. That is 16 completed months and 16 additional days, or 503 total days. This is a calendar age calculation, not an assessment of a child's development.

## When an Exact Age Is Useful

A birthday calculator is useful when you need to check a family member's age before buying a birthday card, complete a form that asks for your current age, record a child's age in months, or keep track of how long you have lived.

Always check whether a form asks for your age today or on a particular cutoff date. For example, if you were born on June 15, 1990, you were 29 years, 6 months, and 17 days old on January 1, 2020, and will be 40 on June 15, 2030. Select the required reference date to check your age at a past event or future milestone. To measure an interval between two dates that are not birth and reference dates, use the [Date Difference Calculator]({{ '/date-difference-calculator/' | relative_url }}). To plan your next celebration, try the [Birthday Countdown]({{ '/birthday-countdown/' | relative_url }}).

## What This Calculator Can and Cannot Tell You

This is a date-based age calculator. It measures chronological age, not biological age or health. It does not require your birth time, so any hours or minutes calculated from calendar days are estimates, not your precise lifetime measured to the minute.

The life-in-numbers section is shown only for today's date. Its heartbeats and breaths are illustrative estimates based on fixed assumptions of 70 heartbeats and 16 breaths per minute. They are not measurements of your actual body or medical information.

Your full birth date is personal information. Copy result copies the answer as text without the birth date. Copy tool link copies a plain link to this calculator without dates. Neither control puts your birth date in a link. Be careful with screenshots that contain personal information.

## Frequently Asked Questions

</div>

<div class="faq">
<details>
<summary>Can I calculate my age using only my birth year?</summary>
<p>You can estimate your age within a one-year range. Subtract the birth year from the reference year. If the birthday has not occurred by the reference date, the person is one year younger. The full birth date is needed for an exact calendar age.</p>
</details>
<details>
<summary>How many days old am I?</summary>
<p>Enter your birth date, keep today's reference date (or clear the field), and check Total days lived. For another reference date, check Total days to reference date. These counts use actual calendar days, including leap days.</p>
</details>
<details>
<summary>Is my age in months the same as the months in my exact age?</summary>
<p>No. If your calendar age is 3 years and 5 months, you have completed 41 months in total. The 5 months are only the part of your age beyond the three completed years.</p>
</details>
<details>
<summary>Why does the calculator reject my date of birth?</summary>
<p>Check that you entered a real calendar date and the correct birth year. A date such as February 30 is invalid, a birth date cannot be in the future, and the reference date cannot be before the birth date.</p>
</details>
<details>
<summary>What if my birthday is today?</summary>
<p>With today selected as the reference date, the calculator shows your newly completed age in years, with zero remaining months and days. The days-to-birthday result is zero for that day.</p>
</details>
<details>
<summary>Why might two age calculators show slightly different ages?</summary>
<p>They may use different conventions for February 29 birthdays or month-end dates. They can also use different reference dates. Check the date each tool is calculating for and how it handles these exceptions.</p>
</details>
</div>

<section class="section" style="padding-top:0">
  <div class="wrap">
    <h2 class="section-title">Related Date and Time Tools</h2>
    <div class="tools-grid">
      <a class="tool-card" href="{{ '/birthday-countdown/' | relative_url }}">
        <div class="tool-icon">🎉</div>
        <h3>Birthday Countdown</h3>
        <p>Find out how much time remains until your birthday.</p>
        <span class="go">Use tool &rarr;</span>
      </a>
      <a class="tool-card" href="{{ '/date-difference-calculator/' | relative_url }}">
        <div class="tool-icon">📅</div>
        <h3>Date Difference Calculator</h3>
        <p>Find the interval between any two dates in calendar units.</p>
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
</section>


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
  function parseDateStrict(v){
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || "");
    if(!m){ return null; }
    var d = makeDate(+m[1], +m[2] - 1, +m[3]);
    if(d.getFullYear() !== +m[1] || d.getMonth() !== +m[2] - 1 || d.getDate() !== +m[3]){ return null; }
    return d;
  }
  function localToday(){
    var n = new Date();
    return makeDate(n.getFullYear(), n.getMonth(), n.getDate());
  }
  function fmtLong(d){
    return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  }
  function fail(out, input, msg){
    if(input){ input.setAttribute("aria-invalid", "true"); }
    out.innerHTML = '<p class="result-note" role="alert">' + msg + '</p>';
    if(input){ input.focus(); }
  }
  var lastResultText = "";
  function run(){
    var input = document.getElementById("tool-dob");
    var refInput = document.getElementById("tool-ref");
    var out = document.getElementById("tool-age-result");
    input.removeAttribute("aria-invalid");
    if(refInput){ refInput.removeAttribute("aria-invalid"); }
    if(!input.value){ fail(out, input, "Please pick your date of birth first."); return; }
    var dob = parseDateStrict(input.value);
    var today = localToday();
    if(!dob){ fail(out, input, "Please enter a valid date of birth."); return; }
    if(dob > today){ fail(out, input, "Please enter a date of birth that is not in the future."); return; }
    var ref = today;
    if(refInput && refInput.value){
      ref = parseDateStrict(refInput.value);
      if(!ref){ fail(out, refInput, "Please enter a valid Age on this date, or clear it to use today."); return; }
    }
    if(ref < dob){ fail(out, refInput, "Age on this date cannot be before the date of birth. Pick a date on or after the birth date."); return; }
    var isToday = (ref.getTime() === today.getTime());

    var parts = decomposeDates(dob, ref);
    var y = parts.years, mo = parts.months, d = parts.days;
    var totalDays = Math.round(utcDayNumber(ref) - utcDayNumber(dob));
    var totalMonths = y * 12 + mo;
    var totalWeeks = Math.floor(totalDays / 7);
    var weekday = dob.toLocaleDateString("en-US", { weekday: "long" });
    var next = bday(dob, ref.getFullYear());
    if(next < ref){ next = bday(dob, ref.getFullYear() + 1); }
    var daysTo = Math.round(utcDayNumber(next) - utcDayNumber(ref));
    var nextStr = fmtLong(next);
    var refStr = fmtLong(ref);
    var ageStr = y + " years, " + mo + " months, " + d + " days";
    lastResultText = (isToday ? "Exact age today (" + refStr + "): " : "Age on " + refStr + ": ") + ageStr +
      ". Total: " + totalDays.toLocaleString() + " days, " + totalMonths.toLocaleString() + " months, " +
      totalWeeks.toLocaleString() + " weeks. Next birthday from that date: " + nextStr +
      " (" + daysTo + (daysTo === 1 ? " day" : " days") + " after the reference date).";

    out.innerHTML =
      '<p class="result-note"><strong>' + (isToday ? "Your exact age today, " + refStr : "Age on " + refStr) + '</strong></p>' +
      '<div class="result-grid">' +
      '<div class="result-box"><span class="num">' + y + 'y ' + mo + 'm ' + d + 'd</span><span class="lbl">Years / Months / Days</span></div>' +
      '<div class="result-box"><span class="num">' + totalDays.toLocaleString() + '</span><span class="lbl">' + (isToday ? "Total days lived" : "Total days to reference date") + '</span></div>' +
      '<div class="result-box"><span class="num">' + totalMonths.toLocaleString() + '</span><span class="lbl">Total months</span></div>' +
      '<div class="result-box"><span class="num">' + totalWeeks.toLocaleString() + '</span><span class="lbl">Total weeks</span></div>' +
      '<div class="result-box"><span class="num">' + weekday + '</span><span class="lbl">Day you were born</span></div>' +
      '<div class="result-box"><span class="num">' + daysTo + '</span><span class="lbl">Days to next birthday</span></div>' +
      '</div>' +
      '<p class="result-note">' + (daysTo === 0
        ? (isToday ? "<strong>Happy birthday!</strong> Today is your birthday." : "<strong>Birthday on the reference date.</strong> The birthday falls on " + refStr + ".")
        : "The next birthday after " + refStr + " is on <strong>" + nextStr + "</strong>.") + '</p>' +
      (isToday ?
      '<h3 style="margin:20px 0 4px;font-size:1.05rem">Your life in numbers</h3>' +
      '<div class="stat-grid">' +
      '<div class="stat-box"><span class="num" data-count="' + (totalDays * 24).toLocaleString() + '">0</span><span class="lbl">Hours lived</span></div>' +
      '<div class="stat-box"><span class="num" data-count="' + Math.round(totalDays * 24 * 60 / 1000) + 'k">0</span><span class="lbl">Minutes lived (thousands)</span></div>' +
      '<div class="stat-box"><span class="num" data-count="' + Math.round(totalDays * 100800 / 1000000) + 'M">0</span><span class="lbl">Heartbeats, estimate (millions)</span></div>' +
      '<div class="stat-box"><span class="num" data-count="' + Math.round(totalDays * 23040 / 1000000) + 'M">0</span><span class="lbl">Breaths, estimate (millions)</span></div>' +
      '</div>' +
      '<p class="result-note">Heartbeats and breaths are estimates based on 70 heartbeats per minute and 16 breaths per minute.</p>' : '') +
      '<p class="result-note"><button type="button" class="btn btn-outline btn-sm" id="age-copy-result-btn">Copy result</button> ' +
      '<button type="button" class="btn btn-outline btn-sm" id="age-copy-link-btn">Copy tool link</button> ' +
      '<span id="age-share-msg" style="font-size:.85rem" aria-live="polite"></span></p>';
    if(isToday){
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
            el.textContent = Math.round(numEnd * eased).toLocaleString() + suffix;
            if(p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
      }, 50);
    }
    function copyText(text, okMsg){
      var msg = document.getElementById("age-share-msg");
      function done(t){ if(msg){ msg.textContent = t; } }
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(function(){ done(okMsg); }, function(){ done("Copy failed. Select and copy the result text manually."); });
      }else{ done("Copy is not available in this browser. Select and copy the result text manually."); }
    }
    document.getElementById("age-copy-result-btn").addEventListener("click", function(){
      copyText(lastResultText, "Result copied. No date of birth is in the copied text.");
    });
    document.getElementById("age-copy-link-btn").addEventListener("click", function(){
      copyText(window.location.origin + window.location.pathname, "Tool link copied. It contains no dates.");
    });
  }
  document.getElementById("tool-calc-btn").addEventListener("click", function(){ run(); });
  ["tool-dob", "tool-ref"].forEach(function(id){
    var el = document.getElementById(id);
    if(el){ el.addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); run(); } }); }
  });
  try{
    var refEl = document.getElementById("tool-ref");
    var t = localToday();
    if(refEl && !refEl.value){
      refEl.value = t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2);
    }
    /* Legacy ?dob= links: head.html already removed the parameter from the
       URL and history before analytics loaded. Use the in-memory value
       once, then delete it. Nothing is persisted. */
    var legacyDob = window.__agedatecalcLegacyDob;
    if(legacyDob){
      delete window.__agedatecalcLegacyDob;
      var parsed = parseDateStrict(legacyDob);
      if(parsed && parsed <= localToday()){
        document.getElementById("tool-dob").value = legacyDob;
        run();
      }
    }
  }catch(e){}
})();
</script>

{% include related-guides.html %}
