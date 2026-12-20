(() => {
  const bar = document.querySelector(".lab-bar");
  const button = bar.querySelector(".menu-toggle");
  const links = bar.querySelector(".topnav");

  // Pages can cache the homepage and individual sections from different builds.
  // Scope cross-page requests to this build, keeping shared URLs and anchors clean.
  const build = new URL(document.currentScript.src).searchParams.get("v");
  if (build) {
    if (location.search === "?nav=" + build) {
      history.replaceState(history.state, "", location.pathname + location.hash);
    }
    const routes = new Set(Array.from(bar.querySelectorAll("a"), (link) => link.pathname));
    routes.delete(location.pathname);
    for (const link of document.links) {
      if (link.origin === location.origin && routes.has(link.pathname) && !link.search) {
        link.search = "?nav=" + build;
      }
    }
  }

  function setOpen(open) {
    button.setAttribute("aria-expanded", String(open));
    if (open) links.scrollTop = 0;
  }

  setOpen(false);
  window.addEventListener("pageshow", () => setOpen(false));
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
