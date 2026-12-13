---
layout: default
last_modified_at: 2026-12-13
title: Online Stopwatch
meta_title: "Online Stopwatch with Lap and Split Times"
description: Use a free online stopwatch with lap and split times. Start, pause, resume, reset, and copy your results. Track elapsed time to hundredths of a second.
permalink: /stopwatch/
breadcrumb: Stopwatch
schema: |
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "Stopwatch | AgeDateCalc",
        "url": "https://agedatecalc.com/stopwatch/",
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
            "name": "Can I use the stopwatch for 30 seconds, 1 minute, or 30 minutes?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Start it and watch the elapsed time until your desired duration is reached. A count-up stopwatch does not inherently stop or notify you at a preset duration."
            }
          },
          {
            "@type": "Question",
            "name": "Does pausing the stopwatch clear my lap times?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. Pausing holds the elapsed time. Resume continues the same session. Reset is the action that clears your recorded laps and returns the clock to zero."
            }
          },
          {
            "@type": "Question",
            "name": "How do I save my lap times?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Use Copy laps after recording your laps, then paste the copied text into a document, note, or spreadsheet. Save your results before resetting or leaving the page rather than relying on automatic recovery. Select Fullscreen to expand the stopwatch card."
            }
          },
          {
            "@type": "Question",
            "name": "Why might the stopwatch display stop updating in another tab?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Browsers can suspend visual updates in background tabs to reduce resource use. MDN's Page Visibility API documentation explains this behavior. Keep the stopwatch visible for time-sensitive measurements, and avoid letting your device go to sleep."
            }
          },
          {
            "@type": "Question",
            "name": "How do I calculate the average lap time?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Add the durations of the completed laps and divide by the number of laps. For example, three laps of 40, 42, and 44 seconds have an average lap time of 42 seconds. Exclude any incomplete lap from the calculation."
            }
          }
        ]
      }
    ]
  }
related_posts:
  - /blog/am-pm-vs-24-hour-clock/
  - /blog/time-zones-explained/
  - /blog/how-many-days-in-a-year/
---

<section class="hero" style="padding:48px 0 24px">
  <div class="wrap hero-inner">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="{{ '/' | relative_url }}">Home</a> <span>/</span>
      <a href="{{ '/tools/' | relative_url }}">Tools</a> <span>/</span>
      <span>{{ page.breadcrumb }}</span>
    </nav>
    <h1>Online <span class="accent">Stopwatch</span></h1>
    <p class="lead">Measure how long an activity takes with this free online stopwatch. Start counting from zero, pause and resume whenever you need to, or record individual laps without stopping the clock. Compare your fastest and slowest laps and copy your results when you finish.</p>
    <p class="byline">By Daniel Carter, Date and Time Editor &amp; Calculator Reviewer. Every result on this page is checked against calendar math. <a href="/team/">How we check our tools</a></p>
    <div class="calc-card" style="text-align:center">
      <div class="mono" id="sw-display" role="timer" aria-live="off" aria-label="Elapsed time" style="font-size:clamp(2.4rem,8vw,3.6rem);font-weight:600;color:var(--teal-deep);margin:8px 0 20px">00:00.00</div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary" id="sw-start" type="button">Start</button>
        <button class="btn btn-outline" id="sw-lap" type="button" disabled>Lap</button>
        <button class="btn btn-outline" id="sw-reset" type="button">Reset</button>
        <button class="btn btn-outline" id="sw-copy" type="button" disabled>Copy laps</button>
        <button class="btn btn-outline" id="sw-full" type="button">Fullscreen</button>
        <span id="sw-copy-msg" style="font-size:.85rem;align-self:center"></span>
      </div>
      <p class="result-note" style="font-size:.82rem;margin-top:12px">Select Lap while the stopwatch is running to record a time.</p>
      <h2 style="font-size:1.15rem;margin:20px 0 12px;text-align:left">Lap Results</h2>
      <div id="sw-laps" style="text-align:left" aria-live="polite"><p class="result-note">No laps recorded yet.</p></div>
      <p class="sr-only" id="sw-live" aria-live="polite"></p>
    </div>
  </div>
</section>

<div class="prose" markdown="1">

## How to Use the Online Stopwatch

1. Select Start when your activity begins.
2. Select Lap at the end of each stage, round, or distance you want to measure. The main clock keeps running.
3. Select Pause to stop counting temporarily. Select Resume to continue from the same elapsed time.
4. Copy your lap results if you want to keep a record, then select Reset to clear the stopwatch and start again from zero.

You do not need to set a duration before starting. A stopwatch counts upward until you stop it, which makes it useful when you do not know in advance how long an activity will take.

## Lap Times vs. Split Times

A lap time measures the duration of one segment. A split time, also called a cumulative or total time, measures the elapsed time from the start of the session to that checkpoint.

Suppose you run three laps without pausing. Your first lap takes 32.40 seconds, your second takes 30.85 seconds, and your third takes 33.15 seconds.

**Lap 1**

Lap time: 00:32.40 | Total time: 00:32.40

