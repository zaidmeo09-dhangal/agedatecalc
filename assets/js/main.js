/* AgeDateCalc shared scripts: age calculator, world clocks, footer year */

(function(){
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if(yearEl){ yearEl.textContent = new Date().getFullYear(); }

  /* ---------- Dark mode toggle ---------- */
  var themeBtn = document.getElementById("theme-toggle");
  if(themeBtn){
    themeBtn.addEventListener("click", function(){
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try{ localStorage.setItem("agedatecalc-theme", next); }catch(e){}
    });
  }

  /* ---------- Age calculator ---------- */
  function isLeapYear(y){ return (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0); }

  function birthdayThisYear(dob, year){
    var m = dob.getMonth(), d = dob.getDate();
    if(m === 1 && d === 29 && !isLeapYear(year)){ d = 1; m = 2; } // Feb 29 -> Mar 1
    return new Date(year, m, d);
  }

  /* Shared date decomposition (same code in age-calculator.md, date-difference-calculator.md, assets/js/main.js).
     Whole years, then whole months, then leftover days, counted on calendar anchors.
     Adding months clamps to the last day of the target month, and a Feb 29
     anniversary falls on Mar 1 in non-leap years, so no component ever goes negative.
     (isLeapYear is defined above and reused here.) */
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

  /* Strict YYYY-MM-DD parse: rejects rollover dates such as 2023-02-29. */
  function parseDateStrict(v){
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || "");
    if(!m){ return null; }
    var d = makeDate(+m[1], +m[2] - 1, +m[3]);
    if(d.getFullYear() !== +m[1] || d.getMonth() !== +m[2] - 1 || d.getDate() !== +m[3]){ return null; }
    return d;
  }

  function calculateAge(dob){
    var now = new Date();
    var parts = decomposeDates(dob, now);
    var years = parts.years, months = parts.months, days = parts.days;

    var totalDays = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(dob.getFullYear(), dob.getMonth(), dob.getDate())) / 86400000);
    var weekday = dob.toLocaleDateString("en-US", { weekday: "long" });

    var todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var next = birthdayThisYear(dob, now.getFullYear());
    if(next < todayStart){ next = birthdayThisYear(dob, now.getFullYear() + 1); }
    var daysTo = Math.round((Date.UTC(next.getFullYear(), next.getMonth(), next.getDate()) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);

    return { years: years, months: months, days: days, totalDays: totalDays, weekday: weekday, daysTo: daysTo };
  }

  var dobInput = document.getElementById("dob");
  var calcBtn = document.getElementById("calc-age-btn");
  var ageOut = document.getElementById("age-result");

  function runAgeCalc(){
    if(!dobInput || !ageOut){ return; }
    var val = dobInput.value;
    if(!val){
      dobInput.setAttribute("aria-invalid", "true"); ageOut.innerHTML = '<p class="result-note" role="alert">Please pick your date of birth first.</p>'; dobInput.focus();
      return;
    }
    var dob = parseDateStrict(val);
    var todayOnly = new Date(); todayOnly.setHours(0, 0, 0, 0);
    if(!dob || dob > todayOnly){
      dobInput.setAttribute("aria-invalid", "true");
      ageOut.innerHTML = '<p class="result-note" role="alert">Please enter a valid date of birth that is not in the future.</p>';
      dobInput.focus();
      return;
    }
    dobInput.removeAttribute("aria-invalid");
    var a = calculateAge(dob);
    ageOut.innerHTML =
      '<div class="result-grid">' +
        '<div class="result-box"><span class="num">' + a.years + '</span><span class="lbl">Years</span></div>' +
        '<div class="result-box"><span class="num">' + a.months + '</span><span class="lbl">Months</span></div>' +
        '<div class="result-box"><span class="num">' + a.days + '</span><span class="lbl">Days</span></div>' +
        '<div class="result-box"><span class="num">' + a.totalDays.toLocaleString() + '</span><span class="lbl">Total days</span></div>' +
        '<div class="result-box"><span class="num">' + a.weekday + '</span><span class="lbl">Born on</span></div>' +
        '<div class="result-box"><span class="num">' + a.daysTo + '</span><span class="lbl">Days to birthday</span></div>' +
      '</div>' +
      (a.daysTo === 0 ? '<p class="result-note"><strong>Happy birthday!</strong> Today is your birthday.</p>' : '') +
      '<p class="result-note">Need your age on a past or future date, or the full breakdown? Use <a href="/age-calculator/#age-on-date">Age on Date in the Age Calculator</a>.</p>';
  }

  if(calcBtn){ calcBtn.addEventListener("click", runAgeCalc); }
  if(dobInput){
    /* Cap the date picker at today so it never goes stale */
    var _t = new Date();
    var _today = _t.getFullYear() + "-" + ("0" + (_t.getMonth() + 1)).slice(-2) + "-" + ("0" + _t.getDate()).slice(-2);
    dobInput.max = _today;
    dobInput.addEventListener("keydown", function(e){
      if(e.key === "Enter"){ e.preventDefault(); runAgeCalc(); }
    });
  }

  /* Enter key runs the matching calculator (F-007/QA-13). */
  var enterMap = {
    "dd-start": "dd-btn", "dd-end": "dd-btn", "dd-base": "dd-add-btn", "dd-days": "dd-add-btn",
    "ly-year": "ly-check-btn", "ly-from": "ly-list-btn", "ly-to": "ly-list-btn",
    "dft-start": "dft-btn", "dft-num": "dft-btn",
    "bd-start": "bd-btn", "bd-end": "bd-btn",
    "wn-date": "wn-btn", "tdc-start": "tdc-btn", "tdc-end": "tdc-btn",
    "tz-datetime": "tz-btn", "cd-name": "cd-btn", "cd-target": "cd-btn"
  };
  Object.keys(enterMap).forEach(function(inputId){
    var el = document.getElementById(inputId);
    if(!el){ return; }
    el.addEventListener("keydown", function(e){
      if(e.key === "Enter"){
        e.preventDefault();
        var btn = document.getElementById(enterMap[inputId]);
        if(btn){ btn.click(); }
      }
    });
  });

  /* ---------- World clocks ---------- */
  var zones = [
    ["New York", "America/New_York"],
    ["Chicago", "America/Chicago"],
    ["Denver", "America/Denver"],
    ["Los Angeles", "America/Los_Angeles"],
    ["London", "Europe/London"]
  ];
  var clocksWrap = document.getElementById("world-clocks");

  /* Build the clock cards once and update only the time text each second.
     Rebuilding innerHTML every second forced style and layout work and
     hurt mobile Total Blocking Time. Formatters are cached for the same
     reason: toLocaleTimeString builds a new formatter on every call. */
  var clockTimeEls = [];
  var clockFormatters = zones.map(function(z){
    return new Intl.DateTimeFormat("en-US", { timeZone: z[1], hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
  });
  function buildClocks(){
    if(!clocksWrap || clockTimeEls.length){ return; }
    zones.forEach(function(z){
      var card = document.createElement("div"); card.className = "clock";
      var city = document.createElement("span"); city.className = "city"; city.textContent = z[0];
      var time = document.createElement("span"); time.className = "time";
      card.appendChild(city); card.appendChild(time);
      clocksWrap.appendChild(card);
      clockTimeEls.push(time);
    });
  }
  function tickClocks(){
    if(!clocksWrap){ return; }
    buildClocks();
    var now = new Date();
    clockTimeEls.forEach(function(el, i){
      var t = clockFormatters[i].format(now);
      if(el.textContent !== t){ el.textContent = t; }
    });
  }

  if(clocksWrap){
    clocksWrap.setAttribute("aria-hidden", "true");
    tickClocks();
    setInterval(tickClocks, 1000);
  }
  /* ---------- Midnight rollover for today defaults ----------
     Fields marked data-auto-today were pre-filled with today by their page.
     At local midnight they move to the new today, unless the user edited
     them (manual value is never overwritten). A 30 second date check also
     catches sleep or background throttling across midnight. */
  function localDateStr(d){
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  var autoFields = [];
  document.querySelectorAll("[data-auto-today]").forEach(function(el){
    var rec = { el: el, autoValue: el.value, manual: false };
    /* A value that is not today at load came from a share link or the user. */
    if(el.value && el.value.slice(0, 10) !== localDateStr(new Date())){ rec.manual = true; }
    el.addEventListener("input", function(){ rec.manual = (el.value !== rec.autoValue); });
    autoFields.push(rec);
  });
  var lastLocalDate = localDateStr(new Date());
  function midnightRollover(){
    var now = new Date();
    var today = localDateStr(now);
    if(today === lastLocalDate){ return; }
    lastLocalDate = today;
    if(yearEl){ yearEl.textContent = now.getFullYear(); }
    if(dobInput){ dobInput.max = today; }
    autoFields.forEach(function(rec){
      if(rec.manual){ return; }
      var timePart = rec.el.getAttribute("data-auto-time");
      rec.autoValue = timePart ? today + "T" + timePart : today;
      rec.el.value = rec.autoValue;
      rec.el.dispatchEvent(new Event("input", { bubbles: true }));
      rec.manual = false;
      var btnId = rec.el.getAttribute("data-rerun-button");
      var onlyIf = rec.el.getAttribute("data-rerun-if");
      if(btnId && (!onlyIf || (document.getElementById(onlyIf) && document.getElementById(onlyIf).value))){
        var btn = document.getElementById(btnId);
        var resultId = rec.el.getAttribute("data-rerun-result");
        var resultEl = resultId ? document.getElementById(resultId) : null;
        if(btn && (!resultEl || resultEl.innerHTML.trim() !== "")){ btn.click(); }
      }
    });
    /* Birthday countdown: recompute target for the new day if it is running. */
    var bcDob = document.getElementById("bc-dob");
    var bcBtn = document.getElementById("bc-btn");
    var bcResult = document.getElementById("bc-result");
    if(bcDob && bcBtn && bcResult && bcDob.value && bcResult.innerHTML.trim() !== ""){ bcBtn.click(); }
    /* Homepage age result: refresh for the new today if already shown. */
    if(dobInput && ageOut && dobInput.value && ageOut.innerHTML.trim() !== ""){ runAgeCalc(); }
    tickClocks();
  }
  setInterval(midnightRollover, 30000);
  document.addEventListener("visibilitychange", function(){ if(!document.hidden){ midnightRollover(); } });

})();
