export function mountScene(scene, hero) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(pointer: fine)");
  const forced = matchMedia("(forced-colors: active)");
  let visible = false;
  let disposed = false;
  let inputs;
  let frame = 0;
  let x = 0;
  let y = 0;
  let targetX = 0;
  let targetY = 0;

  function schedule() {
    if (inputs && !frame) frame = requestAnimationFrame(render);
  }

  function render() {
    frame = 0;
    const dx = targetX - x;
    const dy = targetY - y;
    const easing = Math.abs(dx) > .05 || Math.abs(dy) > .05;
    x = easing ? x + dx * .16 : targetX;
    y = easing ? y + dy * .16 : targetY;
    scene.style.setProperty("--px", x.toFixed(2) + "px");
    scene.style.setProperty("--py", y.toFixed(2) + "px");
    scene.style.setProperty("--scroll", Math.max(0, window.scrollY) + "px");
    if (easing) schedule();
  }

  function move(event) {
    if (event.pointerType === "touch") return;
    targetX = (0.5 - event.clientX / window.innerWidth) * 14;
    targetY = (0.5 - event.clientY / window.innerHeight) * 10;
    schedule();
  }

  function center() {
    targetX = 0;
    targetY = 0;
    schedule();
  }

  function pause() {
    inputs?.abort();
    inputs = undefined;
    cancelAnimationFrame(frame);
    frame = 0;
    delete scene.dataset.running;
  }

  function reconcile() {
    if (disposed || !visible || document.hidden || reduced.matches || forced.matches) {
      pause();
      return;
    }
    if (inputs) return;
    inputs = new AbortController();
    const options = { passive: true, signal: inputs.signal };
    window.addEventListener("scroll", schedule, options);
    if (fine.matches) {
      window.addEventListener("pointermove", move, options);
      document.documentElement.addEventListener("pointerleave", center, options);
    }
    scene.dataset.running = "";
    schedule();
  }

  function pointerChanged() {
    pause();
    center();
    reconcile();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    reconcile();
  });
  observer.observe(hero);
  document.addEventListener("visibilitychange", reconcile);
  reduced.addEventListener("change", reconcile);
  forced.addEventListener("change", reconcile);
  fine.addEventListener("change", pointerChanged);

  return () => {
    disposed = true;
    pause();
    observer.disconnect();
    document.removeEventListener("visibilitychange", reconcile);
    reduced.removeEventListener("change", reconcile);
    forced.removeEventListener("change", reconcile);
    fine.removeEventListener("change", pointerChanged);
    for (const property of ["--px", "--py", "--scroll"]) scene.style.removeProperty(property);
  };
}
