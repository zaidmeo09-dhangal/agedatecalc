---
layout: default
last_modified_at: 2026-12-07
title: Countdown Timer - Online Countdown to Any Date
meta_title: "Countdown Timer Online: Count Down to Any Date and Time"
description: Start a free live countdown to any date and time. Track birthdays, exams, holidays and launches in days, hours, minutes and seconds.
permalink: /countdown-timer/
breadcrumb: Countdown Timer
schema: |
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "Countdown Timer | AgeDateCalc",
        "url": "https://agedatecalc.com/countdown-timer/",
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
                    "name": "Does the countdown keep running if I close the tab?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "The live ticking display needs the page open, but you lose nothing by closing it. The countdown is anchored to the exact target moment stored in the link, so reopening the link recalculates the remaining time instantly."
                    }
          },
          {
                    "@type": "Question",
                    "name": "How accurate is an online countdown timer?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "Accurate to about one second. The page records your target as an exact timestamp and recomputes the remaining time from your device clock on every tick. Your device clock stays correct through NTP, the protocol NIST uses to distribute official US time."
                    }
          },
          {
                    "@type": "Question",
                    "name": "What time zone does the countdown use?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "Your device's local time zone. The share link stores the date and time you set, without a time zone, so a recipient in another time zone counts down to that date and time in their own local time."
                    }
          },
          {
                    "@type": "Question",
                    "name": "Why does the countdown show fewer days than I expected?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "A countdown to a bare date assumes midnight at the start of that date. If the hour matters, set an explicit time along with the date."
                    }
          },
          {
                    "@type": "Question",
                    "name": "Can I share a countdown with other people?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "Yes. The share link carries the date and your custom label. No account is needed and nothing is stored on a server."
                    }
          },
          {
                    "@type": "Question",
                    "name": "Does Google have a countdown timer?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "Google's built-in timer counts down hours and minutes from the moment you start it, but cannot point at a specific date like a wedding or New Year's Eve."
                    }
          },
          {
                    "@type": "Question",
                    "name": "What is the difference between a countdown timer and a regular timer?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "A countdown targets a calendar moment. A regular timer counts down a duration from now."
                    }
          },
          {
                    "@type": "Question",
                    "name": "Will it notify me when the countdown finishes?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "The page shows a clear time's up state, but browsers cannot reliably play alarms after the tab is closed or the device sleeps."
                    }
          },
          {
                    "@type": "Question",
                    "name": "How do I count the days till a date?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "Enter the date above and this online countdown calculator shows the days till date live, in days, hours, minutes, and seconds. For the plain number without the ticking display, the Date Difference Calculator gives the same day count. Example: counted from January 1, 2027, May 22, 2027 is 141 days away."
                    }
          },
          {
                    "@type": "Question",
                    "name": "How many days until New Year?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "New Year 2027 falls on Friday, January 1, 2027. Enter January 1, 2027 above, or use the New Year 2027 preset, to watch the live countdown in days, hours, minutes, and seconds. For the full count and a week-by-week plan, see the How Many Days Until New Year 2027 guide."
                    }
          },
          {
                    "@type": "Question",
                    "name": "What is a countdown to midnight?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "A countdown to midnight ends at 00:00, the first second of the next day. The most searched one is the New Year midnight: set the timer to January 1, 2027 at 00:00 and it reaches zero as the year turns. A countdown to a bare date already assumes midnight at the start of that date."
                    }
          },
          {
                    "@type": "Question",
                    "name": "What is an online countdown calculator?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "An online countdown calculator counts the days, hours, minutes and seconds from now to a date you pick, in your browser, with nothing to install. Pick a date above, or use a preset such as Thanksgiving 2026, and the live count ticks down in real time."
                    }
          },
          {
                    "@type": "Question",
                    "name": "How do I count days till a date?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "Pick the date in the Countdown Timer above and read the days figure. For example, May 22, 2027 is 141 days after January 1, 2027."
                    }
          },
          {
                    "@type": "Question",
                    "name": "If I set a countdown to New Year for someone in another time zone, will it end at midnight where they are or where I am?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "At midnight where they are. The share link stores the date and time without a time zone, so each device counts down to that date and time in its own local time. If you want everyone to hit zero at the same instant, agree on one time zone first, for example midnight Eastern, and convert it with the Time Zone Converter before you share the link."
                    }
          }
  ]
      }
    ]
  }
