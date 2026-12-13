---
layout: default
last_modified_at: 2026-12-13
meta_title: "Business Days Calculator | Count Working Days"
description: Count business days between two dates. Exclude weekends, US federal holidays and custom days off, with the option to include both start and end dates.
permalink: /business-days-calculator/
breadcrumb: Business Days Calculator
schema: |
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "Business Days Calculator | AgeDateCalc",
        "url": "https://agedatecalc.com/business-days-calculator/",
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
            "name": "Does Saturday count as a business day?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Not in this calculator. It uses a fixed Monday-through-Friday workweek. If your schedule includes Saturday or has a different weekly rest day, the result will not reflect that schedule."
            }
          },
          {
            "@type": "Question",
            "name": "How do I calculate business days in Excel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "If A2 is the start date and B2 is the later end date, use =NETWORKDAYS(A2,B2) to count eligible weekdays including both endpoints. To exclude holidays, enter their observed dates in H2:H20 and use =NETWORKDAYS(A2,B2,H2:H20). To match this calculator's default start-excluded count when B2 is on or after A2, use =IF(B2=A2,0,NETWORKDAYS(A2+1,B2,H2:H20)). See Microsoft's NETWORKDAYS documentation for more details."
            }
          },
          {
            "@type": "Question",
            "name": "Can I use the calculator to estimate shipping or payment deadlines?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, as a planning aid. Verify which days the carrier, bank, or contract considers business days, whether the starting date counts, and whether an order cutoff affects the starting day. This tool counts whole dates, not business hours, and does not determine legally binding deadlines."
            }
          },
          {
            "@type": "Question",
            "name": "Does one business day mean eight working hours?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. A business day is a date within a working schedule. The hours worked on that date depend on the organization and employee. Use the Time Duration Calculator for a calculation between two known clock times."
            }
          },
          {
            "@type": "Question",
            "name": "Why are holidays subtracted fewer than the number of dates I entered?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Only excluded dates that would otherwise count as working days reduce the total. A date outside the selected range or an already excluded weekend does not remove another business day. Check the listed holidays and custom dates for the actual exclusions."
            }
          }
        ]
      }
    ]
  }
related_posts:
  - /blog/how-to-count-days-between-dates/
  - /blog/how-many-days-in-a-year/
---

<section class="hero" style="padding:48px 0 24px">
  <div class="wrap hero-inner">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="{{ '/' | relative_url }}">Home</a> <span>/</span>
      <a href="{{ '/tools/' | relative_url }}">Tools</a> <span>/</span>
      <span>{{ page.breadcrumb }}</span>
    </nav>
    <h1>Business Days <span class="accent">Calculator</span></h1>
    <p class="lead">Find out how many working days are between two dates without counting Saturdays and Sundays. Use this free business days calculator to exclude US federal holidays, add your own days off, and see exactly how many workdays are available for your schedule.</p>
    <p class="byline">By Daniel Carter, Date and Time Editor &amp; Calculator Reviewer. Every result on this page is checked against calendar math. <a href="/team/">How we check our tools</a></p>
    <div class="calc-card">
      <div class="field">
        <label for="bd-start">Start Date</label>
        <input type="date" id="bd-start">
      </div>
      <div class="field">
        <label for="bd-end">End Date</label>
        <input type="date" id="bd-end">
      </div>
      <div class="field">
        <label style="display:flex;align-items:center;gap:8px;font-weight:400"><input type="checkbox" id="bd-include-end" style="width:auto"> Count Both Dates</label>
      </div>
      <div class="field">
        <label style="display:flex;align-items:center;gap:8px;font-weight:400"><input type="checkbox" id="bd-holidays" checked style="width:auto"> Exclude US Federal Holidays</label>
      </div>
      <div class="field">
        <label for="bd-custom">Custom holidays / excluded dates</label>
        <textarea id="bd-custom" rows="3" placeholder="2026-12-28" style="width:100%" aria-describedby="bd-custom-hint"></textarea>
        <p class="result-note" id="bd-custom-hint" style="font-size:.82rem;margin-top:4px">Enter dates in YYYY-MM-DD format, one date per line.</p>
      </div>
      <button class="btn btn-primary btn-block" id="bd-btn" type="button">Count Business Days</button>
      <div id="bd-result" aria-live="polite"></div>
      <p class="result-note" style="font-size:.82rem;margin-top:12px">By default, the count starts on the day after the earlier date and includes the later date. Select Count Both Dates to include the earlier date.</p>
      <p class="result-note"><button type="button" class="btn btn-outline btn-sm" id="bd-share-btn">Copy share link</button> <span id="bd-share-msg" style="font-size:.85rem"></span></p>
    </div>
  </div>
