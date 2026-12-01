(function () {
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem("bh-theme"); } catch (e) {}
  if (saved === "dark" || saved === "light") {
    root.setAttribute("data-theme", saved);
  }

  function isDarkActive() {
    const explicit = root.getAttribute("data-theme");
    if (explicit === "dark") return true;
    if (explicit === "light") return false;
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }

  document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        const next = isDarkActive() ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("bh-theme", next); } catch (e) {}
      });
    }

    const progress = document.getElementById("reading-progress");
    if (progress) {
      window.addEventListener("scroll", function () {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
        progress.style.width = pct.toFixed(1) + "%";
      }, { passive: true });
    }

    document.querySelectorAll("[data-copy-code]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const block = btn.closest(".code-block");
        const code = block ? block.querySelector("pre code") : null;
        if (!code || !navigator.clipboard) return;
        const copiedLabel = btn.getAttribute("data-copied-label") || "Copied";
        navigator.clipboard.writeText(code.innerText).then(function () {
          const prev = btn.textContent;
          btn.textContent = copiedLabel;
          setTimeout(function () { btn.textContent = prev; }, 1400);
        });
      });
    });
  });
})();
