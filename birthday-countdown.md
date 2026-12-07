---
layout: default
last_modified_at: 2026-12-07
meta_title: "Birthday Countdown: Days Until Your Birthday"
description: Count down to your next birthday in days, hours, minutes and seconds. See the weekday of your next birthday and the age you will turn. Free, no sign-up.
permalink: /birthday-countdown/
breadcrumb: Birthday Countdown
schema: |
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "Birthday Countdown | AgeDateCalc",
        "url": "https://agedatecalc.com/birthday-countdown/",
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
            "name": "How many days are there until my next birthday?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Enter your date of birth above and the countdown shows the exact days, hours, minutes, and seconds until your next birthday. For example, someone born on June 15, 1990 has their next birthday on Tuesday, June 15, 2027, turning 37."
            }
          },
          {
            "@type": "Question",
            "name": "What weekday will my next birthday fall on?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The result shows the weekday of your next birthday. Birthdays move forward one weekday each year, or two weekdays after a leap year, because 365 days is 52 weeks plus one day. That is why the same date is rarely on the same weekday two years in a row."
            }
          },
          {
            "@type": "Question",
            "name": "What happens if I was born on February 29?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "In non-leap years your birthday is counted on March 1, the most common legal convention. In leap years it falls on February 29 itself. The next February 29 is in 2028, which falls on a Tuesday."
            }
          },
          {
            "@type": "Question",
            "name": "Does the countdown use my time zone?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. The countdown runs on your own local time, so it flips to zero at midnight where you are. If you share the link with someone in another time zone, their countdown may differ by a few hours, because midnight arrives at a different moment for them."
            }
          },
          {
            "@type": "Question",
            "name": "How is this different from the Age Calculator?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The Age Calculator tells you how old you are right now, in years, months, and days, plus total days lived. The Birthday Countdown tells you how long until your next birthday, ticking live in days, hours, minutes, and seconds, and the age you will turn. Use the Age Calculator for your current age and this page for the wait."
            }
          },
          {
            "@type": "Question",
            "name": "How do I calculate the days until my next birthday?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Find the next occurrence of your birth month and day. If this year's birthday has already passed, use next year's date, then subtract today. For example, counted from Friday, January 1, 2027, someone born on June 15 has their next birthday on Tuesday, June 15, 2027, which is 165 days away. Enter your date of birth on this page and the countdown does it live."
            }
          },
          {
            "@type": "Question",
            "name": "What is a golden birthday?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Your golden birthday is the birthday where you turn the age of your birth day number. Born on the 15th, your golden birthday is the day you turn 15. Born on the 31st, it is the day you turn 31. It happens once in a lifetime."
            }
          },
          {
            "@type": "Question",
            "name": "When is my next milestone birthday?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Milestone birthdays in the US are 18, 21, 30, 40, 50, 65, and 100. At 18 you can vote, at 21 you can buy alcohol, at 30 you can serve in the US Senate, at 40 federal age discrimination protection begins, at 50 you can join AARP, and at 65 Medicare eligibility begins. Enter your date of birth above and the countdown shows the age you will turn, so you can see which milestone comes next."
            }
          },
          {
            "@type": "Question",
            "name": "If my birthday is on December 31 and I check the countdown on January 1, will it show 364 days or 365 days?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "364 days. January 1, 2027 to December 31, 2027 is 364 days, because 2027 is not a leap year and the count runs from the start of January 1 to the start of December 31. Enter your date of birth above and the live countdown shows the exact figure for today."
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
    <h1>Birthday <span class="accent">Countdown</span></h1>
    <p class="lead">How long until your next birthday? Enter your date of birth and watch the days, hours, minutes, and seconds tick down, live.</p>
    <p class="byline">By Daniel Carter, Date and Time Editor &amp; Calculator Reviewer. Every result on this page is checked against calendar math. <a href="/team/">How we check our tools</a></p>
    <div class="calc-card">
      <div class="field">
        <label for="bc-dob">Your date of birth</label>
        <input type="date" id="bc-dob">
      </div>
      <button class="btn btn-primary btn-block" id="bc-btn" type="button">Start My Countdown</button>
      <div id="bc-result"></div>
      <p class="result-note" style="font-size:.82rem;margin-top:12px">Your date of birth stays in your browser unless you click Copy share link, which puts it in the link URL. The countdown runs on your local time.</p>
      <p class="result-note"><button type="button" class="btn btn-outline btn-sm" id="bc-share-btn">Copy share link</button> <span id="bc-share-msg" style="font-size:.85rem"></span></p>
    </div>
  </div>
</section>

<div class="prose" markdown="1">

<p class="result-note" style="font-size:.85rem">Guide updated November 2026.</p>

## How the birthday countdown works

Your next birthday is the next occurrence of your birth month and day. The countdown measures the time from right now until midnight at the start of that day, in your local time, and updates every second.

1. Enter your date of birth.
2. The tool finds your next birthday: this year if it has not happened yet, next year if it has.
3. The countdown ticks down in days, hours, minutes, and seconds until midnight on that day.

## Worked example: born June 15, 1990

Take someone born on June 15, 1990. Their next birthday after January 1, 2027 is Tuesday, June 15, 2027, which is 165 days later, and they turn 37. The weekday moves because 365 days is 52 weeks plus one day, so a birthday lands one weekday later each year, or two weekdays later after a leap year.

## What weekday will your birthday be?

Birthdays move forward one weekday each year, or two weekdays after a leap year. That is why the same date is rarely on the same weekday two years in a row, and why a birthday that falls on a weekend one year is usually on a weekday the next. A common year has 365 days and a leap year has 366; see [how many days are in a year]({{ '/blog/how-many-days-in-a-year/' | relative_url }}). If you want a birthday on a Saturday, this countdown tells you which year to watch for.

## February 29 birthdays

If you were born on February 29, your birthday only exists in leap years. In non-leap years this countdown counts to March 1, the most common legal convention, and the same one our [Age Calculator]({{ '/age-calculator/' | relative_url }}) uses. The next February 29 is in 2028, which falls on a Tuesday. To check any year, use the [Leap Year Calculator]({{ '/leap-year-calculator/' | relative_url }}), or see [is 2028 a leap year]({{ '/blog/is-2028-a-leap-year/' | relative_url }}) for the full list of leap years from 2024 to 2032.

## What is a golden birthday?

Your golden birthday is the birthday where you turn the age of your birth day number. Born on the 15th, your golden birthday is the day you turn 15. Born on the 7th, it is the day you turn 7. It happens once in a lifetime, and it is the one birthday people look up with a golden birthday calculator. For the full explanation, with the rule, the lucky-birthday idea and worked examples, see our [guide on what a golden birthday is]({{ '/blog/what-is-a-golden-birthday/' | relative_url }}).

For example, someone born on June 15, 1990 had their golden birthday on Wednesday, June 15, 2005, the day they turned 15. To find yours, take your birth day number and add it to your birth year: born on the 25th of any month in 2001, your golden birthday falls in 2026. Enter your date of birth above and the result shows your golden birthday too.

## Planning around your birthday

- **Parties:** a birthday on a Friday or Saturday is the easiest to celebrate. Check the weekday first, then pick the nearest weekend if it lands midweek.
- **Milestones:** 18, 21, 30, 40, 50, 65, and 100 are the birthdays people plan around. The countdown shows the age you will turn, so milestone years are obvious.
- **Gifts and cards:** the countdown in days is the number to beat. Order in time, and remember shipping takes business days, not calendar days, so check the [Business Days Calculator]({{ '/business-days-calculator/' | relative_url }}) for delivery windows.
- **Half birthdays:** six months after a birthday is the half birthday, a fun date for children. Add six months to your last birthday with the [Date Difference Calculator]({{ '/date-difference-calculator/' | relative_url }}).

## How to work out the days until your next birthday

Take your birth month and day, then find the next time that date comes around:

1. **Start from today.** Counted from Friday, January 1, 2027, the next birthday for someone born on June 15 is in 2027, because June 15, 2026 has already passed.
2. **If this year's birthday has already passed, use next year's date.** If it has not happened yet, use this year's date.
3. **Subtract today from that date.** The result is the number of days until your next birthday.

Worked example: someone born on June 15, 1990 has their next birthday on Tuesday, June 15, 2027, which is 165 days after January 1, 2027, and they turn 37. Enter your own date of birth in the countdown above and the tool does the same steps live, ticking down in days, hours, minutes, and seconds. The countdown ends at midnight, which is 12:00 AM; our [AM/PM vs 24-hour clock guide]({{ '/blog/am-pm-vs-24-hour-clock/' | relative_url }}) explains how midnight is written in both systems.

You can do the same count in a spreadsheet. Put your date of birth in cell A1 and use this formula, which works in both Excel and Google Sheets:

`=DATE(YEAR(TODAY())+(DATE(YEAR(TODAY()),MONTH(A1),DAY(A1))<TODAY()),MONTH(A1),DAY(A1))-TODAY()`

The formula builds this year's birthday, adds one year when that date has already passed, and subtracts today. For the exact age behind the countdown, use the [Age Calculator]({{ '/age-calculator/' | relative_url }}), and to measure the gap between any two dates, use the [Date Difference Calculator]({{ '/date-difference-calculator/' | relative_url }}).

## Birthday milestones

Some birthdays change what you can legally do in the US. These are the ones people plan around:

| Age | What changes in the US |
|---|---|
| 18 | The age of majority in most states, and the voting age nationwide. You can also enlist in the military. |
| 21 | The legal drinking age in every state. |
| 30 | The minimum age to serve in the US Senate. |
| 40 | Federal protection against age discrimination at work begins under the Age Discrimination in Employment Act. |
| 50 | You can join AARP. |
| 65 | Medicare eligibility begins. |

Laws vary by state for things like driving and marriage, so check your state for those. The countdown above shows the age you will turn, so a milestone year is easy to spot. For the full guide to working out an exact age, see [how to calculate age]({{ '/blog/how-to-calculate-age/' | relative_url }}). The milestone ages follow US federal law: voting at 18 under the 26th Amendment, drinking at 21 under the National Minimum Drinking Age Act, Senate service at 30 under the US Constitution, age discrimination protection at 40 under the Age Discrimination in Employment Act, and Medicare eligibility at 65 under the Social Security Administration.

## Golden birthdays for every birth day

Your golden birthday is the birthday where you turn the age of your birth day number. The rule is one line: born on the 15th, your golden birthday is the day you turn 15. Born on the 7th, it is the day you turn 7.

| Born on the | Golden birthday age |
|---|---|
| 1st to 9th | 1 to 9 |
| 10th to 19th | 10 to 19 |
| 20th to 29th | 20 to 29 |
| 30th | 30 |
| 31st | 31 |

A few examples: born on the 5th of any month, your golden birthday is the day you turn 5. Born on the 25th in 2001, your golden birthday falls in 2026, the year you turn 25. Born on the 31st, your golden birthday is the day you turn 31, the latest golden birthday age possible. Born on February 29, your birth day number is 29, so your golden birthday is the day you turn 29. To check whether a golden birthday year is a leap year, use the [Leap Year Calculator]({{ '/leap-year-calculator/' | relative_url }}).

## Birthday countdown vs age calculator

These two tools answer different questions. The birthday countdown answers "how long until my next birthday?" in days, hours, minutes, and seconds. The [Age Calculator]({{ '/age-calculator/' | relative_url }}) answers "how old am I right now?" in years, months, and days.

Use the countdown when you are planning: a party, a gift, a trip, or a reminder. Use the age calculator when you need your exact age: a form, an application, a milestone, or a simple "how old am I?" check.

Both tools use the same date math, so they never disagree. Your next birthday from the countdown and your age from the age calculator are two views of the same birth date. If you want the gap between any two dates instead, the [Date Difference Calculator]({{ '/date-difference-calculator/' | relative_url }}) covers that.

## What the countdown needs from you

The only input is your date of birth. The tool finds your next birthday, works out the age you will turn, and ticks down to midnight at the start of that day in your local time. The rule is: take the next occurrence of your birth month and day, use this year if it has not happened yet and next year if it has, then subtract today.

Edge inputs: a date of birth in the future is rejected; a birthday that falls today shows a happy birthday message instead of a countdown; a February 29 birthday counts to March 1 in a common year and to February 29 itself in a leap year.

## What this countdown does not do

- It does not count down to a time of day. The countdown always ends at midnight at the start of your birthday.
- It does not store your date of birth anywhere. It stays in your browser unless you click Copy share link, which puts it in the link URL.
- It does not check state laws. The milestone ages in the table are US federal ages; driving, marriage and other ages vary by state.
- It does not count business days. For delivery windows counted in workdays, use the [Business Days Calculator]({{ '/business-days-calculator/' | relative_url }}).

## Frequently asked questions

</div>

<div class="faq">
<details>
<summary>How many days are there until my next birthday?</summary>
<p>Enter your date of birth above and the countdown shows the exact days, hours, minutes, and seconds until your next birthday. For example, someone born on June 15, 1990 has their next birthday on Tuesday, June 15, 2027, turning 37.</p>
</details>
<details>
<summary>What weekday will my next birthday fall on?</summary>
<p>The result shows the weekday of your next birthday. Birthdays move forward one weekday each year, or two weekdays after a leap year, because 365 days is 52 weeks plus one day. That is why the same date is rarely on the same weekday two years in a row.</p>
</details>
<details>
<summary>What happens if I was born on February 29?</summary>
<p>In non-leap years your birthday is counted on March 1, the most common legal convention. In leap years it falls on February 29 itself. The next February 29 is in 2028, which falls on a Tuesday.</p>
</details>
<details>
<summary>Does the countdown use my time zone?</summary>
<p>Yes. The countdown runs on your own local time, so it flips to zero at midnight where you are. If you share the link with someone in another time zone, their countdown may differ by a few hours, because midnight arrives at a different moment for them.</p>
</details>
<details>
<summary>How is this different from the Age Calculator?</summary>
<p>The Age Calculator tells you how old you are right now, in years, months, and days, plus total days lived. The Birthday Countdown tells you how long until your next birthday, ticking live in days, hours, minutes, and seconds, and the age you will turn. Use the Age Calculator for your current age and this page for the wait.</p>
</details>
<details>
<summary>How do I calculate the days until my next birthday?</summary>
<p>Find the next occurrence of your birth month and day. If this year's birthday has already passed, use next year's date, then subtract today. For example, counted from Friday, January 1, 2027, someone born on June 15 has their next birthday on Tuesday, June 15, 2027, which is 165 days away. Enter your date of birth above and the countdown does it live.</p>
</details>
<details>
<summary>What is a golden birthday?</summary>
<p>Your golden birthday is the birthday where you turn the age of your birth day number. Born on the 15th, your golden birthday is the day you turn 15. Born on the 31st, it is the day you turn 31. It happens once in a lifetime.</p>
</details>
<details>
<summary>When is my next milestone birthday?</summary>
<p>Milestone birthdays in the US are 18, 21, 30, 40, 50, 65, and 100. At 18 you can vote, at 21 you can buy alcohol, at 30 you can serve in the US Senate, at 40 federal age discrimination protection begins, at 50 you can join AARP, and at 65 Medicare eligibility begins. Enter your date of birth above and the countdown shows the age you will turn, so you can see which milestone comes next.</p>
</details>
<details>
<summary>If my birthday is on December 31 and I check the countdown on January 1, will it show 364 days or 365 days?</summary>
<p>364 days. January 1, 2027 to December 31, 2027 is 364 days, because 2027 is not a leap year and the count runs from the start of January 1 to the start of December 31. Enter your date of birth above and the live countdown shows the exact figure for today.</p>
</details>
</div>

<div class="wrap">
<h2>Related tools</h2>
<div class="tools-grid tools-grid-4">
  <a class="tool-card" href="{{ '/countdown-timer/' | relative_url }}">
    <div class="tool-icon">⏳</div>
    <h3>Countdown Timer</h3>
    <p>Live countdown to any future date and time.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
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
  <a class="tool-card" href="{{ '/leap-year-calculator/' | relative_url }}">
    <div class="tool-icon">📆</div>
    <h3>Leap Year Calculator</h3>
    <p>Check any year and list leap years in a range.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
</div>
</div>

<script>
(function(){
  "use strict";
  var timer = null;
  function isLeap(y){ return (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0); }
  function pad(n){ return (n < 10 ? "0" : "") + n; }
  function birthdayInYear(dob, year){
    var m = dob.getMonth(), d = dob.getDate();
    if(m === 1 && d === 29 && !isLeap(year)){ m = 2; d = 1; }
    return new Date(year, m, d, 0, 0, 0, 0);
  }
  function fmtDate(d){
    return d.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  }
  function render(target, dob, ageTurns){
    var out = document.getElementById("bc-result");
    var diff = target - new Date();
    if(diff <= 0){
      out.innerHTML = '<p class="result-note"><strong>Happy birthday!</strong> Your birthday is today, and you turn <strong>' + ageTurns + '</strong>.</p>';
      if(timer){ clearInterval(timer); timer = null; }
      return;
    }
    var d = Math.floor(diff / 86400000);
    var h = Math.floor(diff % 86400000 / 3600000);
    var m = Math.floor(diff % 3600000 / 60000);
    var s = Math.floor(diff % 60000 / 1000);
    var now2 = new Date();
    var todayOnly = new Date(now2.getFullYear(), now2.getMonth(), now2.getDate(), 0, 0, 0, 0);
    var totalDays = Math.round((target - todayOnly) / 86400000);
    var golden = birthdayInYear(dob, dob.getFullYear() + dob.getDate());
    var goldenTxt = golden <= now2
      ? "Your golden birthday was <strong>" + fmtDate(golden) + "</strong>."
      : "Your golden birthday is <strong>" + fmtDate(golden) + "</strong>.";
    out.innerHTML =
      '<p class="result-note" style="text-align:center">Your next birthday is <strong>' + fmtDate(target) + '</strong>. You will turn <strong>' + ageTurns + '</strong>.</p>' +
      '<div class="countdown-grid">' +
      '<div class="result-box"><span class="num">' + d + '</span><span class="lbl">Days</span></div>' +
      '<div class="result-box"><span class="num">' + pad(h) + '</span><span class="lbl">Hours</span></div>' +
      '<div class="result-box"><span class="num">' + pad(m) + '</span><span class="lbl">Minutes</span></div>' +
      '<div class="result-box"><span class="num">' + pad(s) + '</span><span class="lbl">Seconds</span></div>' +
      '</div>' +
      '<p class="result-note" style="text-align:center">That is <strong>' + totalDays + ' days</strong> away.</p>' +
      '<p class="result-note" style="text-align:center">' + goldenTxt + '</p>';
  }

  document.getElementById("bc-btn").addEventListener("click", function(){
    var out = document.getElementById("bc-result");
    var val = document.getElementById("bc-dob").value;
    if(!val){ out.innerHTML = '<p class="result-note">Please pick your date of birth first.</p>'; return; }
    var dob = new Date(val + "T00:00:00");
    if(isNaN(dob.getTime())){ out.innerHTML = '<p class="result-note">Please enter a valid date of birth.</p>'; return; }
    var now = new Date();
    if(dob > now){ out.innerHTML = '<p class="result-note">Please enter a date of birth in the past.</p>'; return; }
    var target = birthdayInYear(dob, now.getFullYear());
    if(target < new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0)){
      target = birthdayInYear(dob, now.getFullYear() + 1);
    }
    var ageTurns = target.getFullYear() - dob.getFullYear();
    if(timer){ clearInterval(timer); }
    render(target, dob, ageTurns);
    timer = setInterval(function(){ render(target, dob, ageTurns); }, 1000);
  });
  document.getElementById("bc-share-btn").addEventListener("click", function(){
    var msg = document.getElementById("bc-share-msg");
    function done(t){ if(msg){ msg.textContent = t; } }
    var link = window.location.href;
    try{
      var dobVal = document.getElementById("bc-dob").value;
      if(dobVal && /^\d{4}-\d{2}-\d{2}$/.test(dobVal)){
        var u = new URL(window.location.href);
        u.searchParams.set("dob", dobVal);
        window.history.replaceState(null, "", u.toString());
        link = u.toString();
      }
    }catch(e){}
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(link).then(function(){ done("Link copied!"); }, function(){ done("Copy failed, copy the URL manually."); });
    }else{ done("Copy this page URL to share."); }
  });

  try{
    var qp = new URLSearchParams(window.location.search);
    var qdob = qp.get("dob");
    if(qdob && /^\d{4}-\d{2}-\d{2}$/.test(qdob)){
      var di = document.getElementById("bc-dob");
      di.value = qdob;
      var test = new Date(qdob + "T00:00:00");
      if(!isNaN(test.getTime()) && test <= new Date()){ document.getElementById("bc-btn").click(); }
    }
  }catch(e2){}
})();
</script>

{% include related-guides.html %}
