(() => {
  const bar = document.querySelector(".lab-bar");
  const button = bar.querySelector(".menu-toggle");
  const links = bar.querySelector(".topnav");

  function setOpen(open) {
    button.setAttribute("aria-expanded", String(open));
    if (open) links.scrollTop = 0;
  }

  setOpen(false);
  button.addEventListener("click", () => setOpen(button.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!button.contains(event.target)) setOpen(false);
  });
  document.addEventListener("focusin", (event) => {
    if (!bar.contains(event.target)) setOpen(false);
  });
  window.matchMedia("(max-width: 900px)").addEventListener("change", () => setOpen(false));
})();
