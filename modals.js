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
  /* The visitor's message goes into the email. It only sends when they press send in their own mail app. */
  var send = $("hi-send"), base = send.href;
  $("hi-note").addEventListener("input", function () {
    var note = this.value.trim().replace(/\r?\n/g, "\r\n");
    send.href = base + (note ? "&body=" + encodeURIComponent(note) : "");
  });
  /* Copies the address for visitors with no email app set up. */
  var copy = $("hi-copy"), said = $("hi-copied");
  copy.addEventListener("click", function () {
    var a = copy.dataset.addr, done = function () { said.textContent = " Copied"; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(a).then(done, function () { said.textContent = " Press and hold to copy"; });
    else said.textContent = " Press and hold to copy";
  });
})();
