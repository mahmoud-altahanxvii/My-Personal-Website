const root = document.documentElement;
const control = document.querySelector(".theme-switch");
const label = document.getElementById("current-theme");

function renderSwitch() {
  const futuristic = root.dataset.theme === "futuristic";
  control.setAttribute("aria-checked", String(futuristic));
  label.textContent = futuristic ? "Futuristic" : "Classic";
}

let sceneRevision = 0;
let stopScene;

async function syncScene() {
  const revision = ++sceneRevision;
  stopScene?.();
  stopScene = undefined;
  if (root.dataset.theme !== "futuristic") return;

  try {
    const { mountScene } = await import("./scene.js");
    if (revision === sceneRevision) {
      stopScene = mountScene(document.querySelector(".scene"), document.querySelector(".intro, .detail header"));
    }
  } catch {
    // The scene still has its static CSS presentation.
  }
}

renderSwitch();
control.hidden = false;
syncScene();

let switching = false;
control.addEventListener("click", async () => {
  if (switching) return;
  switching = true;
  const theme = root.dataset.theme === "futuristic" ? "classic" : "futuristic";
  const font = theme === "classic" ? '400 1em "Young Serif"' : '700 1em "Orbitron"';

  // Keep the current layout until the incoming face is ready.
  try {
    await document.fonts.load(font);
  } catch {}
  root.dataset.theme = theme;
  renderSwitch();
  syncScene();
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {}
  switching = false;
});
