const film = document.querySelector("video"),
  control = document.querySelector(".toggle");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const still = document.querySelector("canvas"),
  credits = document.querySelector("dialog");
const scenes = Array.from(document.querySelectorAll(".chapters button"));
// The final second of the loop is the first second of the Earth chapter.
const loopDuration = 35;
const times = [-1, 5, 12, 17.5, 22.5, 28, loopDuration - 1];
let current = -1;
function sync() {
  control.title = (film.paused ? "Play" : "Pause") + " background video";
  control.setAttribute("aria-label", control.title);
}
const controls = document.querySelector(".controls");
controls.hidden = false;
let enabled = !reduced.matches && !navigator.connection?.saveData;
let visible = true;
function updatePlayback() {
  if (!enabled || document.hidden || !visible) {
    film.pause();
    return;
  }
  film.muted = true;
  film.play().catch(sync);
}
if ("IntersectionObserver" in window) {
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.intersectionRatio >= 0.01;
      updatePlayback();
    },
    { threshold: 0.01 },
  ).observe(film);
}
document.addEventListener("visibilitychange", updatePlayback);
function fallback() {
  still.style.opacity = 0;
  controls.querySelector(".chapters").hidden = true;
  control.hidden = true;
}
film.addEventListener("error", fallback);
film.querySelector("source:last-child").addEventListener("error", fallback);
film.addEventListener("play", sync);
film.addEventListener("pause", sync);
control.addEventListener("click", () => {
  enabled = film.paused;
  updatePlayback();
});
reduced.addEventListener("change", () => {
  enabled = !reduced.matches;
  updatePlayback();
});
document.querySelector(".info").onclick = () => credits.showModal();
credits.querySelector("button").onclick = () => credits.close();
credits.addEventListener("click", (e) => {
  const r = credits.getBoundingClientRect();
  if (
    e.target === credits &&
    (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
  )
    credits.close();
});
// Time, horizontal focus for portrait crops, optional vertical focus for wide screens.
const focalPoints = [
  [0, 50],
  [4, 47],
  [7, 42],
  [9, 42],
  [10, 41],
  [13, 50],
  [15.75, 51],
  [18, 69],
  [19, 69],
  [21.75, 39],
  [23.25, 63, 26],
  [27.25, 71, 26],
  [28.85, 17],
  [29.85, 17],
  [31.65, 41],
  [33, 43],
  [loopDuration, 50],
];
function frame(t) {
  const position = t >= times[scenes.length] ? t - loopDuration : t;
  let idx = 0;
  while (position >= times[idx + 1]) idx++;
  if (idx !== current) {
    current = idx;
    scenes.forEach((b, i) => b.setAttribute("aria-pressed", String(i === idx)));
  }
  const fraction = (position - times[idx]) / (times[idx + 1] - times[idx]);
  scenes[idx].style.setProperty("--played", fraction);
  const k = focalPoints.findIndex(([stop]) => stop > t);
  if (k > 0) {
    const [a, x1, y1 = 50] = focalPoints[k - 1],
      [b, x2, y2 = 50] = focalPoints[k],
      q = (t - a) / (b - a),
      ease = q * q * (3 - 2 * q);
    film.style.setProperty("--focus", `${x1 + (x2 - x1) * ease}% ${y1 + (y2 - y1) * ease}%`);
  }
}
if (film.requestVideoFrameCallback) {
  function next(_, data) {
    frame(data.mediaTime);
    film.requestVideoFrameCallback(next);
  }
  film.requestVideoFrameCallback(next);
} else film.addEventListener("timeupdate", () => frame(film.currentTime));
function reveal() {
  frame(film.currentTime);
  still.style.transition = reduced.matches ? "none" : "opacity .65s ease-in-out";
  still.style.opacity = 0;
}
film.addEventListener("seeked", reveal);
scenes.forEach(
  (btn) =>
    (btn.onclick = () => {
      if (!reduced.matches && film.readyState >= 2 && !film.seeking) {
        still.width = film.videoWidth;
        still.height = film.videoHeight;
        still.getContext("2d").drawImage(film, 0, 0);
        still.style.objectPosition = getComputedStyle(film).objectPosition;
        still.style.transition = "none";
        still.style.opacity = 1;
        still.getBoundingClientRect();
      }
      const target = Number(btn.dataset.time);
      if (film.readyState === 0) {
        film.preload = "auto";
        film.addEventListener(
          "loadedmetadata",
          () => {
            film.currentTime = target;
          },
          { once: true },
        );
        film.load();
        return;
      }
      film.currentTime = target;
      if (!film.seeking) reveal();
    }),
);
frame(0);
sync();
updatePlayback();