related_posts:
  - /blog/when-does-daylight-saving-time-end/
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
    <h1>Countdown <span class="accent">Timer</span></h1>
    <p class="lead">Pick a future date and watch the time tick down, live. Perfect for birthdays, exams, holidays, and launches.</p>
    <p class="byline">By Daniel Carter, Date and Time Editor &amp; Calculator Reviewer. Every result on this page is checked against calendar math. <a href="/team/">How we check our tools</a></p>
    <div class="calc-card">
      <div class="field">
        <label for="cd-name">Event name (optional)</label>
        <input type="text" id="cd-name" placeholder="e.g. My birthday">
      </div>
      <div class="field">
        <label for="cd-target">Target date and time</label>
        <input type="datetime-local" id="cd-target">
      </div>
      <button class="btn btn-primary btn-block" id="cd-btn" type="button">Start Countdown</button>
      <div id="cd-result" style="margin-top:20px"></div>
      <div id="cd-share" style="margin-top:12px;text-align:center"></div>
      <p class="result-note" style="font-size:.82rem;margin-top:12px">Counts down to the exact moment you set, in your device's time zone. The share link holds everything; nothing is stored on a server.</p>
    </div>
  </div>
</section>

<div class="prose" markdown="1">

<p class="result-note" style="font-size:.85rem">Guide updated November 2026.</p>

## What is an online countdown timer?

An online countdown timer, also called an online countdown calculator, counts down to a future date and time you choose, showing the remaining days, hours, minutes, and seconds ticking live. Set it for a birthday, exam, holiday, or product launch, then share the link so anyone can watch the same countdown. It answers the days till date question directly: pick the date and the timer shows exactly how many days are left, down to the second.

## How to set a countdown

1. Enter your event name (optional, it just makes the display nicer).
2. Pick the target date and time.
3. Click **Start Countdown**. The timer updates every second.
4. Click **Copy share link** to send the live countdown to anyone. The link carries the date and your label, so it works for the recipient too.

## Popular countdowns

Jump straight in with a pre-built countdown. Each link opens the timer already set:

- [Thanksgiving 2026, November 26]({{ '/countdown-timer/' | relative_url }}?to=2026-11-26T00:00&label=Thanksgiving%202026)
- [Halloween 2027, October 31]({{ '/countdown-timer/' | relative_url }}?to=2027-10-31T00:00&label=Halloween%202027)
- [Thanksgiving 2027, November 25]({{ '/countdown-timer/' | relative_url }}?to=2027-11-25T00:00&label=Thanksgiving%202027)
- [Christmas 2027, December 25]({{ '/countdown-timer/' | relative_url }}?to=2027-12-25T00:00&label=Christmas%202027)
- [New Year 2027, January 1]({{ '/countdown-timer/' | relative_url }}?to=2027-01-01T00:00&label=New%20Year%202027)
- [Valentine's Day 2027, February 14]({{ '/countdown-timer/' | relative_url }}?to=2027-02-14T00:00&label=Valentine%27s%20Day%202027)
- [Independence Day 2027, July 4]({{ '/countdown-timer/' | relative_url }}?to=2027-07-04T00:00&label=Independence%20Day%202027)

For the full Valentine's Day breakdown, with the weeks, weekdays and business days left, see the [Valentine's Day 2027 count]({{ '/blog/how-many-days-until-valentines-day/' | relative_url }}). Counting down to a birthday? The [Birthday Countdown]({{ '/birthday-countdown/' | relative_url }}) starts from your date of birth and shows the age you will turn. To work out your exact age today first, use the [Age Calculator]({{ '/age-calculator/' | relative_url }}).

## Days until a date: worked examples

The most common countdown question is simply "how many days till" a date. Worked out from January 1, 2027, which is a Friday:

- **How many days till May 22?** May 22, 2027 is 141 days away: January has 30 days left after the 1st, plus 28 in February, 31 in March, 30 in April, and 22 in May (30 + 28 + 31 + 30 + 22 = 141).
- **How many days until June 10?** June 10, 2027 is 160 days away.
- **How many days until October 1?** October 1, 2027 is 273 days away.

