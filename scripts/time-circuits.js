(() => {
  const clock = document.querySelector(".circuit-value");
  const display = clock.querySelector(".circuit-digits");
  const fallback = clock.querySelector(".circuit-readable");
  const readable = document.createElement("time");
  readable.className = fallback.className;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const digitSegments = [
    "a b c d e f", "b c", "a b d e g", "a b c d g", "b c f g",
    "a c d f g", "a c d e f g", "a b c", "a b c d e f g", "a b c d f g",
  ];

  function makeGroup(pattern, className) {
    const group = document.createElement("span");
    group.className = className;
    display.append(group);

    return Array.from(pattern, (character) => {
      const cell = document.createElement("span");
      group.append(cell);
      if (character !== "0") {
        cell.className = "led-divider";
        cell.textContent = character;
        return null;
      }

      cell.className = "led-digit";
      return cell;
    });
  }

  const dateCells = makeGroup("0000-00-00", "led-part");
  const timeCells = makeGroup("00:00", "led-part");
  const secondCells = makeGroup(":00", "led-part led-seconds");

  function updateDigits(cells, value) {
    cells.forEach((cell, index) => {
      if (!cell) return;
      const segments = digitSegments[value[index]];
      if (cell.dataset.segments !== segments) cell.dataset.segments = segments;
    });
  }

  const pad = (value) => String(value).padStart(2, "0");
  let timer;

  function updateClock() {
    clearTimeout(timer);
    if (document.hidden) return;

    const now = new Date();
    const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const time = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    const seconds = `:${pad(now.getSeconds())}`;
    const precise = !reducedMotion.matches;
    const current = `${date} ${time}${precise ? seconds : ""} local time`;

    updateDigits(dateCells, date);
    updateDigits(timeCells, time);
    if (precise) updateDigits(secondCells, seconds);
    if (readable.textContent !== current) readable.textContent = current;
    readable.dateTime = now.toISOString();
    if (!clock.hasAttribute("data-enhanced")) {
      fallback.replaceWith(readable);
      clock.dataset.enhanced = "";
    }

    const interval = precise ? 1000 : 60000;
    timer = setTimeout(updateClock, interval - (now.getTime() % interval));
  }

  reducedMotion.addEventListener("change", updateClock);
  document.addEventListener("visibilitychange", updateClock);
  updateClock();
})();
