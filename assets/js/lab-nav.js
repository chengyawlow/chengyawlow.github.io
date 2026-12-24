(() => {
  const bar = document.querySelector(".lab-bar");
  const menu = bar.querySelector(".lab-menu");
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

  function closeMenu() {
    menu.open = false;
  }

  window.addEventListener("pageshow", closeMenu);
  menu.addEventListener("toggle", () => {
    if (menu.open) links.scrollTop = 0;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      closeMenu();
      button.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target) || event.target.closest("a")) closeMenu();
  });
  document.addEventListener("focusin", (event) => {
    if (!menu.contains(event.target)) closeMenu();
  });
})();