Enter any of these dates above to watch the live countdown, or use the [Date Difference Calculator]({{ '/date-difference-calculator/' | relative_url }}) for the plain day count without the ticking display. For quick picks like 7 days from today or 2 weeks from today, the [Days From Today Calculator]({{ '/days-from-today-calculator/' | relative_url }}) is faster.

If you are asking how many weeks until Christmas, see [how many days until Christmas]({{ '/blog/how-many-days-until-christmas/' | relative_url }}) for the full count in weeks, weekdays and business days. If you are shopping for Christmas 2026, see [how many shopping days until Christmas 2026]({{ '/blog/how-many-shopping-days-until-christmas-2026/' | relative_url }}), with the week-by-week shopping count and the USPS mail-by dates.

## Days until New Year

How many days until New Year? New Year 2027 falls on Friday, January 1, 2027. [Start the New Year 2027 countdown]({{ '/countdown-timer/' | relative_url }}?to=2027-01-01T00:00&label=New%20Year%202027) to watch it tick down live, or pick any New Year date above. January 1, 2027 is a Friday, so the holiday falls at the end of a working week in the US. For the full count and a week-by-week plan, read [How Many Days Until New Year 2027]({{ '/blog/how-many-days-until-new-year/' | relative_url }}).

## Countdown to midnight

A countdown to midnight ends at 00:00, the first second of the next day. The most searched one is the New Year midnight: set the timer to January 1, 2027 at 00:00 and it reaches zero as the year turns, the moment the Times Square ball drops at 11:59 PM Eastern on December 31, 2026. [Start the New Year midnight countdown]({{ '/countdown-timer/' | relative_url }}?to=2027-01-01T00:00&label=New%20Year%202027). For tonight, set the timer to tomorrow at 00:00. Midnight is 12:00 AM in 12-hour form, and our [AM/PM vs 24-hour clock guide]({{ '/blog/am-pm-vs-24-hour-clock/' | relative_url }}) shows how midnight is written in both systems. A countdown to a bare date already assumes midnight at the start of that date, so picking January 1, 2027 without a time is the same midnight countdown.

## Online countdown calculator

An online countdown calculator is a free tool that counts the days, hours, minutes and seconds from now to a date you pick, right in your browser, with nothing to install. This page is one: pick any future date above and the live count ticks down in real time.

To use it, enter the date in the Countdown Timer above, or pick a preset such as Thanksgiving 2026 or New Year 2027. The timer shows the remaining days first, then hours, minutes and seconds underneath, and you can copy a share link to send the same countdown to anyone.

For example, counted from January 1, 2027, May 22, 2027 is 141 days away. Enter that date above to watch the live countdown, or use the Date Difference Calculator for the plain day count without the ticking display.

## How the countdown stays accurate

The timer records your target as an exact timestamp, then recomputes the remaining time from your device clock on every tick. Because it never counts ticks, display errors cannot accumulate, and reopening the page or refocusing the tab resyncs instantly.

