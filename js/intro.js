/* =====================================================================
   MCF opening sequence (Home page only, once per browser visit)
   Timeline, roughly:
     0.10s  logo fades and settles in
     0.20s  thin gold exponential curve begins drawing toward the "n"
     0.65s  "Michigan Compounding Fund" rises in beneath the logo
     1.65s  intro screen lifts away; hero text staggers in underneath
   Click, tap or press any key to skip. Reduced-motion users get a fade.
   ===================================================================== */
(function () {
  "use strict";
  var doc = document.documentElement;
  if (!doc.classList.contains("intro-pending")) return;

  var KEY = "mcf-intro-seen";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var HOLD = reduceMotion ? 900 : 1650;   // when the curtain starts to lift
  var LIFT = reduceMotion ? 450 : 700;    // curtain duration

  function start() {
    var intro = document.getElementById("intro");
    if (!intro) { doc.classList.remove("intro-pending"); return; }
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}

    var svg = intro.querySelector("svg");
    var logo = intro.querySelector(".intro__logo");
    var left = false;

    // Draw the curve so it ends just beside the superscript "n" in the logo.
    function layout() {
      var w = window.innerWidth, h = window.innerHeight;
      svg.setAttribute("viewBox", "0 0 " + w + " " + h);
      var r = logo.getBoundingClientRect();
      // undo the 0.96 start scale so the end point matches the settled logo
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var lw = r.width / 0.96, lh = r.height / 0.96;
      var ex = cx - lw / 2 + lw * 0.905;
      var ey = cy - lh / 2 + lh * 0.62;
      var path = svg.querySelector("path");
      path.setAttribute("d", window.MCFCurve(-12, h * 0.9, ex, ey, w < 760 ? 4.2 : 5.2));
      path.setAttribute("pathLength", "1");
      var dot = svg.querySelector("circle");
      dot.setAttribute("cx", ex); dot.setAttribute("cy", ey);
    }
    layout();

    function leave() {
      if (left) return;
      left = true;
      clearTimeout(timer);
      intro.classList.add("is-leaving");
      // Let the hero start rising while the curtain is still lifting
      setTimeout(function () { document.dispatchEvent(new Event("mcf:intro-done")); }, reduceMotion ? 0 : 220);
      setTimeout(function () {
        doc.classList.remove("intro-pending", "intro-run");
        intro.remove();
        var main = document.getElementById("main");
        if (main && document.activeElement === document.body) main.focus({ preventScroll: true });
      }, LIFT + 60);
      window.removeEventListener("keydown", leave);
    }

    intro.addEventListener("click", leave);
    intro.addEventListener("touchstart", leave, { passive: true });
    window.addEventListener("keydown", leave);

    // kick off animations on the next frame so the start state paints first
    requestAnimationFrame(function () { doc.classList.add("intro-run"); });
    var timer = setTimeout(leave, HOLD);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
