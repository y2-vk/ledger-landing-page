/* Mobile navigation. Nothing else: the page works without JavaScript,
   and there is no scroll animation to go wrong on slow devices. */

(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  toggle.addEventListener("click", function () {
    setOpen(!nav.classList.contains("is-open"));
  });

  // Tapping a link on a phone should close the menu behind you.
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setOpen(false);
  });

  // If the window grows past the breakpoint, drop the open state so the
  // desktop nav is not left in a half-open condition.
  window.matchMedia("(min-width: 46.0625rem)").addEventListener("change", function (event) {
    if (event.matches) setOpen(false);
  });
})();
