---
layout: default
last_modified_at: 2026-12-13
meta_title: "Time Duration Calculator | Hours Between Two Times"
description: Calculate the time between two dates and times in days, hours, minutes, and seconds. Find total hours and minutes for same-day or overnight periods.
permalink: /time-duration-calculator/
breadcrumb: Time Duration Calculator
schema: |
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "Time Duration Calculator | AgeDateCalc",
        "url": "https://agedatecalc.com/time-duration-calculator/",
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
            "name": "How do I convert AM and PM to 24-hour time?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Midnight (12:00 AM) is 00:00, and noon (12:00 PM) is 12:00. Morning hours from 1 through 11 keep the same hour number; for afternoon and evening hours from 1 through 11 PM, add 12. For example, 2:30 PM is 14:30 and 11:45 PM is 23:45. The calculator's date and time input format depends on your browser and device settings."
            }
          },
          {
            "@type": "Question",
            "name": "How do I calculate time duration in Excel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "If A2 contains a full start date and time and B2 contains the later end date and time, use =B2-A2 and format the result as [h]:mm:ss. The brackets allow displayed hours to exceed 24. Use =(B2-A2)*24 for decimal hours and =(B2-A2)*1440 for total minutes. Spreadsheet date and time values do not automatically account for daylight saving changes; convert both endpoints to UTC first if their offsets differ. See Microsoft's guide to elapsed time between dates and times."
            }
          },
          {
            "@type": "Question",
            "name": "How many hours are there from 9 AM to 5 PM?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "There are 8 hours, or 480 minutes, before subtracting any breaks. A 30-minute unpaid break reduces that to 7 hours and 30 minutes."
            }
          },
          {
            "@type": "Question",
            "name": "Can I use the calculator to add hours to a start time?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "This page is designed to find the difference between a known start and end. To find an end time from a starting time and a duration, add the duration to the start and advance the date if it crosses midnight. For example, 10:45 PM plus 2 hours is 12:45 AM the next day on an ordinary night."
            }
          },
          {
            "@type": "Question",
            "name": "What is the difference between a time duration calculator and a stopwatch?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Use this calculator when you know both endpoints of an interval. Use the Stopwatch to measure elapsed time as an activity happens. To see how much time remains until a future event, use the Countdown Timer."
            }
          }
        ]
      }
    ]
  }
related_posts:
  - /blog/how-to-count-days-between-dates/
  - /blog/am-pm-vs-24-hour-clock/
  - /blog/when-does-daylight-saving-time-end/
---

