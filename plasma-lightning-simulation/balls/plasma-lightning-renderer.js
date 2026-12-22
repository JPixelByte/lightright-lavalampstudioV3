(() => {
  const stage = document.querySelector(".stage");
  const referenceCanvas = document.getElementById("lampCanvas");
  const canvas = document.getElementById("plasmaLightningCanvas");
  const playPauseToggle = document.getElementById("lampToggle");
  const context = canvas.getContext("2d");
  let active = false;
  let playing = true;
  let animationFrame = 0;
  let pixelRatio = 1;
  let logicalWidth = 0;
  let logicalHeight = 0;
  let canvasLeft = 0;
  let canvasTop = 0;
  let selectedSize = document.querySelector(".size-button.active")?.dataset.size || "medium";
  let pointerX = 0;
  let pointerY = 0;
  let pointerStrength = 0;
  let targetPointerX = 0;
  let targetPointerY = 0;
  let targetPointerStrength = 0;
  const modeSettings = {
    plasma: {
      streamerColor: "#c2eeff",
      fillColor: "#121b3e",
      glowColor: "#56b9ff",
      intensity: 100,
      amount: 13,
    },
    lightning: {
      streamerColor: "#fff8dc",
      fillColor: "#17121e",
      glowColor: "#ffaf48",
      intensity: 100,
      amount: 9,
    },
  };

  function hexRgb(hex) {
    return [
      Number.parseInt(hex.slice(1, 3), 16),
      Number.parseInt(hex.slice(3, 5), 16),
      Number.parseInt(hex.slice(5, 7), 16),
    ];
  }

  function rgba(color, alpha) {
    return `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`;
  }

  function applyFillTint(color, selectedFill, defaultFill) {
    return color.map((channel, index) =>
      Math.max(0, Math.min(255, channel + selectedFill[index] - defaultFill[index])),
    );
  }

  function sizeFactor() {
    const fullscreen = Boolean(document.fullscreenElement);
    if (selectedSize === "small") return fullscreen ? 0.84 : 0.75;
    if (selectedSize === "large") return 1;
    return fullscreen ? 0.95 : 0.9;
  }

  function ballRadius(width, height) {
    return Math.min(width * 0.42, height * 0.33) * sizeFactor();
  }

  function updatePlayPauseToggle() {
    const radius = ballRadius(logicalWidth, logicalHeight);
    if (!playPauseToggle || !radius) return;

    const centerY = logicalHeight * 0.43;
    const baseHeight = radius * 0.62;
    const buttonSize = Math.max(16, Math.min(30, radius * 0.16));
    const modeName = canvas.dataset.mode === "lightning" ? "Lightning Ball" : "Plasma Ball";
    const action = playing ? "Pause" : "Play";
    playPauseToggle.style.left = `${canvasLeft + logicalWidth / 2}px`;
    playPauseToggle.style.top = `${canvasTop + centerY + radius * 0.97 + baseHeight * 0.50}px`;
    playPauseToggle.style.width = `${buttonSize}px`;
    playPauseToggle.style.height = `${buttonSize}px`;
    playPauseToggle.style.fontSize = `${buttonSize * 0.5}px`;
    playPauseToggle.style.color = "#ff8a24";
    playPauseToggle.style.background = "linear-gradient(145deg, #555862, #24252b 58%, #17181d)";
    playPauseToggle.style.borderColor = "#17181d";
    playPauseToggle.onmouseenter = () => {
      playPauseToggle.style.background = "linear-gradient(145deg, #ffad55, #a94b10 58%, #6e2d08)";
      playPauseToggle.style.color = "#5a2107";
    };
    playPauseToggle.onmouseleave = () => {
      playPauseToggle.style.background = "linear-gradient(145deg, #555862, #24252b 58%, #17181d)";
      playPauseToggle.style.color = "#ff8a24";
    };
    playPauseToggle.hidden = !active;
    playPauseToggle.querySelector("i").className = `fa-solid fa-${playing ? "pause" : "play"}`;
    playPauseToggle.setAttribute("aria-label", `${action} ${modeName}`);
    playPauseToggle.setAttribute("aria-pressed", String(playing));
    playPauseToggle.title = `${action} ${modeName}`;
  }

  function positionCanvas() {
    if (!context) return;
    const stageBounds = stage.getBoundingClientRect();
    const lampBounds = referenceCanvas.getBoundingClientRect();
    if (!lampBounds.width || !lampBounds.height) return;

    pixelRatio = Math.max(1, window.devicePixelRatio || 1);
    logicalWidth = lampBounds.width;
    logicalHeight = lampBounds.height;
    canvasLeft = lampBounds.left - stageBounds.left;
    canvasTop = lampBounds.top - stageBounds.top;
    canvas.style.left = `${canvasLeft}px`;
    canvas.style.top = `${canvasTop}px`;
    canvas.style.width = `${logicalWidth}px`;
    canvas.style.height = `${logicalHeight}px`;
    canvas.width = Math.round(logicalWidth * pixelRatio);
    canvas.height = Math.round(logicalHeight * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    if (active) {
      updatePlayPauseToggle();
      if (!playing) drawBall(canvas.dataset.mode, performance.now());
    }
  }

  function updatePointer(event) {
    const bounds = referenceCanvas.getBoundingClientRect();
    const radius = ballRadius(bounds.width, bounds.height);
    if (!radius) return;

    const dx = event.clientX - (bounds.left + bounds.width / 2);
    const dy = event.clientY - (bounds.top + bounds.height * 0.43);
    const distance = Math.hypot(dx, dy) / radius;
    if (distance > 1.2 || distance < 0.1) {
      targetPointerStrength = 0;
      return;
    }

    const clampedDistance = Math.min(distance, 1);
    targetPointerX = (dx / (distance * radius)) * clampedDistance;
    targetPointerY = (dy / (distance * radius)) * clampedDistance;
    const edgeFade = distance > 1 ? (1.2 - distance) / 0.2 : 1;
    targetPointerStrength = Math.min(1, 0.45 + clampedDistance * 0.75) * edgeFade;
  }

  function releasePointer(event) {
    if (event.pointerType === "touch") targetPointerStrength = 0;
  }

  function drawBolt(cx, cy, radius, angle, color, glow, branchChance, target, intensity) {
    const endX = target ? target.x : cx + Math.cos(angle) * radius;
    const endY = target ? target.y : cy + Math.sin(angle) * radius;
    const boltX = endX - cx;
    const boltY = endY - cy;
    const boltLength = Math.hypot(boltX, boltY);
    const boltAngle = Math.atan2(boltY, boltX);
    const points = [{ x: cx, y: cy }];
    const steps = 8;
    const perpendicularX = -Math.sin(boltAngle);
    const perpendicularY = Math.cos(boltAngle);

    for (let step = 1; step <= steps; step++) {
      const progress = step / steps;
      const jitter = step === steps
        ? 0
        : (Math.random() - 0.5) * Math.min(radius * 0.13, boltLength * 0.16);
      points.push({
        x: cx + boltX * progress + perpendicularX * jitter,
        y: cy + boltY * progress + perpendicularY * jitter,
      });
    }

    context.beginPath();
    context.moveTo(points[0].x, points[0].y);
    points.slice(1).forEach(point => context.lineTo(point.x, point.y));
    context.strokeStyle = color;
    context.lineWidth = (1.4 + Math.random() * 1.2) * intensity;
    context.shadowColor = glow;
    context.shadowBlur = 12 * intensity;
    context.stroke();

    if (Math.random() < branchChance) {
      const origin = points[(target ? 5 : 3) + Math.floor(Math.random() * (target ? 3 : 4))];
      const branchAngle = boltAngle + (Math.random() < 0.5 ? -1 : 1) * (0.35 + Math.random() * 0.8);
      const branchLength = Math.min(radius * (0.16 + Math.random() * 0.2), boltLength * 0.35);
      context.beginPath();
      context.moveTo(origin.x, origin.y);
      context.lineTo(
        origin.x + Math.cos(branchAngle) * branchLength * 0.55,
        origin.y + Math.sin(branchAngle) * branchLength * 0.55,
      );
      context.lineTo(
        origin.x + Math.cos(branchAngle + 0.16) * branchLength,
        origin.y + Math.sin(branchAngle + 0.16) * branchLength,
      );
      context.lineWidth = 1;
      context.stroke();
    }
  }

  function drawBase(cx, top, radius) {
    const topWidth = radius * 0.88;
    const bottomWidth = radius * 1.34;
    const height = radius * 0.62;
    const baseTop = top + radius * 0.97;
    const topLeft = cx - topWidth / 2;
    const bottomLeft = cx - bottomWidth / 2;
    const gradient = context.createLinearGradient(bottomLeft, baseTop, bottomLeft + bottomWidth, baseTop);
    gradient.addColorStop(0, "#252432");
    gradient.addColorStop(0.2, "#c8d0d7");
    gradient.addColorStop(0.48, "#454a56");
    gradient.addColorStop(0.75, "#dce1e6");
    gradient.addColorStop(1, "#22232d");

    context.save();
    context.shadowColor = "rgba(98, 137, 255, 0.3)";
    context.shadowBlur = radius * 0.16;
    context.beginPath();
    context.moveTo(topLeft, baseTop);
    context.lineTo(bottomLeft, baseTop + height);
    context.lineTo(bottomLeft + bottomWidth, baseTop + height);
    context.lineTo(topLeft + topWidth, baseTop);
    context.closePath();
    context.fillStyle = gradient;
    context.fill();
    context.strokeStyle = "rgba(235, 244, 255, 0.7)";
    context.lineWidth = Math.max(1, radius * 0.012);
    context.stroke();
    context.restore();

  }

  function drawBall(mode, timestamp) {
    const width = logicalWidth;
    const height = logicalHeight;
    if (!width || !height) return;

    pointerX += (targetPointerX - pointerX) * 0.32;
    pointerY += (targetPointerY - pointerY) * 0.32;
    pointerStrength += (targetPointerStrength - pointerStrength) * 0.18;
    context.clearRect(0, 0, width, height);
    const cx = width / 2;
    const cy = height * 0.43;
    const radius = ballRadius(width, height);
    const isLightning = mode === "lightning";
    const settings = modeSettings[mode];
    const palette = isLightning
      ? {
        center: [255, 232, 178],
        middle: [116, 62, 42],
        fill: [23, 18, 30],
        rayAlpha: 0.96,
      }
      : {
        center: [211, 235, 255],
        middle: [67, 117, 184],
        fill: [18, 27, 62],
        rayAlpha: 0.92,
      };
    const intensity = settings.intensity / 100;
    const fillColor = hexRgb(settings.fillColor);
    const rayColor = hexRgb(settings.streamerColor);
    const glow = settings.glowColor;
    const ball = context.createRadialGradient(
      cx - radius * 0.32,
      cy - radius * 0.38,
      radius * 0.04,
      cx,
      cy,
      radius,
    );
    ball.addColorStop(0, rgba(applyFillTint(palette.center, fillColor, palette.fill), 0.52 * intensity));
    ball.addColorStop(0.35, rgba(applyFillTint(palette.middle, fillColor, palette.fill), 0.38 * intensity));
    ball.addColorStop(1, rgba(fillColor, 0.94 * intensity));

    drawBase(cx, cy, radius);

    context.save();
    context.beginPath();
    context.arc(cx, cy, radius * 0.96, 0, Math.PI * 2);
    context.clip();
    context.fillStyle = ball;
    context.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    const rayCount = Math.max(1, Math.min(30, Math.round(settings.amount)));
    const rayStroke = rgba(rayColor, palette.rayAlpha);
    const pointerTarget = pointerStrength > 0.02
      ? { x: cx + pointerX * radius, y: cy + pointerY * radius }
      : null;
    for (let ray = 0; ray < rayCount; ray++) {
      const idleAngle = (ray / rayCount) * Math.PI * 2 + timestamp * 0.00009;
      context.globalAlpha = Math.min(1, (0.55 + Math.random() * 0.45) * intensity);
      const endpointSpread = radius * (0.04 + (1 - pointerStrength) * 0.1);
      const endpointAngle = Math.random() * Math.PI * 2;
      const endpointDistance = Math.random() * endpointSpread;
      const target = pointerTarget
        ? {
          x: pointerTarget.x + Math.cos(endpointAngle) * endpointDistance,
          y: pointerTarget.y + Math.sin(endpointAngle) * endpointDistance,
        }
        : null;
      drawBolt(
        cx,
        cy,
        radius * (0.78 + Math.random() * 0.12),
        idleAngle,
        rayStroke,
        glow,
        isLightning ? 0.75 : 0.45,
        target,
        Math.max(0.1, intensity),
      );
    }

    context.globalAlpha = 1;
    if (pointerStrength > 0.02) {
      const targetX = cx + pointerX * radius;
      const targetY = cy + pointerY * radius;
      context.save();
      context.beginPath();
      context.arc(cx, cy, radius * 0.96, 0, Math.PI * 2);
      context.clip();
      const interactionGlow = context.createRadialGradient(
        targetX,
        targetY,
        0,
        targetX,
        targetY,
        radius * 0.62,
      );
      interactionGlow.addColorStop(0, isLightning ? "rgba(255, 228, 163, 0.72)" : "rgba(186, 239, 255, 0.72)");
      interactionGlow.addColorStop(1, isLightning ? "rgba(255, 143, 57, 0)" : "rgba(92, 130, 255, 0)");
      context.globalAlpha = Math.min(1, pointerStrength * intensity);
      context.fillStyle = interactionGlow;
      context.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      context.beginPath();
      context.arc(targetX, targetY, radius * 0.095, 0, Math.PI * 2);
      context.strokeStyle = isLightning
        ? "rgba(255, 236, 190, 0.62)"
        : "rgba(205, 244, 255, 0.62)";
      context.lineWidth = Math.max(0.8, radius * 0.008);
      context.shadowColor = isLightning ? "rgba(255, 190, 100, 0.5)" : "rgba(150, 220, 255, 0.5)";
      context.shadowBlur = radius * 0.035;
      context.stroke();
      context.globalAlpha = 1;
      context.restore();
    }

    context.restore();

    context.save();
    context.beginPath();
    context.arc(cx, cy, radius * 0.96, 0, Math.PI * 2);
    context.strokeStyle = "rgba(215, 237, 255, 0.75)";
    context.lineWidth = Math.max(1.5, radius * 0.025);
    context.shadowColor = glow;
    context.shadowBlur = radius * 0.14 * intensity;
    context.stroke();
    context.restore();
  }

  function animate(timestamp) {
    if (!active || !playing) return;
    drawBall(canvas.dataset.mode, timestamp);
    animationFrame = window.requestAnimationFrame(animate);
  }

  function start(mode) {
    if (!context) return false;
    canvas.dataset.mode = mode;
    canvas.setAttribute("aria-label", `Animated ${mode === "lightning" ? "Lightning" : "Plasma"} Ball`);
    if (!active) {
      active = true;
      playing = true;
    }
    positionCanvas();
    canvas.hidden = false;
    updatePlayPauseToggle();
    if (playing && !animationFrame) {
      animationFrame = window.requestAnimationFrame(animate);
    }
    return true;
  }

  function stop() {
    active = false;
    playing = true;
    window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    if (!context) {
      canvas.hidden = true;
      if (playPauseToggle) playPauseToggle.hidden = true;
      return;
    }
    context.clearRect(0, 0, canvas.width, canvas.height);
    canvas.hidden = true;
    if (playPauseToggle) playPauseToggle.hidden = true;
  }

  function togglePlayback() {
    if (!active) return;
    playing = !playing;
    updatePlayPauseToggle();
    if (playing) {
      animationFrame = window.requestAnimationFrame(animate);
    } else {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }
  }

  if (window.ResizeObserver) {
    const resizeObserver = new ResizeObserver(positionCanvas);
    resizeObserver.observe(stage);
    resizeObserver.observe(referenceCanvas);
  }
  window.addEventListener("resize", positionCanvas);
  window.addEventListener("fullscreenchange", positionCanvas);
  window.addEventListener("pointermove", updatePointer);
  window.addEventListener("pointerdown", updatePointer);
  window.addEventListener("pointerup", releasePointer);
  window.addEventListener("pointercancel", () => {
    targetPointerStrength = 0;
  });
  window.addEventListener("pointerout", event => {
    if (event.relatedTarget) return;
    targetPointerStrength = 0;
  });

  window.addEventListener("plasmafxsettingschange", event => {
    const { mode, settings } = event.detail;
    if ((mode !== "plasma" && mode !== "lightning") || !settings) return;
    Object.assign(modeSettings[mode], settings);
    if (active && !playing && canvas.dataset.mode === mode) {
      drawBall(mode, performance.now());
    }
  });

  window.addEventListener("lampsizechange", event => {
    const size = event.detail && event.detail.size;
    if (size !== "small" && size !== "medium" && size !== "large") return;
    selectedSize = size;
    if (active) positionCanvas();
  });
  window.addEventListener("plasmafxplaypause", togglePlayback);

  window.addEventListener("plasmafxchange", event => {
    if (!context) {
      if (event.detail.active) event.preventDefault();
      return;
    }
    if (event.detail.active) {
      if (!start(event.detail.mode)) event.preventDefault();
    } else {
      stop();
    }
  });
})();
