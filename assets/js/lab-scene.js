(() => {
  const video = document.querySelector("video.scene");
  const button = document.querySelector(".scene-toggle");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const allowMotion = () => !reduced.matches && !navigator.connection?.saveData;
  let enabled = allowMotion();
  let inView = !("IntersectionObserver" in window);

  function syncControl() {
    const label = video.paused ? "Play background video" : "Pause background video";
    button.setAttribute("aria-label", label);
    button.title = label;
  }

  function updatePlayback() {
    if (!enabled || !inView || document.hidden) {
      video.pause();
      return;
    }
    video.muted = true;
    video.play().catch(syncControl);
  }

  function showCover() {
    enabled = false;
    video.classList.remove("ready");
    button.hidden = true;
  }

  video.addEventListener("error", showCover);
  video.querySelector("source:last-child").addEventListener("error", showCover);
  video.addEventListener("playing", () => video.classList.add("ready"));
  video.addEventListener("play", syncControl);
  video.addEventListener("pause", syncControl);
  button.addEventListener("click", () => {
    enabled = video.paused;
    updatePlayback();
  });
  reduced.addEventListener("change", () => {
    enabled = allowMotion();
    updatePlayback();
  });
  document.addEventListener("visibilitychange", updatePlayback);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updatePlayback();
    }).observe(video);
  }
  syncControl();
  button.hidden = false;
  updatePlayback();
})();