<section class="hero" style="padding:48px 0 24px">
  <div class="wrap hero-inner">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="{{ '/' | relative_url }}">Home</a> <span>/</span>
      <a href="{{ '/tools/' | relative_url }}">Tools</a> <span>/</span>
      <span>{{ page.breadcrumb }}</span>
    </nav>
    <h1>Time Duration <span class="accent">Calculator</span></h1>
    <p class="lead">How many hours and minutes are between two times? Enter a start date and time and an end date and time to find the elapsed duration. This free online time duration calculator works for appointments, work shifts, overnight periods, and events spanning several days. See the result as a duration, total hours, and total minutes.</p>
    <p class="byline">By Daniel Carter, Date and Time Editor &amp; Calculator Reviewer. Every result on this page is checked against calendar math. <a href="/team/">How we check our tools</a></p>
    <div class="calc-card">
      <div class="field">
        <label for="tdc-start">Start Date and Time</label>
        <input type="datetime-local" id="tdc-start" data-auto-today data-auto-time="09:00" data-rerun-button="tdc-btn" data-rerun-result="tdc-result">
      </div>
      <div class="field">
        <label for="tdc-end">End Date and Time</label>
        <input type="datetime-local" id="tdc-end" data-auto-today data-auto-time="17:00">
      </div>
      <div class="field">
        <label style="display:flex;align-items:center;gap:8px;font-weight:400"><input type="checkbox" id="tdc-overnight" style="width:auto"> End Time Is on the Next Day (Overnight)</label>
      </div>
      <button class="btn btn-primary btn-block" id="tdc-btn" type="button">Calculate Duration</button>
      <div id="tdc-result" aria-live="polite"></div>
      <p class="result-note" style="font-size:.82rem;margin-top:12px">Enter both dates and times in your device's local time zone. For multi-day intervals, select the actual ending date.</p>
      <p class="result-note" style="font-size:.82rem;margin-top:4px">If both dates are the same and the end time is earlier, tick End time is on the next day (overnight). The calculation moves the end to the next calendar day at the same clock time, accounting for daylight saving changes.</p>
      <p class="result-note"><button type="button" class="btn btn-outline btn-sm" id="tdc-share-btn">Copy share link</button> <span id="tdc-share-msg" style="font-size:.85rem"></span></p>
      <hr style="border:0;border-top:1px solid var(--border);margin:24px 0">
      <h2 style="font-size:1.15rem;margin-bottom:12px">Quick picks</h2>
      <p class="result-note">Tap one to fill the calculator and get the answer instantly.</p>
      <div id="tdc-picks" style="display:flex;flex-wrap:wrap;gap:8px">
        <button type="button" class="btn btn-outline btn-sm tdc-pick" data-sh="09:00" data-eh="17:00" data-overnight="0">9 AM to 5 PM</button>
        <button type="button" class="btn btn-outline btn-sm tdc-pick" data-sh="22:00" data-eh="06:00" data-overnight="1">10 PM to 6 AM</button>
        <button type="button" class="btn btn-outline btn-sm tdc-pick" data-sh="08:30" data-eh="12:45" data-overnight="0">8:30 AM to 12:45 PM</button>
        <button type="button" class="btn btn-outline btn-sm tdc-pick" data-sh="07:00" data-eh="15:30" data-overnight="0">7 AM to 3:30 PM</button>
      </div>
    </div>
  </div>
</section>

<div class="prose" markdown="1">

<p class="result-note" style="font-size:.85rem">Guide updated December 2026.</p>

## How to Calculate the Duration Between Two Times

1. Select the date and time at which the interval begins.
2. Select the date and time at which it ends. For a same-day calculation, use the same date in both fields.
3. For an interval that crosses midnight, select the actual next day's date, or use the overnight option with an earlier end time on the same date. Both methods account for daylight saving time.
4. Calculate the duration and read the result in the format you need.

For example, a meeting starting at 9:15 AM and ending at 11:45 AM on the same day lasts 2 hours and 30 minutes, or 2.5 hours. Identical start and end dates and times give zero. To measure a complete calendar day, use the same clock time on the following date; on a clock-change day, the actual duration can be 23 or 25 hours.

## How the Time Difference Is Calculated

For two clock times on the same date with no change in the UTC offset, convert each time to the number of minutes since midnight. Subtract the starting value from the ending value, then divide the difference by 60 to obtain the hours and remaining minutes.

### Worked Example: 8:45 AM to 5:20 PM

- Start time: 8 × 60 + 45 = 525 minutes.
- End time: 17 × 60 + 20 = 1,040 minutes.
- Time difference: 1,040 − 525 = 515 minutes.

The duration is 8 hours and 35 minutes, or approximately 8.58 decimal hours. Converting both times to a common unit avoids mistakes when the ending minute is smaller than the starting minute.

## Convert Hours and Minutes to Decimal Hours

A duration expressed in decimal hours is useful when recording time in a spreadsheet. Divide the minute portion by 60 and add it to the number of whole hours. For durations that include seconds, divide the total number of seconds by 3,600 instead.

Quick conversion reference

- 15 minutes = 0.25 hours.
- 30 minutes = 0.50 hours.
- 45 minutes = 0.75 hours.
- 1 hour 20 minutes ≈ 1.33 hours.
- 7 hours 30 minutes = 7.50 hours.

Remember that 7 hours and 30 minutes is not 7.30 decimal hours. The digits after the decimal point represent a fraction of an hour, not a count of minutes.

The calculator rounds its total-hours and total-minutes figures for display. A duration of 1 minute and 15 seconds, for example, is exactly 75 seconds, or 1.25 minutes. The rounded display shows 1 total minute and 0.02 total hours. Use the detailed duration or total seconds when precision matters, especially before adding several intervals together.

