/* Makes drawings harder to save or drag off the page. A deterrent, not a lock. */
(function () {
  function stop(e) { if (e.target && e.target.tagName === "IMG") e.preventDefault(); }
  document.addEventListener("contextmenu", stop);
  document.addEventListener("dragstart", stop);
})();

/* iPhone and iPad Safari only show the press-down "squish" (css/motion.css) when a page listens for touch. */
document.addEventListener("touchstart", function () {}, { passive: true });
