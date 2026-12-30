/* About map: as you swipe, the ink follows and the story under the map changes. Tapping a drawing glides to it. */
(function () {
  var map = document.querySelector(".map"), notes = document.querySelector(".notes");
  if (!map || !notes) return;
  var stops = Array.prototype.slice.call(map.querySelectorAll(".land a")), land = map.firstElementChild, ink = map.querySelector(".ink");
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)"), total = ink.getTotalLength(), now = -1, held;
  var xs = stops.map(function (a) { return a.offsetLeft + a.offsetWidth / 2; });
  var ys = stops.map(function (a) { return parseFloat(getComputedStyle(a).top); });
  /* How far along the swirl each drawing sits */
  var reach = xs.map(function (x, k) {
    var best = 0, d = 1e9;
    for (var i = 0; i <= 300; i++) { var p = ink.getPointAtLength(total * i / 300), e = Math.pow(p.x - x, 2) + Math.pow(p.y - ys[k], 2); if (e < d) { d = e; best = total * i / 300; } }
    return best;
  });
  ink.style.strokeDasharray = total;
  function pick(k) {
    if (k === now) return;
    now = k;
    stops.forEach(function (a, i) { a.setAttribute("aria-current", String(i === k)); });
    Array.prototype.forEach.call(notes.children, function (n, i) { n.classList.toggle("on", i === k); });
    ink.style.strokeDashoffset = total - reach[k];
  }
  function near() {
    if (held) return;
    var room = land.offsetWidth - map.clientWidth;
    if (room < 4) return;
    var spot = xs[0] + (xs[xs.length - 1] - xs[0]) * map.scrollLeft / room, k = 0;
    xs.forEach(function (x, i) { if (Math.abs(x - spot) < Math.abs(xs[k] - spot)) k = i; });
    pick(k);
  }
  stops.forEach(function (a, k) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      pick(k);
      clearTimeout(held);
      held = setTimeout(function () { held = 0; }, 900);
      map.scrollTo({ left: (xs[k] - xs[0]) / (xs[xs.length - 1] - xs[0]) * (land.offsetWidth - map.clientWidth), behavior: calm.matches ? "auto" : "smooth" });
      if (e.detail === 0) { var h = notes.children[k].querySelector("h4"); h.tabIndex = -1; h.focus({ preventScroll: true }); }
    });
  });
  map.addEventListener("touchstart", function () { clearTimeout(held); held = 0; }, { passive: true });
  map.addEventListener("scroll", near, { passive: true });
  notes.classList.add("live");
  pick(0);
})();