## Calculate Time Across Midnight or Between Dates

### Overnight Time Duration

A shift that starts at 11:30 PM and ends at 1:15 AM the following day lasts 1 hour and 45 minutes on a night without a clock change. There are 30 minutes before midnight and 75 minutes after it, for a total of 105 minutes.

Select the actual ending date to avoid ambiguity. If you leave both dates the same and enter an earlier end time, the calculator requires the overnight option or a corrected end date. It does not automatically assume every earlier time belongs to tomorrow.

### Time Duration Between Two Dates

For a period longer than one day, enter the full start and end dates. For example, from January 5, 2026, at 9:00 AM to January 7, 2026, at 10:30 AM in a location with no offset change, the duration is 2 days, 1 hour, and 30 minutes. That equals 49.5 hours or 2,970 minutes.

If you only need the number of calendar days, without the time of day, use the [Date Difference Calculator]({{ '/date-difference-calculator/' | relative_url }}) instead.

## Does Daylight Saving Time Affect the Duration?

Yes. The difference between two clock readings is not always the actual time that has elapsed. In locations observing daylight saving time, the spring clock change removes an hour and the fall clock change repeats an hour. [NIST's daylight saving time guidance](https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst) explains the US transition rules.

For the following examples, both dates and times are local to New York:

- March 7, 2026, 10:00 PM to March 8, 2026, 6:00 AM: 7 elapsed hours.
- October 31, 2026, 10:00 PM to November 1, 2026, 6:00 AM: 9 elapsed hours.

Although both shifts appear to cover eight hours on a clock, their actual durations differ. In the correct device time zone, either enter explicit start and end dates or use the overnight option. The calculation measures actual elapsed time, including any daylight saving transition within the interval.

If either time falls in a repeated or skipped hour during a clock change, confirm the actual instant before calculating. For events in different time zones, use the [Time Zone Converter]({{ '/time-zone-converter/' | relative_url }}) to convert each endpoint to UTC. Subtract the complete UTC dates and times using a spreadsheet or another UTC-aware calculation. This calculator interprets its inputs in your device's local time zone, so do not enter UTC clock readings as local times unless the device time zone is UTC.

## Calculate Work Hours With Breaks

The duration result represents the full interval, including time spent on breaks. To find net working time, subtract the total length of unpaid breaks separately.

For example, an employee starts work at 8:30 AM and finishes at 5:15 PM on the same day. The full duration is 8 hours and 45 minutes. Subtracting a 30-minute unpaid lunch leaves 8 hours and 15 minutes, or 8.25 decimal hours. If there is also a 15-minute unpaid break, the net total becomes 8 hours.

To add the durations of several work sessions, convert each one to minutes or seconds, add the values, and convert the total back to hours and minutes. Use your organization's actual break and rounding policies for official timesheets.

## Frequently Asked Questions

</div>

<div class="faq">
<details>
<summary>How do I convert AM and PM to 24-hour time?</summary>
<p>Midnight (12:00 AM) is 00:00, and noon (12:00 PM) is 12:00. Morning hours from 1 through 11 keep the same hour number; for afternoon and evening hours from 1 through 11 PM, add 12. For example, 2:30 PM is 14:30 and 11:45 PM is 23:45. The calculator's date and time input format depends on your browser and device settings.</p>
</details>
<details>
<summary>How do I calculate time duration in Excel?</summary>
<p>If A2 contains a full start date and time and B2 contains the later end date and time, use =B2-A2 and format the result as [h]:mm:ss. The brackets allow displayed hours to exceed 24. Use =(B2-A2)*24 for decimal hours and =(B2-A2)*1440 for total minutes. Spreadsheet date and time values do not automatically account for daylight saving changes; convert both endpoints to UTC first if their offsets differ. See <a href="https://support.microsoft.com/en-us/excel/get-started/calculate-the-difference-between-two-dates">Microsoft&#x27;s guide to elapsed time between dates and times</a>.</p>
</details>
<details>
<summary>How many hours are there from 9 AM to 5 PM?</summary>
<p>There are 8 hours, or 480 minutes, before subtracting any breaks. A 30-minute unpaid break reduces that to 7 hours and 30 minutes.</p>
</details>
<details>
<summary>Can I use the calculator to add hours to a start time?</summary>
<p>This page is designed to find the difference between a known start and end. To find an end time from a starting time and a duration, add the duration to the start and advance the date if it crosses midnight. For example, 10:45 PM plus 2 hours is 12:45 AM the next day on an ordinary night.</p>
</details>
<details>
<summary>What is the difference between a time duration calculator and a stopwatch?</summary>
<p>Use this calculator when you know both endpoints of an interval. Use the <a href="{{ '/stopwatch/' | relative_url }}">Stopwatch</a> to measure elapsed time as an activity happens. To see how much time remains until a future event, use the <a href="{{ '/countdown-timer/' | relative_url }}">Countdown Timer</a>.</p>
</details>
</div>

<div class="wrap">
<h2>Related Date and Time Calculators</h2>
<div class="tools-grid tools-grid-4">
  <a class="tool-card" href="{{ '/date-difference-calculator/' | relative_url }}">
    <div class="tool-icon">📅</div>
    <h3>Date Difference Calculator</h3>
    <p>Calculate calendar days between two dates.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/time-zone-converter/' | relative_url }}">
    <div class="tool-icon">🌍</div>
    <h3>Time Zone Converter</h3>
    <p>Convert a date and time between supported time zones.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/stopwatch/' | relative_url }}">
    <div class="tool-icon">⏱️</div>
    <h3>Stopwatch</h3>
    <p>Measure elapsed time and record laps.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/business-days-calculator/' | relative_url }}">
    <div class="tool-icon">💼</div>
    <h3>Business Days Calculator</h3>
    <p>Count working days, excluding weekends and selected holidays.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
</div>
</div>

<script>
(function(){
  "use strict";

  function fmtDT(d){
    return d.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }) + ", " + d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  }
  function plural(n, word){
    return n + " " + word + (n === 1 ? "" : "s");
  }
  function fmtDuration(totalSeconds){
    var days = Math.floor(totalSeconds / 86400);
    var rem = totalSeconds % 86400;
    var hours = Math.floor(rem / 3600);
    rem = rem % 3600;
    var mins = Math.floor(rem / 60);
    var secs = rem % 60;
    var parts = [];
    if(days > 0){ parts.push(plural(days, "day")); }
    if(hours > 0){ parts.push(plural(hours, "hour")); }
    if(mins > 0){ parts.push(plural(mins, "minute")); }
    if(secs > 0){ parts.push(plural(secs, "second")); }
    if(parts.length === 0){ return "0 seconds"; }
    return parts.join(" ");
  }

  function run(){
    var out = document.getElementById("tdc-result");
    var sRaw = document.getElementById("tdc-start").value;
    var eRaw = document.getElementById("tdc-end").value;
    var startEl = document.getElementById("tdc-start"), endEl = document.getElementById("tdc-end");
    startEl.removeAttribute("aria-invalid"); endEl.removeAttribute("aria-invalid");
    if(!sRaw){ startEl.setAttribute("aria-invalid", "true"); out.innerHTML = '<p class="result-note" role="alert">Please pick a start date and time.</p>'; startEl.focus(); return; }
    if(!eRaw){ endEl.setAttribute("aria-invalid", "true"); out.innerHTML = '<p class="result-note" role="alert">Please pick an end date and time.</p>'; endEl.focus(); return; }
    var start = new Date(sRaw);
    var end = new Date(eRaw);
    if(isNaN(start.getTime())){ startEl.setAttribute("aria-invalid", "true"); out.innerHTML = '<p class="result-note" role="alert">Please enter a valid start date and time.</p>'; startEl.focus(); return; }
    if(isNaN(end.getTime())){ endEl.setAttribute("aria-invalid", "true"); out.innerHTML = '<p class="result-note" role="alert">Please enter a valid end date and time.</p>'; endEl.focus(); return; }
    var overnight = false;
    var overnightBox = document.getElementById("tdc-overnight");
    if(end < start){
      if(overnightBox && overnightBox.checked){
        /* Next calendar day at the same clock time. Never add a fixed
           86400000 ms: on DST nights that shifts the displayed end clock
           time and hides the true elapsed time (F-005). */
        end = new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1,
          end.getHours(), end.getMinutes(), end.getSeconds(), end.getMilliseconds());
        overnight = true;
        if(end < start){
          out.innerHTML = '<p class="result-note" role="alert">The end is more than a day before the start, so even counting it as the next day does not work. Please pick an end date and time that comes after the start.</p>';
          return;
        }
      } else {
        out.innerHTML = '<p class="result-note" role="alert">The end date and time must not precede the start. Select the actual ending date, or use the overnight option when appropriate.</p>';
        return;
      }
    }
    var totalSeconds = Math.round((end - start) / 1000);
    var totalHours = totalSeconds / 3600;
    var totalMinutes = totalSeconds / 60;
    var dur = fmtDuration(totalSeconds);
    var note = (overnight ? '<p class="result-note">End time was earlier than the start time, so it counts as the next calendar day at the same clock time.</p>' : "") +
      '<p class="result-note">This is actual elapsed time in your device time zone, so a daylight saving change inside the span is counted. Total hours and minutes are rounded; seconds are exact.</p>';
    out.innerHTML =
      '<div class="result-grid">' +
      '<div class="result-box"><span class="num">' + dur + '</span><span class="lbl">Duration</span></div>' +
      '<div class="result-box"><span class="num">' + totalHours.toLocaleString(undefined, { maximumFractionDigits: 2 }) + '</span><span class="lbl">Total hours (rounded)</span></div>' +
      '<div class="result-box"><span class="num">' + Math.round(totalMinutes).toLocaleString() + '</span><span class="lbl">Total minutes (rounded)</span></div>' +
      '</div>' +
      '<p class="result-note">From <strong>' + fmtDT(start) + '</strong> to <strong>' + fmtDT(end) + '</strong> is <strong>' + dur + '</strong> (' + totalSeconds.toLocaleString() + ' seconds).</p>' + note;
  }

  function todayStr(offsetDays){
    var d = new Date();
    d.setDate(d.getDate() + (offsetDays || 0));
    var p = function(n){ return String(n).padStart(2, "0"); };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }

  document.getElementById("tdc-btn").addEventListener("click", run);
  document.querySelectorAll(".tdc-pick").forEach(function(btn){
    btn.addEventListener("click", function(){
      var sh = btn.getAttribute("data-sh");
      var eh = btn.getAttribute("data-eh");
      var over = btn.getAttribute("data-overnight") === "1";
      document.getElementById("tdc-start").value = todayStr(0) + "T" + sh;
      document.getElementById("tdc-end").value = todayStr(over ? 1 : 0) + "T" + eh;
      run();
    });
  });
  document.getElementById("tdc-share-btn").addEventListener("click", function(){
    var msg = document.getElementById("tdc-share-msg");
    function done(t){ if(msg){ msg.textContent = t; } }
    var link = window.location.href;
    try{
      var sRaw = document.getElementById("tdc-start").value;
      var eRaw = document.getElementById("tdc-end").value;
      var dtRe = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/;
      if(sRaw && eRaw && dtRe.test(sRaw) && dtRe.test(eRaw)){
        var u = new URL(window.location.href);
        u.searchParams.set("start", sRaw);
        u.searchParams.set("end", eRaw);
        window.history.replaceState(null, "", u.toString());
        link = u.toString();
      }
    }catch(e){}
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(link).then(function(){ done("Link copied!"); }, function(){ done("Copy failed, copy the URL manually."); });
    }else{ done("Copy this page URL to share."); }
  });

  try{
    var startInput = document.getElementById("tdc-start");
    var endInput = document.getElementById("tdc-end");
    startInput.value = todayStr(0) + "T09:00";
    endInput.value = todayStr(0) + "T17:00";
    var qp = new URLSearchParams(window.location.search);
    var qs = qp.get("start"), qe = qp.get("end");
    var dtRe = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/;
    if(qs && dtRe.test(qs)){ startInput.value = qs; }
    if(qe && dtRe.test(qe)){ endInput.value = qe; }
    if(qs || qe){ run(); }
  }catch(e2){}
})();
</script>

{% include related-guides.html %}
