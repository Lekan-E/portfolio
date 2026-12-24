// Theme toggle. The initial theme is set by a one-line script in <head> so the page does not flash.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  if (!btn) return;
  btn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme-v2", next);
    btn.setAttribute("aria-pressed", next === "dark");
  });
  btn.setAttribute("aria-pressed", root.getAttribute("data-theme") === "dark");
})();
