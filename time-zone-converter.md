---
layout: default
last_modified_at: 2026-12-13
meta_title: "Time Zone Converter | Convert Time Between Cities"
description: Convert time between US and world time zones for any selected date. Check local times and date changes, account for daylight saving, and share your result.
permalink: /time-zone-converter/
breadcrumb: Time Zone Converter
schema: |
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "Time Zone Converter | AgeDateCalc",
        "url": "https://agedatecalc.com/time-zone-converter/",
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
            "name": "What is the difference between EST and ET?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "EST means Eastern Standard Time (UTC-05:00). Eastern Time, or ET, is a general regional label that may refer to either EST or EDT depending on the date. The same distinction applies to Pacific Time (PT), Central Time (CT), and Mountain Time (MT)."
            }
          },
          {
            "@type": "Question",
            "name": "Why should I choose a city instead of a time zone abbreviation?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Abbreviations can be ambiguous. CST can refer to Central Standard Time in North America or China Standard Time. IST can refer to India, Ireland, or Israel. A named location is a better choice when it is available because it identifies the intended regional time rules."
            }
          },
          {
            "@type": "Question",
            "name": "Is 12:00 AM midnight or noon?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "12:00 AM is midnight at the beginning of the stated date. 12:00 PM is noon. In the 24-hour format, they are 00:00 and 12:00, respectively."
            }
          },
          {
            "@type": "Question",
            "name": "Can a time zone conversion change the date?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. If the destination time crosses midnight, it can be on the preceding or following date. Always check the full converted date when sharing meeting details or booking travel."
            }
          },
          {
            "@type": "Question",
            "name": "Can I use the converter as a world clock?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can compare the local time in two supported locations for a chosen moment. A live world clock, by contrast, continuously displays the current time in one or more locations."
            }
          },
          {
            "@type": "Question",
            "name": "Does a time zone converter calculate how long a flight or meeting lasts?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Not by itself. Time zone conversion identifies the same instant in different places. Convert both endpoints to UTC, then subtract their full UTC dates and times using a UTC-aware calculation or a spreadsheet. If you use a local-time duration tool, make sure its input time zone is UTC; otherwise a daylight saving transition could change the result."
            }
          }
        ]
      }
    ]
  }
related_posts:
  - /blog/time-zones-explained/
  - /blog/when-does-daylight-saving-time-end/
  - /blog/am-pm-vs-24-hour-clock/
---

<section class="hero" style="padding:48px 0 24px">
  <div class="wrap hero-inner">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="{{ '/' | relative_url }}">Home</a> <span>/</span>
      <a href="{{ '/tools/' | relative_url }}">Tools</a> <span>/</span>
      <span>{{ page.breadcrumb }}</span>
    </nav>
    <h1>Time Zone <span class="accent">Converter</span></h1>
    <p class="lead">What time will it be in another city when your meeting, flight, or event begins? Use this free online time zone converter to find the equivalent local date and time in another location. Choose your starting time and the two time zones to compare, including places that follow different daylight saving schedules.</p>
    <p class="byline">By Daniel Carter, Date and Time Editor &amp; Calculator Reviewer. Every result on this page is checked against calendar math. <a href="/team/">How we check our tools</a></p>
    <div class="calc-card">
      <div class="field">
        <label for="tz-datetime">Date and time <span style="font-weight:400;color:var(--muted)">(in the From time zone)</span></label>
        <input type="datetime-local" id="tz-datetime" aria-describedby="tz-prefill-note">
        <p class="result-note" id="tz-prefill-note" style="font-size:.82rem;margin-top:4px"></p>
      </div>
      <div class="field">
        <label for="tz-from">From time zone</label>
        <select id="tz-from"></select>
      </div>
      <button class="btn btn-outline btn-block" id="tz-swap" type="button" style="margin-bottom:16px">Swap zones</button>
      <div class="field">
        <label for="tz-to">To time zone</label>
        <select id="tz-to"></select>
      </div>
      <button class="btn btn-primary btn-block" id="tz-btn" type="button">Convert Time</button>
      <div id="tz-result" aria-live="polite"></div>
    </div>
  </div>
