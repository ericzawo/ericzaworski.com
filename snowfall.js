(() => {
  const cutoff = Date.parse('2027-01-05T00:00:00-08:00');
  if (Date.now() >= cutoff) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const snow = document.createElement('div');
  snow.className = 'snowfall';
  snow.setAttribute('aria-hidden', 'true');

  function populate() {
    const count = Math.min(90, Math.ceil(innerWidth * innerHeight / 13000));
    const flakes = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const flake = document.createElement('span');
      const depth = Math.random();
      const duration = innerHeight / (22 + depth * 32);
      const style = flake.style;
      style.left = Math.random() * 100 + '%';
      style.opacity = 0.16 + depth * 0.27;
      style.setProperty('--size', 1.5 + depth * 2.5 + 'px');
      style.setProperty('--drift', Math.random() * 80 - 40 + 'px');
      style.setProperty('--fall', duration + 's');
      style.setProperty('--sway', 3 + Math.random() * 5 + 's');
      style.setProperty('--delay', -Math.random() * duration + 's');
      flakes.append(flake);
    }
    snow.replaceChildren(flakes);
  }

  function update() {
    if (Date.now() >= cutoff || reduced.matches || document.hidden) {
      snow.remove();
    } else if (!snow.isConnected) {
      populate();
      document.body.prepend(snow);
    }
  }

  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pageshow', update);
  // Recheck daily to stay within the browser's maximum timer delay.
  function schedule() {
    update();
    const remaining = cutoff - Date.now();
    if (remaining > 0) setTimeout(schedule, Math.min(remaining, 86400000));
  }
  schedule();
})();
