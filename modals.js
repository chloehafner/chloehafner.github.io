/* Opens the homepage pop-ups. One can also open from a link, like /#say-hi. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var text = {
    ux: "Hi Chloe, I saw your portfolio and would like to talk about a UX role.",
    art: "Hi Chloe, I saw your illustrations and would like to talk about a project.",
    hi: "Hi Chloe, I saw your portfolio and wanted to connect."
  };
  function show(d) { if (d.showModal) d.showModal(); else { d.classList.add("basic"); d.setAttribute("open", ""); d.querySelector(".x").focus(); } }
  function hide(d) { if (d.close) d.close(); else d.removeAttribute("open"); }
  document.querySelectorAll("[data-open]").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelectorAll("dialog[open]").forEach(function (d) { hide(d); });
      show($(b.dataset.open));
    });
  });
  document.querySelectorAll("dialog.pop").forEach(function (d) {
    d.querySelector(".x").addEventListener("click", function () { hide(d); });
    d.addEventListener("click", function (e) { if (e.target === d) hide(d); });
  });
  document.addEventListener("keydown", function (e) {
    var d = document.querySelector("dialog.basic[open]");
    if (d && e.key === "Escape") hide(d);
  });
  var asked = document.getElementById(location.hash.slice(1));
  if (asked && !asked.matches("dialog.pop")) asked = null;
  if (asked) { show(asked); if (history.replaceState) history.replaceState(null, "", location.pathname + location.search); }
  var chips = document.querySelectorAll("#say-hi [data-topic]");
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      chips.forEach(function (o) { o.setAttribute("aria-pressed", String(o === c)); });
      $("hi-note").value = text[c.dataset.topic];
      $("hi-status").textContent = "";
    });
  });
  $("hi-copy").addEventListener("click", function () {
    var fail = function () { $("hi-note").select(); $("hi-status").textContent = "Press and hold the note to copy it."; };
    if (!navigator.clipboard) return fail();
    navigator.clipboard.writeText($("hi-note").value).then(function () {
      $("hi-status").textContent = "Copied! Paste it in a LinkedIn message.";
    }, fail);
  });
})();
