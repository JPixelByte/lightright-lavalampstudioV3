(() => {
  const bgColor = document.getElementById("bgColor");
  if (!bgColor) return;

  const panel = document.createElement("div");
  panel.className = "dynamic-wallpaper-panel";
  panel.innerHTML = `
    <div class="dynamic-wallpaper-side dynamic-wallpaper-left" role="group" aria-label="Dynamic wallpaper choices left">
      <button class="dynamic-wallpaper-reset" type="button" aria-label="Reset to normal background" aria-pressed="true">
        <i class="fa-solid fa-house" aria-hidden="true"></i>
      </button>
      <button class="dynamic-wallpaper-thumb" type="button" data-effect="meta" aria-label="Use Meta Balls wallpaper" aria-pressed="false">
        <img src="text/DYNAMIC MOTION BACKGROUND REFERENCE/paperjs-ribbons-thumb.svg" alt=""></button>
      <button class="dynamic-wallpaper-thumb" type="button" data-effect="voronoi" aria-label="Use Voronoi wallpaper" aria-pressed="false">
        <img src="text/DYNAMIC MOTION BACKGROUND REFERENCE/paperjs-voronoi-thumb.svg" alt=""></button>
    </div>
    <div class="dynamic-wallpaper-side dynamic-wallpaper-right" role="group" aria-label="Dynamic wallpaper choices right">
      <button class="dynamic-wallpaper-thumb" type="button" data-effect="future" aria-label="Use Future Splash wallpaper" aria-pressed="false">
        <img src="text/DYNAMIC MOTION BACKGROUND REFERENCE/paperjs-future-splash-thumb.svg" alt=""></button>
      <button class="dynamic-wallpaper-thumb" type="button" data-effect="candy" aria-label="Use Candy Crash wallpaper" aria-pressed="false">
        <img src="text/DYNAMIC MOTION BACKGROUND REFERENCE/paperjs-candycrash-thumb.svg" alt=""></button>
    </div>
  `;
  document.body.appendChild(panel);

  const canvas = document.createElement("canvas");
  canvas.id = "dynamicWallpaperCanvas";
  canvas.setAttribute("aria-hidden", "true");
  canvas.hidden = true;
  document.body.appendChild(canvas);

  const context = canvas.getContext("2d");
  const thumbs = [...panel.querySelectorAll(".dynamic-wallpaper-thumb")];
  const reset = panel.querySelector(".dynamic-wallpaper-reset");
  const settingsPanel = document.getElementById("settingsPanel");
  let frame = 0;
  let effect = "";
  let nodes = [];

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(window.innerWidth * ratio));
    canvas.height = Math.max(1, Math.round(window.innerHeight * ratio));
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    if (context) context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function seedNodes() {
    nodes = Array.from({ length: 12 }, (_, index) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.9,
      radius: 60 + Math.random() * 110,
      hue: [180, 210, 260, 330, 45, 110][index % 6],
    }));
  }

  function drawMeta(time) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    context.clearRect(0, 0, width, height);
    context.fillStyle = "rgba(7, 12, 24, 0.24)";
    context.fillRect(0, 0, width, height);
    context.globalCompositeOperation = "screen";
    for (let band = 0; band < 7; band++) {
      const baseY = height * (0.12 + band * 0.12);
      const amplitude = height * (0.045 + band * 0.005);
      context.beginPath();
      for (let x = -40; x <= width + 40; x += 16) {
        const y = baseY
          + Math.sin(x * 0.006 + time * 0.0012 + band * 0.85) * amplitude
          + Math.sin(x * 0.013 - time * 0.0007 + band) * amplitude * 0.35;
        if (x === -40) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.strokeStyle = `hsla(${188 + band * 24}, 86%, 68%, ${0.28 - band * 0.018})`;
      context.lineWidth = 32 + band * 5;
      context.lineCap = "round";
      context.shadowColor = `hsla(${188 + band * 24}, 90%, 66%, 0.24)`;
      context.shadowBlur = 28;
      context.stroke();
    }
    context.shadowBlur = 0;
    context.globalCompositeOperation = "source-over";
  }

  function drawVoronoi(time) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    context.clearRect(0, 0, width, height);
    context.fillStyle = "rgba(8, 12, 18, 0.22)";
    context.fillRect(0, 0, width, height);
    for (let i = 0; i < 12; i++) {
      const x = ((i * 97 + time * 0.07) % (width + 120)) - 60;
      const y = ((i * 71 + time * 0.11) % (height + 120)) - 60;
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo((x + width * 0.25) % width, (y + height * 0.18) % height);
      context.lineTo((x + width * 0.52) % width, (y + height * 0.78) % height);
      context.lineTo((x + width * 0.12) % width, (y + height * 0.92) % height);
      context.closePath();
      context.fillStyle = `hsla(${160 + i * 18}, 80%, 65%, ${0.08 + i * 0.01})`;
      context.fill();
      context.strokeStyle = `hsla(${190 + i * 13}, 90%, 80%, 0.26)`;
      context.lineWidth = 1.1;
      context.stroke();
    }
  }

  function drawFuture(time) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    context.clearRect(0, 0, width, height);
    context.fillStyle = "rgba(7, 11, 17, 0.16)";
    context.fillRect(0, 0, width, height);
    for (let i = 0; i < 16; i++) {
      const y = height * (0.08 + i * 0.055);
      const amplitude = height * (0.018 + i * 0.002);
      context.beginPath();
      for (let x = 0; x <= width; x += 12) {
        const offset = Math.sin(x * 0.018 + time * 0.004 + i * 0.7) * amplitude;
        if (x === 0) context.moveTo(x, y + offset);
        else context.lineTo(x, y + offset);
      }
      context.strokeStyle = `hsla(${185 + i * 7}, 88%, 74%, ${0.42 - i * 0.012})`;
      context.lineWidth = 2.2 + (i % 4) * 0.45;
      context.stroke();
    }

    for (let i = 0; i < 48; i++) {
      const x = ((i * 149 + time * 0.16) % (width + 100)) - 50;
      const y = height * (0.12 + (i % 8) * 0.105)
        + Math.sin(time * 0.008 + i * 1.3) * height * 0.055;
      const radius = 20 + (i % 6) * 12;
      const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `hsla(${195 + i * 4}, 86%, 78%, 0.18)`);
      gradient.addColorStop(0.65, `hsla(${220 + i * 3}, 82%, 62%, 0.09)`);
      gradient.addColorStop(1, `hsla(${240 + i * 2}, 78%, 50%, 0)`);
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    }
  }

  function drawCandy(time) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    context.clearRect(0, 0, width, height);
    context.fillStyle = "rgba(10, 12, 20, 0.18)";
    context.fillRect(0, 0, width, height);
    context.globalCompositeOperation = "screen";
    for (let i = 0; i < 9; i++) {
      const x = width * (0.12 + (i % 5) * 0.19)
        + Math.sin(time * (0.00022 + i * 0.000018) + i * 1.37) * width * 0.12;
      const y = height * (0.16 + (i % 4) * 0.21)
        + Math.cos(time * (0.00018 + i * 0.000014) + i * 1.71) * height * 0.13;
      const radius = Math.max(78, Math.min(width, height) * (0.14 + (i % 3) * 0.035));
      const hue = [40, 175, 215, 290, 330, 95][i % 6];
      const gradient = context.createRadialGradient(
        x - radius * 0.18,
        y - radius * 0.2,
        radius * 0.04,
        x,
        y,
        radius,
      );
      gradient.addColorStop(0, `hsla(${hue}, 92%, 78%, 0.42)`);
      gradient.addColorStop(0.38, `hsla(${hue}, 86%, 62%, 0.34)`);
      gradient.addColorStop(0.72, `hsla(${(hue + 28) % 360}, 82%, 52%, 0.18)`);
      gradient.addColorStop(1, `hsla(${(hue + 48) % 360}, 78%, 44%, 0)`);
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fillStyle = gradient;
      context.fill();
    }
    context.globalCompositeOperation = "source-over";
  }

  function animate(time) {
    if (!effect || canvas.hidden) return;
    if (document.hidden) {
      frame = 0;
      return;
    }
    if (effect === "meta") drawMeta(time);
    else if (effect === "voronoi") drawVoronoi(time);
    else if (effect === "future") drawFuture(time);
    else drawCandy(time);
    frame = requestAnimationFrame(animate);
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    effect = "";
    canvas.hidden = true;
    document.body.classList.remove("dynamic-wallpaper-active");
    if (context) context.clearRect(0, 0, canvas.width, canvas.height);
    thumbs.forEach(button => {
      button.classList.remove("active");
      button.setAttribute("aria-pressed", "false");
    });
    reset.classList.remove("active");
    reset.setAttribute("aria-pressed", "false");
  }

  function activate(name) {
    if (window.matchMedia("(max-width: 900px)").matches) return;
    stop();
    effect = name;
    seedNodes();
    canvas.hidden = false;
    document.body.classList.add("dynamic-wallpaper-active");
    thumbs.forEach(button => {
      const active = button.dataset.effect === name;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    reset.classList.remove("active");
    reset.setAttribute("aria-pressed", "false");
    frame = requestAnimationFrame(animate);
  }

  function resetWallpaper() {
    stop();
    thumbs.forEach(button => {
      button.classList.remove("active");
      button.setAttribute("aria-pressed", "false");
    });
    reset.classList.add("active");
    reset.setAttribute("aria-pressed", "true");
  }

  thumbs.forEach(button => button.addEventListener("click", () => activate(button.dataset.effect)));
  reset.addEventListener("click", resetWallpaper);
  bgColor.addEventListener("input", () => resetWallpaper());
  window.addEventListener("resize", resize);
  window.matchMedia("(max-width: 900px)").addEventListener?.("change", event => {
    if (event.matches) resetWallpaper();
  });
  function syncSettingsLayer() {
    document.body.classList.toggle("settings-open", Boolean(settingsPanel && !settingsPanel.classList.contains("collapsed")));
  }
  if (settingsPanel) {
    new MutationObserver(syncSettingsLayer).observe(settingsPanel, {
      attributes: true,
      attributeFilter: ["class"],
    });
  }
  syncSettingsLayer();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else if (effect && !canvas.hidden && !frame) {
      frame = requestAnimationFrame(animate);
    }
  });
  window.addEventListener("physicsmodechange", () => {
    if (effect && !canvas.hidden) {
      resize();
      if (!frame) frame = requestAnimationFrame(animate);
    }
  });
  window.addEventListener("plasmafxchange", () => {
    if (effect && !canvas.hidden) {
      resize();
      if (!frame) frame = requestAnimationFrame(animate);
    }
  });

  resize();
  resetWallpaper();
})();
