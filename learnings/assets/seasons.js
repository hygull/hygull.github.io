/* Seasons: a quiet moving background that follows India's six seasons (ritu).

   Winter       (Shishir, Jan-Feb)  steady snowfall
   Spring       (Vasant,  Mar-Apr)  petals drift down
   Summer       (Grishma, May-Jun)  sunlight falls from the top corner in soft rays, with dust drifting in it
   Monsoon      (Varsha,  Jul-Aug)  rain, with ripples where drops land
   Autumn       (Sharad,  Sep-Oct)  leaves fall
   Early winter (Hemant,  Nov-Dec)  mist and the first light snow

   It is drawn on one fixed canvas BEHIND the page (z-index -1), so it shows in the empty areas and never covers
   text, cards or code. tutorial.js loads this file after the page, and not at all for readers who ask for reduced
   motion. The dropdown in the top bar (label.season-pick, placed there by tutorial.js and filled in here) starts
   on the season the calendar gives and lets the reader pick another one, or "No season"; each row gives the season's
   months and the pill's tooltip spells them out. A different pick is kept
   in localStorage ("learnings-season"); picking today's season again goes back to following the calendar.
   ?season=varsha (or =off) previews one. Styles are under "Seasons" in tutorial.css. To change a season, edit its
   entry in SEASONS and its draw function. */
