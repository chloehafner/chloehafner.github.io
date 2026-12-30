/* About timeline: glides to a connected stop, and runs the arrow buttons for people using a mouse.
   Swiping is the browser's own. Without this file, the connections still jump to the right stop. */
(function () {
  var t = document.querySelector(".trail"), nav = document.querySelector(".trail-nav");
  if (!t || !nav) return;
  var b = nav.querySelectorAll("button"), calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  t.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(".dna a");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var li = document.getElementById(a.getAttribute("href").slice(1));
    if (!li) return;
    e.preventDefault();
    t.scrollTo({ left: li.offsetLeft - t.children[0].offsetLeft, behavior: calm.matches ? "auto" : "smooth" });
    var h = li.querySelector("h4"); h.tabIndex = -1; h.focus({ preventScroll: true });
    li.classList.remove("hit");
    setTimeout(function () { li.classList.add("hit"); }, calm.matches ? 0 : 350);
    setTimeout(function () { li.classList.remove("hit"); }, 1200);
  });
  function state() {
    var max = t.scrollWidth - t.clientWidth;
    nav.classList.toggle("on", max > 4);
    b[0].disabled = t.scrollLeft < 4;
    b[1].disabled = t.scrollLeft > max - 4;
  }
  function go(dir) {
    var step = t.children[1].offsetLeft - t.children[0].offsetLeft;
    t.scrollBy({ left: dir * step, behavior: calm.matches ? "auto" : "smooth" });
  }
  b[0].addEventListener("click", function () { go(-1); });
  b[1].addEventListener("click", function () { go(1); });
  t.addEventListener("scroll", state, { passive: true });
  window.addEventListener("resize", state);
  window.addEventListener("load", state);
  state();
})();