</section>

<div class="prose" markdown="1">

## How to Calculate Business Days Between Two Dates

1. Enter the start and end dates of your period.
2. Choose whether to count both dates or begin counting the day after the start date.
3. Exclude US federal holidays is checked by default. Uncheck it if your schedule does not follow the federal holiday calendar.
4. Enter any additional nonworking dates, such as company closures or personal days off.
5. Calculate business days and check the breakdown to see which dates were excluded.

If you enter the dates in reverse order, the calculator uses the earlier date as the beginning of the range. It returns the number of working days in the period rather than a negative result.

## What Is a Business Day?

For a standard Monday-through-Friday workweek, a business day is a weekday on which the relevant organization operates. Saturdays and Sundays are normally excluded, along with applicable holidays or other scheduled closures. Not every organization follows the same holiday calendar.

This calculator always excludes Saturday and Sunday. With federal holiday exclusion turned off and no custom dates entered, the result is simply the number of weekdays in your selected range.

### Business Days vs. Calendar Days

Calendar days include every date in a period, whether or not anyone is working. Business days exclude dates that are not part of the selected working schedule. A seven-day period containing a full Monday-through-Friday workweek has five weekdays before any holidays are deducted.

To count all elapsed days, including weekends, use the [Date Difference Calculator]({{ '/date-difference-calculator/' | relative_url }}) instead.

## Should You Count the Start Date?

The answer depends on whether the first date represents a day of work or the point from which you begin waiting. If a delivery estimate starts the day after an order is placed, leave Count Both Dates off. If you are counting workdays from the first day of a project through its last day, turn it on.

**Example: January 5 to January 16, 2026**

- Default (start excluded): 11 calendar days, 2 weekend days, 9 business days.
- Count both dates: 12 calendar days, 2 weekend days, 10 business days.

Neither result includes a federal holiday because none falls in that range. The difference is Monday, January 5, which is counted only when both dates are included.

For a same-day calculation, the default result is zero. With both dates counted, a single eligible weekday gives one business day; a Saturday, Sunday, or excluded holiday still gives zero.

## US Business Days Calculator With Federal Holidays

The federal holiday option excludes the standard nationwide US federal holidays on their observed dates. According to the [US Office of Personnel Management (OPM)](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/), most federal employees on a Monday-through-Friday schedule generally observe a Saturday holiday on the preceding Friday and a Sunday holiday on the following Monday.

This means a holiday can affect your workday count even when its official calendar date is on a weekend. For example, Independence Day falls on Saturday, July 4, 2026, and is observed on Friday, July 3, under the standard federal employee schedule.

### An Observed Holiday Can Fall in the Previous Year

New Year's Day 2028 falls on a Saturday, so its standard federal observance is Friday, December 31, 2027. Counting from December 30, 2027, to January 3, 2028, with the start date excluded and federal holidays removed, gives four calendar days, two weekend days, one holiday, and just one business day: Monday, January 3.

Check the official federal holiday schedule for the relevant year when planning a period around a holiday. Special closures and changes to holiday rules may require additional adjustments.

### Are Federal Holidays the Same as Bank or Company Holidays?

