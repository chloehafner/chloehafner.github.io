// Arrow buttons for the drawings gallery. Swiping works without this file.
(function () {
  var list = document.querySelector(".swipe"), bar = document.querySelector(".arrows");
  if (!list || !bar) return;
  var buttons = bar.querySelectorAll("button");
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  bar.hidden = false;
  function update() {
    buttons[0].setAttribute("aria-disabled", list.scrollLeft < 4);
    buttons[1].setAttribute("aria-disabled", list.scrollLeft + list.clientWidth > list.scrollWidth - 4);
  }
  function go(dir) {
    var items = list.children, from = list.scrollLeft, edge = list.getBoundingClientRect().left, target = null;
    for (var i = 0; i < items.length; i++) {
      var x = Math.round(items[i].getBoundingClientRect().left - edge + from);
      if (dir > 0 && x > from + 4) { target = x; break; }
      if (dir < 0 && x < from - 4) target = x;
    }
    if (target === null) return;
    if (!calm && "scrollBehavior" in document.documentElement.style) list.scrollTo({ left: target, behavior: "smooth" });
    else list.scrollLeft = target;
  }
  for (var i = 0; i < buttons.length; i++) buttons[i].addEventListener("click", function () { go(+this.getAttribute("data-go")); });
  list.addEventListener("scroll", update);
  window.addEventListener("resize", update);
  window.addEventListener("load", update);
  update();
})();
