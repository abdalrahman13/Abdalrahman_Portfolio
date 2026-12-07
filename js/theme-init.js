/* Runs in <head> before first paint so the saved theme never flashes. */
(function () {
  try {
    if (localStorage.getItem("theme") === "light") {
      document.documentElement.classList.remove("dark");
    }
  } catch (_) {
    /* storage unavailable: keep default (dark) */
  }
})();