</section>

<div class="prose" markdown="1">

## How to Convert Time Zones Online

1. The field is prefilled with the current local time in the From time zone and labeled accordingly. Edit it to convert another time. Your manual edits are not overwritten by automatic prefill updates.
2. Select the city or time zone where that time applies in the From field.
3. Select the destination city or time zone in the To field.
4. Select Convert Time and read both the date and time in the result. The destination may be on a different calendar day.

For example, a meeting scheduled for 9:00 AM in Los Angeles on January 15, 2026, takes place at 12:00 PM in New York on the same date. Use Copy share link to send the conversion to someone else. Invalid or missing share parameters may be ignored or use defaults. After opening a link, confirm that both locations and the date and time match the original event.

## US Time Zone Converter: Pacific, Mountain, Central, and Eastern Time

Most conversions within the contiguous United States are straightforward during periods when both locations follow the same daylight saving schedule. Use these common examples for Los Angeles, Denver, Chicago, and New York.

**Common conversions**

- Pacific to Eastern time (PST to EST or PDT to EDT): add 3 hours. 9:00 AM in Los Angeles is 12:00 PM in New York.
- Pacific to Central time (PST to CST or PDT to CDT): add 2 hours. 9:00 AM in Los Angeles is 11:00 AM in Chicago.
- Central to Eastern time (CST to EST or CDT to EDT): add 1 hour. 9:00 AM in Chicago is 10:00 AM in New York.
- Mountain to Eastern time (MST to EST or MDT to EDT): add 2 hours. 9:00 AM in Denver is 11:00 AM in New York.

To convert Eastern to Pacific or Eastern to Central time, reverse the direction of the calculation. These differences apply when both locations are on standard time or both are on daylight time. Around clock changes, the gap may differ for a few hours.

Phoenix is an important exception. It stays on Mountain Standard Time throughout the year, while Denver observes daylight saving time. On July 15, 2026, 9:00 AM in Phoenix is 12:00 PM in New York. Select Phoenix rather than Denver when converting a time in Phoenix.

## UTC, GMT, and International Time Conversions

Coordinated Universal Time (UTC) is the reference used to express local time offsets. For example, Eastern Standard Time is five hours behind UTC, written as UTC-05:00. Eastern Daylight Time is four hours behind UTC, or UTC-04:00.

### UTC to Eastern Time

For a location such as New York, subtract five hours from UTC during standard time and four hours during daylight time. At 2:00 PM UTC on January 15, 2026, it is 9:00 AM EST in New York. At the same UTC time on July 15, 2026, it is 10:00 AM EDT.

### GMT to Eastern Time

GMT and UTC have the same offset for ordinary civil-time conversions. However, London does not use GMT throughout the year. London is on British Summer Time (BST), UTC+01:00, during its daylight saving period. Choose London if you mean the local time in the UK, rather than treating GMT as a year-round synonym for London time.

### Eastern Time to India Standard Time (IST)

India Standard Time is UTC+05:30. To convert a fixed EST time to India Standard Time, add 10 hours and 30 minutes. From EDT, add 9 hours and 30 minutes. For example, 9:00 AM in New York is 7:30 PM in India on January 15, 2026, and 6:30 PM on July 15, 2026.

India Standard Time and other fractional-hour zones are not available in the current converter's zone list. Use this manual reference for IST rather than choosing a city with a different UTC offset.

## Why the Date Matters: Daylight Saving Time

