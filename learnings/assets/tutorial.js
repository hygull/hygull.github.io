(function () {
  "use strict";

  var root = document.documentElement;
  var THEME_KEY = "learnings-theme";
  var LANGS = { py: "python", tsx: "typescript", ts: "typescript", js: "javascript", bash: "bash", go: "go", css: "css", json: "json", html: "xml", sql: "sql", text: null,
    /* further languages in the highlight.js common build, for the planned tutorials */
    yaml: "yaml", xml: "xml", scss: "scss", graphql: "graphql", toml: "ini", ini: "ini", diff: "diff", makefile: "makefile",
    c: "c", cpp: "cpp", java: "java", rb: "ruby", php: "php", kotlin: "kotlin", cs: "csharp", rust: "rust", r: "r" };
  var LABELS = { bash: "Terminal", text: "Files", py: "Python", go: "Go", sql: "SQL", js: "JavaScript", ts: "TypeScript", cpp: "C++", cs: "C#", rb: "Ruby", java: "Java", rust: "Rust", kotlin: "Kotlin", graphql: "GraphQL" };

  function readStore(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function writeStore(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage blocked: theme just will not persist */ }
  }

  /* Top bar. A page carries only <header class="topbar" data-nav="GROUP" data-current="KEY"></header>; the bar is
     drawn here from this one list, so a new page or a renamed group is a one-line change. Each link is
     [key, label, path from the site root]. Every bar ends with Archive; the brand links to the home page.
     tools/update_seo.py reads data-nav / data-current too (for breadcrumbs). */
  var NAV = {
    home: { label: "Site", brand: "hygull", links: [["learnings", "Learnings", "index.html"]] },
    frontend: { links: [
      ["react", "React", "learnings/React/docs/react-tutorial.html"],
      ["react-practice", "React practice", "learnings/React/docs/react-practice.html"],
      ["next", "Next.js", "learnings/Next/docs/next-tutorial.html"],
      ["next-practice", "Next practice", "learnings/Next/docs/next-practice.html"],
      ["react-vs-next", "React vs Next", "learnings/Next_React/docs/react-vs-next.html"],
      ["design", "Design", "learnings/Design/docs/design-to-code.html"]
    ] },
    python: { label: "Python paths", links: [
      ["python-basics", "Python Basics", "index.html#python-basics"],
      ["python-advanced", "Python Advanced", "index.html#python-advanced"],
      ["python-practice", "Python in Practice", "index.html#python-practice"],
      ["python-design", "Python Design", "index.html#python-design"]
    ] },
    system: { links: [["system-design", "System Design", "index.html#system-design"]] },
    bash: { links: [["bash", "Bash Notes", "learnings/Bash/docs/bash-notes.html"]] },
    go: { links: [["go", "Go", "index.html#go"]] },
    qa: { links: [["qa", "QA", "index.html#qa"]] },
    redis: { links: [["redis", "Redis", "index.html#redis"]] },
    cloud: { links: [["cloud", "Cloud and DevOps", "index.html#cloud"]] },
    engineering: { links: [["engineering", "Senior Skills", "index.html#engineering"]] },
    ai: { links: [["ai", "AI Engineering", "index.html#ai"]] },
    apis: { links: [["apis", "APIs and Formats", "index.html#apis"]] },
    databases: { links: [["databases", "Databases", "index.html#databases"]] },
    languages: { links: [["languages", "Languages", "index.html#languages"]] },
    web: { links: [["web", "Web Frontend", "index.html#web"]] },
    packages: { links: [["packages", "Package Tools", "index.html#packages"]] }
  };
  /* true when the reader's device asks for reduced motion: no reveals and no seasons then */
  var calm = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var seasonsOn = !calm && !!document.createElement("canvas").getContext;
  /* where the site starts, worked out from this script's own address, so links work from any folder */
  var ownScript = document.currentScript || document.querySelector('script[src*="assets/tutorial.js"]');
  var siteRoot = ownScript ? ownScript.src.replace(/learnings\/assets\/tutorial\.js.*$/, "") : "";
  var topbarEl = document.querySelector("header.topbar[data-nav]");
  if (topbarEl && NAV[topbarEl.getAttribute("data-nav")]) {
    var navDef = NAV[topbarEl.getAttribute("data-nav")];
    var navCurrent = topbarEl.getAttribute("data-current");
    var make = function (tag, attrs, text) {
      var el = document.createElement(tag);
      Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
      if (text) el.textContent = text;
      return el;
    };
    var barIn = make("div", { "class": "topbar-in" });
    barIn.appendChild(make("a", { "class": "brand", href: siteRoot + "index.html" }, navDef.brand || "Learnings"));
    var navEl = make("nav", { "class": "tracks", "aria-label": navDef.label || "Tutorials" });
    navDef.links.concat([["archive", "Archive", "archive.html"]]).forEach(function (link) {
      var a = make("a", { href: siteRoot + link[2] }, link[1]);
      /* "page" when the link is this very page, "true" when it is the group this page belongs to */
      if (link[0] === navCurrent) a.setAttribute("aria-current", link[2].indexOf("#") === -1 ? "page" : "true");
      navEl.appendChild(a);
    });
    barIn.appendChild(navEl);
    var toolsEl = make("div", { "class": "tools" });
    if (document.querySelector("#hub .group")) {        // the landing page: List / Grid / Cards
      var views = make("div", { "class": "view-switch", role: "group", "aria-label": "Layout" });
      [["list", "List"], ["grid", "Grid"], ["card", "Cards"]].forEach(function (v) {
        views.appendChild(make("button", { "class": "btn", type: "button", "data-set-view": v[0], "aria-pressed": v[0] === "list" ? "true" : "false" }, v[1]));
      });
      toolsEl.appendChild(views);
    }
    if (document.getElementById("toc")) {               // a tutorial page: chapter menu (small screens) and search
      toolsEl.appendChild(make("button", { "class": "btn", id: "menu", type: "button", "aria-expanded": "false" }, "Chapters"));
      toolsEl.appendChild(make("input", { id: "q", type: "search", placeholder: "Search chapters", "aria-label": "Search chapters" }));
    }
    if (seasonsOn) {
      /* season dropdown: a pill showing the season's name with the real <select> laid invisibly over it, so the
         bar stays narrow while the open list has full labels. Drawn empty here; seasons.js fills it in. */
      var seasonPick = make("label", { "class": "btn season-pick" });
      seasonPick.appendChild(make("span", { "class": "season-name" }, "Season"));
      seasonPick.appendChild(make("select", { "class": "season-select", "aria-label": "Background season", disabled: "" }));
      toolsEl.appendChild(seasonPick);
    }
    toolsEl.appendChild(make("button", { "class": "btn", id: "theme", type: "button" }, "Dark mode"));
    barIn.appendChild(toolsEl);
    topbarEl.appendChild(barIn);
  }

  /* Theme toggle */
  var saved = readStore(THEME_KEY);
  if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  function isDark() {
    var forced = root.getAttribute("data-theme");
    if (forced) return forced === "dark";
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }
  var themeBtn = document.getElementById("theme");
  function labelTheme() {
    if (themeBtn) themeBtn.textContent = isDark() ? "Light mode" : "Dark mode";
  }
  if (themeBtn) {
    labelTheme();
    themeBtn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      writeStore(THEME_KEY, next);
      labelTheme();
      drawDiagrams();
    });
  }

  /* Style switch: "India" (the default: flag colours, IBM Plex) or "Classic" (the look the site had before).
     Classic is data-style="classic" on <html>; its fonts are fetched only when it is chosen. ?style=classic links to it. */
  var STYLE_KEY = "learnings-style";
  var CLASSIC_FONTS = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;700&display=swap";
  var styleBtns = [];
  function setStyle(name) {
    if (name === "classic") {
      root.setAttribute("data-style", "classic");
      if (!document.getElementById("classic-fonts")) {
        var link = document.createElement("link");
        link.id = "classic-fonts";
        link.rel = "stylesheet";
        link.href = CLASSIC_FONTS;
        link.onload = redrawDiagrams;   // boxes are sized by measuring text, so draw again once the fonts are known
        document.head.appendChild(link);
      }
    } else {
      root.removeAttribute("data-style");
    }
    styleBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-set-style") === name ? "true" : "false");
    });
  }
  var savedStyle = readStore(STYLE_KEY);
  var askedStyle = /[?&]style=(india|classic)\b/.exec(location.search);
  if (askedStyle) savedStyle = askedStyle[1];
  var tools = document.querySelector(".tools");
  if (tools) {
    var styleSwitch = document.createElement("div");
    styleSwitch.className = "view-switch style-switch";
    styleSwitch.setAttribute("role", "group");
    styleSwitch.setAttribute("aria-label", "Theme");
    [["india", "India"], ["classic", "Classic"]].forEach(function (pair) {
      var b = document.createElement("button");
      b.className = "btn";
      b.type = "button";
      b.setAttribute("data-set-style", pair[0]);
      b.textContent = pair[1];
      b.addEventListener("click", function () {
        setStyle(pair[0]);
        writeStore(STYLE_KEY, pair[0]);
        redrawDiagrams();
      });
      styleSwitch.appendChild(b);
      styleBtns.push(b);
    });
    tools.insertBefore(styleSwitch, themeBtn && themeBtn.parentNode === tools ? themeBtn : null);
  }
  setStyle(savedStyle === "classic" ? "classic" : "india");

  /* Diagrams: figure.diagram > script[type="text/x-mermaid"]. Mermaid is loaded only on pages that have one,
     takes its colours from the page's CSS variables, and is redrawn when the theme changes. */
  var MERMAID_URL = "https://cdnjs.cloudflare.com/ajax/libs/mermaid/11.4.0/mermaid.min.js";
  var diagramSources = Array.prototype.slice.call(document.querySelectorAll('figure.diagram > script[type="text/x-mermaid"]'));
  var diagrams = diagramSources.map(function (src) {
    var canvas = document.createElement("div");
    canvas.className = "diagram-canvas";
    src.parentNode.insertBefore(canvas, src);
    return { figure: src.parentNode, canvas: canvas, text: src.textContent.replace(/^\s*\n/, "").replace(/\s+$/, "") };
  });
  var mermaidState = "idle";   // idle | loading | ready | failed
  var drawCount = 0;
  function cssVar(name) {
    return getComputedStyle(document.body).getPropertyValue(name).trim();
  }
  function showSource(d, message) {
    var pre = document.createElement("pre");
    pre.textContent = d.text;
    d.canvas.textContent = "";
    d.canvas.appendChild(pre);
    d.figure.setAttribute("data-error", message);
  }
  function renderDiagrams() {
    var m = window.mermaid;
    m.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: "base",
      fontFamily: cssVar("--font-body"),
      flowchart: { curve: "basis", padding: 12, nodeSpacing: 40, rankSpacing: 48 },
      sequence: { mirrorActors: false, showSequenceNumbers: false },
      themeVariables: {
        darkMode: isDark(),
        background: cssVar("--surface"),
        primaryColor: cssVar("--note-bg"),
        primaryTextColor: cssVar("--fg"),
        primaryBorderColor: cssVar("--accent"),
        secondaryColor: cssVar("--bg"),
        secondaryTextColor: cssVar("--fg"),
        secondaryBorderColor: cssVar("--line"),
        tertiaryColor: cssVar("--bg"),
        tertiaryTextColor: cssVar("--fg"),
        tertiaryBorderColor: cssVar("--line"),
        lineColor: cssVar("--muted"),
        textColor: cssVar("--fg"),
        mainBkg: cssVar("--note-bg"),
        nodeBorder: cssVar("--accent"),
        clusterBkg: cssVar("--bg"),
        clusterBorder: cssVar("--line"),
        titleColor: cssVar("--fg"),
        edgeLabelBackground: cssVar("--surface"),
        actorBkg: cssVar("--note-bg"),
        actorBorder: cssVar("--accent"),
        actorTextColor: cssVar("--fg"),
        actorLineColor: cssVar("--line"),
        signalColor: cssVar("--muted"),
        signalTextColor: cssVar("--fg"),
        labelBoxBkgColor: cssVar("--note-bg"),
        labelBoxBorderColor: cssVar("--line"),
        labelTextColor: cssVar("--fg"),
        loopTextColor: cssVar("--fg"),
        noteBkgColor: cssVar("--bg"),
        noteBorderColor: cssVar("--line"),
        noteTextColor: cssVar("--fg"),
        activationBkgColor: cssVar("--bg"),
        activationBorderColor: cssVar("--accent"),
        classText: cssVar("--fg"),
        fontSize: "14px"
      }
    });
    diagrams.forEach(function (d, i) {
      drawCount += 1;
      m.render("diagram-" + i + "-" + drawCount, d.text).then(function (out) {
        d.canvas.innerHTML = out.svg;
        d.figure.removeAttribute("data-error");
      }, function (err) {
        showSource(d, String(err && err.message ? err.message : err).split("\n")[0]);
      });
    });
  }
  /* Mermaid sizes boxes by measuring text, so the web font must be loaded first or labels get clipped */
  function whenFontsReady(run) {
    var fonts = document.fonts;
    var family = cssVar("--font-body").split(",")[0].trim();
    var wait = fonts && fonts.load
      ? Promise.all([fonts.load("400 14px " + family), fonts.load("600 14px " + family), fonts.ready])
      : Promise.resolve();
    /* never wait on fonts for more than 1.5 s: a blocked or slow font request must not leave diagrams blank */
    var done = false;
    var go = function () { if (!done) { done = true; run(); } };
    /* if the timer won, the boxes were sized with the fallback font: draw once more when the real font arrives */
    wait.then(function () { if (done) run(); else go(); }, go);
    setTimeout(go, 1500);
  }
  function redrawDiagrams() {
    if (mermaidState === "ready") whenFontsReady(renderDiagrams);
  }
  function drawDiagrams() {
    if (!diagrams.length) return;
    if (mermaidState === "ready") { renderDiagrams(); return; }
    if (mermaidState !== "idle") return;
    mermaidState = "loading";
    var tag = document.createElement("script");
    tag.src = MERMAID_URL;
    tag.onload = function () {
      mermaidState = "ready";
      whenFontsReady(renderDiagrams);
    };
    tag.onerror = function () {
      mermaidState = "failed";
      diagrams.forEach(function (d) { showSource(d, "diagram library did not load"); });
    };
    document.head.appendChild(tag);
  }
  drawDiagrams();

  /* Years of experience: <span data-years-since="YYYY-MM-DD">N</span> shows whole years since that date, so it never goes stale */
  Array.prototype.forEach.call(document.querySelectorAll("[data-years-since]"), function (el) {
    var parts = el.getAttribute("data-years-since").split("-").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return;
    var now = new Date();
    var years = now.getFullYear() - parts[0];
    if (now.getMonth() + 1 < parts[1] || (now.getMonth() + 1 === parts[1] && now.getDate() < parts[2])) years -= 1;
    if (years >= 0) el.textContent = String(years);
  });

  /* Back to top: a floating button that appears once the reader has scrolled about a screen down */
  var topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.className = "to-top";
  topBtn.setAttribute("aria-label", "Back to top");
  topBtn.textContent = "\u2191 Top";
  topBtn.hidden = true;
  document.body.appendChild(topBtn);
  topBtn.addEventListener("click", function () {
    window.scrollTo(0, 0);
    var first = document.querySelector(".brand");
    if (first) first.focus({ preventScroll: true });   // keyboard users continue from the top of the page
  });
  var topTicking = false;
  function syncTopBtn() {
    topTicking = false;
    topBtn.hidden = (window.pageYOffset || root.scrollTop) < 700;
  }
  window.addEventListener("scroll", function () {
    if (!topTicking) { topTicking = true; (window.requestAnimationFrame || setTimeout)(syncTopBtn); }
  }, { passive: true });
  syncTopBtn();

  /* Landing page sidebar: highlight the path the reader is currently in
     (the last group whose heading has passed a line 30% down the window) */
  var hubLinks = Array.prototype.slice.call(document.querySelectorAll("#hub-nav a"));
  var hubSections = hubLinks.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });
  if (hubLinks.length) {
    var pathTicking = false;
    var syncPath = function () {
      pathTicking = false;
      var line = window.innerHeight * 0.3;
      var current = -1;
      hubSections.forEach(function (section, i) {
        if (section && section.getBoundingClientRect().top <= line) current = i;
      });
      /* the last group is short, so its heading may never reach the line: at the bottom of the page it wins */
      if (window.innerHeight + (window.pageYOffset || root.scrollTop) >= root.scrollHeight - 4) current = hubSections.length - 1;
      hubLinks.forEach(function (a, i) { a.classList.toggle("active", i === current); });
    };
    window.addEventListener("scroll", function () {
      if (!pathTicking) { pathTicking = true; (window.requestAnimationFrame || setTimeout)(syncPath); }
    }, { passive: true });
    window.addEventListener("resize", syncPath);
    syncPath();
  }

  /* Hub layout switch: list, grid or cards, remembered per browser */
  var hub = document.getElementById("hub");
  var viewBtns = Array.prototype.slice.call(document.querySelectorAll("[data-set-view]"));
  if (hub && viewBtns.length) {
    var VIEW_KEY = "learnings-view";
    var setView = function (view) {
      if (view === "list") hub.removeAttribute("data-view"); else hub.setAttribute("data-view", view);
      viewBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-set-view") === view ? "true" : "false");
      });
    };
    var savedView = readStore(VIEW_KEY);
    var asked = /[?&]view=(list|grid|card)\b/.exec(location.search);   // index.html?view=grid links straight to a layout
    if (asked) savedView = asked[1];
    setView(savedView === "grid" || savedView === "card" ? savedView : "list");
    viewBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var view = b.getAttribute("data-set-view");
        setView(view);
        writeStore(VIEW_KEY, view);
      });
    });
  }

  /* Code blocks: <script type="text/plain" data-lang data-file> becomes a highlighted figure */
  function copyText(text, btn, codeEl) {
    function done() {
      btn.textContent = "Copied";
      setTimeout(function () { btn.textContent = "Copy"; }, 1400);
    }
    function selectFallback() {
      var range = document.createRange();
      range.selectNodeContents(codeEl);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      btn.textContent = "Selected, press copy";
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, selectFallback);
    } else {
      selectFallback();
    }
  }

  var sources = document.querySelectorAll('script[type="text/plain"]');
  Array.prototype.forEach.call(sources, function (src) {
    var lang = src.getAttribute("data-lang") || "tsx";
    var text = src.textContent.replace(/^\s*\n/, "").replace(/\s+$/, "");
    var fig = document.createElement("figure");
    fig.className = "code";
    var cap = document.createElement("figcaption");
    var name = document.createElement("span");
    name.textContent = src.getAttribute("data-file") || LABELS[lang] || lang.toUpperCase();
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy";
    btn.textContent = "Copy";
    cap.appendChild(name);
    cap.appendChild(btn);
    var pre = document.createElement("pre");
    var code = document.createElement("code");
    code.textContent = text;
    var hl = LANGS[lang];
    if (hl && window.hljs) {
      code.className = "language-" + hl;
      try { window.hljs.highlightElement(code); } catch (e) { /* plain text is fine */ }
    }
    pre.appendChild(code);
    fig.appendChild(cap);
    fig.appendChild(pre);
    btn.addEventListener("click", function () { copyText(text, btn, code); });
    src.parentNode.replaceChild(fig, src);
  });

  /* Motion (styles are under "Motion" in tutorial.css).
     1. A thin line under the top bar shows how far down the page the reader is. */
  var topbar = document.querySelector(".topbar");
  if (topbar) {
    var readBar = document.createElement("div");
    readBar.className = "read-progress";
    readBar.setAttribute("aria-hidden", "true");
    topbar.appendChild(readBar);
    var readTicking = false;
    var syncRead = function () {
      readTicking = false;
      var max = root.scrollHeight - window.innerHeight;
      var done = max > 0 ? Math.min(1, Math.max(0, (window.pageYOffset || root.scrollTop) / max)) : 0;
      readBar.style.setProperty("--read", done.toFixed(4));
    };
    var askRead = function () {
      if (!readTicking) { readTicking = true; (window.requestAnimationFrame || setTimeout)(syncRead); }
    };
    window.addEventListener("scroll", askRead, { passive: true });
    window.addEventListener("resize", askRead);
    syncRead();
  }

  /* 2. Tutorial cards and chapters rise into place as they scroll into view. Only elements still below the screen
        are hidden first, so nothing the reader can already see disappears; skipped for reduced motion. */
  if (!calm && "IntersectionObserver" in window) {
    var arrivals = new IntersectionObserver(function (entries) {
      var order = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.style.animationDelay = Math.min(order, 6) * 60 + "ms";   // a row of cards arrives one after another
        order += 1;
        entry.target.classList.add("in");
        arrivals.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -5% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll(".track, .chapter"), function (el) {
      if (el.getBoundingClientRect().top <= window.innerHeight) return;
      el.classList.add("reveal");
      arrivals.observe(el);
    });
  }

  /* Ripple on the profile links: tell the CSS where the pointer came in, so the ripple starts there. */
  if (!calm) {
    document.addEventListener("pointerover", function (event) {
      var link = event.target.closest ? event.target.closest(".socials a") : null;
      if (!link || (event.relatedTarget && link.contains(event.relatedTarget))) return;
      var box = link.getBoundingClientRect();
      link.style.setProperty("--rx", (event.clientX - box.left).toFixed(1) + "px");
      link.style.setProperty("--ry", (event.clientY - box.top).toFixed(1) + "px");
    });
  }

  /* 3. Seasons: a quiet background that follows India's six seasons. It lives in its own file, seasons.js,
        fetched after the page so it never delays reading, and not at all when reduced motion is asked for. */
  if (seasonsOn && siteRoot) {
    var seasonsTag = document.createElement("script");
    seasonsTag.src = siteRoot + "learnings/assets/seasons.js?v=1";
    seasonsTag.async = true;
    document.body.appendChild(seasonsTag);
  }

  /* Chapters: sidebar, prev/next, scroll spy, search */
  var chapters = Array.prototype.slice.call(document.querySelectorAll(".chapter"));
  var toc = document.getElementById("toc");
  if (!toc || !chapters.length) return;

  var list = document.createElement("ol");
  var links = {};
  var items = [];
  chapters.forEach(function (ch, i) {
    var title = ch.querySelector("h2").textContent;
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = "#" + ch.id;
    a.textContent = title;
    li.appendChild(a);
    if (ch.classList.contains("part")) li.className = "toc-part";
    list.appendChild(li);
    links[ch.id] = a;
    items.push({ chapter: ch, li: li, text: ch.textContent.toLowerCase() });

    var pager = document.createElement("nav");
    pager.className = "pager";
    pager.setAttribute("aria-label", "Chapter navigation");
    if (i > 0) {
      var prev = document.createElement("a");
      prev.href = "#" + chapters[i - 1].id;
      prev.textContent = "< " + chapters[i - 1].querySelector("h2").textContent;
      pager.appendChild(prev);
    }
    if (i < chapters.length - 1) {
      var nx = document.createElement("a");
      nx.className = "nx";
      nx.href = "#" + chapters[i + 1].id;
      nx.textContent = chapters[i + 1].querySelector("h2").textContent + " >";
      pager.appendChild(nx);
    }
    ch.appendChild(pager);
  });
  toc.appendChild(list);
  var noMatch = document.createElement("p");
  noMatch.className = "no-match";
  noMatch.hidden = true;
  toc.appendChild(noMatch);

  function setActive(id) {
    Object.keys(links).forEach(function (key) {
      links[key].classList.toggle("active", key === id);
    });
  }
  setActive((location.hash || "").slice(1) in links ? location.hash.slice(1) : chapters[0].id);
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-15% 0px -75% 0px" });
    chapters.forEach(function (ch) { spy.observe(ch); });
  }

  var menuBtn = document.getElementById("menu");
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  list.addEventListener("click", function (event) {
    if (event.target.tagName === "A") document.body.classList.remove("nav-open");
  });

  var search = document.getElementById("q");
  if (search) {
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (item) {
        var match = !q || item.text.indexOf(q) !== -1;
        item.chapter.hidden = !match;
        item.li.hidden = !match;
        if (match) shown += 1;
      });
      noMatch.hidden = shown > 0;
      noMatch.textContent = shown > 0 ? "" : 'No chapter mentions "' + search.value.trim() + '".';
    });
  }
})();