(function () {
  "use strict";

  var KEY = "learnings-season";
  /* in calendar order, January first: this is also the order of the dropdown */
  var SEASONS = [
    { key: "shishir", name: "Shishir", english: "Winter", months: [0, 1], kind: "snow", density: 1.5, big: true },
    { key: "vasant", name: "Vasant", english: "Spring", months: [2, 3], kind: "petal", density: 0.55 },
    { key: "grishma", name: "Grishma", english: "Summer", months: [4, 5], kind: "mote", density: 0.35, sun: true },
    { key: "varsha", name: "Varsha", english: "Monsoon", months: [6, 7], kind: "rain", density: 1.5 },
    { key: "sharad", name: "Sharad", english: "Autumn", months: [8, 9], kind: "leaf", density: 0.5 },
    { key: "hemant", name: "Hemant", english: "Early winter", months: [10, 11], kind: "snow", density: 0.9, mist: 4 }
  ];
  /* colours per kind, for a light page and for a dark one */
  var COLOURS = {
    petal: { light: ["#f29bb8", "#f7b9cd", "#ffb347", "#f6c56b"], dark: ["#ff9fc0", "#ffc4d6", "#ffc266", "#ffe0a3"] },
    mote: { light: ["#ff9933", "#f2b134", "#e8862a"], dark: ["#ffb347", "#ffd37a", "#ff9933"] },
    rain: { light: ["#4f6fb0", "#6a86c2"], dark: ["#9db8f0", "#c3d4fb"] },
    leaf: { light: ["#d9772b", "#c0492b", "#e3a02c", "#8a5a2b", "#b5651d"], dark: ["#f09a4a", "#e0674a", "#f2bd55", "#c08a55"] },
    snow: { light: ["#8fa8d8", "#a9bde3", "#7f97c8"], dark: ["#ffffff", "#dfe8ff", "#c9d6f7"] },
    mist: { light: "120, 140, 185", dark: "190, 205, 240" },
    sun: { light: "255, 160, 30", dark: "255, 205, 120" }
  };

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  /* "Jul-Aug" for the list, "July and August" for the tooltip */
  function monthRange(s, long) {
    var first = MONTHS[s.months[0]], second = MONTHS[s.months[1]];
    return long ? first + " and " + second : first.slice(0, 3) + "-" + second.slice(0, 3);
  }

  function seasonOfToday() {
    var month = new Date().getMonth();
    for (var i = 0; i < SEASONS.length; i += 1) if (SEASONS[i].months.indexOf(month) !== -1) return SEASONS[i];
    return SEASONS[0];
  }
  function seasonByKey(key) {
    for (var i = 0; i < SEASONS.length; i += 1) if (SEASONS[i].key === key) return SEASONS[i];
    return null;
  }
  function readChoice() {
    var asked = /[?&]season=([a-z]+)\b/.exec(location.search);
    if (asked && (asked[1] === "off" || seasonByKey(asked[1]))) return asked[1];
    var kept = null;
    try { kept = localStorage.getItem(KEY); } catch (e) { /* storage blocked */ }
    return kept === "off" || seasonByKey(kept) ? kept : seasonOfToday().key;
  }
  function saveChoice(value) {
    /* today's own season is not stored, so the page keeps following the calendar */
    try { if (value === seasonOfToday().key) localStorage.removeItem(KEY); else localStorage.setItem(KEY, value); } catch (e) { /* not kept */ }
  }

  var canvas = document.createElement("canvas");
  canvas.className = "season-sky";
  canvas.setAttribute("aria-hidden", "true");
  var ctx = canvas.getContext("2d");
  if (!ctx) return;
  document.body.appendChild(canvas);

  /* the dropdown: tutorial.js leaves an empty one in the top bar so nothing shifts when this file arrives.
     The pill shows the English name (span.season-name); the list of the <select> over it has the full labels. */
  var picker = document.querySelector(".season-pick select");
  var pickerName = document.querySelector(".season-pick .season-name");
  if (picker) {
    picker.textContent = "";
    SEASONS.forEach(function (s) {
      var option = document.createElement("option");
      option.value = s.key;
      option.textContent = s.english + " \u00b7 " + s.name + " \u00b7 " + monthRange(s, false);
      picker.appendChild(option);
    });
    var none = document.createElement("option");
    none.value = "off";
    none.textContent = "No season";
    picker.appendChild(none);
    picker.disabled = false;
    picker.setAttribute("aria-label", "Background season");
  }

  var width = 0, height = 0, ratio = 1;
  var season = null;        // the season being drawn, or null when off
  var bits = [];            // falling or rising things
  var rings = [];           // ripples where rain lands
  var mists = [];
  var rays = [];            // sunbeams, summer only
  var dark = false;
  var running = false;
  var last = 0;
  /* reading pages get a thinner fall than the landing page */
  var pageFactor = document.getElementById("toc") ? 0.4 : 1;

  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function isDark() {
    /* light text means a dark page; works for both themes and for the system setting */
    var m = /(\d+)[, ]+(\d+)[, ]+(\d+)/.exec(getComputedStyle(document.body).color);
    return !!m && (+m[1] + +m[2] + +m[3]) / 3 > 140;
  }
  function palette(kind) { return COLOURS[kind][dark ? "dark" : "light"]; }

  function resize() {
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  /* one falling or rising thing; fresh = placed anywhere on screen (at start), otherwise it enters from an edge */
  function makeBit(kind, fresh) {
    var b = { kind: kind, x: rand(0, width), phase: rand(0, 6.28), colour: pick(palette(kind)), spin: 0, turn: 0 };
    if (kind === "rain") {
      b.len = rand(10, 20);
      b.vy = rand(560, 820);
      b.vx = -b.vy * 0.16;
      b.land = rand(height * 0.35, height + 30);   // where this drop hits and leaves a ripple
      b.y = fresh ? rand(-height, b.land) : rand(-80, -10);
      b.alpha = rand(0.3, 0.55);
    } else if (kind === "mote") {
      b.size = rand(1.2, 3.2);                     // dust in the sunlight, sinking slowly along the rays
      b.vy = rand(6, 20);
      b.vx = rand(-9, -2);
      b.sway = rand(5, 14);
      b.y = fresh ? rand(0, height) : -10;
      b.alpha = rand(0.25, 0.6);
    } else if (kind === "snow") {
      b.size = season && season.big ? rand(1.6, 5) : rand(1.4, 3.9);
      b.vy = rand(22, 60) * (0.6 + b.size / 5);
      b.vx = rand(-10, 4);
      b.sway = rand(8, 26);
      b.y = fresh ? rand(0, height) : -10;
      b.alpha = rand(0.45, 0.85);
      b.turn = rand(-0.6, 0.6);
    } else {                                        // petal or leaf
      b.size = kind === "leaf" ? rand(0.7, 1.35) : rand(0.6, 1.1);
      b.vy = kind === "leaf" ? rand(36, 78) : rand(26, 54);
      b.vx = rand(-18, 6);
      b.sway = rand(18, 46);
      b.y = fresh ? rand(0, height) : -20;
      b.alpha = rand(0.55, 0.9);
      b.spin = rand(0, 6.28);
      b.turn = rand(-1.4, 1.4);
    }
    return b;
  }

  function populate() {
    bits = [];
    rings = [];
    mists = [];
    rays = [];
    if (!season) return;
    var count = Math.round(Math.max(10, Math.min(70, (width * height) / 26000)) * season.density * pageFactor);
    for (var i = 0; i < count; i += 1) bits.push(makeBit(season.kind, true));
    if (season.sun) rays = makeRays();
    for (var m = 0; m < (season.mist || 0); m += 1) {
      mists.push({ x: rand(0, width), y: rand(height * 0.15, height * 0.95), r: rand(160, 300), vx: rand(6, 16) * (m % 2 ? -1 : 1), alpha: rand(0.05, 0.09) });
    }
  }

  /* summer: a sun just above the top right corner, a warm glow under it and beams fanning down over the page.
     Each beam is a thin wedge that fades with distance, brightens and dims slowly, and sways a little. */
  function makeRays() {
    var list = [], count = 11;
    for (var k = 0; k < count; k += 1) {
      list.push({
        angle: 0.96 + (k + rand(-0.3, 0.3)) * (2.04 / (count - 1)),    // 55 to 172 degrees: down-right round to left
        spread: rand(0.03, 0.1), phase: rand(0, 6.28), pace: rand(0.3, 0.7), alpha: rand(0.1, 0.2)
      });
    }
    return list;
  }
  function drawSun(t) {
    var cx = width * 0.86, cy = -20;
    var reach = Math.sqrt(width * width + height * height) * 1.05;
    var rgb = palette("sun");
    var strength = (dark ? 0.7 : 1) * (pageFactor < 1 ? 0.6 : 1);
    var glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 360);
    glow.addColorStop(0, "rgba(" + rgb + ", " + (0.4 * strength) + ")");
    glow.addColorStop(1, "rgba(" + rgb + ", 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(cx - 360, 0, 720, 360);
    for (var k = 0; k < rays.length; k += 1) {
      var ray = rays[k];
      var a = ray.angle + Math.sin(t * ray.pace * 0.5 + ray.phase) * 0.03;
      var shine = ray.alpha * strength * (0.55 + 0.45 * Math.sin(t * ray.pace + ray.phase));
      var beam = ctx.createRadialGradient(cx, cy, 0, cx, cy, reach);
      beam.addColorStop(0, "rgba(" + rgb + ", " + shine + ")");
      beam.addColorStop(0.55, "rgba(" + rgb + ", " + (shine * 0.45) + ")");
      beam.addColorStop(1, "rgba(" + rgb + ", 0)");
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a - ray.spread) * reach, cy + Math.sin(a - ray.spread) * reach);
      ctx.lineTo(cx + Math.cos(a + ray.spread) * reach, cy + Math.sin(a + ray.spread) * reach);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawLeaf(b) {
    ctx.beginPath();
    ctx.moveTo(0, -11);
    ctx.bezierCurveTo(9, -6, 8, 6, 0, 11);
    ctx.bezierCurveTo(-8, 6, -9, -6, 0, -11);
    ctx.fill();
    ctx.globalAlpha = b.alpha * 0.5;
    ctx.strokeStyle = dark ? "#3a2412" : "#6b3d14";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(0, 14);                               // midrib and a short stalk
    ctx.stroke();
  }
  function drawPetal() {
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.bezierCurveTo(7, -4, 5, 6, 0, 8);
    ctx.bezierCurveTo(-5, 6, -7, -4, 0, -8);
    ctx.fill();
  }
  function drawFlake(b) {
    if (b.size < 3.4) {
      ctx.beginPath();
      ctx.arc(0, 0, b.size, 0, 6.2832);
      ctx.fill();
      return;
    }
    ctx.strokeStyle = b.colour;                      // a large flake: six arms
    ctx.lineWidth = 1.1;
    ctx.lineCap = "round";
    for (var arm = 0; arm < 3; arm += 1) {
      ctx.rotate(1.0472);
      ctx.beginPath();
      ctx.moveTo(-b.size * 1.5, 0);
      ctx.lineTo(b.size * 1.5, 0);
      ctx.stroke();
    }
  }

  function frame(now) {
    if (!running) return;
    var dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    var t = now / 1000;
    ctx.clearRect(0, 0, width, height);
    if (rays.length) drawSun(t);

    for (var m = 0; m < mists.length; m += 1) {
      var mist = mists[m];
      mist.x += mist.vx * dt;
      if (mist.x - mist.r > width) mist.x = -mist.r;
      if (mist.x + mist.r < 0) mist.x = width + mist.r;
      var glow = ctx.createRadialGradient(mist.x, mist.y, 0, mist.x, mist.y, mist.r);
      glow.addColorStop(0, "rgba(" + palette("mist") + ", " + mist.alpha + ")");
      glow.addColorStop(1, "rgba(" + palette("mist") + ", 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(mist.x - mist.r, mist.y - mist.r, mist.r * 2, mist.r * 2);
    }

    for (var i = 0; i < bits.length; i += 1) {
      var b = bits[i];
      if (b.kind === "rain") {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.y >= b.land) {
          if (b.land < height) rings.push({ x: b.x, y: b.land, age: 0, colour: b.colour });
          bits[i] = makeBit("rain", false);
          continue;
        }
        ctx.globalAlpha = b.alpha;
        ctx.strokeStyle = b.colour;
        ctx.lineWidth = 1.2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x + b.len * 0.16, b.y - b.len);
        ctx.stroke();
        continue;
      }
      b.x += (b.vx + Math.sin(t * 0.9 + b.phase) * b.sway) * dt;
      b.y += b.vy * dt;
      b.spin += b.turn * dt;
      if (b.y > height + 24 || b.y < -24 || b.x < -30 || b.x > width + 30) {
        bits[i] = makeBit(b.kind, false);
        continue;
      }
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.fillStyle = b.colour;
      if (b.kind === "mote") {
        ctx.globalAlpha = b.alpha * (0.55 + 0.45 * Math.sin(t * 1.6 + b.phase));
        ctx.shadowColor = b.colour;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(0, 0, b.size, 0, 6.2832);
        ctx.fill();
      } else if (b.kind === "snow") {
        ctx.globalAlpha = b.alpha;
        ctx.rotate(b.spin);
        drawFlake(b);
      } else {
        ctx.globalAlpha = b.alpha;
        ctx.rotate(b.spin + Math.sin(t * 1.3 + b.phase) * 0.5);
        ctx.scale(b.size * (0.55 + 0.45 * Math.abs(Math.cos(t * 0.8 + b.phase))), b.size);   // it tumbles
        if (b.kind === "leaf") drawLeaf(b); else drawPetal();
      }
      ctx.restore();
    }

    for (var r = rings.length - 1; r >= 0; r -= 1) {
      var ring = rings[r];
      ring.age += dt;
      if (ring.age > 0.6) { rings.splice(r, 1); continue; }
      ctx.globalAlpha = 0.4 * (1 - ring.age / 0.6);
      ctx.strokeStyle = ring.colour;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(ring.x, ring.y, 3 + ring.age * 22, 1.2 + ring.age * 7, 0, 0, 6.2832);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  function start() {
    if (running || !season) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    ctx.clearRect(0, 0, width, height);
  }

  function apply(key) {
    season = key === "off" ? null : seasonByKey(key);
    document.documentElement.setAttribute("data-season", season ? season.key : "off");
    if (picker) picker.value = season ? season.key : "off";
    if (pickerName) pickerName.textContent = season ? season.english : "No season";
    if (picker) {
      /* hover text: the season's months, so the six seasons are easy to remember */
      picker.title = (season
        ? season.english + " (" + season.name + "): " + monthRange(season, true) + "."
        : "The background season is off.") + " India has six seasons of two months each; pick one to feel it.";
    }
    dark = isDark();
    populate();
    if (season) start(); else stop();
  }

  if (picker) {
    picker.addEventListener("change", function () {
      saveChoice(picker.value);
      apply(picker.value);
    });
  }
  window.addEventListener("resize", function () { resize(); populate(); });
  /* nothing is drawn while the tab is hidden; colours are re-read when the theme may have changed */
  document.addEventListener("visibilitychange", function () { if (document.hidden) running = false; else { dark = isDark(); start(); } });
  document.addEventListener("click", function (event) {
    if (event.target === picker) return;
    setTimeout(function () {
      var now = isDark();
      if (now !== dark) { dark = now; populate(); }
    }, 60);
  });

  resize();
  apply(readChoice());
})();