The time difference between two cities is not necessarily constant. Many locations change their clocks seasonally, and different countries may change on different dates. Under current US rules, most participating locations move their clocks forward on the second Sunday of March and back on the first Sunday of November. See [NIST's daylight saving time rules](https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst) for details and exceptions.

The UK changes its clocks on the last Sundays of March and October, according to the [UK government's clock-change schedule](https://www.gov.uk/when-do-the-clocks-change). Because those dates differ from the US schedule, New York and London sometimes have a four-hour difference instead of their usual five-hour difference.

**Example: New York to London at 9:00 AM**

- January 15, 2026: 2:00 PM in London (GMT).
- March 20, 2026: 1:00 PM in London (GMT).
- July 15, 2026: 2:00 PM in London (BST).

These are fixed-date examples, not a live time display. Always choose the actual date of your event, especially when scheduling a recurring meeting across a daylight saving transition.

### Skipped and Repeated Local Times

When clocks move forward, some local times do not exist. In New York on March 8, 2026, clocks jumped from 2:00 AM to 3:00 AM, so 2:30 AM was skipped. If you encounter a nonexistent-time warning, choose a valid time and check the transition schedule for the selected location.

When clocks move back, a local time may occur twice. For example, 1:30 AM in New York on November 1, 2026, can refer to either 5:30 AM UTC (EDT) or 6:30 AM UTC (EST). The converter provides a choice between the two occurrences in this situation. Select the one that matches your event's actual time.

## How Time Zone Conversion Works

To convert between two local times, first identify the UTC offset of the starting location for the relevant date and instant. Subtract that offset to find the corresponding UTC time, then add the destination location's offset for the same instant. This converts a single moment into its local clock reading in another place.

For example, 11:00 PM UTC on December 13, 2026, is 12:00 PM in Auckland on December 14, because Auckland is on UTC+13:00 on that date. Pay attention to the converted date as well as the hour, especially for overnight travel and international calls.

Governments can revise time zone boundaries, offsets, and daylight saving rules. The [IANA Time Zone Database](https://www.iana.org/time-zones) maintains information about these changes. For important future bookings or historical dates, verify the applicable local rules and use an up-to-date device and browser.

## Frequently Asked Questions

</div>

<div class="faq">
<details>
<summary>What is the difference between EST and ET?</summary>
<p>EST means Eastern Standard Time (UTC-05:00). Eastern Time, or ET, is a general regional label that may refer to either EST or EDT depending on the date. The same distinction applies to Pacific Time (PT), Central Time (CT), and Mountain Time (MT).</p>
</details>
<details>
<summary>Why should I choose a city instead of a time zone abbreviation?</summary>
<p>Abbreviations can be ambiguous. CST can refer to Central Standard Time in North America or China Standard Time. IST can refer to India, Ireland, or Israel. A named location is a better choice when it is available because it identifies the intended regional time rules.</p>
</details>
<details>
<summary>Is 12:00 AM midnight or noon?</summary>
<p>12:00 AM is midnight at the beginning of the stated date. 12:00 PM is noon. In the 24-hour format, they are 00:00 and 12:00, respectively.</p>
</details>
<details>
<summary>Can a time zone conversion change the date?</summary>
<p>Yes. If the destination time crosses midnight, it can be on the preceding or following date. Always check the full converted date when sharing meeting details or booking travel.</p>
</details>
<details>
<summary>Can I use the converter as a world clock?</summary>
<p>You can compare the local time in two supported locations for a chosen moment. A live world clock, by contrast, continuously displays the current time in one or more locations.</p>
</details>
<details>
<summary>Does a time zone converter calculate how long a flight or meeting lasts?</summary>
<p>Not by itself. Time zone conversion identifies the same instant in different places. Convert both endpoints to UTC, then subtract their full UTC dates and times using a UTC-aware calculation or a spreadsheet. If you use a local-time duration tool, make sure its input time zone is UTC; otherwise a daylight saving transition could change the result.</p>
</details>
</div>

<div class="wrap">
<h2>Related Date and Time Tools</h2>
<div class="tools-grid tools-grid-4">
  <a class="tool-card" href="{{ '/time-duration-calculator/' | relative_url }}">
    <div class="tool-icon">⏱️</div>
    <h3>Time Duration Calculator</h3>
    <p>Calculate the difference between two clock times.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/date-difference-calculator/' | relative_url }}">
    <div class="tool-icon">📅</div>
    <h3>Date Difference Calculator</h3>
    <p>Count calendar days between two dates.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/countdown-timer/' | relative_url }}">
    <div class="tool-icon">⏳</div>
    <h3>Countdown Timer</h3>
    <p>Count down to a future date and time.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
</div>
</div>

<script>
(function(){
  "use strict";
  var zones = [
    ["UTC", "UTC"],
    ["New York (EST/EDT)", "America/New_York"],
    ["Chicago (CST/CDT)", "America/Chicago"],
    ["Denver (MST/MDT)", "America/Denver"],
    ["Los Angeles (PST/PDT)", "America/Los_Angeles"],
    ["Phoenix (MST, no DST)", "America/Phoenix"],
    ["Toronto (EST/EDT)", "America/Toronto"],
    ["Sao Paulo (BRT)", "America/Sao_Paulo"],
    ["London (GMT/BST)", "Europe/London"],
    ["Paris (CET/CEST)", "Europe/Paris"],
    ["Berlin (CET/CEST)", "Europe/Berlin"],
    ["Moscow (MSK)", "Europe/Moscow"],
    ["Sydney (AEDT/AEST)", "Australia/Sydney"],
    ["Honolulu (HST, no DST)", "Pacific/Honolulu"],
    ["Anchorage (AKST/AKDT)", "America/Anchorage"],
    ["Mexico City (CST)", "America/Mexico_City"],
    ["Bogota (COT)", "America/Bogota"],
    ["Buenos Aires (ART)", "America/Argentina/Buenos_Aires"],
    ["Dublin (GMT/IST)", "Europe/Dublin"],
    ["Madrid (CET/CEST)", "Europe/Madrid"],
    ["Rome (CET/CEST)", "Europe/Rome"],
    ["Amsterdam (CET/CEST)", "Europe/Amsterdam"],
    ["Athens (EET/EEST)", "Europe/Athens"],
    ["Auckland (NZST/NZDT)", "Pacific/Auckland"],
    ["Melbourne (AEST/AEDT)", "Australia/Melbourne"]
  ];

  var fromSel = document.getElementById("tz-from");
  var toSel = document.getElementById("tz-to");
  zones.forEach(function(z, i){
    var o1 = document.createElement("option"); o1.value = z[1]; o1.textContent = z[0]; fromSel.appendChild(o1);
    var o2 = document.createElement("option"); o2.value = z[1]; o2.textContent = z[0]; toSel.appendChild(o2);
  });
  fromSel.selectedIndex = 1; // New York default
  toSel.selectedIndex = 8; // London default

  document.getElementById("tz-swap").addEventListener("click", function(){
    var tmp = fromSel.value;
    fromSel.value = toSel.value;
    toSel.value = tmp;
    if(!tzManual){ prefillNow(); }
    if(document.getElementById("tz-datetime").value){ document.getElementById("tz-btn").click(); }
  });

  /* Pre-fill with the current time in the From zone, not device wall time
     mislabelled as From-zone time (F-004). If the user edits the field,
     it is manual and is never overwritten, including at midnight. */
  var tzManual = false;
  function pad2(n){ return (n < 10 ? "0" : "") + n; }
  function prefillNow(){
    var w = wallPartsInZone(new Date(), fromSel.value);
    document.getElementById("tz-datetime").value =
      w.y + "-" + pad2(w.mo) + "-" + pad2(w.d) + "T" + pad2(w.h) + ":" + pad2(w.mi);
    var note = document.getElementById("tz-prefill-note");
    if(note){
      note.textContent = "The date and time are prefilled using the selected From time zone. Edit the value to convert another date or time.";
    }
  }
  document.getElementById("tz-datetime").addEventListener("input", function(){ tzManual = true; });
  fromSel.addEventListener("change", function(){ if(!tzManual){ prefillNow(); } });
  prefillNow();
  /* Midnight change: refresh an untouched pre-fill for the new day. */
  var tzLastDate = new Date().toDateString();
  setInterval(function(){
    var todayStr = new Date().toDateString();
    if(todayStr !== tzLastDate){
      tzLastDate = todayStr;
      if(!tzManual){ prefillNow(); }
    }
  }, 30000);

  function convertInZone(date, tz){
    return date.toLocaleString("en-US", {
      timeZone: tz, weekday: "long", year: "numeric", month: "long",
      day: "numeric", hour: "2-digit", minute: "2-digit", hour12: true
    });
  }

  /* Offset of a zone (minutes) at a given instant, via Intl */
  function zoneOffsetMinutes(tz, date){
    var dtf = new Intl.DateTimeFormat("en-US", {
      timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
    });
    var parts = {};
    dtf.formatToParts(date).forEach(function(p){ parts[p.type] = p.value; });
    var asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, (+parts.hour) % 24, +parts.minute, +parts.second);
    return Math.round((asUtc - date.getTime()) / 60000);
  }

  /* Wall-clock components of an instant, as shown in a zone */
  function wallPartsInZone(date, tz){
    var dtf = new Intl.DateTimeFormat("en-US", {
      timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hour12: false
    });
    var parts = {};
    dtf.formatToParts(date).forEach(function(p){ parts[p.type] = p.value; });
    return { y: +parts.year, mo: +parts.month, d: +parts.day, h: (+parts.hour) % 24, mi: +parts.minute };
  }

  function fmtOffset(mins){
    var sign = mins < 0 ? "-" : "+";
    var abs = Math.abs(mins);
    var h = Math.floor(abs / 60), m = abs % 60;
    return "UTC" + sign + h + (m ? ":" + (m < 10 ? "0" : "") + m : "");
  }

  function zoneTimeLabel(utc, tz){
    return utc.toLocaleTimeString("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit", timeZoneName: "short" });
  }

  /* Resolve wall-clock components in a zone to UTC instant(s).
     Returns { status: "ok", utc, offsetMinutes } for a normal time,
     { status: "gap" } when the time never happens (spring-forward hour),
     { status: "ambiguous", candidates: [{ utc, offsetMinutes }] } when it happens twice. */
  function resolveWallTime(y, mo, d, h, mi, tz){
    var guess = Date.UTC(y, mo - 1, d, h, mi);
    var offsets = [];
    [-12, -6, 0, 6, 12].forEach(function(dh){
      var off = zoneOffsetMinutes(tz, new Date(guess + dh * 3600000));
      if(offsets.indexOf(off) === -1){ offsets.push(off); }
    });
    var found = [];
    offsets.forEach(function(off){
      var utc = new Date(guess - off * 60000);
      var w = wallPartsInZone(utc, tz);
      if(w.y === y && w.mo === mo && w.d === d && w.h === h && w.mi === mi){
        if(found.every(function(f){ return f.utc.getTime() !== utc.getTime(); })){
          found.push({ utc: utc, offsetMinutes: off });
        }
      }
    });
    found.sort(function(a, b){ return a.utc - b.utc; });
    if(found.length === 0){ return { status: "gap" }; }
    if(found.length === 1){ return { status: "ok", utc: found[0].utc, offsetMinutes: found[0].offsetMinutes }; }
    return { status: "ambiguous", candidates: found };
  }

  /* Actual skipped interval for a gap time, from the zone transition.
     Finds the instant the offset changes near the entered wall time, then
     derives the first skipped and first valid wall times. No hardcoded
     US hours, so London and Dublin report 1:00 AM to 2:00 AM. */
  function gapInfo(y, mo, d, h, mi, tz){
    var guess = Date.UTC(y, mo - 1, d, h, mi);
    var start = guess - 18 * 3600000, end = guess + 18 * 3600000;
    var prevT = start, prevOff = zoneOffsetMinutes(tz, new Date(start));
    var trans = null, offBefore = null, offAfter = null;
    for(var t = start + 900000; t <= end; t += 900000){
      var off = zoneOffsetMinutes(tz, new Date(t));
      if(off !== prevOff){
        var lo = prevT, hi = t;
        while(hi - lo > 60000){
          var mid = lo + Math.floor((hi - lo) / 2);
          if(zoneOffsetMinutes(tz, new Date(mid)) === prevOff){ lo = mid; } else { hi = mid; }
        }
        trans = Math.round(hi / 60000) * 60000; offBefore = prevOff; offAfter = zoneOffsetMinutes(tz, new Date(hi));
        break;
      }
      prevT = t; prevOff = off;
    }
    if(trans === null){ return null; }
    function wallLabel(ms){
      var w = new Date(ms);
      var hh = w.getUTCHours(), mm = w.getUTCMinutes();
      var ampm = hh >= 12 ? "PM" : "AM";
      var h12 = hh % 12; if(h12 === 0){ h12 = 12; }
      return h12 + ":" + pad2(mm) + " " + ampm;
    }
    var gapStartWall = trans + offBefore * 60000;
    var gapEndWall = trans + offAfter * 60000;
    if(gapEndWall < gapStartWall){ var tmp = gapStartWall; gapStartWall = gapEndWall; gapEndWall = tmp; }
    var lastSkipped = gapEndWall - 60000;
    return {
      startLabel: wallLabel(gapStartWall),
      endLabel: wallLabel(gapEndWall),
      lastSkippedLabel: wallLabel(lastSkipped),
      beforeLabel: wallLabel(gapStartWall - 30 * 60000),
      afterLabel: wallLabel(gapEndWall + 30 * 60000)
    };
  }

  function showConversion(d){
    var out = document.getElementById("tz-result");
    var from = fromSel.value, to = toSel.value;
    var fromName = fromSel.options[fromSel.selectedIndex].text;
    var toName = toSel.options[toSel.selectedIndex].text;
    out.innerHTML =
      '<div class="result-box" style="margin-top:16px;text-align:left">' +
      '<p style="margin-bottom:8px"><span style="color:var(--muted);font-size:.85rem">Source local date and time</span><br><strong>' + convertInZone(d, from) + '</strong><br><span style="color:var(--muted);font-size:.9rem">' + fromName + '</span></p>' +
      '<p style="font-size:1.4rem;text-align:center;margin:4px 0">↓</p>' +
      '<p><span style="color:var(--muted);font-size:.85rem">Destination local date and time</span><br><strong>' + convertInZone(d, to) + '</strong><br><span style="color:var(--muted);font-size:.9rem">' + toName + '</span></p>' +
      '</div>' +
      '<p class="result-note" style="margin-top:12px"><button type="button" class="btn btn-outline btn-sm" id="tz-share-btn">Copy share link</button> <span id="tz-share-msg" style="font-size:.85rem"></span></p>';
    var tzShare = document.getElementById("tz-share-btn");
    if(tzShare){
      tzShare.addEventListener("click", function(){
        var msg = document.getElementById("tz-share-msg");
        function done(t){ if(msg){ msg.textContent = t; } }
        var link = window.location.href;
        try{
          var u = new URL(window.location.href);
          u.searchParams.set("from", fromSel.value); u.searchParams.set("to", toSel.value);
          var atVal = document.getElementById("tz-datetime").value;
          if(atVal){ u.searchParams.set("at", atVal); }
          window.history.replaceState(null, "", u.toString());
          link = u.toString();
        }catch(e){}
        if(navigator.clipboard && navigator.clipboard.writeText){
          navigator.clipboard.writeText(link).then(function(){ done("Link copied!"); }, function(){ done("Copy failed, copy the URL manually."); });
        }else{ done("Copy this page URL to share."); }
      });
    }
  }

  document.getElementById("tz-btn").addEventListener("click", function(){
    var out = document.getElementById("tz-result");
    var val = document.getElementById("tz-datetime").value;
    var dtEl = document.getElementById("tz-datetime");
    dtEl.removeAttribute("aria-invalid");
    if(!val){ dtEl.setAttribute("aria-invalid", "true"); out.innerHTML = '<p class="result-note" role="alert">Please select a date and time.</p>'; dtEl.focus(); return; }
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(val);
    if(!m || +m[2] < 1 || +m[2] > 12 || +m[3] < 1 || +m[3] > 31 || +m[4] > 23 || +m[5] > 59){
      dtEl.setAttribute("aria-invalid", "true");
      out.innerHTML = '<p class="result-note" role="alert">Please enter a valid date and time.</p>';
      dtEl.focus();
      return;
    }
    var from = fromSel.value, to = toSel.value;
    var fromName = fromSel.options[fromSel.selectedIndex].text;
    /* The entered time is in the FROM zone, not the device zone */
    var res = resolveWallTime(+m[1], +m[2], +m[3], +m[4], +m[5], from);
    if(res.status === "gap"){
      /* setUTCFullYear handles years 0-99 exactly; the Date constructor would map them to 1900-1999. */
      var gapD = new Date(0);
      gapD.setUTCFullYear(+m[1], +m[2] - 1, +m[3], 12);
      var gapDate = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][gapD.getUTCDay()] +
        ", " + ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][+m[2] - 1] +
        " " + (+m[3]) + ", " + m[1];
      var gi = gapInfo(+m[1], +m[2], +m[3], +m[4], +m[5], from);
      if(gi){
        out.innerHTML = '<p class="result-note" role="alert"><strong>That time does not exist in ' + fromName + '.</strong> Clocks spring forward on ' + gapDate + ', jumping from ' + gi.startLabel + ' to ' + gi.endLabel + ', so every time from ' + gi.startLabel + ' to ' + gi.lastSkippedLabel + ' is skipped that day. Try ' + gi.beforeLabel + ' or ' + gi.afterLabel + ' instead.</p>';
      }else{
        out.innerHTML = '<p class="result-note" role="alert"><strong>That time does not exist in ' + fromName + '.</strong> It falls in the skipped hour when clocks spring forward on ' + gapDate + '. Try a time at least one hour earlier or later.</p>';
      }
      return;
    }
    if(res.status === "ambiguous"){
      var btns = res.candidates.map(function(c, i){
        var label = (i === 0 ? "First occurrence" : "Second occurrence") + ": " + zoneTimeLabel(c.utc, from) +
          " (" + fmtOffset(c.offsetMinutes) + "), " + c.utc.toISOString().slice(11, 16) + " UTC";
        return '<button type="button" class="btn btn-outline btn-sm" data-utc="' + c.utc.getTime() + '">' + label + '</button>';
      }).join(" ");
      out.innerHTML = '<p class="result-note"><strong>That time happens twice in ' + fromName + '.</strong> Choose the first or second occurrence, identified by its UTC offset and equivalent UTC time.</p>' +
        '<p style="display:flex;flex-wrap:wrap;gap:8px">' + btns + '</p>';
      return;
    }
    showConversion(res.utc);
  });

  /* Choice buttons for ambiguous times carry their UTC instant in data-utc */
  document.getElementById("tz-result").addEventListener("click", function(e){
    var t = e.target;
    var utcMs = t && t.getAttribute ? t.getAttribute("data-utc") : null;
    if(utcMs){ showConversion(new Date(+utcMs)); }
  });

  try{
    var qsp = new URLSearchParams(window.location.search);
    var qfrom = qsp.get("from"), qto = qsp.get("to"), qat = qsp.get("at");
    var validZones = zones.map(function(z){ return z[1]; });
    if(qfrom && validZones.indexOf(qfrom) !== -1){ fromSel.value = qfrom; }
    if(qto && validZones.indexOf(qto) !== -1){ toSel.value = qto; }
    if(qat && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(qat)){ document.getElementById("tz-datetime").value = qat; tzManual = true; var pn = document.getElementById("tz-prefill-note"); if(pn){ pn.textContent = "Time from the shared link, in the From time zone."; } }
    if(qfrom || qto){ document.getElementById("tz-btn").click(); }
  }catch(e2){}
})();
</script>

{% include related-guides.html %}
