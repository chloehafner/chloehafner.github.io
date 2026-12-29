/* Glides the About timeline open and shut. Without this file it still opens and closes. */
(function () {
  var stops = Array.prototype.slice.call(document.querySelectorAll(".path details"));
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!stops.length || !stops[0].animate) return;
  stops.forEach(function (d) {
    d.removeAttribute("name");
    d.parentNode.classList.toggle("on", d.open);
  });

  function glide(d, open) {
    var summary = d.querySelector("summary");
    var from = d.offsetHeight;
    if (d.glide) d.glide.cancel();
    d.parentNode.classList.toggle("closing", !open);
    d.parentNode.classList.toggle("on", open);
    if (open) d.open = true;
    var to = open ? d.offsetHeight : summary.offsetHeight;
    d.style.overflow = "hidden";
    d.glide = d.animate({ height: [from + "px", to + "px"] }, { duration: calm.matches ? 0 : 280, easing: "cubic-bezier(.2,.7,.2,1)" });
    d.glide.onfinish = function () {
      d.glide = null;
      d.style.overflow = "";
      if (!open) { d.open = false; d.parentNode.classList.remove("closing"); }
      else if (summary.getBoundingClientRect().top < 0) summary.scrollIntoView({ block: "start", behavior: calm.matches ? "auto" : "smooth" });
    };
  }
  stops.forEach(function (d) {
    d.querySelector("summary").addEventListener("click", function (e) {
      e.preventDefault();
      var opening = !d.open || d.parentNode.classList.contains("closing");
      stops.forEach(function (o) {
        if (o !== d && o.open && !o.parentNode.classList.contains("closing")) glide(o, false);
      });
      glide(d, opening);
    });
  });
})();