Your device clock itself stays correct through NTP, the protocol the National Institute of Standards and Technology uses to distribute official US time with accuracy around one millisecond ([NIST Internet Time Service](https://data.nist.gov/pdr/lps/25C39B1D2C1549AFE0531A5706812CBC1445/pdr:v/1.0.1)). Practical precision of this countdown is about one second, which is more than enough for any event.

What to expect in each situation:

| Situation | Display | Alarm/finish signal |
|---|---|---|
| Tab visible | Ticks every second | Shows on time |
| Tab in background | May update slower to save battery | Resyncs on return |
| Page reloaded | Recalculates instantly from the link | Shows on time |
| Tab closed | No live display | Reopen the share link to check |

## Worked example: counting down to Christmas 2027

Set the timer on January 1, 2027 for Christmas Day, December 25, 2027, and it shows 358 days. December 25 is the 359th day of 2027, which is not a leap year, so the gap from January 1 is 358 days, and Christmas Day itself falls on a Saturday. A common year has 365 days and a leap year has 366; see [how many days are in a year]({{ '/blog/how-many-days-in-a-year/' | relative_url }}). As each midnight passes, the day count drops by one while the hours, minutes, and seconds keep ticking underneath. Counting down to this Christmas instead? See [how many days until Christmas]({{ '/blog/how-many-days-until-christmas/' | relative_url }}).

A second check: from Independence Day, July 4, 2027 to New Year, January 1, 2028 is 181 days. Both counts come from the same calendar math the Date Difference Calculator uses, so the two tools always agree.

## Countdown vs timer: which do you need?

A **countdown** targets a calendar moment: Christmas morning, a launch at 9 AM, a flight departure. A **timer** counts down a duration from now: 25 minutes, 2 hours. This page does the first. For the second, the [Time Duration Calculator]({{ '/time-duration-calculator/' | relative_url }}) measures the span between two clock times, and the [Stopwatch]({{ '/stopwatch/' | relative_url }}) times it live.

## Common uses

- **Weddings and parties:** share one link with every guest instead of answering "how long now?" fifty times.
- **Exams and deadlines:** a visible number makes the remaining study time concrete.
- **Product launches:** put the share link on your launch page for a live public countdown.
- **Holiday trips:** count down to Thanksgiving, Christmas, or the summer vacation.
- **Due dates and milestones:** pregnancy due dates, project milestones, anniversaries.

For the raw number of days until an event without the live ticking, the [Date Difference Calculator]({{ '/date-difference-calculator/' | relative_url }}) is faster.

## Daylight saving note

If your countdown crosses a daylight saving change, the day count stays correct but the hour display shifts by one. The timer handles this automatically because it works from absolute timestamps, not wall-clock arithmetic.

## What each input does

- **Event name (optional):** a label for the display and the share link only. It changes nothing about the count.
- **Target date and time:** the exact moment the countdown ends. A bare date means midnight at the start of that date.
- **Start Countdown:** starts the live ticking display, which updates every second.
- **Copy share link:** copies a link that carries the date and label, so anyone who opens it sees the same countdown.

Edge inputs: an empty date shows a reminder to pick one; a past date shows that the date has passed instead of counting up; a target seconds away shows 0 days, 0 hours, 0 minutes and a few seconds.

## How the countdown is calculated

The formula is one subtraction: remaining time equals the target timestamp minus the current timestamp. The result is then split into days, hours, minutes and seconds (86,400 seconds per day, 3,600 per hour, 60 per minute). Your device clock supplies the current time, and it stays correct through NTP, the protocol NIST uses to distribute official US time. The page never counts ticks, so display errors cannot accumulate.

## What this countdown does not do

- It does not send an alarm, email or text when the countdown finishes. Keep the tab open if you need the on-screen finish signal.
- It does not count business days only. For workdays between two dates, use the [Business Days Calculator]({{ '/business-days-calculator/' | relative_url }}).
- It does not convert the target between time zones. The share link stores the date and time without a time zone, so each device counts down to that moment in its own local time. Convert first with the [Time Zone Converter]({{ '/time-zone-converter/' | relative_url }}) if everyone must hit zero at the same instant.
- It cannot count down to February 29 in a common year, because that date does not exist. The next February 29 is in 2028; see [is 2028 a leap year]({{ '/blog/is-2028-a-leap-year/' | relative_url }}).

## Frequently asked questions

</div>

<div class="faq">
<details>
<summary>Does the countdown keep running if I close the tab?</summary>
<p>The live ticking display needs the page open, but you lose nothing by closing it. The countdown is anchored to the exact target moment stored in the link, so reopening the link recalculates the remaining time from the real clock instantly. For long countdowns, bookmark the share link and open it whenever you want to check.</p>
</details>
<details>
<summary>How accurate is an online countdown timer?</summary>
<p>Accurate to about one second. The page records your target as an exact timestamp and recomputes the remaining time from your device clock on every tick, so display errors cannot accumulate. Your device clock itself stays correct through NTP, the protocol NIST uses to distribute official US time with accuracy around one millisecond.</p>
</details>
<details>
<summary>What time zone does the countdown use?</summary>
<p>Your device's local time zone. Set a countdown to December 25 at midnight and it hits zero at midnight where you are. The share link stores the date and time you set, without a time zone. If you send it to someone in another time zone, their countdown ends at that date and time in their own local time. Learn more in <a href="/blog/time-zones-explained/">Time Zones Explained</a>.</p>
</details>
<details>
<summary>Why does the countdown show fewer days than I expected?</summary>
<p>A countdown to a bare date assumes midnight at the start of that date. Counting to "Friday" on a Thursday afternoon gives less than one full day, not one day, because Friday begins at 00:00. If the hour matters, set an explicit time along with the date.</p>
</details>
<details>
<summary>Can I share a countdown with other people?</summary>
<p>Yes. Click "Copy share link" and send it anywhere: messages, email, social media. The link carries the date and your custom label, so anyone who opens it sees the same live countdown. No account is needed and nothing is stored on a server; the link itself holds everything.</p>
</details>
<details>
<summary>Does Google have a countdown timer?</summary>
<p>Google's built-in timer counts down hours and minutes from the moment you start it, which is handy for cooking but cannot point at a specific date like a wedding or New Year's Eve. For a countdown to a chosen date and time, you need a dedicated countdown tool.</p>
</details>
<details>
<summary>What is the difference between a countdown timer and a regular timer?</summary>
<p>A countdown targets a calendar moment (Christmas morning, a launch at 9 AM). A regular timer counts down a duration from now (25 minutes, 2 hours). This page does the first; for the second, a stopwatch or duration timer is the right tool.</p>
</details>
<details>
<summary>Will it notify me when the countdown finishes?</summary>
<p>The page shows a clear "time's up" state when the moment arrives, but browser pages cannot reliably play alarms after the tab is closed or the device sleeps: operating systems suspend background pages and may block the sound. Keep the tab open if you need the on-screen finish signal.</p>
</details>
<details>
<summary>How do I count the days till a date?</summary>
<p>Enter the date above and this online countdown calculator shows the days till date live, in days, hours, minutes, and seconds. For the plain number without the ticking display, the Date Difference Calculator gives the same day count. Example: counted from January 1, 2027, May 22, 2027 is 141 days away.</p>
</details>
<details>
<summary>How many days until New Year?</summary>
<p>New Year 2027 falls on Friday, January 1, 2027. Enter January 1, 2027 above, or use the <a href="/countdown-timer/?to=2027-01-01T00:00&label=New%20Year%202027">New Year 2027 preset</a>, to watch the live countdown in days, hours, minutes, and seconds. For the full count and a week-by-week plan, see <a href="/blog/how-many-days-until-new-year/">How Many Days Until New Year 2027</a>.</p>
</details>
<details>
<summary>What is a countdown to midnight?</summary>
<p>A countdown to midnight ends at 00:00, the first second of the next day. The most searched one is the New Year midnight: set the timer to January 1, 2027 at 00:00 and it reaches zero as the year turns. A countdown to a bare date already assumes midnight at the start of that date.</p>
</details>
<details>
<summary>What is an online countdown calculator?</summary>
<p>An online countdown calculator counts the days, hours, minutes and seconds from now to a date you pick, in your browser, with nothing to install. Pick a date above, or use a preset such as Thanksgiving 2026, and the live count ticks down in real time.</p>
</details>
<details>
<summary>How do I count days till a date?</summary>
<p>Pick the date in the Countdown Timer above and read the days figure. For example, May 22, 2027 is 141 days after January 1, 2027.</p>
</details>
<details>
<summary>If I set a countdown to New Year for someone in another time zone, will it end at midnight where they are or where I am?</summary>
<p>At midnight where they are. The share link stores the date and time without a time zone, so each device counts down to that date and time in its own local time. If you want everyone to hit zero at the same instant, agree on one time zone first, for example midnight Eastern, and convert it with the <a href="/time-zone-converter/">Time Zone Converter</a> before you share the link.</p>
</details>
</div>

<div class="wrap">
<h2>Related tools</h2>
<div class="tools-grid tools-grid-4">
  <a class="tool-card" href="{{ '/age-calculator/' | relative_url }}">
    <div class="tool-icon">🎂</div>
    <h3>Age Calculator</h3>
    <p>Your exact age in years, months, and days.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/date-difference-calculator/' | relative_url }}">
    <div class="tool-icon">📅</div>
    <h3>Date Difference Calculator</h3>
    <p>Days, weeks, months between any two dates.</p>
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
  var timer = null;

  function pad(n){ return (n < 10 ? "0" : "") + n; }

  function render(target, name){
    var out = document.getElementById("cd-result");
    var diff = target - new Date();
    if(diff <= 0){
      out.innerHTML = '<p class="result-note"><strong>' + (name || "The moment") + ' has arrived.</strong></p>';
      clearInterval(timer); timer = null;
      return;
    }
    var d = Math.floor(diff / 86400000);
    var h = Math.floor(diff % 86400000 / 3600000);
    var m = Math.floor(diff % 3600000 / 60000);
    var s = Math.floor(diff % 60000 / 1000);
    out.innerHTML =
      (name ? '<p class="result-note" style="text-align:center"><strong>' + name + '</strong></p>' : '') +
      '<div class="countdown-grid">' +
      '<div class="result-box"><span class="num">' + d + '</span><span class="lbl">Days</span></div>' +
      '<div class="result-box"><span class="num">' + pad(h) + '</span><span class="lbl">Hours</span></div>' +
      '<div class="result-box"><span class="num">' + pad(m) + '</span><span class="lbl">Minutes</span></div>' +
      '<div class="result-box"><span class="num">' + pad(s) + '</span><span class="lbl">Seconds</span></div>' +
      '</div>';
  }

  document.getElementById("cd-btn").addEventListener("click", function(){
    var val = document.getElementById("cd-target").value;
    var name = document.getElementById("cd-name").value.trim().replace(/</g, "&lt;");
    var out = document.getElementById("cd-result");
    if(!val){ out.innerHTML = '<p class="result-note">Please pick a target date and time.</p>'; return; }
    var target = new Date(val);
    if(isNaN(target.getTime())){ out.innerHTML = '<p class="result-note">Please enter a valid date and time.</p>'; return; }
    if(target <= new Date()){ out.innerHTML = '<p class="result-note">Please pick a date in the future.</p>'; return; }
    if(timer){ clearInterval(timer); }
    render(target, name);
    timer = setInterval(function(){ render(target, name); }, 1000);
    var shareBox = document.getElementById("cd-share");
    shareBox.innerHTML = '<button type="button" class="btn btn-outline btn-sm" id="cd-share-btn">Copy share link</button> <span id="cd-share-msg" style="font-size:.85rem"></span>';
    document.getElementById("cd-share-btn").addEventListener("click", function(){
      var msg = document.getElementById("cd-share-msg");
      function done(t){ if(msg){ msg.textContent = t; } }
      var link = window.location.href;
      try{
        var u = new URL(window.location.href);
        var curVal = document.getElementById("cd-target").value;
        var curName = document.getElementById("cd-name").value.trim();
        if(curVal){ u.searchParams.set("to", curVal); }
        if(curName){ u.searchParams.set("label", curName.slice(0, 60)); }
        else{ u.searchParams.delete("label"); }
        window.history.replaceState(null, "", u.toString());
        link = u.toString();
      }catch(e){}
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(link).then(function(){ done("Link copied!"); }, function(){ done("Copy failed, copy the URL manually."); });
      }else{ done("Copy this page URL to share."); }
    });
  });

  try{
    var qp = new URLSearchParams(window.location.search);
    var qto = qp.get("to");
    if(qto){
      var qt = new Date(qto);
      if(!isNaN(qt.getTime())){
        if(qt > new Date()){
          document.getElementById("cd-target").value = qto.slice(0, 16);
          var ql = qp.get("label");
          if(ql){ document.getElementById("cd-name").value = ql.slice(0, 60); }
          document.getElementById("cd-btn").click();
        }else{
          var pastLabel = qp.get("label");
          var pastName = pastLabel ? pastLabel.slice(0, 60).replace(/</g, "&lt;") + " - " : "";
          document.getElementById("cd-result").innerHTML = '<p class="result-note"><strong>' + pastName + 'That date has passed.</strong> Pick a future date to start a new countdown.</p>';
        }
      }
    }
  }catch(e2){}
})();
</script>

{% include related-guides.html %}
