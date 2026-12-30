// Arrow buttons for each swipe row. Swiping works without this file.
(function () {
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setUp(row) {
    var list = row.querySelector(".swipe"), bar = row.querySelector(".arrows");
    if (!list || !bar) return;
    var buttons = bar.querySelectorAll("button");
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
  }

  var rows = document.querySelectorAll(".gallery");
  for (var r = 0; r < rows.length; r++) setUp(rows[r]);

  // Animated drawings: one round play button. The browser's own controls stay if this file doesn't load.
  function playButton(video) {
    var box = document.createElement("div"), button = document.createElement("button");
    box.className = "play-box";
    button.type = "button";
    video.parentNode.insertBefore(box, video);
    box.appendChild(video);
    box.appendChild(button);
    video.removeAttribute("controls");
    function show() {
      var on = !video.paused && !video.ended;
      box.className = on ? "play-box on" : "play-box";
      button.setAttribute("aria-label", (on ? "Pause" : "Play") + " the animated sign");
    }
    function toggle() {
      if (video.paused || video.ended) { var go = video.play(); if (go && go.catch) go.catch(show); }
      else video.pause();
    }
    button.addEventListener("click", toggle);
    video.addEventListener("click", toggle);
    ["play", "pause", "ended"].forEach(function (name) { video.addEventListener(name, show); });
    show();
  }
  var videos = document.querySelectorAll(".swipe video");
  for (var v = 0; v < videos.length; v++) playButton(videos[v]);
})();
