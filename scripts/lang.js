// =========================================================
// Language chooser modal (NL / EN)
// - Accessible dialog (focus trap, Escape close, restore focus)
// - Remembers choice in localStorage
// - EN redirects to engls.html, NL stays on index
// =========================================================
(() => {
  const modal = document.querySelector("[data-lang-modal]");
  const backdrop = document.querySelector("[data-lang-backdrop]");
  const closeBtn = document.querySelector("[data-lang-close]");
  const langButtons = Array.from(document.querySelectorAll("[data-lang]"));

  if (!modal || !backdrop || langButtons.length === 0) return;

  const KEY = "portfolio_lang";
  const EN_URL = "engls.html";

  let lastFocused = null;

  const focusablesSelector = [
    "button",
    "[href]",
    "input",
    "select",
    "textarea",
    "[tabindex]:not([tabindex='-1'])",
  ].join(",");

  function getFocusable() {
    return Array.from(modal.querySelectorAll(focusablesSelector))
      .filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);
  }

  function lockScroll(lock) {
    document.documentElement.classList.toggle("is-locked", lock);
    document.body.classList.toggle("is-locked", lock);
  }

  function openModal() {
    lastFocused = document.activeElement;

    backdrop.hidden = false;
    modal.hidden = false;

    // Trigger transition
    requestAnimationFrame(() => modal.classList.add("is-open"));

    lockScroll(true);

    // Focus first actionable element (NL button)
    const focusable = getFocusable();
    (focusable[0] || modal).focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");

    // Wait a tick so transition can finish (if any)
    setTimeout(() => {
      backdrop.hidden = true;
      modal.hidden = true;
      lockScroll(false);
      lastFocused?.focus?.();
    }, 180);
  }

  function go(lang) {
    localStorage.setItem(KEY, lang);

    if (lang === "en") {
      window.location.href = EN_URL;
      return;
    }

    // NL = blijf op deze pagina
    closeModal();
  }

  // If already chosen, auto-route
  const saved = localStorage.getItem(KEY);
  if (saved === "en") {
    window.location.replace(EN_URL);
    return;
  }
  if (saved === "nl") {
    // Don’t show modal
    return;
  }

  // Open on first visit
  openModal();

  // Clicks
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => go(btn.dataset.lang));
  });

  closeBtn?.addEventListener("click", closeModal);

  // Click outside closes (als je het “verplicht” wil maken: verwijder deze listener)
  backdrop.addEventListener("click", closeModal);

  // Keyboard: Escape + focus trap
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;

    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
      return;
    }

    if (e.key !== "Tab") return;

    const focusable = getFocusable();
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
})();
