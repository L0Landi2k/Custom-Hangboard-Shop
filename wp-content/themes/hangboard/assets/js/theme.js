/* Theme: mobiles Menü, Kopfzeile beim Scrollen, Kopfhöhe als CSS-Variable. Kein jQuery. */
(function () {
  "use strict";
  var kopf = document.querySelector("[data-kopf]"), knopf = document.querySelector("[data-menue-knopf]"), nav = document.querySelector("[data-nav]");
  if (!kopf) return;
  function hoehe() { document.documentElement.style.setProperty("--hb-header-h", kopf.offsetHeight + "px"); }
  hoehe(); window.addEventListener("resize", hoehe, { passive: true });
  var y0 = 0;
  window.addEventListener("scroll", function () {
    var y = window.scrollY;
    kopf.classList.toggle("ist-gescrollt", y > 8);
    y0 = y;
  }, { passive: true });
  if (knopf && nav) {
    function setze(auf) {
      knopf.setAttribute("aria-expanded", String(auf));
      document.body.classList.toggle("hb-menue-offen", auf);
      if (auf) { var a = nav.querySelector("a"); if (a) a.focus(); }
    }
    knopf.addEventListener("click", function () { setze(knopf.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.body.classList.contains("hb-menue-offen")) { setze(false); knopf.focus(); } });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setze(false); });
    window.matchMedia("(min-width: 1081px)").addEventListener("change", function (m) { if (m.matches) setze(false); });
  }
  /* Sanftes Einblenden von Abschnitten (respektiert reduzierte Bewegung). */
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var els = document.querySelectorAll(".hb-einblenden");
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("ist-sichtbar"); io.unobserve(x.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".hb-einblenden").forEach(function (el) { el.classList.add("ist-sichtbar"); });
  }
})();
