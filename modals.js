/* Opens the homepage pop-ups. One can also open from a link, like /#say-hi. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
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
  $("hi-copy").addEventListener("click", function () {
    var email = $("hi-email");
    var fail = function () { getSelection().selectAllChildren(email); $("hi-status").textContent = "Press and hold the email to copy it."; };
    if (!navigator.clipboard) return fail();
    navigator.clipboard.writeText(email.textContent).then(function () { $("hi-status").textContent = "Copied!"; }, fail);
  });
})();
