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

  var renderers = {
    stats: function (el) {
      el.innerHTML = (C.stats || []).map(function (s, i) {
        var tag = s.link ? 'a href="' + esc(s.link) + '"' : "div";
        var end = s.link ? "a" : "div";
        return "<" + tag + ' class="stat' + (s.link ? " stat--link" : "") + '" data-reveal style="--i:' + i + '">' +
          '<span class="stat__idx label">' + pad2(i + 1) + (s.link ? ' <span class="stat__go" aria-hidden="true">→</span>' : "") + "</span>" +
          '<div class="stat__value">' + esc(s.value) + "</div>" +
          '<div class="stat__label label">' + esc(s.label) + "</div></" + end + ">";
      }).join("");
    },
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
        '<div class="org__top" data-reveal><span class="label">Founding Board</span></div>' +
        '<div class="org__stem" aria-hidden="true"></div>' +
        '<ol class="org__row" role="list" style="--n:' + s.length + '">' + s.map(function (x, i) {
          return '<li class="org__col" data-reveal style="--i:' + i + '">' +
            '<span class="org__num label">' + pad2(i + 1) + "</span>" +
            '<span class="org__name">' + esc(x.name) + "</span>" +
            '<span class="org__role label">' + (x.head ? "Head · " + esc(x.head) : "Sector head") + "</span>" +
            '<span class="org__role label">Analysts</span>' +
            '<span class="org__role org__role--ir label">IR members</span></li>';
        }).join("") + "</ol>" +
        '<div class="org__merge" aria-hidden="true"></div>' +
        '<div class="org__bottom" data-reveal><span class="label">Analysts vote</span><strong>Model portfolio</strong></div>';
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
