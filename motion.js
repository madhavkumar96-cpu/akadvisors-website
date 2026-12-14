/* AK Advisors: motion system (smooth scroll, chart draw-in, header, progress).
   Requires GSAP + ScrollTrigger and Lenis (loaded from CDN before this file).
   Everything is skipped for visitors who prefer reduced motion. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function unhide() { root.classList.remove("motion-pending"); }
  if (reduce || !window.gsap || !window.ScrollTrigger) { unhide(); headerOnly(); return; }

  var gsap = window.gsap, ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);
  gsap.defaults({ ease: "power3.out", duration: 0.8 });

  /* ---------- Smooth scroll ---------- */
  var lenis = null;
  // Look up an in-page target from a hash without throwing on malformed values
  function hashTarget(hash) {
    if (!hash || hash === "#") return null;
    var id = hash.slice(1);
    try { id = decodeURIComponent(id); } catch (err) { /* keep raw */ }
    return document.getElementById(id);
  }
  // Move keyboard focus to a scrolled-to target (skip link, in-page anchors)
  function focusTarget(el) {
    if (!el.matches('a[href], button, input, select, textarea, [tabindex]')) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }
  if (window.Lenis) {
    lenis = new window.Lenis({ duration: 1.1, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
    lenis.on("scroll", ST.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    // In-page anchors glide with header offset
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href*="#"]');
      if (!a || a.hasAttribute("data-book")) return;
      var url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash || url.hash === "#") return;
      var target = hashTarget(url.hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -76, duration: 1.2 });
      focusTarget(target);
      history.pushState(null, "", url.hash);
    });
    // Pause smooth scroll while the booking dialog is open
    new MutationObserver(function () {
      if (root.classList.contains("dialog-open")) lenis.stop(); else lenis.start();
    }).observe(root, { attributes: true, attributeFilter: ["class"] });
    if (location.hash) {
      var t0 = hashTarget(location.hash);
      if (t0) setTimeout(function () { lenis.scrollTo(t0, { offset: -76, immediate: true }); }, 50);
    }
  }

  // Content is shown as it is: no entrance or scroll-reveal animations
  unhide();
  gsap.utils.toArray("details").forEach(function (d) {
    d.addEventListener("toggle", function () { refreshSoon && refreshSoon(); });
  });

  /* ---------- Charts and bars grow in ---------- */
  function animateBars() {
    gsap.utils.toArray(".ladder .bar, .hbars .hb-bar, .stack-bar span, .g-bar").forEach(function (b) {
      if (b.dataset.anim) return; b.dataset.anim = "1";
      gsap.from(b, { scaleX: 0, transformOrigin: "left center", duration: 1.1, ease: "power2.out",
        scrollTrigger: { trigger: b, start: "top 92%", once: true } });
    });
    var line = document.querySelector("#history-chart .s1");
    if (line && !line.dataset.anim) {
      line.dataset.anim = "1";
      var len = line.getTotalLength();
      gsap.fromTo(line, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2, ease: "power2.inOut",
        scrollTrigger: { trigger: "#history-chart", start: "top 85%", once: true },
        onComplete: function () { line.style.strokeDasharray = ""; line.style.strokeDashoffset = ""; } });
      gsap.from("#history-chart .s2, #history-chart .spread, #history-chart .lbl", { opacity: 0, duration: 1.2, delay: 0.6,
        scrollTrigger: { trigger: "#history-chart", start: "top 85%", once: true } });
    }
  }
  animateBars();

  /* ---------- Scroll progress ---------- */
  var bar = document.createElement("div");
  bar.className = "scroll-progress"; bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

  headerOnly();
  // Re-measure trigger positions whenever layout settles (fonts, 3D hero, data-driven sections)
  var rto;
  function refreshSoon() { clearTimeout(rto); rto = setTimeout(function () { ST.refresh(); }, 150); }
  window.addEventListener("load", refreshSoon);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refreshSoon);
  if (window.ResizeObserver) new ResizeObserver(refreshSoon).observe(document.body);

  /* ---------- Header: compact on scroll, tuck away going down ---------- */
  function headerOnly() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var last = window.scrollY, ticking = false;
    function update() {
      var y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 12);
      var navOpen = document.querySelector(".site-nav.is-open");
      if (!reduce && !navOpen && y > 420 && y > last + 4) header.classList.add("is-hidden");
      else if (y < last - 4 || y < 420) header.classList.remove("is-hidden");
      last = y; ticking = false;
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }
})();