**Lap 2 (Fastest)**

Lap time: 00:30.85 | Total time: 01:03.25

**Lap 3 (Slowest)**

Lap time: 00:33.15 | Total time: 01:36.40

The total at the third checkpoint is 1 minute and 36.40 seconds. Your second lap is the fastest because it took the least time. Compare lap durations rather than cumulative times to see which segment was quickest.

Use the same approach to time individual exercises, successive practice questions, or repeated stages of a task. For a meaningful comparison, keep the segments similar in length or difficulty.

## How to Read a Digital Stopwatch

The stopwatch display uses minutes, seconds, and hundredths of a second. When the elapsed duration reaches an hour, the display also shows hours.

For example, 02:14.75 means 2 minutes and 14.75 seconds. A display of 01:03:08.25 means 1 hour, 3 minutes, and 8.25 seconds.

### Does This Stopwatch Display Milliseconds?

The two digits after the decimal point represent centiseconds, or hundredths of a second. One centisecond equals 10 milliseconds. For instance, 00:01.25 represents 1 second and 250 milliseconds.

Display resolution is not the same as measurement accuracy. A browser stopwatch is suitable for everyday timing, but manual button presses, device performance, and browser behavior can affect practical results. Do not rely on it for certified competition timing or other measurements that require calibrated equipment.

## Keyboard Shortcuts

When focus is not on a button, input, select field, or link, you can use these shortcuts on your computer:

- Space: start, pause, or resume the stopwatch.
- L: record a lap while the stopwatch is running.
- R: reset the stopwatch and clear recorded laps.

If a shortcut does not respond after clicking a button, move focus away from the interactive control and try again. You can also use the on-screen buttons.

## Use the Stopwatch for Study, Work, and Exercise

### Study Sessions and Practice Tests

Start the stopwatch when you begin studying and pause it during breaks. Record a lap after each chapter or practice section to compare how long each part takes. Resume when you return so your paused breaks are not included in the measured study time.

### Workouts and Lap Training

Record a lap after each circuit, running lap, or set you want to compare. If you want rest periods included, leave the stopwatch running. If you only want to measure active exercise time, pause during rest and resume before the next set.

### Work Tasks and Everyday Activities

Use the stopwatch to measure a presentation rehearsal, a repeated task, or the time needed to finish a project stage. Copy your lap results into a note or spreadsheet if you want to compare sessions later.

## Stopwatch or Countdown Timer: Which Do You Need?

Choose a stopwatch when you want to know how much time has passed. Choose a countdown when you already know the ending time and want to see how much time remains.

For example, a stopwatch can measure how long you spend on a task without a preset limit. If you want to count down to an exam, meeting, or other future date and time, use the [Countdown Timer]({{ '/countdown-timer/' | relative_url }}). For an automatic alarm at the end of a fixed 10-minute interval, use a dedicated duration timer with an alarm.

## Frequently Asked Questions

</div>

<div class="faq">
<details>
<summary>Can I use the stopwatch for 30 seconds, 1 minute, or 30 minutes?</summary>
<p>Yes. Start it and watch the elapsed time until your desired duration is reached. A count-up stopwatch does not inherently stop or notify you at a preset duration.</p>
</details>
<details>
<summary>Does pausing the stopwatch clear my lap times?</summary>
<p>No. Pausing holds the elapsed time. Resume continues the same session. Reset is the action that clears your recorded laps and returns the clock to zero.</p>
</details>
<details>
<summary>How do I save my lap times?</summary>
<p>Use Copy laps after recording your laps, then paste the copied text into a document, note, or spreadsheet. Save your results before resetting or leaving the page rather than relying on automatic recovery. Select Fullscreen to expand the stopwatch card.</p>
</details>
<details>
<summary>Why might the stopwatch display stop updating in another tab?</summary>
<p>Browsers can suspend visual updates in background tabs to reduce resource use. <a href="https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API">MDN's Page Visibility API documentation</a> explains this behavior. Keep the stopwatch visible for time-sensitive measurements, and avoid letting your device go to sleep.</p>
</details>
<details>
<summary>How do I calculate the average lap time?</summary>
<p>Add the durations of the completed laps and divide by the number of laps. For example, three laps of 40, 42, and 44 seconds have an average lap time of 42 seconds. Exclude any incomplete lap from the calculation.</p>
</details>
</div>

<div class="wrap">
<h2>Related Date and Time Tools</h2>
<div class="tools-grid tools-grid-4">
  <a class="tool-card" href="{{ '/countdown-timer/' | relative_url }}">
    <div class="tool-icon">⏳</div>
    <h3>Countdown Timer</h3>
    <p>See the time remaining until a future date and time.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
  <a class="tool-card" href="{{ '/time-duration-calculator/' | relative_url }}">
    <div class="tool-icon">⏱️</div>
    <h3>Time Duration Calculator</h3>
    <p>Find the difference between two known clock times.</p>
    <span class="go">Use tool &rarr;</span>
  </a>
</div>
</div>

