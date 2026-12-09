// Preview-only behaviour for the static staging snapshot.
(function () {
  var VIDEO = "https://danwoolf.co.za/__l5e/assets-v1/e49bec96-80a3-4806-b53d-48bbf18a7602/daniel-intro.mp4";
  // Scroll reveals (drives the icon choreography too)
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("reveal-in"); io.unobserve(e.target); } }); }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  var card = document.querySelector("#life-strategy input[type=range]");
  var chartCard = card && card.parentElement;
  if (chartCard) { var io2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { chartCard.classList.add("ls-in"); io2.disconnect(); } }); }, { threshold: 0.3 }); io2.observe(chartCard); }
  var pc = document.querySelector(".l333-line"); if (pc) { var box = pc.closest("div.relative"); var io3 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { box.classList.add("l333-in"); io3.disconnect(); } }); }, { threshold: 0.3 }); io3.observe(box); }
  // FAQ accordions
  document.querySelectorAll("button[aria-expanded]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      var panel = btn.parentElement.tagName === "H3" ? btn.parentElement.nextElementSibling : btn.nextElementSibling;
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      if (panel) { panel.classList.toggle("grid-rows-[1fr]", !open); panel.classList.toggle("grid-rows-[0fr]", open); }
      var badge = btn.querySelector("span[aria-hidden]");
      if (badge) ["rotate-45","border-gold","bg-gold","text-heading"].forEach(function (c) { badge.classList.toggle(c, !open); });
      var plus = btn.querySelector("span span"); if (plus && !badge) plus.classList.toggle("rotate-45", !open);
    });
  });
  // Age slider
  if (card) {
    var START = 30, END = 55, BASE = 2000, PEAK = 27000, X0 = 40, X1 = 400, Y0 = 190, Y1 = 30;
    var ageEl = chartCard.querySelector("p.text-5xl");
    var marker = chartCard.querySelector(".ls-marker");
    var mLine = marker && marker.querySelector("line"), mDot = marker && marker.querySelector("circle");
    var dds = chartCard.querySelectorAll("dd");
    var fmt = function (n) { return "R" + (Math.round(n / 50) * 50).toLocaleString("en-ZA"); };
    card.addEventListener("input", function () {
      var a = Number(card.value), esc = BASE * Math.pow(PEAK / BASE, (a - START) / (END - START));
      var x = X0 + ((a - START) / (END - START)) * (X1 - X0), y = Y0 - ((esc - BASE) / (PEAK - BASE)) * (Y0 - Y1);
      if (ageEl) ageEl.textContent = a;
      if (marker) marker.style.transform = "translate(" + x + "px, 0px)";
      if (mLine) mLine.setAttribute("y1", y); if (mDot) mDot.setAttribute("cy", y);
      if (dds[0]) dds[0].firstChild.textContent = fmt(esc);
      card.style.setProperty("--p", ((a - START) / (END - START)) * 100 + "%");
    });
  }
  // Trust strip: swap missing logo images for wordmarks
  document.querySelectorAll("img.trust-logo").forEach(function (img) {
    var swap = function () { var s = document.createElement("span"); s.className = "trust-logo whitespace-nowrap font-display text-xl font-extrabold tracking-tight text-foreground/35 sm:text-2xl"; s.textContent = img.getAttribute("data-name") || img.alt; img.replaceWith(s); };
    if (img.complete && img.naturalWidth === 0) swap(); else img.addEventListener("error", swap);
  });
  // Hero counters (rendered as 0 without the app runtime)
  var counts = { "Years advising": [20, "", "+"], "Advised on": [2, "R", "bn+"], "Senior advisor": [1, "", ""] };
  document.querySelectorAll("#top dl > div").forEach(function (d) {
    var dt = d.querySelector("dt"), dd = d.querySelector("dd"); if (!dt || !dd) return;
    var c = counts[dt.textContent.trim()]; if (!c) return;
    var start = performance.now(), dur = 1400;
    (function tick(t) { var p = Math.min(1, (t - start) / dur), e = 1 - Math.pow(1 - p, 3); dd.textContent = c[1] + Math.round(c[0] * e) + c[2]; if (p < 1) requestAnimationFrame(tick); })(start);
  });
  // Intro video buttons become plain links to the clip (opens outside the preview)
  document.querySelectorAll("button").forEach(function (b) {
    var t = (b.textContent || "") + (b.getAttribute("aria-label") || "");
    if (!/intro/i.test(t)) return;
    var a = document.createElement("a"); a.href = VIDEO; a.target = "_blank"; a.rel = "noopener";
    a.className = b.className; if (b.getAttribute("aria-label")) a.setAttribute("aria-label", b.getAttribute("aria-label"));
    while (b.firstChild) a.appendChild(b.firstChild);
    b.replaceWith(a);
  });
  // Mobile menu drawer
  var menuBtn = document.querySelector('button[aria-label="Open menu"]');
  if (menuBtn) {
    var d = document.createElement("div"); d.className = "pv-drawer";
    d.innerHTML = '<div class="pv-bg"></div><div class="pv-panel"><button class="pv-close" aria-label="Close menu">×</button><a href="#approach">Approach</a><a href="#services">Services</a><a href="#life-strategy">333 Life Strategy</a><a href="#about">About</a><a href="#faq">FAQ</a><a href="333-life.html">333 Life page</a><a href="#book" class="btn-primary" style="justify-content:center;margin-top:8px">Book a consult</a></div>';
    document.body.appendChild(d);
    var close = function () { d.classList.remove("open"); };
    menuBtn.addEventListener("click", function () { d.classList.add("open"); });
    d.querySelector(".pv-bg").addEventListener("click", close); d.querySelector(".pv-close").addEventListener("click", close);
    d.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", close); });
  }
  // Sticky bar on the 333 page
  var bar = document.querySelector("div.fixed.inset-x-0.bottom-0"), hero = document.getElementById("top"), book = document.getElementById("book");
  if (bar && hero && book) {
    var hv = true, bv = false, upd = function () { var show = !hv && !bv; bar.setAttribute("aria-hidden", String(!show)); bar.classList.toggle("translate-y-0", show); bar.classList.toggle("translate-y-full", !show); bar.classList.toggle("pointer-events-none", !show); };
    new IntersectionObserver(function (es) { hv = es[0].isIntersecting; upd(); }, { threshold: 0 }).observe(hero);
    new IntersectionObserver(function (es) { bv = es[0].isIntersecting; upd(); }, { threshold: 0.05 }).observe(book);
  }
  // ---- 333-life: emulate the Framer Motion / scroll behaviour (no app runtime here) ----
  (function () {
    var tl = document.querySelector("[data-timeline]");
    if (!tl) return; // only the 333-life page needs this
    document.documentElement.classList.add("pv-anim");
    var inline = function (el, k) { return (el.getAttribute("style") || "").indexOf(k) > -1; };
    var show = function (el, delay) {
      el.style.transition = "opacity .6s cubic-bezier(.22,1,.36,1) " + (delay || 0) + "s, transform .6s cubic-bezier(.22,1,.36,1) " + (delay || 0) + "s";
      el.style.opacity = "1"; el.style.transform = "none";
    };
    // Generic reveals (everything Framer hid at first paint, except the timeline parts)
    var hidden = Array.prototype.filter.call(document.querySelectorAll('[style*="opacity:0"], [style*="scaleX(0)"]'), function (el) {
      return !el.hasAttribute("data-tl-pop") && !el.hasAttribute("data-tl-line");
    });
    var hio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { var i = hidden.indexOf(e.target); show(e.target, e.target.closest("#top") ? Math.max(0, i) * 0.45 : 0); hio.unobserve(e.target); } });
    }, { threshold: 0.12 });
    hidden.forEach(function (el) { hio.observe(el); });
    // SVG path / line draw
    var draws = document.querySelectorAll('[stroke-dasharray="0 1"]');
    var dio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { var el = e.target; el.style.transition = "stroke-dasharray 1.8s cubic-bezier(.22,1,.36,1) " + (el.getAttribute("stroke") === "var(--gold)" ? "0.35s" : "0s"); el.setAttribute("stroke-dasharray", "1 1"); el.style.strokeDasharray = "1 1"; dio.unobserve(el); } });
    }, { threshold: 0.5 });
    draws.forEach(function (el) { dio.observe(el); });
    // Icon frames draw themselves
    var fio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("aicon-now"); fio.unobserve(e.target); } }); }, { threshold: 0.4 });
    document.querySelectorAll(".aicon-frame").forEach(function (el) { fio.observe(el); });
    // Count-up
    document.querySelectorAll("span.tabular-nums").forEach(function (el) {
      var inner = el.firstElementChild || el, target = (el.getAttribute("aria-label") || "").replace(/[^0-9]/g, ""), prefix = (el.getAttribute("aria-label") || "").charAt(0) === "R" ? "R" : "";
      if (!target) return; target = Number(target);
      var cio = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; cio.disconnect(); var start = performance.now(), dur = 2200;
        (function tick(t) { var p = Math.min(1, (t - start) / dur), v = Math.round(target * (1 - Math.pow(1 - p, 4))); inner.textContent = prefix + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ","); if (p < 1) requestAnimationFrame(tick); })(start); }, { threshold: 0.5 });
      cio.observe(el);
    });
    // Timeline: scroll-driven
    if (tl) {
      var pops = Array.prototype.slice.call(tl.querySelectorAll("[data-tl-pop]")).filter(function (el) { return el.offsetParent !== null; });
      var lines = Array.prototype.slice.call(tl.querySelectorAll("[data-tl-line]")).filter(function (el) { return el.offsetParent !== null; });
      var avatars = Array.prototype.slice.call(tl.querySelectorAll("[data-tl-avatar]")).filter(function (el) { return el.offsetParent !== null; });
      var vertical = lines.length && lines[0].className.indexOf("origin-top") > -1;
      var centre = function (el) { var r = el.getBoundingClientRect(); return vertical ? r.top + r.height / 2 : r.left + r.width / 2; };
      var cs = pops.map(centre), lo = Math.min.apply(null, cs), hi = Math.max.apply(null, cs);
      var ats = cs.map(function (c) { return (c - lo) / (hi - lo || 1); });
      var avatar = avatars[0], rowPx = 96, n = 8;
      var apply = function (p) {
        pops.forEach(function (el, i) { var t = Math.max(0, Math.min(1, (p - (Math.max(0, ats[i] - 0.05))) / 0.05)); el.style.opacity = String(t); el.style.transform = el.className.indexOf("rounded-full") > -1 ? "scale(" + t + ")" : "translateY(" + (12 * (1 - t)) + "px)"; });
        lines.forEach(function (el) { el.style.transform = vertical ? "scaleY(" + p + ")" : "scaleX(" + p + ")"; });
        if (avatar) { if (vertical) avatar.style.top = (rowPx / 2 + p * (n - 1) * rowPx) + "px"; else avatar.style.left = (p * 100) + "%"; }
      };
      apply(0);
      var update = function () { var r = tl.getBoundingClientRect(), vh = window.innerHeight, start = vh * 0.8, end = vh * 0.45; var p = (start - r.top) / ((start - end) + r.height); apply(Math.max(0, Math.min(1, p))); };
      window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update); update();
    }
    // Phone video: use the real file if it exists, otherwise the same fallback card the app shows
    var vid = document.querySelector("video");
    if (vid) {
      var wrap = vid.parentElement;
      var fallback = function () { wrap.innerHTML = '<div class="flex h-full flex-col items-center justify-end bg-gradient-to-b from-[#FDEEE6] to-[#E6E9EF] px-5 pb-6 text-center"><img src="dan-333.webp" alt="Illustration of Daniel Woolf" class="mb-3 h-[68%] w-auto object-contain"><p class="font-display text-lg font-extrabold leading-tight text-foreground">Your life cover pays you.</p></div>'; };
      fetch("333-video.mp4", { method: "HEAD" }).then(function (r) {
        if (!r.ok) return fallback();
        vid.src = "333-video.mp4"; vid.muted = true; vid.loop = true; vid.playsInline = true;
        var pio = new IntersectionObserver(function (es) { if (es[0].isIntersecting) vid.play().catch(function () {}); else vid.pause(); }, { threshold: 0.5 }); pio.observe(vid);
        var btn = wrap.querySelector("button"); if (btn) btn.addEventListener("click", function () { vid.muted = !vid.muted; btn.lastChild.textContent = vid.muted ? "Tap to unmute" : "Mute"; });
      }).catch(fallback);
    }
  })();
  // Forms are disabled in the preview
  document.querySelectorAll("form").forEach(function (f) {
    f.addEventListener("submit", function (e) { e.preventDefault(); var b = f.querySelector('button[type=submit]'); if (b) { b.textContent = "Preview only"; b.disabled = true; } });
  });
  var note = document.createElement("div"); note.className = "preview-note"; note.textContent = "PREVIEW · FORM DISABLED"; document.body.appendChild(note);
})();