Not always. The [Federal Reserve holiday schedule](https://www.federalreserve.gov/aboutthefed/k8.htm), for instance, specifies that its Banks and Branches remain open on the Friday before a Saturday holiday, even though its Board of Governors closes. Private employers, carriers, schools, and state offices may also follow different schedules.

Use the holiday option that matches your situation. If your employer does not follow the federal calendar, leave federal exclusion off and enter the applicable closures as custom dates.

## How to Exclude Your Own Holidays or Days Off

Enter each additional nonworking date in the custom holidays field using the YYYY-MM-DD format. You can use it for a company shutdown, local holiday, scheduled day off, or other full-day closure.

For example, count from December 21 to December 31, 2026, without including December 21. There are 10 calendar days, including two weekend days. Excluding Christmas Day leaves seven business days. If your office also closes on December 28, add 2026-12-28 to the custom field. The result becomes six business days.

A custom date that falls on a weekend is already excluded from the working week. Invalid entries are reported and ignored, so check the result for warnings before using it.

## How Many Business Days Are in a Year?

A calendar year contains 260 to 262 Monday-through-Friday weekdays before holidays are removed, depending on the weekdays on which the year begins and ends and whether it is a leap year. The number of business days depends on which holidays and closures you observe.

For example, January 1 through December 31, 2026, contains 365 calendar days, 104 weekend days, and 261 weekdays. Removing the 11 standard observed US federal holidays leaves 250 business days. Select Count Both Dates when calculating a full calendar year.

To find the number of remaining business days in any month or year, enter today's date as the start and the final date of the period as the end. Leave Count Both Dates off to exclude today, or turn it on if today should also count when it is a working day.

## How Long Are 3, 5, 7, or 10 Business Days?

Five business days often span a full calendar week, while ten business days often span two calendar weeks. The actual elapsed time depends on your starting weekday, whether you include the first date, and which holidays fall inside the period.

For example, starting after Monday, January 5, 2026, and skipping weekends:

- 3 business days later: Thursday, January 8.
- 5 business days later: Monday, January 12.
- 7 business days later: Wednesday, January 14.
- 10 business days later: Monday, January 19, if holidays are counted; Tuesday, January 20, if US federal holidays are excluded.

This tool counts workdays in a date range. To find a date a certain number of business days from a starting date, leave Count Both Dates off, enter an estimated end date, and adjust it until the workday count matches your target. Confirm the chosen end date is itself a business day.

## Frequently Asked Questions

</div>

<div class="faq">
<details>
<summary>Does Saturday count as a business day?</summary>
<p>Not in this calculator. It uses a fixed Monday-through-Friday workweek. If your schedule includes Saturday or has a different weekly rest day, the result will not reflect that schedule.</p>
</details>
<details>
<summary>How do I calculate business days in Excel?</summary>
<p>If A2 is the start date and B2 is the later end date, use =NETWORKDAYS(A2,B2) to count eligible weekdays including both endpoints. To exclude holidays, enter their observed dates in H2:H20 and use =NETWORKDAYS(A2,B2,H2:H20). To match this calculator's default start-excluded count when B2 is on or after A2, use =IF(B2=A2,0,NETWORKDAYS(A2+1,B2,H2:H20)). See <a href="https://support.microsoft.com/en-us/excel/functions/networkdays-function">Microsoft's NETWORKDAYS documentation</a> for more details.</p>
</details>
<details>
<summary>Can I use the calculator to estimate shipping or payment deadlines?</summary>
<p>Yes, as a planning aid. Verify which days the carrier, bank, or contract considers business days, whether the starting date counts, and whether an order cutoff affects the starting day. This tool counts whole dates, not business hours, and does not determine legally binding deadlines.</p>
</details>
<details>
<summary>Does one business day mean eight working hours?</summary>
<p>No. A business day is a date within a working schedule. The hours worked on that date depend on the organization and employee. Use the <a href="{{ '/time-duration-calculator/' | relative_url }}">Time Duration Calculator</a> for a calculation between two known clock times.</p>
</details>
<details>
<summary>Why are holidays subtracted fewer than the number of dates I entered?</summary>
<p>Only excluded dates that would otherwise count as working days reduce the total. A date outside the selected range or an already excluded weekend does not remove another business day. Check the listed holidays and custom dates for the actual exclusions.</p>
</details>
</div>

<div class="wrap">
<h2>Related Date and Time Calculators</h2>
<div class="tools-grid tools-grid-4">
  <a class="tool-card" href="{{ '/date-difference-calculator/' | relative_url }}">
    <div class="tool-icon">📅</div>
    <h3>Date Difference Calculator</h3>
    <p>Count all calendar days between two dates.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/days-from-today-calculator/' | relative_url }}">
    <div class="tool-icon">📆</div>
    <h3>Days From Today Calculator</h3>
    <p>Find a date a given number of calendar days before or after today.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/time-duration-calculator/' | relative_url }}">
    <div class="tool-icon">⏱️</div>
    <h3>Time Duration Calculator</h3>
    <p>Calculate elapsed time between two clock times.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
</div>
</div>

<script>
(function(){
  "use strict";
  var DAY = 86400000;

  function nthWeekday(year, month, weekday, n){
    var d = new Date(year, month, 1);
    var delta = (weekday - d.getDay() + 7) % 7;
    return new Date(year, month, 1 + delta + 7 * (n - 1));
  }
  function lastWeekday(year, month, weekday){
    var d = new Date(year, month + 1, 0);
    var delta = (d.getDay() - weekday + 7) % 7;
    return new Date(year, month, d.getDate() - delta);
  }
  function observed(d){
    var wd = d.getDay();
    if(wd === 6){ return new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1); }
    if(wd === 0){ return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); }
    return d;
  }
  function fedHolidays(year){
    var list = [];
    function add(name, d){ list.push({ name: name, date: observed(d) }); }
    add("New Year's Day", new Date(year, 0, 1));
    add("Martin Luther King Jr. Day", nthWeekday(year, 0, 1, 3));
    add("Presidents' Day", nthWeekday(year, 1, 1, 3));
    add("Memorial Day", lastWeekday(year, 4, 1));
    add("Juneteenth", new Date(year, 5, 19));
    add("Independence Day", new Date(year, 6, 4));
    add("Labor Day", nthWeekday(year, 8, 1, 1));
    add("Columbus Day", nthWeekday(year, 9, 1, 2));
    add("Veterans Day", new Date(year, 10, 11));
    add("Thanksgiving", nthWeekday(year, 10, 4, 4));
    add("Christmas Day", new Date(year, 11, 25));
    return list;
  }
  function holidayMap(y1, y2){
    var map = {};
    for(var y = y1; y <= y2; y++){
      fedHolidays(y).forEach(function(h){
        map[h.date.toDateString()] = h.name;
      });
    }
    return map;
  }
  function fmtDate(d){
    return d.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  }
  function fmtShort(d){
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function run(){
    var out = document.getElementById("bd-result");
    var s = document.getElementById("bd-start").value;
    var e = document.getElementById("bd-end").value;
    if(!s || !e){ out.innerHTML = '<p class="result-note\" role=\"alert">Please pick both dates.</p>'; return; }
    var d1 = new Date(s + "T00:00:00"), d2 = new Date(e + "T00:00:00");
    if(isNaN(d1) || isNaN(d2)){ out.innerHTML = '<p class="result-note\" role=\"alert">Please enter valid dates.</p>'; return; }
    if(d2 < d1){ var t = d1; d1 = d2; d2 = t; }
    var inc = document.getElementById("bd-include-end").checked;
    var exclHol = document.getElementById("bd-holidays").checked;
    var customMap = {};
    var invalidCustom = [];
    var customRaw = document.getElementById("bd-custom").value || "";
    customRaw.split(/\r?\n/).forEach(function(line){
      var t = line.trim();
      if(!t){ return; }
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
      if(!m){ if(invalidCustom.indexOf(t) === -1){ invalidCustom.push(t); } return; }
      var cd = new Date(t + "T00:00:00");
      if(isNaN(cd) || cd.getFullYear() !== +m[1] || cd.getMonth() !== +m[2] - 1 || cd.getDate() !== +m[3]){ if(invalidCustom.indexOf(t) === -1){ invalidCustom.push(t); } return; }
      customMap[cd.toDateString()] = cd;
    });
    var hols = holidayMap(d1.getFullYear() - 1, d2.getFullYear() + 1);
    var calDays = Math.round((d2 - d1) / DAY) + (inc ? 1 : 0);
    var business = 0, weekend = 0, holCount = 0, holList = [], customList = [];
    var cur = new Date(d1);
    if(!inc){ cur.setDate(cur.getDate() + 1); }
    while(cur <= d2){
      var wd = cur.getDay();
      if(wd === 0 || wd === 6){ weekend += 1; }
      else if(exclHol && hols[cur.toDateString()]){
        holCount += 1;
        holList.push({ name: hols[cur.toDateString()], date: new Date(cur) });
      }
      else if(customMap[cur.toDateString()]){
        holCount += 1;
        customList.push(new Date(cur));
      }
      else { business += 1; }
      cur.setDate(cur.getDate() + 1);
    }
    var holHtml = "";
    if(exclHol){
      if(holList.length){
        holHtml = '<p class="result-note">Holidays subtracted: <strong>' + holList.map(function(h){ return h.name + " (" + fmtShort(h.date) + ")"; }).join(", ") + '</strong>.</p>';
      } else {
        holHtml = '<p class="result-note">No US federal holidays fall in this range.</p>';
      }
    } else {
      holHtml = '<p class="result-note">US federal holidays were not subtracted (option off).</p>';
    }
    if(customList.length){
      holHtml += '<p class="result-note">Custom dates excluded: <strong>' + customList.map(function(d){ return fmtShort(d); }).join(", ") + '</strong>.</p>';
    }
    if(invalidCustom.length){
      holHtml += '<p class="result-note">Not valid dates, so ignored: <strong>' + invalidCustom.map(function(x){ return x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }).join(", ") + '</strong>. Use YYYY-MM-DD, one date per line.</p>';
    }
    out.innerHTML =
      '<div class="result-grid">' +
      '<div class="result-box"><span class="num">' + business.toLocaleString() + '</span><span class="lbl">Business Days</span></div>' +
      '<div class="result-box"><span class="num">' + calDays.toLocaleString() + '</span><span class="lbl">Calendar Days</span></div>' +
      '<div class="result-box"><span class="num">' + weekend.toLocaleString() + '</span><span class="lbl">Weekend Days</span></div>' +
      '<div class="result-box"><span class="num">' + holCount.toLocaleString() + '</span><span class="lbl">Holidays Subtracted</span></div>' +
      '</div>' +
      '<p class="result-note">From <strong>' + fmtDate(d1) + '</strong> to <strong>' + fmtDate(d2) + '</strong>' + (inc ? ' (both dates counted)' : '') + '.</p>' +
      holHtml;
  }

  document.getElementById("bd-btn").addEventListener("click", run);
  document.getElementById("bd-share-btn").addEventListener("click", function(){
    var msg = document.getElementById("bd-share-msg");
    function done(t){ if(msg){ msg.textContent = t; } }
    var link = window.location.href;
    try{
      var s = document.getElementById("bd-start").value;
      var e = document.getElementById("bd-end").value;
      if(s && e && /^\d{4}-\d{2}-\d{2}$/.test(s) && /^\d{4}-\d{2}-\d{2}$/.test(e)){
        var u = new URL(window.location.href);
        u.searchParams.set("from", s); u.searchParams.set("to", e);
        if(document.getElementById("bd-include-end").checked){ u.searchParams.set("inc", "1"); } else { u.searchParams.delete("inc"); }
        if(!document.getElementById("bd-holidays").checked){ u.searchParams.set("nohol", "1"); } else { u.searchParams.delete("nohol"); }
        window.history.replaceState(null, "", u.toString());
        link = u.toString();
      }
    }catch(e2){}
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(link).then(function(){ done("Link copied!"); }, function(){ done("Copy failed, copy the URL manually."); });
    }else{ done("Copy this page URL to share."); }
  });

  try{
    var qp = new URLSearchParams(window.location.search);
    var qfrom = qp.get("from"), qto = qp.get("to");
    var dateRe = /^\d{4}-\d{2}-\d{2}$/;
    if(qfrom && qto && dateRe.test(qfrom) && dateRe.test(qto)){
      document.getElementById("bd-start").value = qfrom;
      document.getElementById("bd-end").value = qto;
      if(qp.get("inc") === "1"){ document.getElementById("bd-include-end").checked = true; }
      if(qp.get("nohol") === "1"){ document.getElementById("bd-holidays").checked = false; }
      run();
    }
  }catch(e3){}
})();
</script>

{% include related-guides.html %}