<script>
(function(){
  "use strict";
  var running = false, startStamp = 0, elapsed = 0, raf = null, laps = [];

  var display = document.getElementById("sw-display");
  var startBtn = document.getElementById("sw-start");
  var lapBtn = document.getElementById("sw-lap");
  var copyBtn = document.getElementById("sw-copy");
  var resetBtn = document.getElementById("sw-reset");
  var fullBtn = document.getElementById("sw-full");
  var lapsBox = document.getElementById("sw-laps");
  var live = document.getElementById("sw-live");
  function announce(t){ if(live){ live.textContent = t; } }

  function fmt(ms){
    var cs = Math.floor(ms / 10) % 100;
    var s = Math.floor(ms / 1000) % 60;
    var m = Math.floor(ms / 60000) % 60;
    var h = Math.floor(ms / 3600000);
    function p(n){ return (n < 10 ? "0" : "") + n; }
    return (h > 0 ? p(h) + ":" : "") + p(m) + ":" + p(s) + "." + p(cs);
  }

  function current(){ return elapsed + (running ? performance.now() - startStamp : 0); }

  function draw(){ display.textContent = fmt(current()); }

  function loop(){ draw(); raf = requestAnimationFrame(loop); }

  function toggleStart(){
    if(running){
      elapsed = current(); running = false;
      cancelAnimationFrame(raf); draw();
      startBtn.textContent = "Resume";
      announce("Stopwatch paused at " + fmt(elapsed) + ".");
    } else {
      running = true; startStamp = performance.now();
      loop();
      startBtn.textContent = "Pause";
      lapBtn.disabled = false;
      announce(elapsed > 0 ? "Stopwatch resumed." : "Stopwatch started.");
    }
  }

  function recordLap(){
    if(!running){ return; }
    var total = current();
    var prev = laps.length ? laps[laps.length - 1].total : 0;
    laps.push({ n: laps.length + 1, split: total - prev, total: total });
    renderLaps();
    announce("Lap " + laps.length + ": " + fmt(total - prev) + ", total " + fmt(total) + ".");
  }

  function renderLaps(){
    var fastest = null, slowest = null;
    if(laps.length >= 2){
      fastest = laps[0].split; slowest = laps[0].split;
      laps.forEach(function(l){ if(l.split < fastest){ fastest = l.split; } if(l.split > slowest){ slowest = l.split; } });
    }
    var html = "";
    for(var i = laps.length - 1; i >= 0; i--){
      var l = laps[i];
      var cls = "", tag = "";
      if(fastest !== null && fastest !== slowest){
        if(l.split === fastest){ cls = " lap-fastest"; tag = ' <span style="font-size:.8rem">Fastest</span>'; }
        else if(l.split === slowest){ cls = " lap-slowest"; tag = ' <span style="font-size:.8rem">Slowest</span>'; }
      }
      html += '<div class="result-box' + cls + '" style="margin-bottom:8px"><div style="display:flex;justify-content:space-between;align-items:center">' +
        '<strong>Lap ' + l.n + tag + '</strong>' +
        '<span class="mono">' + fmt(l.split) + ' <span style="color:var(--muted)">(' + fmt(l.total) + ')</span></span>' +
        '</div></div>';
    }
    lapsBox.innerHTML = html;
    copyBtn.disabled = laps.length === 0;
  }

  function doReset(){
    running = false; elapsed = 0; laps = [];
    cancelAnimationFrame(raf);
    display.textContent = "00:00.00";
    lapsBox.innerHTML = '<p class="result-note">No laps recorded yet.</p>';
    startBtn.textContent = "Start";
    lapBtn.disabled = true;
    copyBtn.disabled = true;
    announce("Stopwatch reset.");
  }

  startBtn.addEventListener("click", toggleStart);
  lapBtn.addEventListener("click", recordLap);
  resetBtn.addEventListener("click", doReset);

  copyBtn.addEventListener("click", function(){
    if(!laps.length){ return; }
    var text = laps.map(function(l){ return "Lap " + l.n + ": " + fmt(l.split) + " (total " + fmt(l.total) + ")"; }).join("\n");
    var msg = document.getElementById("sw-copy-msg");
    function done(t){ if(msg){ msg.textContent = t; } }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){ done("Laps copied!"); }, function(){ done("Copy failed, select the laps manually."); });
    }else{ done("Copy is not supported in this browser."); }
  });

  fullBtn.addEventListener("click", function(){
    var card = document.querySelector(".calc-card");
    if(!card){ return; }
    if(document.fullscreenElement){ document.exitFullscreen(); }
    else if(card.requestFullscreen){ card.requestFullscreen(); }
  });

  document.addEventListener("keydown", function(e){
    if(e.target && e.target.matches("input, textarea, select, button, a")){ return; }
    if(e.code === "Space"){ e.preventDefault(); toggleStart(); }
    else if(e.code === "KeyL"){ recordLap(); }
    else if(e.code === "KeyR"){ doReset(); }
  });
})();
</script>

{% include related-guides.html %}
