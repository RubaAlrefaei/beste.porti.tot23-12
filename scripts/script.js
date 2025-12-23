/* =========================
  Hamburger menu (custom icons)
  - zwart dropdown menu
  - icon wisselt: hamburger <-> X
  - sluit bij link, buiten klik, ESC
========================= */
(() => {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  const headerInner = document.querySelector(".header-inner");
  const icon = document.querySelector("[data-nav-icon]");

  if (!toggle || !nav || !headerInner || !icon) return;

  const mq = window.matchMedia("(max-width: 740px)");

  const ICON_HAMBURGER = "images/hamburg.m.png";
  const ICON_CLOSE = "images/x-button.png";

  const setOpen = (open) => {
    nav.dataset.open = open ? "true" : "false";
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Sluit menu" : "Open menu");
    icon.src = open ? ICON_CLOSE : ICON_HAMBURGER;
  };

  const isOpen = () => nav.dataset.open === "true";

  setOpen(false);

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!isOpen());
  });

  nav.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    if (mq.matches) setOpen(false);
  });

  document.addEventListener("click", (e) => {
    if (!mq.matches) return;
    if (!isOpen()) return;
    if (!headerInner.contains(e.target)) setOpen(false);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) setOpen(false);
  });

  // Reset netjes als je naar desktop gaat
  const handleMq = () => {
    if (!mq.matches) {
      nav.removeAttribute("data-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      icon.src = ICON_HAMBURGER;
    } else {
      if (!nav.dataset.open) setOpen(false);
    }
  };

  handleMq();
  mq.addEventListener("change", handleMq);
})();