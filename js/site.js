/* =====================================================================
   Michigan Compounding Fund · shared site behaviour
   - Builds the header, mobile menu and footer on every page
   - Fills in content from content.js (board, sectors, timeline, links)
   - Draws the compounding curve, condenses the nav, reveals on scroll
   You should not need to edit this file to change text or links.
   ===================================================================== */
(function () {
  "use strict";

  var C = window.MCF || {};
  var L = C.links || {};
  var doc = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var NAV = [
    { href: "index.html",     key: "home",      label: "Home" },
    { href: "approach.html",  key: "approach",  label: "Approach" },
    { href: "education.html", key: "education", label: "Education" },
    { href: "team.html",      key: "team",      label: "Team" },
    { href: "join.html",      key: "join",      label: "Join" }
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* ---------- Social icons (Instagram, LinkedIn, email) ---------- */
  var ICONS = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.4"/><circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="M3 6l9 7 9-7"/></svg>'
  };
  function socialIcons(extra) {
    var items = [];
    if (L.instagram) items.push('<a class="sicon" href="' + esc(L.instagram) + '" target="_blank" rel="noopener" aria-label="MCF on Instagram" title="Instagram">' + ICONS.instagram + "</a>");
    if (L.linkedin) items.push('<a class="sicon" href="' + esc(L.linkedin) + '" target="_blank" rel="noopener" aria-label="MCF on LinkedIn" title="LinkedIn">' + ICONS.linkedin + "</a>");
    // Opens a new Gmail draft addressed to the club, in a new tab
    if (L.email) items.push('<a class="sicon" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=' + encodeURIComponent(L.email) + '" target="_blank" rel="noopener" aria-label="Email MCF in Gmail" title="Email ' + esc(L.email) + '">' + ICONS.email + "</a>");
    return '<div class="sicons' + (extra ? " " + extra : "") + '">' + items.join("") + "</div>";
  }

  /* ---------- Header + mobile menu ---------- */
  function buildHeader() {
    var mount = document.querySelector("[data-site-header]");
    if (!mount) return;
    var page = document.body.getAttribute("data-page");
    var links = NAV.filter(function (n) { return n.key !== "join"; }).map(function (n) {
      return '<a class="nav-link" href="' + n.href + '"' + (n.key === page ? ' aria-current="page"' : "") + ">" + n.label + "</a>";
    }).join("");
    var mm = NAV.map(function (n, i) {
      return '<li><a href="' + n.href + '"' + (n.key === page ? ' aria-current="page"' : "") + '><span class="label">' + pad2(i + 1) + "</span>" + n.label + "</a></li>";
    }).join("");

    mount.className = "site-header";
    mount.innerHTML =
      '<div class="wrap">' +
        '<a class="brand" href="index.html" aria-label="Michigan Compounding Fund, home">' +
          '<img src="assets/mcf-logo-on-dark.png" width="720" height="424" alt="MCF">' +
        "</a>" +
        '<nav class="nav" aria-label="Main">' + links +
          socialIcons("sicons--nav") +
          '<a class="btn btn--gold" href="join.html"' + (page === "join" ? ' aria-current="page"' : "") + ">Join</a>" +
        "</nav>" +
        '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu">' +
          '<span class="mt-text">Menu</span><span class="bars" aria-hidden="true"></span>' +
        "</button>" +
      "</div>";

    var menu = document.createElement("div");
    menu.className = "mobile-menu";
    menu.id = "mobile-menu";
    menu.setAttribute("aria-label", "Site menu");
    menu.innerHTML =
      '<nav aria-label="Mobile"><ol>' + mm + "</ol></nav>" +
      '<a class="btn btn--gold btn--xl" href="join.html#apply">Interest form <span class="arrow" aria-hidden="true">→</span></a>' +
      '<div class="mm-foot label">' +
        '<a href="mailto:' + esc(L.email) + '">' + esc(L.email) + "</a>" +
        '<a href="' + esc(L.instagram) + '" target="_blank" rel="noopener">Instagram ' + esc(L.instagramHandle) + "</a>" +
        socialIcons() +
      "</div>";
    mount.insertAdjacentElement("afterend", menu);

    var btn = mount.querySelector(".menu-toggle");
    var txt = btn.querySelector(".mt-text");
    function setOpen(open) {
      document.body.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      txt.textContent = open ? "Close" : "Menu";
      if (open) { var f = menu.querySelector("a"); if (f) f.focus({ preventScroll: true }); }
    }
    btn.addEventListener("click", function () { setOpen(!document.body.classList.contains("menu-open")); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setOpen(false); btn.focus(); }
    });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 900) setOpen(false); });

    // Condense on scroll
    var ticking = false;
    function onScroll() {
      mount.classList.toggle("is-condensed", window.scrollY > 40);
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();
  }

  /* ---------- Footer ---------- */
  function buildFooter() {
    var mount = document.querySelector("[data-site-footer]");
    if (!mount) return;
    var year = new Date().getFullYear();
    mount.className = "site-footer";
    mount.innerHTML =
      '<div class="wrap">' +
        '<div class="footer__top">' +
          '<div class="footer__brand">' +
            '<img src="assets/mcf-logo-on-dark.png" width="720" height="424" alt="Michigan Compounding Fund logo" loading="lazy">' +
            "<p>A long-term investing club at the University of Michigan.</p>" +
            socialIcons("sicons--footer") +
          "</div>" +
          '<div class="footer__col"><span class="label">Site</span><ul>' +
            NAV.map(function (n) { return '<li><a href="' + n.href + '">' + n.label + "</a></li>"; }).join("") +
          "</ul></div>" +
          '<div class="footer__col footer__col--contact"><span class="label">Contact</span><ul>' +
            '<li><a href="mailto:' + esc(L.email) + '">' + esc(L.email) + "</a></li>" +
            '<li><a href="' + esc(L.instagram) + '" target="_blank" rel="noopener">Instagram · ' + esc(L.instagramHandle) + "</a></li>" +
            '<li><a href="' + esc(L.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a></li>' +
            '<li><a href="join.html#apply">Interest form</a></li>' +
          "</ul></div>" +
        "</div>" +
        '<div class="footer__bottom">' +
          "<p>Michigan Compounding Fund is a student organization at the University of Michigan. Nothing on this site is investment advice.</p>" +
          '<span class="label">© ' + year + " MCF</span>" +
        "</div>" +
      "</div>";
  }

  /* ---------- Content rendering from content.js ---------- */
  function initials(name) {
    return String(name || "").trim().split(/\s+/).map(function (p) { return p.charAt(0); }).slice(0, 2).join("").toUpperCase();
  }

  /* ---------- Holding through downturns (numbers: "market" in content.js) ---------- */
  function growth(m, year, n) {            // what $1 becomes after n full years
    var v = 1, at = year - m.firstYear;
    for (var k = 0; k < n; k++) v *= 1 + m.returns[at + k] / 100;
    return v;
  }
  function usd(v) { return "$" + Math.round(v).toLocaleString("en-US"); }
  function change(v) {
    var p = Math.round((v / 1000 - 1) * 100);
    return p === 0 ? "about even" : (p > 0 ? "up " : "down ") + Math.abs(p).toLocaleString("en-US") + "%";
  }
  function years(n) { return n + (n === 1 ? " year" : " years"); }

  function buildHolding(el, m) {
    var last = m.firstYear + m.returns.length - 1;
    var sets = m.downturns.map(function (d) {
      var n = Math.min(20, last - d.year + 1), pts = [];
      for (var k = 0; k <= n; k++) pts.push(1000 * growth(m, d.year, k));
      return { year: d.year, name: d.name, n: n, pts: pts };
    });
    var marks = [1, 5, 10, 20];
    el.innerHTML =
      '<div class="hold__tabs" role="group" aria-label="Choose a downturn">' + sets.map(function (s, i) {
        return '<button type="button" class="hold__tab" aria-pressed="' + (i === 0) + '"><span class="label">' + s.year + "</span>" + esc(s.name) + "</button>";
      }).join("") + "</div>" +
      '<dl class="hold__reads" aria-live="polite"></dl>' +
      '<div class="hold__plot" tabindex="0" role="img"><svg aria-hidden="true"></svg><div class="hold__tip" hidden></div></div>' +
      '<details class="hold__table"><summary>See the numbers as a table</summary><div><table><thead><tr><th scope="col">$1,000 invested at the start of</th>' +
      marks.map(function (y) { return '<th scope="col">After ' + years(y) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      sets.map(function (s) {
        return '<tr><th scope="row">' + s.year + " · " + esc(s.name) + "</th>" + marks.map(function (y) {
          return "<td>" + (y <= s.n ? usd(s.pts[y]) : usd(s.pts[s.n]) + " after " + s.n) + "</td>";
        }).join("") + "</tr>";
      }).join("") + "</tbody></table></div></details>";
    var tabs = el.querySelectorAll(".hold__tab"), reads = el.querySelector(".hold__reads");
    var plot = el.querySelector(".hold__plot"), svg = plot.querySelector("svg"), tip = plot.querySelector(".hold__tip");
    var cur = sets[0], geo, at = -1;

    function draw() {
      var W = plot.clientWidth, H = W < 600 ? 280 : 380;
      if (!W) return;
      var l = W < 600 ? 56 : 64, r = 16, t = 34, b = 34;
      var max = Math.max.apply(null, cur.pts) * 1.04;
      var step = [500, 1000, 2000, 2500, 5000].filter(function (s) { return max / s <= 5; })[0] || 5000;
      var top = Math.ceil(max / step) * step;
      var x = function (k) { return l + k / 20 * (W - l - r); };
      var y = function (v) { return t + (1 - v / top) * (H - t - b); };
      var path = function (a, z) {
        var s = "";
        for (var k = a; k <= z; k++) s += (k === a ? "M" : "L") + x(k).toFixed(1) + " " + y(cur.pts[k]).toFixed(1);
        return s;
      };
      var out = "";
      for (var v = 0; v <= top; v += step) {
        out += '<line class="hg" x1="' + l + '" x2="' + (W - r) + '" y1="' + y(v) + '" y2="' + y(v) + '"/>' +
          '<text x="' + (l - 10) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + usd(v) + "</text>";
      }
      [0, 5, 10, 15, 20].forEach(function (k) {
        out += '<text x="' + x(k) + '" y="' + (H - 8) + '" text-anchor="' + (k === 0 ? "start" : k === 20 ? "end" : "middle") + '">' +
          (k === 0 ? (W < 600 ? cur.year : "Start of " + cur.year) : k + (W < 600 ? " yr" : " years")) + "</text>";
      });
      out += '<line class="hdiv" x1="' + x(5) + '" x2="' + x(5) + '" y1="' + (t - 22) + '" y2="' + (H - b) + '"/>' +
        '<text class="hz" x="' + (x(5) - 10) + '" y="' + (t - 12) + '" text-anchor="end">Years 1–5</text>' +
        '<text class="hz" x="' + (x(5) + 10) + '" y="' + (t - 12) + '">Years 5–20</text>' +
        '<line class="hbase" x1="' + l + '" x2="' + (W - r) + '" y1="' + y(1000) + '" y2="' + y(1000) + '"/>' +
        '<text x="' + (W - r) + '" y="' + (y(1000) - 7) + '" text-anchor="end">$1,000 invested</text>' +
        '<path class="hl hl--short" d="' + path(0, Math.min(5, cur.n)) + '"/>' +
        (cur.n > 5 ? '<path class="hl hl--long" d="' + path(5, cur.n) + '"/>' : "") +
        '<circle class="hend" r="5" cx="' + x(cur.n) + '" cy="' + y(cur.pts[cur.n]) + '"/>' +
        '<g class="hcur" visibility="hidden"><line y1="' + t + '" y2="' + (H - b) + '"/><circle r="5"/></g>';
      svg.setAttribute("width", W); svg.setAttribute("height", H); svg.innerHTML = out;
      geo = { x: x, y: y, l: l, r: r, W: W };
      hide();
    }
    function point(k) {
      at = Math.max(0, Math.min(cur.n, k));
      var g = svg.querySelector(".hcur"), px = geo.x(at), py = geo.y(cur.pts[at]);
      g.setAttribute("visibility", "visible");
      g.firstChild.setAttribute("x1", px); g.firstChild.setAttribute("x2", px);
      g.lastChild.setAttribute("cx", px); g.lastChild.setAttribute("cy", py);
      tip.innerHTML = "<strong>" + usd(cur.pts[at]) + "</strong><span>" + (at === 0 ? "Start of " + cur.year : "After " + years(at) + ", end of " + (cur.year + at - 1)) + "</span>";
      tip.hidden = false;
      var w = tip.offsetWidth, h = tip.offsetHeight;
      tip.style.left = Math.max(0, Math.min(geo.W - w, px - w / 2)) + "px";
      tip.style.top = (py - h - 14 < 0 ? py + 14 : py - h - 14) + "px";
    }
    function hide() { at = -1; tip.hidden = true; var g = svg.querySelector(".hcur"); if (g) g.setAttribute("visibility", "hidden"); }
    function pick(i) {
      cur = sets[i];
      tabs.forEach(function (b, j) { b.setAttribute("aria-pressed", String(i === j)); });
      var ys = marks.filter(function (k) { return k <= cur.n; });
      if (cur.n < 20) ys.push(cur.n);
      reads.innerHTML = ys.map(function (k) {
        return '<div class="' + (k > 5 ? "is-long" : "") + '"><dt class="label">After ' + years(k) + "</dt><dd>" + usd(cur.pts[k]) + "<span>" + change(cur.pts[k]) + "</span></dd></div>";
      }).join("");
      plot.setAttribute("aria-label", "Line chart. $1,000 invested in the S&P 500 at the start of " + cur.year + ": " +
        ys.map(function (k) { return usd(cur.pts[k]) + " after " + years(k); }).join(", ") + ". Use the arrow keys to move year by year.");
      draw();
    }
    tabs.forEach(function (b, i) { b.addEventListener("click", function () { pick(i); }); });
    function move(e) {
      var px = e.clientX - plot.getBoundingClientRect().left;
      point(Math.round((px - geo.l) / (geo.W - geo.l - geo.r) * 20));
    }
    plot.addEventListener("pointermove", move);
    plot.addEventListener("pointerdown", move);
    plot.addEventListener("pointerleave", hide);
    plot.addEventListener("blur", hide);
    plot.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") point(at + 1);
      else if (e.key === "ArrowLeft") point(at < 0 ? cur.n : at - 1);
      else if (e.key === "Escape") return hide();
      else return;
      e.preventDefault();
    });
    pick(0);
    var width = plot.clientWidth;
    window.addEventListener("resize", function () { if (plot.clientWidth !== width) { width = plot.clientWidth; draw(); } });
  }

  function buildOdds(el, m) {
    var last = m.firstYear + m.returns.length - 1;
    el.innerHTML = [1, 3, 5, 10, 15, 20].map(function (n) {
      var up = 0, all = 0;
      for (var y = m.firstYear; y + n - 1 <= last; y++) { all++; if (growth(m, y, n) > 1) up++; }
      var p = up / all * 100;
      return '<li class="odds__row' + (n > 5 ? " is-long" : "") + '"><span class="odds__n">' + years(n) + '</span><span class="odds__track" aria-hidden="true"><span style="width:' + p.toFixed(1) + '%"></span></span>' +
        '<span class="odds__p">' + Math.round(p) + '%</span><span class="odds__c">' + up + " of " + all + " periods</span></li>";
    }).join("");
  }

  var renderers = {
    stats: function (el) {
      el.innerHTML = (C.stats || []).map(function (s, i) {
        var tag = s.link ? 'a href="' + esc(s.link) + '"' : "div";
        return "<" + tag + ' class="fact" data-reveal style="--i:' + i + '">' +
          '<span class="fact__label label">' + esc(s.label) + "</span>" +
          '<span class="fact__value">' + esc(s.value) + "</span>" +
          (s.link ? '<span class="fact__go" aria-hidden="true">→</span>' : "") +
          "</" + (s.link ? "a" : "div") + ">";
      }).join("");
    },
    holding: function (el) { if (C.market) buildHolding(el, C.market); },
    odds: function (el) { if (C.market) buildOdds(el, C.market); },
    timeline: function (el) {
      el.innerHTML = (C.timeline || []).map(function (t, i) {
        return '<li data-reveal style="--i:' + i + '"><div class="t-month label">' + esc(t.month) + "</div>" +
          '<div class="t-label">' + esc(t.label) + "</div></li>";
      }).join("");
    },
    timelineTitle: function (el) { el.textContent = C.timelineTitle || ""; },
    sectors: function (el) {
      el.innerHTML = (C.sectors || []).map(function (s, i) {
        return '<li class="sector" data-reveal style="--i:' + i + '">' +
          '<span class="sector__num label">' + pad2(i + 1) + "</span>" +
          '<span class="sector__name">' + esc(s.name) + "</span>" +
          '<span class="sector__head label">' + (s.head ? "Sector head · " + esc(s.head) : "") + "</span></li>";
      }).join("");
    },
    board: function (el) {
      el.innerHTML = (C.board || []).map(function (m, i) {
        var hasName = m.name && String(m.name).trim();
        var frame;
        if (m.photo) frame = '<img src="' + esc(m.photo) + '" alt="Portrait of ' + esc(m.name) + '" loading="lazy" width="800" height="1000">';
        else if (hasName) frame = '<div class="member__initials" aria-hidden="true"><span>' + esc(initials(m.name)) + "</span></div>";
        else frame = '<div class="member__initials member__initials--tba" aria-hidden="true"><img src="assets/mcf-logo-on-dark.png" alt="" width="720" height="424"></div>';
        var link = m.linkedin
          ? '<a class="member__link text-link" href="' + esc(m.linkedin) + '" target="_blank" rel="noopener">LinkedIn<span class="visually-hidden"> profile of ' + esc(m.name) + "</span> ↗</a>"
          : "";
        return '<li class="member' + (hasName ? "" : " member--tba") + '" data-reveal style="--i:' + (i % 4) + '">' +
          '<div class="member__frame">' + (m.photo ? "" : '<span class="member__tag label">' + pad2(i + 1) + "</span>") + frame + "</div>" +
          '<h3 class="member__name">' + (hasName ? esc(m.name) : "To be announced") + "</h3>" +
          '<p class="member__title label">' + esc(m.title || "Founding Board Member") + "</p>" + link + "</li>";
      }).join("");
    },
    // Approach + Team: sector teams feeding the model portfolio
    structure: function (el) {
      var s = C.sectors || [];
      el.innerHTML =
        '<div class="org__top" data-reveal><span class="label">Executive Board</span></div>' +
        '<div class="org__stem" aria-hidden="true"></div>' +
        '<ol class="org__row" role="list" style="--n:' + s.length + '">' + s.map(function (x, i) {
          return '<li class="org__col" data-reveal style="--i:' + i + '">' +
            '<span class="org__num label">' + pad2(i + 1) + "</span>" +
            '<span class="org__name">' + esc(x.name) + "</span>" +
            '<span class="org__role label">' + (x.head ? "Head · " + esc(x.head) : "Sector head") + "</span>" +
            '<span class="org__role label">Analysts</span></li>';
        }).join("") + "</ol>" +
        '<div class="org__merge" aria-hidden="true"></div>' +
        '<div class="org__bottom" data-reveal><span class="label">Analyst class votes</span><strong>Model portfolio</strong></div>';
    },
    // Join: calendar-style semester view
    calendar: function (el) {
      var t = C.timeline || [];
      el.innerHTML = t.map(function (m, i) {
        return '<li class="cal__month" data-reveal style="--i:' + i + '">' +
          '<div class="cal__head"><span class="label">' + pad2(i + 1) + '</span><span class="cal__abbr">' + esc(String(m.month).slice(0, 3)) + "</span></div>" +
          '<div class="cal__bar" aria-hidden="true"></div>' +
          '<p class="cal__label">' + esc(m.label) + "</p>" +
          '<span class="label cal__full">' + esc(m.month) + "</span></li>";
      }).join("");
    }
  };

  function renderContent() {
    document.querySelectorAll("[data-render]").forEach(function (el) {
      var fn = renderers[el.getAttribute("data-render")];
      if (fn) fn(el);
    });
    // Any element with data-link="interestForm" etc. gets that URL
    document.querySelectorAll("[data-link]").forEach(function (el) {
      var key = el.getAttribute("data-link");
      var v = L[key];
      if (!v) return;
      if (key === "email") { el.href = "mailto:" + v; if (el.hasAttribute("data-fill")) el.textContent = v; }
      else el.href = v;
    });
    // Embedded form address from content.js
    document.querySelectorAll("iframe[data-embed]").forEach(function (f) {
      var u = L[f.getAttribute("data-embed")];
      if (u && f.getAttribute("src") !== u) f.setAttribute("src", u);
    });
    // Photos (see "photos" in content.js). Empty spots stay hidden.
    var P = C.photos || {};
    if (C.heroPhoto && !P.homeHero) P.homeHero = C.heroPhoto;
    document.querySelectorAll("[data-photo]").forEach(function (el) {
      var src = P[el.getAttribute("data-photo")];
      var host = el.closest("[data-photo-host]");
      if (src) {
        el.innerHTML = '<img src="' + esc(src) + '" alt="' + esc(el.getAttribute("data-alt") || "") + '" loading="' + (el.hasAttribute("data-eager") ? "eager" : "lazy") + '" decoding="async">';
        el.hidden = false;
        if (host) host.classList.add("has-photo");
      } else {
        el.hidden = true;
        if (host) host.classList.add("no-photo");
      }
    });
  }

  /* ---------- Plain-English definitions for finance words ----------
     In a page: <button type="button" class="term" data-def="...">word</button>
     Hover (computer) or tap (phone) shows the definition. */
  function initTerms() {
    var terms = document.querySelectorAll(".term[data-def]");
    if (!terms.length) return;
    var tip = document.createElement("div");
    tip.className = "term-tip"; tip.id = "term-tip"; tip.setAttribute("role", "tooltip"); tip.hidden = true;
    document.body.appendChild(tip);
    var current = null;
    function place(el) {
      var r = el.getBoundingClientRect();
      tip.style.left = "0px"; tip.style.top = "0px"; tip.hidden = false;
      var w = tip.offsetWidth, h = tip.offsetHeight, vw = document.documentElement.clientWidth;
      var x = Math.min(Math.max(12, r.left + r.width / 2 - w / 2), vw - w - 12);
      var y = r.top - h - 10;
      if (y < 70) y = r.bottom + 10;
      tip.style.left = x + "px"; tip.style.top = (y + window.scrollY) + "px";
    }
    function show(el) {
      if (current && current !== el) current.setAttribute("aria-expanded", "false");
      current = el; tip.textContent = el.getAttribute("data-def");
      el.setAttribute("aria-describedby", "term-tip"); el.setAttribute("aria-expanded", "true");
      place(el);
    }
    function hide() {
      if (current) { current.setAttribute("aria-expanded", "false"); current.removeAttribute("aria-describedby"); }
      current = null; tip.hidden = true;
    }
    terms.forEach(function (el) {
      el.setAttribute("aria-expanded", "false");
      el.addEventListener("click", function (e) { e.stopPropagation(); current === el ? hide() : show(el); });
      el.addEventListener("mouseenter", function () { if (matchMedia("(hover: hover)").matches) show(el); });
      el.addEventListener("mouseleave", function () { if (matchMedia("(hover: hover)").matches) hide(); });
      el.addEventListener("focus", function () { show(el); });
      el.addEventListener("blur", hide);
    });
    document.addEventListener("click", hide);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });
    window.addEventListener("resize", hide);
    window.addEventListener("scroll", function () { if (current) place(current); }, { passive: true });
  }

  /* ---------- Compounding curve ---------- */
  // Builds an exponential path from (x0,y0) to (x1,y1). k controls how late it turns up.
  function expPath(x0, y0, x1, y1, k) {
    var d = "", N = 90, den = Math.exp(k) - 1;
    for (var i = 0; i <= N; i++) {
      var t = i / N;
      var f = (Math.exp(k * t) - 1) / den;
      var x = x0 + (x1 - x0) * t;
      var y = y0 + (y1 - y0) * f;
      d += (i ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return d;
  }
  window.MCFCurve = expPath;

  var PRESETS = {
    hero: function (w, h) {
      var narrow = w < 760;
      return narrow
        ? [-10, h * 0.62, w * 1.04, h * 0.06, 4.2]
        : [-10, h * 0.80, w * 0.97, h * 0.10, 4.6];
    },
    band: function (w, h) { return [w * 0.18, h * 0.98, w * 1.02, h * 0.08, 4.4]; },
    cta: function (w, h) { return [w * 0.05, h * 1.02, w * 1.0, h * 0.04, 4.8]; }
  };

  function drawCurves() {
    document.querySelectorAll("svg[data-curve]").forEach(function (svg) {
      var preset = PRESETS[svg.getAttribute("data-curve")];
      if (!preset) return;
      var r = svg.getBoundingClientRect();
      var w = Math.max(1, r.width), h = Math.max(1, r.height);
      var p = preset(w, h);
      svg.setAttribute("viewBox", "0 0 " + w.toFixed(0) + " " + h.toFixed(0));
      var path = svg.querySelector("path");
      if (!path) { path = document.createElementNS("http://www.w3.org/2000/svg", "path"); svg.appendChild(path); }
      path.setAttribute("d", expPath(p[0], p[1], p[2], p[3], p[4]));
      path.setAttribute("pathLength", "1");
      var dot = svg.querySelector("circle");
      if (dot) { dot.setAttribute("cx", p[2]); dot.setAttribute("cy", p[3]); }
    });
  }

  function animateCurve(svg, delay) {
    if (!svg || reduceMotion || !svg.animate) return;
    var path = svg.querySelector("path");
    if (!path) return;
    path.style.strokeDasharray = "1";
    path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
      { duration: 1900, delay: delay || 0, easing: "cubic-bezier(.55,.08,.3,1)", fill: "backwards" });
    var dot = svg.querySelector("circle");
    if (dot) dot.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: (delay || 0) + 1800, fill: "backwards" });
  }

  /* ---------- Scroll reveals ---------- */
  function initReveals() {
    var els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Hero entrance ---------- */
  function heroIn(fromIntro) {
    doc.classList.add("hero-in");
    var heroSvg = document.querySelector(".hero svg[data-curve], .page-head svg[data-curve]");
    if (!fromIntro) animateCurve(heroSvg, 150);
  }

  /* ---------- Boot ---------- */
  function boot() {
    buildHeader();
    buildFooter();
    // Join page: put the matching icon in each contact card
    document.querySelectorAll(".social[data-link]").forEach(function (a) {
      var ic = ICONS[a.getAttribute("data-link")];
      var lab = a.querySelector(".label");
      if (ic && lab) lab.insertAdjacentHTML("afterbegin", '<span class="sicon-inline">' + ic + "</span>");
    });
    renderContent();
    drawCurves();
    initReveals();
    initTerms();

    var resizeT;
    window.addEventListener("resize", function () {
      clearTimeout(resizeT);
      resizeT = setTimeout(drawCurves, 120);
    });

    if (doc.classList.contains("intro-pending")) {
      document.addEventListener("mcf:intro-done", function () { heroIn(true); }, { once: true });
    } else {
      requestAnimationFrame(function () { requestAnimationFrame(function () { heroIn(false); }); });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
