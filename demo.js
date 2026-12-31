/* Try-it demos. Nothing is saved or sent. Without this file, the pages read the same minus the demos. */
(function () {
  var $ = function (id) { return document.getElementById(id); };

  /* Guardrails: how many choices fit in a row on a phone */
  var fit = $("demo-fit");
  if (fit) {
    var NAMES = ["About", "Results", "Safety", "Side effects", "Support"], picks = fit.querySelectorAll(".count button"), view = $("fit-view"), verdict = $("fit-verdict"), fix = $("fit-fix"), n = 3, fixed = false;
    var SAY = {
      2: ["Works.", "Big targets, full labels, both choices in view."],
      3: ["Works. This is the limit.", "Everything still fits, and people can see every choice at once."],
      4: ["Breaks.", "Labels start getting cut off, so people have to guess."],
      5: ["Breaks badly.", "The buttons are too narrow to read or tap with confidence."]
    };
    var draw = function () {
      picks.forEach(function (b) { b.setAttribute("aria-pressed", String(+b.value === n)); });
      view.textContent = "";
      var box = document.createElement("div");
      if (n > 3 && fixed) { box.className = "drop"; box.innerHTML = "<span></span><span>▾</span>"; box.firstChild.textContent = NAMES[0]; }
      else { box.className = "row"; NAMES.slice(0, n).forEach(function (t) { var s = document.createElement("span"); s.textContent = t; box.appendChild(s); }); }
      view.appendChild(box);
      var v = n > 3 && fixed ? ["Fixed.", "A dropdown keeps every label whole and gives people one easy target."] : SAY[n];
      verdict.innerHTML = "<b></b><span></span>"; verdict.firstChild.textContent = v[0]; verdict.lastChild.textContent = v[1];
      fix.hidden = n < 4; fix.textContent = fixed ? "Undo the fix" : "Apply the rule";
    };
    picks.forEach(function (b) { b.addEventListener("click", function () { n = +b.value; fixed = false; draw(); }); });
    fix.addEventListener("click", function () { fixed = !fixed; draw(); });
    draw(); fit.classList.add("on");
  }

  /* Discussion guide: pick topics, pick the first, leave with a list */
  var g = $("demo-guide");
  if (g) {
    var T = [["How treatment works", "How does this treatment work, in plain words?"], ["Side effects", "What side effects should I watch for, and when should I call you?"], ["Daily life", "What can I keep doing, and what should I change?"], ["Cost", "What will this cost me, and who can help with that?"], ["Help between visits", "Who can I call after hours?"], ["What comes next", "How will we know it’s working?"]];
    var stage = $("guide-stage"), bars = g.querySelectorAll(".steps i"), chosen = [], first = null, step = 1, moved = false;
    var el = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };
    var show = function () {
      bars.forEach(function (b, i) { b.className = i < step ? "done" : ""; });
      stage.textContent = "";
      var q = el("p", "q", ["What do you want to talk about?", "Which one comes first?", "My questions"][step - 1]); q.tabIndex = -1; stage.appendChild(q);
      stage.appendChild(el("p", "hint", ["Pick up to 3.", "Visits run short. Put the big one on top.", "Ready to bring to the appointment."][step - 1]));
      var bar = el("div", "bar"), msg = el("p", "msg"); msg.setAttribute("aria-live", "polite");
      if (step < 3) {
        var f = el("fieldset"), o = el("div", "opts"); f.setAttribute("aria-label", q.textContent);
        (step === 1 ? T.map(function (_, i) { return i; }) : chosen).forEach(function (i) {
          var l = el("label"), c = el("input"); c.type = step === 1 ? "checkbox" : "radio"; c.name = "guide-" + step; c.checked = step === 1 ? chosen.indexOf(i) > -1 : first === i;
          c.addEventListener("change", function () {
            msg.textContent = "";
            if (step === 2) { first = i; return; }
            var at = chosen.indexOf(i);
            if (at > -1) chosen.splice(at, 1);
            else if (chosen.length === 3) { c.checked = false; msg.textContent = "That’s 3. Uncheck one to swap it."; }
            else chosen.push(i);
          });
          l.appendChild(c); l.appendChild(el("span", "", T[i][0])); o.appendChild(l);
        });
        f.appendChild(o); stage.appendChild(f); stage.appendChild(msg);
        var next = el("button", "pop-btn", step === 1 ? "Next" : "Make my list"); next.type = "button";
        next.addEventListener("click", function () {
          if (step === 1 && !chosen.length) { msg.textContent = "Pick at least one topic first."; return; }
          if (step === 2 && first === null) { msg.textContent = "Pick the one you want to ask first."; return; }
          if (step === 1 && chosen.indexOf(first) < 0) first = null;
          if (step === 1 && chosen.length === 1) { first = chosen[0]; step = 3; } else step++;
          moved = true; show();
        });
        bar.appendChild(next);
      } else {
        var ol = el("ol", "list"); [first].concat(chosen.filter(function (i) { return i !== first; })).forEach(function (i) { ol.appendChild(el("li", "", T[i][1])); }); stage.appendChild(ol);
      }
      if (step > 1) { var b = el("button", "text-btn", step === 3 ? "Start over" : "Back"); b.type = "button"; b.addEventListener("click", function () { if (step === 3) { chosen = []; first = null; } step = 1; moved = true; show(); }); bar.appendChild(b); }
      stage.appendChild(bar);
      if (moved) q.focus({ preventScroll: true });
    };
    show(); g.classList.add("on");
  }
})();
