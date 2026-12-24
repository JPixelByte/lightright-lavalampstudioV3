(() => {
  ("use strict");
  const moduleUrl = document.currentScript?.src || "";

  const EFFECTS = [
    ["asteroid-belt", "Asteroid Belt"],
    ["cosmic-rays", "Cosmic Explosion"],
    ["magnetar", "Imploding Magnetar Star"],
    ["night-stars", "Nighttime Stars"],
    ["nebula", "Nebula Array"],
    ["solar-corona", "Solar Corona Mass Ejection"],
  ];
  const EARTHEFFECTS = [
    ["earthquake", "Earthquake Simulation"],
    ["fire-storm", "Fire Storm"],
    ["hurricane-storm", "Hurricane Vortex"],
    ["tornado", "Tornado Duster"],
    ["volcanic-eruption", "Volcanic Eruption"],
    ["water-wave", "Tsunami Flooding"],
  ];
  const FLUIDEFFECTS = [
    ["fluid-aquarium", "Fluid Aquarium"],
    ["fluid-dynamics", "Fluid Goo"],
    ["fluid-wave", "Fluid Splash"],
  ];

  const storageKey = "lavalamp-background-effect";

  let activeCategory = null; // "cosmic", "earth", fluiddynamics or null

  let enabled = false;
  //let selected = "night-stars";
  let selected = "cosmic-rays";

  const backgroundEffectToggleAudio = new Audio(
    new URL("../soundeffects/martian.mp3", moduleUrl).href,
  );
  const cosmicToggleAudio = new Audio(
    new URL("../soundeffects/plasma.mp3", moduleUrl).href,
  );
  const cosmicAudio = new Audio(
    new URL("../audio/cosmicsuite.mp3", moduleUrl).href,
  );

  const earthToggleAudio = new Audio(
    new URL("../soundeffects/plasma.mp3", moduleUrl).href,
  );
  const earthAudio = new Audio(
    new URL("../audio/amberdelicspace1.mp3", moduleUrl).href,
  );

  const fluidToggleAudio = new Audio(
    new URL("../soundeffects/plasma.mp3", moduleUrl).href,
  );
  const fluidAudio = new Audio(
    new URL("../audio/amberdelicspace5.mp3", moduleUrl).href,
  );

  cosmicAudio.loop = true;
  cosmicAudio.volume = 0.35;

  earthAudio.loop = true;
  earthAudio.volume = 0.35;

  fluidAudio.loop = true;
  fluidAudio.volume = 0.35;

  let cosmicSoundEnabled = false;
  let earthSoundEnabled = false;
  let fluidSoundEnabled = false;

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (
      saved &&
      EFFECTS &&
      EARTHEFFECTS &&
      FLUIDEFFECTS.some(([id]) => id === saved.selected)
    )
      selected = saved.selected;
  } catch (_) {}

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ enabled, selected }));
    } catch (_) {}
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function seededRandom(seed) {
    const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
    return value - Math.floor(value);
  }

  function normalizedBounds(ctx, bounds) {
    ctx.save();
    ctx.beginPath();
  }

  function drawNightStars(ctx, bounds, time) {
    const { left, right, bodyTop, bodyBottom } = bounds;
    const width = right - left;
    const height = bodyBottom - bodyTop;
    ctx.fillStyle = "#030713";
    ctx.fillRect(left, bodyTop, width, height);

    for (let i = 0; i < 70; i += 1) {
      const x = left + seededRandom(i + 2) * width;
      const y = bodyTop + seededRandom(i + 101) * height;
      const pulse =
        0.45 + 0.55 * Math.sin(time * (0.7 + seededRandom(i) * 1.2) + i);
      ctx.fillStyle = `rgba(210,232,255,${0.25 + pulse * 0.55})`;
      ctx.beginPath();
      ctx.arc(x, y, 0.35 + seededRandom(i + 8) * 1.15, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < 7; i += 1) {
      const speed = 0.16 + seededRandom(i + 90) * 0.38;
      const progress = (time * speed + i * 0.19 + seededRandom(i + 80)) % 1;
      if (progress > 0.78) continue;
      const direction = i % 3 === 0 ? -1 : 1;
      const sx =
        direction > 0
          ? left + width * (0.03 + progress * 1.05)
          : left + width * (0.97 - progress * 1.05);
      const sy =
        bodyTop +
        (0.1 + seededRandom(i + 110) * 0.72) * height +
        progress * height * (direction > 0 ? 0.1 : -0.1);
      const tail =
        width *
        (0.025 + seededRandom(i + 120) * 0.1) *
        (progress < 0.06 ? progress / 0.06 : 1);
      const tailX = direction > 0 ? sx - tail : sx + tail;
      const tailY = sy - tail * 0.45;
      const gradient = ctx.createLinearGradient(tailX, tailY, sx, sy);
      gradient.addColorStop(0, "rgba(255,255,255,0)");
      gradient.addColorStop(1, "rgba(225,241,255,.9)");
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 0.7 + seededRandom(i + 130);
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(sx, sy);
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.9)";
      ctx.beginPath();
      ctx.arc(sx, sy, 0.8 + seededRandom(i + 140), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawNebula(ctx, bounds, time) {
    const { left, right, bodyTop, bodyBottom } = bounds;
    const width = right - left;
    const height = bodyBottom - bodyTop;
    ctx.fillStyle = "#09051d";
    ctx.fillRect(left, bodyTop, width, height);

    for (let i = 0; i < 7; i += 1) {
      const x = left + width * (0.15 + seededRandom(i + 40) * 0.7);
      const y = bodyTop + height * (0.12 + seededRandom(i + 55) * 0.76);
      const radius = width * (0.12 + seededRandom(i + 70) * 0.16);
      const drift = Math.sin(time * (0.035 + i * 0.004) + i) * width * 0.018;
      const fade =
        0.62 +
        0.38 * (0.5 + 0.5 * Math.sin(time * (0.18 + i * 0.012) + i * 1.7));
      const hue = i % 2 ? "145,82,255" : "45,190,255";
      const gradient = ctx.createRadialGradient(
        x + drift,
        y,
        0,
        x + drift,
        y,
        radius,
      );
      gradient.addColorStop(
        0,
        `rgba(${hue},${(0.18 + (i % 3) * 0.04) * fade})`,
      );
      gradient.addColorStop(0.55, `rgba(${hue},${0.1 * fade})`);
      gradient.addColorStop(1, `rgba(${hue},0)`);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x + drift, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 0.35;
    for (let i = 0; i < 100; i += 1) {
      const x = left + seededRandom(i + 300) * width;
      const y = bodyTop + seededRandom(i + 400) * height;
      ctx.fillStyle = i % 4 ? "#dbe8ff" : "#ffcbef";
      ctx.fillRect(
        x,
        y,
        0.5 + seededRandom(i + 500) * 0.7,
        0.5 + seededRandom(i + 500) * 0.7,
      );
    }
    ctx.globalAlpha = 1;
  }

  function drawCosmicRays(ctx, bounds, time) {
    const { cx, left, right, bodyTop, bodyBottom } = bounds;
    const width = right - left;
    const height = bodyBottom - bodyTop;
    ctx.fillStyle = "#02040c";
    ctx.fillRect(left, bodyTop, width, height);
    ctx.globalCompositeOperation = "lighter";
    const originY = bodyTop + height * 0.5;
    for (let i = 0; i < 34; i += 1) {
      const cycle =
        (time * (0.42 + seededRandom(i + 8) * 0.28) + seededRandom(i + 20)) % 1;
      const burst = cycle < 0.18 ? cycle / 0.18 : 1 - (cycle - 0.18) / 0.82;
      const angle = (i / 34) * Math.PI * 2 + seededRandom(i + 90) * 0.22;
      const reach =
        width * (0.08 + cycle * 0.62) * (0.75 + seededRandom(i + 40) * 0.5);
      const endX = cx + Math.cos(angle) * reach;
      const endY = originY + Math.sin(angle) * reach * 0.72;
      const haze = ctx.createLinearGradient(cx, originY, endX, endY);
      haze.addColorStop(0, `rgba(255,255,255,${0.75 * burst})`);
      haze.addColorStop(
        0.25,
        i % 3
          ? `rgba(105,205,255,${0.34 * burst})`
          : `rgba(255,155,225,${0.34 * burst})`,
      );
      haze.addColorStop(1, "rgba(255,255,255,0)");
      ctx.strokeStyle = haze;
      ctx.lineWidth = 1.5 + seededRandom(i + 50) * 8;
      ctx.beginPath();
      ctx.moveTo(cx, originY);
      ctx.quadraticCurveTo(
        cx + (endX - cx) * 0.55 + Math.sin(time * 2 + i) * width * 0.025,
        originY + (endY - originY) * 0.55,
        endX,
        endY,
      );
      ctx.stroke();
    }
    const flash = 0.35 + 0.65 * Math.max(0, 1 - ((time * 0.42) % 1) * 5);
    ctx.fillStyle = `rgba(255,250,215,${0.45 * flash})`;
    ctx.beginPath();
    ctx.arc(cx, originY, width * 0.025 * flash, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  }

  function drawAsteroidBelt(ctx, bounds, time) {
    const { cx, left, right, bodyTop, bodyBottom } = bounds;
    const width = right - left;
    const height = bodyBottom - bodyTop;
    ctx.fillStyle = "#09090d";
    ctx.fillRect(left, bodyTop, width, height);
    ctx.save();
    ctx.translate(cx, bodyTop + height * 0.53);
    for (let i = 0; i < 58; i += 1) {
      const speed = 0.045 + seededRandom(i + 50) * 0.16;
      const direction = seededRandom(i + 15) > 0.46 ? 1 : -1;
      const rawPhase = time * speed * direction + seededRandom(i + 12);
      const xPhase = ((rawPhase % 1.5) + 1.5) % 1.5;
      const x = (xPhase - 0.75) * width;
      const yBase = (seededRandom(i + 30) - 0.5) * height * 0.82;
      const y =
        yBase +
        Math.sin(time * (0.3 + seededRandom(i + 40)) + i) * height * 0.025;
      const size = 3 + seededRandom(i + 70) * 13;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(
        seededRandom(i + 22) * Math.PI * 2 +
          time * (0.08 + seededRandom(i + 23) * 0.18) * direction,
      );
      ctx.fillStyle = i % 4 ? "#77716b" : "#b7a98d";
      ctx.strokeStyle = i % 3 === 0 ? "#c7b99f" : "#85817b";
      ctx.beginPath();
      const points = 7 + (i % 4);
      for (let p = 0; p < points; p += 1) {
        const angle = (p / points) * Math.PI * 2;
        const radius = size * (0.72 + seededRandom(i * 100 + p) * 0.48);
        const px = Math.cos(angle) * radius;
        const py =
          Math.sin(angle) * radius * (0.78 + seededRandom(i * 200 + p) * 0.32);
        if (p === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      if (i % 2 === 0) {
        ctx.fill();
      } else {
        ctx.lineWidth = 1 + (i % 3) * 0.45;
        ctx.stroke();
        ctx.fillStyle =
          i % 4 === 1 ? "rgba(183,169,141,.16)" : "rgba(119,113,107,.14)";
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function drawMagnetar(ctx, bounds, time) {
    const { cx, left, right, bodyTop, bodyBottom } = bounds;
    const width = right - left;
    const height = bodyBottom - bodyTop;
    ctx.fillStyle = "#050411";
    ctx.fillRect(left, bodyTop, width, height);
    const cy = bodyTop + height * 0.52;
    const cycle = (time % 5.2) / 5.2;
    const collapse = 1 - cycle;
    const pulse = 1 + 0.12 * Math.sin(time * 11);
    const radius = width * (0.035 + collapse * collapse * 0.27) * pulse;
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 3);
    glow.addColorStop(0, "rgba(255,245,210,.95)");
    glow.addColorStop(0.16, "rgba(255,120,60,.85)");
    glow.addColorStop(0.45, "rgba(255,55,90,.22)");
    glow.addColorStop(1, "rgba(255,55,90,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(255,225,185,.82)";
    ctx.lineWidth = 1.2;
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 18; i += 1) {
      const flash = seededRandom(Math.floor(time * 8) + i * 31);
      if (flash < 0.18) continue;
      ctx.beginPath();
      const angle = (i / 18) * Math.PI * 2 + time * (i % 2 ? 0.13 : -0.1);
      const reach = radius * (2.1 + seededRandom(i + 70) * 2.4);
      ctx.moveTo(
        cx + Math.cos(angle) * radius * 0.45,
        cy + Math.sin(angle) * radius * 0.45,
      );
      for (let step = 1; step <= 8; step += 1) {
        const spread = step / 8;
        const jitter =
          Math.sin(step * 5.3 + i * 2.1 + time * 9) * radius * 0.16;
        ctx.lineTo(
          cx +
            (Math.cos(angle) * reach + Math.cos(angle + Math.PI / 2) * jitter) *
              spread,
          cy +
            (Math.sin(angle) * reach + Math.sin(angle + Math.PI / 2) * jitter) *
              spread *
              0.7,
        );
      }
      ctx.stroke();
    }
    ctx.fillStyle = `rgba(255,255,235,${0.72 + 0.28 * Math.sin(time * 13)})`;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.62, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  }

  function drawSolarCorona(ctx, bounds, time) {
    const { cx, left, right, bodyTop, bodyBottom } = bounds;
    const width = right - left;
    const height = bodyBottom - bodyTop;
    ctx.fillStyle = "#09030a";
    ctx.fillRect(left, bodyTop, width, height);
    const cy = bodyTop + height * 0.5;
    const radius = width * (0.105 + 0.012 * Math.sin(time * 2.1));
    ctx.globalCompositeOperation = "lighter";

    for (let i = 0; i < 24; i += 1) {
      const angle = (i / 24) * Math.PI * 2;
      const launch =
        (time * (0.11 + seededRandom(i + 8) * 0.07) + seededRandom(i + 30)) % 1;
      const reach = radius * (0.8 + launch * 3);
      const wobble = Math.sin(time * 2.4 + i) * radius * 0.18;
      ctx.strokeStyle = i % 3 ? "rgba(255,95,20,.38)" : "rgba(255,210,70,.48)";
      ctx.lineWidth = 2 + seededRandom(i + 60) * 3;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
      ctx.quadraticCurveTo(
        cx + Math.cos(angle) * reach + wobble,
        cy + Math.sin(angle) * reach + Math.sin(time + i) * radius * 0.12,
        cx + Math.cos(angle) * reach * (0.75 + seededRandom(i + 90) * 0.3),
        cy + Math.sin(angle) * reach * (0.75 + seededRandom(i + 91) * 0.3),
      );
      ctx.stroke();
    }

    for (let i = 0; i < 14; i += 1) {
      const eject =
        (time * (0.1 + seededRandom(i + 12) * 0.055) + seededRandom(i + 20)) %
        1;
      const angle = (i / 14) * Math.PI * 2 + seededRandom(i + 32) * 0.25;
      const reach = radius * (0.7 + eject * 3);
      const x = cx + Math.cos(angle) * reach;
      const y = cy + Math.sin(angle) * reach;
      const blob = radius * (0.07 + (1 - eject) * 0.12);
      ctx.fillStyle = `rgba(255,${90 + (i % 3) * 45},20,${0.25 + (1 - eject) * 0.55})`;
      ctx.beginPath();
      ctx.arc(x, y, blob, 0, Math.PI * 2);
      ctx.fill();
    }

    const sun = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    sun.addColorStop(0, "#fffbd5");
    sun.addColorStop(0.55, "#ffc33d");
    sun.addColorStop(1, "#ff5b19");
    ctx.fillStyle = sun;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  }

  function drawWaterWave(ctx, bounds, time) {
    const { left, right, bodyTop, bodyBottom } = bounds;
    const width = right - left;
    const height = bodyBottom - bodyTop;
    ctx.fillStyle = "#0a1e2f";
    ctx.fillRect(left, bodyTop, width, height);
    ctx.beginPath();
    const waveCount = 3;
    const waveHeight = height * 0.15;
    const waveLength = width / waveCount;
    ctx.fill();
  }

  function draw(ctx, payload) {
    if (!enabled) return;
    const { cx, left, right, bodyTop, bodyBottom, time } = payload;
    if (!right) return;
    ctx.save();
    ctx.globalAlpha = 1;
    const bounds = { cx, left, right, bodyTop, bodyBottom };
    // Cosmic Effects
    if (selected === "asteroid-belt") drawAsteroidBelt(ctx, bounds, time);
    else if (selected === "cosmic-rays") drawCosmicRays(ctx, bounds, time);
    else if (selected === "magnetar") drawMagnetar(ctx, bounds, time);
    else if (selected === "nebula") drawNebula(ctx, bounds, time);
    else if (selected === "solar-corona") drawSolarCorona(ctx, bounds, time);
    // Earth Effects
    else if (selected === "earthquake") drawEarthquake(ctx, bounds, time);
    else if (selected === "fire-storm") drawFireStorm(ctx, bounds, time);
    else if (selected === "hurricane-storm") drawHurricane(ctx, bounds, time);
    else if (selected === "tornado") drawTornado(ctx, bounds, time);
    else if (selected === "volcanic-eruption")
      drawVolcanicEruption(ctx, bounds, time);
    else if (selected === "water-wave") drawTsunamiWave(ctx, bounds, time);
    // Fluid Dynamics Effects
    else if (selected === "fluid-aquarium")
      loadAquariumSimulation(ctx, bounds, time);
    else if (selected === "fluid-dynamics") loadFluidGoo(ctx, bounds, time);
    else if (selected === "fluid-wave") loadFluidWave(ctx, bounds, time);
    else drawNightStars(ctx, bounds, time);
    ctx.restore();
  }

  //Start of: Earthquake Simulation Function

  function drawEarthquake(ctx, bounds, time) {
    const { left, right, bodyTop, bodyBottom } = bounds;
    const width = right - left;
    const height = bodyBottom - bodyTop;
    const groundY = bodyTop + height * 0.78;

    // 16-second cycle: calm, tremor, collapse, recovery.
    const phase = time % 16;
    const tremor = clamp((phase - 2) / 5, 0, 1);
    const collapse = clamp((phase - 7) / 2.5, 0, 1);
    const recovery = clamp((phase - 10) / 4, 0, 1);
    const shakeAmount = tremor * (1 - recovery * 0.8);
    const shakeX = Math.sin(time * 38) * width * 0.012 * shakeAmount;
    const shakeY = Math.cos(time * 31) * height * 0.009 * shakeAmount;

    ctx.save();
    ctx.beginPath();
    ctx.rect(left, bodyTop, width, height);
    ctx.clip();
    ctx.translate(shakeX, shakeY);

    // Night-sky backdrop and distant skyline.
    const sky = ctx.createLinearGradient(0, bodyTop, 0, groundY);
    sky.addColorStop(0, "#101725");
    sky.addColorStop(1, "#473429");
    ctx.fillStyle = sky;
    ctx.fillRect(left - 5, bodyTop, width + 10, height);

    ctx.strokeStyle = "rgba(205, 190, 165, 0.38)";
    ctx.lineWidth = Math.max(0.7, width * 0.006);
    for (let i = 0; i < 5; i += 1) {
      const x = left + width * (0.08 + i * 0.19);
      const h = height * (0.15 + seededRandom(i + 700) * 0.16);
      ctx.strokeRect(x, groundY - h, width * 0.12, h);
    }

    // Street and sidewalks.
    ctx.fillStyle = "#202125";
    ctx.fillRect(left - 5, groundY, width + 10, bodyBottom - groundY + 5);
    ctx.strokeStyle = "rgba(245, 219, 150, 0.8)";
    ctx.setLineDash([width * 0.045, width * 0.035]);
    ctx.beginPath();
    ctx.moveTo(left, groundY + height * 0.12);
    ctx.lineTo(right, groundY + height * 0.12);
    ctx.stroke();
    ctx.setLineDash([]);

    // Buildings lean and sink as the collapse progresses.
    const buildings = [
      { x: 0.08, w: 0.23, h: 0.43, lean: -1 },
      { x: 0.37, w: 0.25, h: 0.58, lean: 1 },
      { x: 0.69, w: 0.23, h: 0.38, lean: -1 },
    ];

    buildings.forEach((building, index) => {
      const bx = left + width * building.x;
      const bw = width * building.w;
      const bh = height * building.h;
      const fall = collapse * (0.08 + index * 0.025);
      const angle = building.lean * fall;
      const sink = collapse * height * (0.025 + index * 0.012);

      ctx.save();
      ctx.translate(bx + bw / 2, groundY - sink);
      ctx.rotate(angle);

      ctx.fillStyle = index === 1 ? "#b77c54" : "#85786c";
      ctx.strokeStyle = "#e1c6a2";
      ctx.lineWidth = Math.max(0.8, width * 0.008);
      ctx.fillRect(-bw / 2, -bh, bw, bh);
      ctx.strokeRect(-bw / 2, -bh, bw, bh);

      // Windows.
      const rows = 4;
      const cols = 3;
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const wx = -bw * 0.34 + col * bw * 0.3;
          const wy = -bh + height * 0.045 + row * height * 0.075;
          ctx.fillStyle =
            seededRandom(index * 40 + row * 5 + col) > 0.35
              ? "#f3d78e"
              : "#282b32";
          ctx.fillRect(wx, wy, bw * 0.13, height * 0.035);
        }
      }

      // Roof details.
      ctx.beginPath();
      ctx.moveTo(-bw * 0.36, -bh);
      ctx.lineTo(-bw * 0.2, -bh - height * 0.045);
      ctx.lineTo(-bw * 0.04, -bh);
      ctx.stroke();

      // Cracks appear as the quake intensifies.
      if (tremor > 0.35) {
        ctx.strokeStyle = "#34231f";
        ctx.lineWidth = Math.max(0.8, width * 0.007);
        ctx.beginPath();
        ctx.moveTo(0, -bh * 0.72);
        ctx.lineTo(-bw * 0.12, -bh * 0.55);
        ctx.lineTo(bw * 0.04, -bh * 0.38);
        ctx.lineTo(-bw * 0.09, -bh * 0.2);
        ctx.stroke();
      }

      ctx.restore();
    });

    // Traffic light.
    const lightX = left + width * 0.91;
    ctx.strokeStyle = "#d5d0c5";
    ctx.lineWidth = Math.max(1, width * 0.012);
    ctx.beginPath();
    ctx.moveTo(lightX, groundY);
    ctx.lineTo(lightX, groundY - height * 0.22);
    ctx.stroke();
    ctx.fillStyle = "#191a1e";
    ctx.fillRect(
      lightX - width * 0.025,
      groundY - height * 0.25,
      width * 0.05,
      height * 0.12,
    );
    ["#f04b42", "#e5ba4c", "#65b875"].forEach((color, i) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(
        lightX,
        groundY - height * (0.225 - i * 0.035),
        width * 0.009,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    });

    // Small car on the street.
    const carX = left + width * (0.42 + Math.sin(time * 0.7) * 0.025);
    const carY = groundY + height * 0.14;
    ctx.fillStyle = "#4ba5b0";
    ctx.strokeStyle = "#d6e4dd";
    ctx.lineWidth = Math.max(0.8, width * 0.006);
    ctx.beginPath();
    ctx.roundRect(carX, carY, width * 0.19, height * 0.075, width * 0.018);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#151719";
    [0.04, 0.15].forEach((offset) => {
      ctx.beginPath();
      ctx.arc(
        carX + width * offset,
        carY + height * 0.075,
        width * 0.016,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    });

    // Fault cracks spread across the street.
    if (tremor > 0.2) {
      ctx.strokeStyle = "rgba(255, 188, 112, 0.9)";
      ctx.lineWidth = Math.max(1, width * 0.01);
      ctx.shadowColor = "rgba(255, 115, 55, 0.7)";
      ctx.shadowBlur = width * 0.025;
      ctx.beginPath();
      ctx.moveTo(left + width * 0.52, groundY);
      ctx.lineTo(left + width * 0.47, groundY + height * 0.07);
      ctx.lineTo(left + width * 0.55, groundY + height * 0.13);
      ctx.lineTo(left + width * 0.49, bodyBottom);
      ctx.stroke();
    }

    ctx.restore();
  }

  // End of: Earthquake Simulation Function

  // Start of: Firestorm Simulation Function
  function drawFireStorm(ctx, bounds, time) {
    const { cx, left, right, bodyTop, bodyBottom } = bounds;
    const width = right - left;
    const height = bodyBottom - bodyTop;
    const centerX = cx + Math.sin(time * 0.35) * width * 0.07;

    ctx.save();
    ctx.beginPath();
    ctx.rect(left, bodyTop, width, height);
    ctx.clip();

    // Smoky background.
    ctx.fillStyle = "#160b0a";
    ctx.fillRect(left, bodyTop, width, height);

    // Rotating smoky bands.
    for (let i = 0; i < 7; i += 1) {
      const y = bodyTop + height * (0.18 + i * 0.105);
      //For faster rotation of the smoke bands
      // const phase = time * 1.25 + i * 0.9;

      const phase = time * (1.45 + seededRandom(i + 20) * 0.65) + i * 0.72;

      const drift = Math.sin(phase) * width * 0.18;
      const bandWidth = width * (0.22 + 0.08 * Math.sin(phase * 0.7));

      ctx.beginPath();
      ctx.ellipse(
        centerX + drift,
        y,
        bandWidth,
        height * 0.035,
        Math.sin(phase) * 0.22,
        0,
        Math.PI * 2,
      );
      ctx.fillStyle = `rgba(75, 42, 30, ${0.18 + (i % 3) * 0.06})`;
      ctx.fill();
    }

    // Upward-swirling flame ribbons.
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 9; i += 1) {
      const phase = time * (1.05 + seededRandom(i + 20) * 0.5) + i * 0.72;

      // For a Wider Flame Base
      // const xOffset = Math.sin(phase) * width * (0.12 + (i % 3) * 0.045);
      const xOffset = Math.sin(phase) * width * (0.17 + (i % 3) * 0.055);

      const baseY = bodyBottom - height * (0.05 + (i % 4) * 0.035);
      const tipY = bodyTop + height * (0.12 + seededRandom(i + 50) * 0.28);
      // For a Wider Flame Base
      // const ribbonWidth = width * (0.018 + seededRandom(i + 70) * 0.018);
      const ribbonWidth = width * (0.025 + seededRandom(i + 70) * 0.02);

      const gradient = ctx.createLinearGradient(0, baseY, 0, tipY);
      gradient.addColorStop(0, "rgba(255, 55, 8, 0)");
      gradient.addColorStop(0.35, "rgba(255, 85, 12, 0.72)");
      gradient.addColorStop(0.72, "rgba(255, 190, 45, 0.82)");
      gradient.addColorStop(1, "rgba(255, 225, 120, 0)");

      ctx.beginPath();
      ctx.moveTo(centerX + xOffset, baseY);
      ctx.bezierCurveTo(
        centerX - xOffset - ribbonWidth * 2,
        baseY - height * 0.22,
        centerX + xOffset + ribbonWidth * 2,
        tipY + height * 0.18,
        centerX + xOffset * 0.35,
        tipY,
      );
      ctx.strokeStyle = gradient;
      ctx.lineWidth = ribbonWidth;
      ctx.lineCap = "round";
      ctx.shadowColor = "#ff5a12";
      ctx.shadowBlur = width * 0.035;
      ctx.stroke();
    }
    ctx.shadowBlur = 0;

    // Orbiting debris. Each object's starting position is seeded,
    // so it moves smoothly instead of flickering randomly.
    for (let i = 0; i < 12; i += 1) {
      //The debris has its own orbit speed
      //const speed = 0.55 + seededRandom(i + 110) * 0.8;
      const speed = 0.8 + seededRandom(i + 110) * 1.0;

      const angle = time * speed + seededRandom(i + 130) * Math.PI * 2;
      const orbit = width * (0.12 + seededRandom(i + 150) * 0.28);
      const verticalPhase =
        (time * (0.12 + seededRandom(i + 170) * 0.12) + seededRandom(i + 190)) %
        1;
      const x = centerX + Math.cos(angle) * orbit;
      const y = bodyBottom - verticalPhase * height * 0.82;
      const size = width * (0.012 + seededRandom(i + 210) * 0.025);
      const rotation = angle + Math.PI / 2;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);

      if (i % 4 === 0) {
        // Tumbling tree trunk with a couple of branches.
        ctx.strokeStyle = "#70442b";
        ctx.lineWidth = size * 1.3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-size * 2.3, 0);
        ctx.lineTo(size * 2.3, 0);
        ctx.moveTo(size * 0.3, 0);
        ctx.lineTo(size * 1.2, -size * 1.1);
        ctx.moveTo(-size * 0.7, 0);
        ctx.lineTo(-size * 1.5, size * 0.8);
        ctx.stroke();
      } else if (i % 4 === 1) {
        // Leaf.
        ctx.fillStyle = i % 2 ? "#b7a33b" : "#639044";
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 1.8, size * 0.7, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Boulders and broken chunks.
        ctx.fillStyle = i % 2 ? "#766253" : "#a57951";
        ctx.strokeStyle = "rgba(255, 204, 135, 0.55)";
        ctx.lineWidth = Math.max(0.7, size * 0.12);
        ctx.beginPath();
        ctx.moveTo(-size, -size * 0.35);
        ctx.lineTo(-size * 0.35, -size);
        ctx.lineTo(size * 0.65, -size * 0.75);
        ctx.lineTo(size, size * 0.15);
        ctx.lineTo(size * 0.25, size * 0.85);
        ctx.lineTo(-size * 0.8, size * 0.55);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      ctx.restore();
    }

    // Rising embers.
    for (let i = 0; i < 30; i += 1) {
      const progress =
        (time * (0.12 + seededRandom(i + 250) * 0.2) + seededRandom(i + 270)) %
        1;
      const x = left + seededRandom(i + 290) * width;
      const y = bodyBottom - progress * height;
      const radius = width * (0.002 + seededRandom(i + 310) * 0.003);

      ctx.fillStyle = i % 3 === 0 ? "#ffe08a" : "#ff7628";
      ctx.globalAlpha = 0.35 + (1 - progress) * 0.65;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    ctx.restore();
  }
  //End of: Firestorm Simulation Function

  //Start of: Hurricane Simulation Function

  function drawHurricane(ctx, bounds, time) {
    const { left, right, bodyTop, bodyBottom } = bounds;
    const width = right - left;
    const height = bodyBottom - bodyTop;

    ctx.save();
    ctx.beginPath();
    ctx.rect(left, bodyTop, width, height);
    ctx.clip();

    const groundY = bodyTop + height * 0.68;
    const cx = left + width * 0.54;
    const cy = bodyTop + height * 0.27;
    const wind = time * 1.8;

    // Storm sky.
    const sky = ctx.createLinearGradient(0, bodyTop, 0, groundY);
    sky.addColorStop(0, "#101a2d");
    sky.addColorStop(0.55, "#34475a");
    sky.addColorStop(1, "#7a7969");
    ctx.fillStyle = sky;
    ctx.fillRect(left, bodyTop, width, height);

    // Sea.
    const sea = ctx.createLinearGradient(0, groundY, 0, bodyBottom);
    sea.addColorStop(0, "#22576a");
    sea.addColorStop(1, "#071c2c");
    ctx.fillStyle = sea;
    ctx.fillRect(left, groundY, width, bodyBottom - groundY);

    // Wind-swept clouds.
    for (let i = 0; i < 5; i += 1) {
      const y = bodyTop + height * (0.12 + i * 0.095);
      const drift =
        ((wind * 14 + i * width * 0.43) % (width * 1.5)) - width * 0.25;

      ctx.beginPath();
      ctx.ellipse(
        left + drift,
        y,
        width * 0.27,
        height * 0.045,
        -0.08,
        0,
        Math.PI * 2,
      );
      ctx.fillStyle =
        i % 2 ? "rgba(17, 27, 42, 0.30)" : "rgba(205, 214, 215, 0.14)";
      ctx.fill();
    }

    // Coastline and land.
    ctx.beginPath();
    ctx.moveTo(left, groundY - height * 0.025);
    ctx.lineTo(left + width * 0.25, groundY - height * 0.045);
    ctx.lineTo(left + width * 0.43, groundY - height * 0.01);
    ctx.lineTo(right, groundY - height * 0.035);
    ctx.lineTo(right, groundY + height * 0.08);
    ctx.lineTo(left, groundY + height * 0.08);
    ctx.closePath();
    ctx.fillStyle = "#4b4936";
    ctx.fill();

    // Choppy waves extend beyond the effect bounds; the canvas clip trims them.
    ctx.lineWidth = Math.max(1, width * 0.008);

    for (let i = 0; i < 5; i += 1) {
      const y = groundY + height * (0.08 + i * 0.052);
      const shift = Math.sin(time * 3 + i) * width * 0.025;
      const startX = left - width * 0.12 + shift;
      const endX = right + width * 0.12 + shift;

      ctx.beginPath();
      ctx.moveTo(startX, y);
      ctx.quadraticCurveTo(
        left + width * 0.18 + shift,
        y - height * 0.025,
        left + width * 0.36 + shift,
        y,
      );
      ctx.quadraticCurveTo(
        left + width * 0.55 + shift,
        y + height * 0.025,
        left + width * 0.76 + shift,
        y,
      );
      ctx.quadraticCurveTo(
        left + width * 0.9 + shift,
        y - height * 0.018,
        endX,
        y,
      );
      ctx.strokeStyle = "rgba(165, 225, 229, 0.45)";
      ctx.stroke();
    }

    // Coastal buildings sway slightly in the gusts.
    const buildings = [
      { x: 0.08, w: 0.12, h: 0.18 },
      { x: 0.23, w: 0.1, h: 0.13 },
      { x: 0.72, w: 0.13, h: 0.19 },
      { x: 0.87, w: 0.09, h: 0.14 },
    ];

    for (const building of buildings) {
      const x = left + width * building.x;
      const bw = width * building.w;
      const bh = height * building.h;
      const y = groundY - bh;
      const sway = Math.sin(time * 4 + building.x * 12) * 0.035;

      ctx.save();
      ctx.translate(x + bw / 2, groundY);
      ctx.rotate(sway);
      ctx.translate(-(x + bw / 2), -groundY);

      ctx.fillStyle = "#51483e";
      ctx.fillRect(x, y, bw, bh);

      ctx.fillStyle = "rgba(235, 197, 118, 0.55)";
      for (let row = 0; row < 3; row += 1) {
        for (let col = 0; col < 2; col += 1) {
          ctx.fillRect(
            x + bw * (0.2 + col * 0.42),
            y + bh * (0.18 + row * 0.23),
            bw * 0.12,
            bh * 0.09,
          );
        }
      }

      ctx.restore();
    }

    // Swaying palms, including one smaller tree.
    const trees = [
      { x: 0.37, lean: -1, size: 1 },
      { x: 0.64, lean: 1, size: 1 },
      { x: 0.51, lean: -1, size: 0.62 },
    ];

    for (const tree of trees) {
      const x = left + width * tree.x;
      const sway = Math.sin(time * 5 + tree.x * 10) * width * 0.05 * tree.size;
      const trunkHeight = height * 0.27 * tree.size;
      const trunkTopX = x + sway;
      const trunkTopY = groundY - trunkHeight;

      ctx.beginPath();
      ctx.moveTo(x, groundY);
      ctx.quadraticCurveTo(
        x + sway * 0.35,
        groundY - trunkHeight * 0.48,
        trunkTopX,
        trunkTopY,
      );
      ctx.strokeStyle = "#493626";
      ctx.lineWidth = Math.max(1.5, width * 0.018 * tree.size);
      ctx.stroke();

      for (let frond = 0; frond < 5; frond += 1) {
        const angle =
          -Math.PI * 0.85 + frond * Math.PI * 0.24 + tree.lean * 0.25;
        const length = width * 0.1 * tree.size;

        ctx.beginPath();
        ctx.moveTo(trunkTopX, trunkTopY);
        ctx.quadraticCurveTo(
          trunkTopX + Math.cos(angle) * length * 0.55,
          trunkTopY + Math.sin(angle) * height * 0.07 * tree.size,
          trunkTopX + Math.cos(angle) * length,
          trunkTopY + Math.sin(angle) * height * 0.12 * tree.size,
        );
        ctx.strokeStyle = "#31583d";
        ctx.lineWidth = Math.max(1, width * 0.009 * tree.size);
        // ctx.filter = "blur(1px)";
        ctx.stroke();
      }
    }

    // Shallow, offset wind arcs above the eye—not a full ring.
    //REPLACE THIS BACK IF THE NEW FOOR LOOP IS BAD.
    for (let band = 0; band < 4; band += 1) {
      const radiusX = width * (0.17 + band * 0.065);
      const radiusY = height * (0.035 + band * 0.018);
      const offsetY = height * (0.035 + band * 0.028);
      const drift = Math.sin(wind * 0.45 + band) * width * 0.018;
      const rotation = -0.08 + Math.sin(wind * 0.3 + band) * 0.035;

      ctx.beginPath();
      ctx.ellipse(
        cx + drift,
        cy + offsetY,
        radiusX,
        radiusY,
        rotation,
        Math.PI * 1.08 + wind * 0.7,
        Math.PI * 1.92 + wind * 0.7,
      );
      ctx.strokeStyle = `rgba(220, 233, 232, ${0.25 - band * 0.035})`;
      ctx.lineWidth = Math.max(1, width * 0.012);
      ctx.stroke();
    }
    // Short curved gust strokes, swept around the raised eye.
    // for (let i = 0; i < 8; i += 1) {
    //   const angle = wind * 0.45 + i * ((Math.PI * 2) / 8);
    //   const rx = width * (0.11 + (i % 3) * 0.045);
    //   const ry = height * (0.055 + (i % 2) * 0.025);

    //   const x1 = cx + Math.cos(angle) * rx;
    //   const y1 = cy + Math.sin(angle) * ry;
    //   const x2 = cx + Math.cos(angle + 0.55) * (rx + width * 0.055);
    //   const y2 = cy + Math.sin(angle + 0.55) * (ry + height * 0.018);

    //   ctx.beginPath();
    //   ctx.moveTo(x1, y1);
    //   ctx.quadraticCurveTo(
    //     cx + Math.cos(angle + 0.28) * (rx + width * 0.06),
    //     cy + Math.sin(angle + 0.28) * (ry + height * 0.045),
    //     x2,
    //     y2,
    //   );
    //   ctx.strokeStyle = "rgba(220, 233, 232, 0.28)";
    //   ctx.lineWidth = Math.max(1, width * (0.008 + (i % 3) * 0.003));
    //   ctx.lineCap = "round";
    //   ctx.stroke();
    // }

    // Short curved gust strokes, swept around the raised eye.

    // Debris spiraling through the storm.
    const debris = [
      { r: 0.12, size: 0.018, color: "#a99068", speed: 1.0 },
      { r: 0.18, size: 0.013, color: "#d6d2c2", speed: -0.8 },
      { r: 0.24, size: 0.016, color: "#52634b", speed: 0.65 },
      { r: 0.95, size: 0.066, color: "#876b4e", speed: -1.2 },
      { r: 0.29, size: 0.012, color: "#bbc5c5", speed: 0.55 },
      { r: 0.99, size: 0.024, color: "#75634c", speed: -0.9 },
      { r: 0.21, size: 0.008, color: "#d6d2c2", speed: 1.3 },
      { r: 0.32, size: 0.02, color: "#687a61", speed: -0.6 },
      { r: 0.27, size: 0.006, color: "#c3b9a7", speed: 1.1 },
    ];

    for (let i = 0; i < debris.length; i += 1) {
      const item = debris[i];
      const angle = wind * item.speed + i * 2.4;
      const x = cx + Math.cos(angle) * width * item.r;
      const y = cy + Math.sin(angle) * height * item.r * 0.42;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle + time * 2);
      ctx.fillStyle = item.color;
      ctx.fillRect(
        -width * item.size * 0.6,
        -width * item.size * 0.25,
        width * item.size * 1.2,
        width * item.size * 0.5,
      );
      ctx.restore();
    }

    // Subdued, horizontally compressed eye.
    ctx.beginPath();
    ctx.ellipse(cx, cy, width * 0.045, height * 0.025, -0.08, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(8, 15, 25, 0.58)";
    ctx.fill();

    ctx.restore();
  }

  // End of: Hurricane Simulation Function

  // Start of: Tornado Dust Simulation Function
  function drawTornado(ctx, bounds, time) {
    const { left, right, bodyTop, bodyBottom } = bounds;
    const width = right - left;
    const height = bodyBottom - bodyTop;
    const groundY = bodyTop + height * 0.68;

    ctx.save();
    ctx.beginPath();
    ctx.rect(left, bodyTop, width, height);
    ctx.clip();

    // Storm sky.
    const sky = ctx.createLinearGradient(0, bodyTop, 0, groundY);
    sky.addColorStop(0, "#59677a");
    sky.addColorStop(0.62, "#89969a");
    sky.addColorStop(1, "#bdac83");
    ctx.fillStyle = sky;
    ctx.fillRect(left, bodyTop, width, height);

    // Distant storm clouds.
    for (let i = 0; i < 4; i += 1) {
      const cloudX = left + width * (0.12 + i * 0.25);
      const cloudY = bodyTop + height * (0.12 + (i % 2) * 0.08);
      const drift = Math.sin(time * 0.35 + i) * width * 0.025;

      ctx.beginPath();
      ctx.ellipse(
        cloudX + drift,
        cloudY,
        width * 0.19,
        height * 0.055,
        0,
        0,
        Math.PI * 2,
      );
      ctx.fillStyle = "rgba(35, 47, 60, 0.36)";
      ctx.fill();
    }

    // Rolling farmland.
    ctx.fillStyle = "#687044";
    ctx.fillRect(left, groundY, width, bodyBottom - groundY);

    ctx.beginPath();
    ctx.moveTo(left, groundY);
    ctx.quadraticCurveTo(
      left + width * 0.48,
      groundY - height * 0.045,
      right,
      groundY + height * 0.015,
    );
    ctx.lineTo(right, bodyBottom);
    ctx.lineTo(left, bodyBottom);
    ctx.closePath();
    ctx.fillStyle = "#8c7b45";
    ctx.fill();

    // Wheat field rows.
    ctx.strokeStyle = "rgba(218, 185, 91, 0.65)";
    ctx.lineWidth = Math.max(1, width * 0.006);

    for (let row = 0; row < 7; row += 1) {
      const y = groundY + height * (0.035 + row * 0.042);
      ctx.beginPath();
      ctx.moveTo(left + width * 0.02, y);
      ctx.quadraticCurveTo(
        left + width * 0.48,
        y - height * 0.018,
        right - width * 0.02,
        y + height * 0.006,
      );
      ctx.stroke();
    }

    // Barn.
    const barnX = left + width * 0.08;
    const barnY = groundY - height * 0.19;
    const barnW = width * 0.22;
    const barnH = height * 0.19;

    ctx.fillStyle = "#713c32";
    ctx.fillRect(barnX, barnY, barnW, barnH);

    ctx.beginPath();
    ctx.moveTo(barnX - width * 0.015, barnY);
    ctx.lineTo(barnX + barnW * 0.5, barnY - height * 0.1);
    ctx.lineTo(barnX + barnW + width * 0.015, barnY);
    ctx.closePath();
    ctx.fillStyle = "#49312f";
    ctx.fill();

    ctx.fillStyle = "#322b27";
    ctx.fillRect(
      barnX + barnW * 0.35,
      barnY + barnH * 0.42,
      barnW * 0.3,
      barnH * 0.58,
    );
    ctx.strokeStyle = "#c6a27b";
    ctx.lineWidth = Math.max(1, width * 0.006);
    ctx.beginPath();
    ctx.moveTo(barnX + barnW * 0.5, barnY + barnH * 0.42);
    ctx.lineTo(barnX + barnW * 0.5, groundY);
    ctx.stroke();

    // Swaying apple tree.
    const treeX = left + width * 0.39;
    const treeBaseY = groundY;
    const treeTopY = groundY - height * 0.22;
    const treeSway = Math.sin(time * 4) * width * 0.018;

    ctx.beginPath();
    ctx.moveTo(treeX, treeBaseY);
    ctx.quadraticCurveTo(
      treeX + treeSway * 0.35,
      treeBaseY - height * 0.12,
      treeX + treeSway,
      treeTopY,
    );
    ctx.strokeStyle = "#493b2b";
    ctx.lineWidth = Math.max(2, width * 0.018);
    ctx.stroke();

    ctx.fillStyle = "#405b35";
    ctx.beginPath();
    ctx.ellipse(
      treeX + treeSway,
      treeTopY,
      width * 0.085,
      height * 0.09,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();

    for (let i = 0; i < 5; i += 1) {
      const appleX = treeX + treeSway + Math.cos(i * 2.4) * width * 0.045;
      const appleY = treeTopY + Math.sin(i * 2.4) * height * 0.045;
      ctx.beginPath();
      ctx.arc(appleX, appleY, Math.max(1.5, width * 0.009), 0, Math.PI * 2);
      ctx.fillStyle = "#a83c2e";
      ctx.fill();
    }

    // Tornado position and rotation.
    // const funnelX = left + width * 0.7;
    const funnelX = left + width * (0.5 + Math.sin(time * 0.35) * 0.12);
    const funnelTop = bodyTop + height * 0.12;
    const funnelBase = groundY + height * 0.02;
    const funnelHeight = funnelBase - funnelTop;
    const spin = time * 2.4;

    // Broad, tapered funnel silhouette.
    ctx.beginPath();
    ctx.moveTo(funnelX - width * 0.22, funnelTop + height * 0.015);
    ctx.bezierCurveTo(
      funnelX - width * 0.19,
      funnelTop + height * 0.2,
      funnelX - width * 0.09,
      funnelTop + height * 0.42,
      funnelX - width * 0.018,
      funnelBase,
    );
    ctx.quadraticCurveTo(
      funnelX,
      funnelBase + height * 0.045,
      funnelX + width * 0.025,
      funnelBase,
    );
    ctx.bezierCurveTo(
      funnelX + width * 0.09,
      funnelTop + height * 0.43,
      funnelX + width * 0.2,
      funnelTop + height * 0.2,
      funnelX + width * 0.22,
      funnelTop + height * 0.015,
    );
    ctx.closePath();

    const funnelGradient = ctx.createLinearGradient(
      funnelX - width * 0.22,
      0,
      funnelX + width * 0.22,
      0,
    );
    funnelGradient.addColorStop(0, "rgba(42, 52, 62, 0.62)");
    funnelGradient.addColorStop(0.38, "rgba(196, 207, 208, 0.82)");
    funnelGradient.addColorStop(0.62, "rgba(112, 127, 137, 0.82)");
    funnelGradient.addColorStop(1, "rgba(37, 47, 57, 0.65)");
    ctx.fillStyle = funnelGradient;
    ctx.fill();

    // Curved bands give the funnel a rotating, layered appearance.
    for (let band = 0; band < 9; band += 1) {
      const y = funnelTop + funnelHeight * (0.1 + band * 0.09);
      const progress = (y - funnelTop) / funnelHeight;
      const halfW = width * (0.2 * (1 - progress) + 0.012);
      const offset = Math.sin(spin + band * 0.9) * width * 0.035;
      const bandH = height * (0.018 + (1 - progress) * 0.012);

      ctx.beginPath();
      ctx.ellipse(
        funnelX + offset,
        y,
        Math.max(width * 0.018, halfW),
        bandH,
        Math.sin(spin * 0.4 + band) * 0.1,
        0.15 + spin + band * 0.55,
        2.45 + spin + band * 0.55,
      );
      ctx.strokeStyle =
        band % 2 === 0 ? "rgba(226, 234, 232, 0.66)" : "rgba(48, 59, 67, 0.46)";
      ctx.lineWidth = Math.max(2, width * (0.018 - progress * 0.008));
      ctx.lineCap = "round";
      ctx.stroke();
    }

    // Airborne harvester, circling the lower funnel.
    const harvesterAngle = time * 1.35;
    const harvesterX = funnelX + Math.cos(harvesterAngle) * width * 0.17;
    const harvesterY =
      groundY - height * 0.17 + Math.sin(harvesterAngle) * height * 0.1;
    const harvesterW = width * 0.13;
    const harvesterH = height * 0.065;

    ctx.save();
    ctx.translate(harvesterX, harvesterY);
    ctx.rotate(Math.sin(harvesterAngle) * 0.35);

    // Body.
    ctx.fillStyle = "#a64d2c";
    ctx.fillRect(
      -harvesterW * 0.48,
      -harvesterH * 0.42,
      harvesterW * 0.72,
      harvesterH * 0.38,
    );

    // Cabin.
    ctx.fillStyle = "#d1ad67";
    ctx.fillRect(
      -harvesterW * 0.12,
      -harvesterH * 0.82,
      harvesterW * 0.3,
      harvesterH * 0.4,
    );

    // Wheels.
    ctx.fillStyle = "#292a27";
    ctx.beginPath();
    ctx.arc(-harvesterW * 0.27, 0, harvesterH * 0.24, 0, Math.PI * 2);
    ctx.arc(harvesterW * 0.16, 0, harvesterH * 0.18, 0, Math.PI * 2);
    ctx.fill();

    // Harvester header.
    ctx.strokeStyle = "#d1ad67";
    ctx.lineWidth = Math.max(1, width * 0.006);
    ctx.beginPath();
    ctx.moveTo(harvesterW * 0.25, -harvesterH * 0.1);
    ctx.lineTo(harvesterW * 0.52, harvesterH * 0.02);
    ctx.lineTo(harvesterW * 0.52, harvesterH * 0.22);
    ctx.stroke();

    ctx.restore();

    // Tools and loose debris spiraling at varied heights and distances.
    // Farm debris spiraling around the moving funnel.
    const debris = [
      // Heavier pieces mostly stay in orbit.
      {
        type: "board",
        size: 0.055,
        radius: 0.2,
        height: 0.48,
        speed: 0.75,
        phase: 0.2,
        outward: 0.0,
      },
      {
        type: "hay",
        size: 0.066,
        radius: 0.25,
        height: 0.59,
        speed: -0.48,
        phase: 1.8,
        outward: 0.0,
      },

      // Lighter objects spiral outward.
      {
        type: "hat",
        size: 0.035,
        radius: 0.1,
        height: 0.34,
        speed: 1.05,
        phase: 0.9,
        outward: 0.26,
      },
      {
        type: "straw",
        size: 0.025,
        radius: 0.08,
        height: 0.24,
        speed: -1.3,
        phase: 2.7,
        outward: 0.31,
      },
      {
        type: "straw",
        size: 0.02,
        radius: 0.13,
        height: 0.43,
        speed: 1.5,
        phase: 4.0,
        outward: 0.24,
      },

      // Two pieces of fruit, on different paths.
      {
        type: "fruit",
        size: 0.025,
        radius: 0.16,
        height: 0.39,
        speed: -1.15,
        phase: 3.2,
        outward: 0.2,
        color: "#c44432",
      },
      {
        type: "fruit",
        size: 0.021,
        radius: 0.12,
        height: 0.53,
        speed: 1.3,
        phase: 5.1,
        outward: 0.23,
        color: "#dfb23e",
      },
    ];

    for (const item of debris) {
      const angle = time * item.speed + item.phase;

      // Outward drift cycles so light objects spiral away, then re-enter the flow.
      const drift = item.outward
        ? ((time * 0.16 + item.phase * 0.13) % 1) * item.outward
        : 0;

      const radius = item.radius + drift;
      const x = funnelX + Math.cos(angle) * width * radius;
      const y =
        bodyTop + height * item.height + Math.sin(angle) * height * 0.075;

      const size = width * item.size;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle * 0.8);

      if (item.type === "board") {
        // A loose fence board.
        ctx.fillStyle = "#8c6744";
        ctx.fillRect(-size * 0.9, -size * 0.18, size * 1.8, size * 0.36);
        ctx.fillStyle = "#b08a5c";
        ctx.fillRect(-size * 0.78, -size * 0.1, size * 1.3, size * 0.08);
      } else if (item.type === "hay") {
        // A small rounded hay bale.
        ctx.fillStyle = "#c2a34c";
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.72, size * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(95, 75, 35, 0.65)";
        ctx.lineWidth = Math.max(1, width * 0.004);
        ctx.beginPath();
        ctx.moveTo(-size * 0.35, -size * 0.25);
        ctx.lineTo(-size * 0.35, size * 0.25);
        ctx.moveTo(size * 0.1, -size * 0.35);
        ctx.lineTo(size * 0.1, size * 0.35);
        ctx.stroke();
      } else if (item.type === "hat") {
        // A simple farmer's hat silhouette.
        ctx.fillStyle = "#9a7046";
        ctx.beginPath();
        ctx.ellipse(0, size * 0.12, size * 0.72, size * 0.2, 0, 0, Math.PI * 2);
        ctx.ellipse(
          0,
          -size * 0.1,
          size * 0.38,
          size * 0.3,
          0,
          Math.PI,
          Math.PI * 2,
        );
        ctx.fill();
      } else if (item.type === "straw") {
        // Thin pieces of straw catch the wind.
        ctx.strokeStyle = "#e0c45f";
        ctx.lineWidth = Math.max(1, width * 0.004);
        ctx.beginPath();
        ctx.moveTo(-size, 0);
        ctx.lineTo(size, 0);
        ctx.moveTo(-size * 0.35, -size * 0.45);
        ctx.lineTo(size * 0.45, size * 0.45);
        ctx.stroke();
      } else if (item.type === "fruit") {
        // Small apple-like fruit.
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#45613a";
        ctx.fillRect(-size * 0.04, -size * 0.62, size * 0.08, size * 0.22);
      }

      ctx.restore();
    }
    ctx.restore();
  }

  // End of: Tornado Dust Simulation Function

  //Start of: Volcanic Eruption Simulation Function
  function drawVolcanicEruption(ctx, bounds, time) {
    const { left, right, bodyTop, bodyBottom } = bounds;
    const width = right - left;
    const height = bodyBottom - bodyTop;

    const islandY = bodyTop + height * 0.78;
    const peakX = left + width * 0.53;
    const peakY = bodyTop + height * 0.16;
    const craterY = bodyTop + height * 0.205;

    ctx.save();
    ctx.beginPath();
    ctx.rect(left, bodyTop, width, height);
    ctx.clip();

    // Stormy sky.
    const sky = ctx.createLinearGradient(0, bodyTop, 0, islandY);
    sky.addColorStop(0, "#171e2b");
    sky.addColorStop(0.48, "#3d4148");
    sky.addColorStop(1, "#75604b");
    ctx.fillStyle = sky;
    ctx.fillRect(left, bodyTop, width, height);

    // Moving storm clouds.
    for (let i = 0; i < 6; i += 1) {
      const cloudX = left + width * (0.06 + i * 0.18);
      const cloudY = bodyTop + height * (0.1 + (i % 2) * 0.075);
      const drift = Math.sin(time * 0.32 + i) * width * 0.018;

      ctx.beginPath();
      ctx.ellipse(
        cloudX + drift,
        cloudY,
        width * 0.18,
        height * 0.045,
        0,
        0,
        Math.PI * 2,
      );
      ctx.fillStyle = "rgba(24, 30, 40, 0.58)";
      ctx.fill();
    }

    // Water around the island.
    const water = ctx.createLinearGradient(0, islandY, 0, bodyBottom);
    water.addColorStop(0, "#273c45");
    water.addColorStop(1, "#101c29");
    ctx.fillStyle = water;
    ctx.fillRect(left, islandY, width, bodyBottom - islandY);

    // Island.
    ctx.beginPath();
    ctx.moveTo(left, islandY + height * 0.025);
    ctx.quadraticCurveTo(
      left + width * 0.2,
      islandY - height * 0.04,
      left + width * 0.37,
      islandY,
    );
    ctx.quadraticCurveTo(
      left + width * 0.58,
      islandY + height * 0.045,
      right,
      islandY - height * 0.01,
    );
    ctx.lineTo(right, bodyBottom);
    ctx.lineTo(left, bodyBottom);
    ctx.closePath();
    ctx.fillStyle = "#38372f";
    ctx.fill();

    // Large volcanic mountain.
    const baseLeft = left + width * 0.18;
    const baseRight = left + width * 0.88;
    const baseY = islandY + height * 0.015;

    ctx.beginPath();
    ctx.moveTo(baseLeft, baseY);
    ctx.lineTo(peakX - width * 0.055, peakY + height * 0.055);
    ctx.lineTo(peakX - width * 0.025, craterY);
    ctx.lineTo(peakX + width * 0.025, craterY);
    ctx.lineTo(peakX + width * 0.065, peakY + height * 0.06);
    ctx.lineTo(baseRight, baseY);
    ctx.closePath();

    const mountain = ctx.createLinearGradient(baseLeft, 0, baseRight, 0);
    mountain.addColorStop(0, "#292a29");
    mountain.addColorStop(0.48, "#59463c");
    mountain.addColorStop(1, "#302b29");
    ctx.fillStyle = mountain;
    ctx.fill();

    // Rocky ridges.
    ctx.strokeStyle = "rgba(182, 146, 111, 0.22)";
    ctx.lineWidth = Math.max(1, width * 0.008);
    ctx.beginPath();
    ctx.moveTo(peakX - width * 0.025, craterY + height * 0.05);
    ctx.lineTo(peakX - width * 0.18, islandY - height * 0.02);
    ctx.moveTo(peakX + width * 0.025, craterY + height * 0.06);
    ctx.lineTo(peakX + width * 0.21, islandY - height * 0.015);
    ctx.stroke();

    // Grassy island edges.
    ctx.fillStyle = "#46603a";
    ctx.beginPath();
    ctx.ellipse(
      left + width * 0.13,
      islandY - height * 0.005,
      width * 0.17,
      height * 0.065,
      -0.06,
      0,
      Math.PI * 2,
    );
    ctx.ellipse(
      right - width * 0.12,
      islandY - height * 0.002,
      width * 0.16,
      height * 0.06,
      0.05,
      0,
      Math.PI * 2,
    );
    ctx.fill();

    // Trees on the island: healthy on the edges, scorched nearer the volcano.
    function drawTree(x, ground, scale, burned, sway) {
      const trunkHeight = height * 0.1 * scale;
      const topX = x + sway;
      const topY = ground - trunkHeight;

      ctx.strokeStyle = burned ? "#241f1c" : "#493929";
      ctx.lineWidth = Math.max(1, width * 0.012 * scale);
      ctx.beginPath();
      ctx.moveTo(x, ground);
      ctx.quadraticCurveTo(
        x + sway * 0.25,
        ground - trunkHeight * 0.55,
        topX,
        topY,
      );
      ctx.stroke();

      if (burned) {
        ctx.lineWidth = Math.max(1, width * 0.006 * scale);
        for (let branch = 0; branch < 4; branch += 1) {
          const y = topY + trunkHeight * (0.18 + branch * 0.16);
          const direction = branch % 2 === 0 ? -1 : 1;

          ctx.beginPath();
          ctx.moveTo(topX, y);
          ctx.lineTo(
            topX + direction * width * 0.035 * scale,
            y - trunkHeight * 0.18,
          );
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = "#385b37";
        ctx.beginPath();
        ctx.ellipse(
          topX,
          topY,
          width * 0.035 * scale,
          height * 0.035 * scale,
          0,
          0,
          Math.PI * 2,
        );
        ctx.fill();

        ctx.fillStyle = "#547642";
        ctx.beginPath();
        ctx.ellipse(
          topX - width * 0.018 * scale,
          topY + height * 0.008 * scale,
          width * 0.026 * scale,
          height * 0.025 * scale,
          0,
          0,
          Math.PI * 2,
        );
        ctx.ellipse(
          topX + width * 0.018 * scale,
          topY + height * 0.007 * scale,
          width * 0.026 * scale,
          height * 0.024 * scale,
          0,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
    }

    drawTree(
      left + width * 0.1,
      islandY + height * 0.015,
      0.85,
      false,
      Math.sin(time * 3) * width * 0.008,
    );
    drawTree(
      left + width * 0.23,
      islandY + height * 0.012,
      0.65,
      false,
      Math.sin(time * 3 + 1) * width * 0.007,
    );
    drawTree(left + width * 0.34, islandY + height * 0.012, 0.72, true, 0);
    drawTree(
      right - width * 0.11,
      islandY + height * 0.015,
      0.85,
      false,
      Math.sin(time * 3 + 2) * width * 0.008,
    );
    drawTree(right - width * 0.25, islandY + height * 0.012, 0.68, true, 0);

    // Glowing crater.
    ctx.save();
    ctx.shadowColor = "#ff5718";
    ctx.shadowBlur = width * 0.055;
    ctx.beginPath();
    ctx.ellipse(
      peakX,
      craterY,
      width * 0.04,
      height * 0.012,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fillStyle = "#ff8a24";
    ctx.fill();
    ctx.restore();

    // Intermittent lightning.
    const flashPhase = (time * 0.7) % 5;
    const lightningVisible =
      flashPhase < 0.16 || (flashPhase > 0.3 && flashPhase < 0.39);

    if (lightningVisible) {
      const boltX = left + width * 0.22;
      const brightness = flashPhase < 0.16 ? 0.9 : 0.48;

      ctx.beginPath();
      ctx.moveTo(boltX, bodyTop + height * 0.08);
      ctx.lineTo(boltX - width * 0.025, bodyTop + height * 0.2);
      ctx.lineTo(boltX + width * 0.012, bodyTop + height * 0.2);
      ctx.lineTo(boltX - width * 0.035, bodyTop + height * 0.34);
      ctx.strokeStyle = `rgba(225, 235, 255, ${brightness})`;
      ctx.lineWidth = Math.max(1.5, width * 0.009);
      ctx.shadowColor = "#c4dcff";
      ctx.shadowBlur = width * 0.025;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    // Sample a curved lava route from the crater down the slope into the foreground.
    function cubicPoint(p0, p1, p2, p3, t) {
      const u = 1 - t;
      return {
        x:
          u * u * u * p0.x +
          3 * u * u * t * p1.x +
          3 * u * t * t * p2.x +
          t * t * t * p3.x,
        y:
          u * u * u * p0.y +
          3 * u * u * t * p1.y +
          3 * u * t * t * p2.y +
          t * t * t * p3.y,
      };
    }

    const flow = Math.sin(time * 2.2) * width * 0.012;
    const route = [];
    const p0 = { x: peakX, y: craterY + height * 0.01 };
    const p1 = { x: peakX + width * 0.055 + flow, y: peakY + height * 0.22 };
    const p2 = { x: peakX - width * 0.13 - flow, y: islandY - height * 0.05 };
    const p3 = { x: peakX - width * 0.045, y: islandY + height * 0.045 };

    const q1 = { x: peakX - width * 0.02, y: islandY + height * 0.12 };
    const q2 = { x: left + width * 0.44 + flow, y: bodyBottom - height * 0.03 };
    const q3 = { x: left + width * 0.39, y: bodyBottom + height * 0.04 };

    for (let i = 0; i <= 40; i += 1) {
      route.push(cubicPoint(p0, p1, p2, p3, i / 40));
    }
    for (let i = 1; i <= 40; i += 1) {
      route.push(cubicPoint(p3, q1, q2, q3, i / 40));
    }

    // Reveal the lava from the crater downward, then let the flow cycle again.
    const progress = (time * 0.12) % 1.25;
    const reveal = Math.min(1, progress);
    const segmentCount = Math.floor((route.length - 1) * reveal);

    function drawLavaStroke(color, lineWidth, blur) {
      if (segmentCount < 1) return;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(route[0].x, route[0].y);

      for (let i = 1; i <= segmentCount; i += 1) {
        ctx.lineTo(route[i].x, route[i].y);
      }

      // Draw partway through the next segment for a moving flow front.
      if (segmentCount < route.length - 1) {
        const a = route[segmentCount];
        const b = route[segmentCount + 1];
        const t = (route.length - 1) * reveal - segmentCount;
        ctx.lineTo(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
      }

      // The visible stream widens as it reaches the foreground.
      const foregroundWidth = lineWidth * (0.65 + reveal * 0.7);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = color;
      ctx.lineWidth = foregroundWidth;
      ctx.shadowColor = color;
      ctx.shadowBlur = blur;
      ctx.stroke();
      ctx.restore();
    }

    drawLavaStroke("#e44713", width * 0.035, width * 0.04);
    drawLavaStroke("#ffb12e", width * 0.012, width * 0.025);

    // Bubbles and sparks burst from the crater in varied sizes.
    for (let i = 0; i < 18; i += 1) {
      const cycle = (time * (0.24 + (i % 5) * 0.035) + i * 0.137) % 1;
      const direction = i % 2 === 0 ? -1 : 1;
      const x =
        peakX +
        direction * width * (0.018 + cycle * (0.035 + (i % 4) * 0.012)) +
        Math.sin(time * 2 + i * 1.7) * width * 0.01;
      const y = craterY - height * (0.015 + cycle * (0.13 + (i % 3) * 0.045));
      const radius = width * (0.004 + (i % 5) * 0.0025);

      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? "#ffd45e" : "#ff641b";
      ctx.shadowColor = "#ff5718";
      ctx.shadowBlur = radius * 3;
      ctx.fill();
    }

    ctx.shadowBlur = 0;
    ctx.restore();
  }

  //End of: Volcanic Eruption Simulation Function

  //Start of: Tsunami Wave Simulation Function
  let tsunamiStartTime = null;

  function resetTsunamiAnimation() {
    tsunamiStartTime = null;
  }

  function drawTsunamiWave(ctx, bounds, time) {
    const { left, right, bodyTop, bodyBottom } = bounds;
    const width = right - left;
    const height = bodyBottom - bodyTop;
    if (width <= 0 || height <= 0) return;

    if (tsunamiStartTime === null) {
      tsunamiStartTime = time;
    }

    const elapsed = Math.max(0, time - tsunamiStartTime);
    const waveDuration = 15; // faster
    const fishDuration = 30;
    const cycleTime = elapsed % (waveDuration + fishDuration);
    const waveProgress = Math.min(1, cycleTime / waveDuration);
    const showFish = cycleTime >= waveDuration;
    const fishTime = Math.max(0, cycleTime - waveDuration);

    const clamp01 = (value) => Math.max(0, Math.min(1, value));
    const smoothstep = (value) => {
      const t = clamp01(value);
      return t * t * (3 - 2 * t);
    };

    // Wave front travels from horizonY all the way to bodyBottom
    const horizonY = bodyTop + height * 0.43;
    const beachY = bodyTop + height * 0.72;

    const waveTravel = smoothstep(waveProgress / 0.65);
    const frontY = horizonY + (bodyBottom - horizonY) * waveTravel;

    const crestHeight = height * (0.015 + waveTravel * 0.28);
    const crestY = frontY - crestHeight;

    // Flood fills from bodyBottom to bodyTop after wave front reaches bottom
    const flood = smoothstep((waveProgress - 0.65) / 0.35);
    const waterSurfaceY = bodyBottom - flood * (bodyBottom - bodyTop);

    // Item alpha: 1 until wave front passes their Y, then quick fade
    // Reappears when flood reaches the top
    function getItemAlpha(itemY) {
      if (showFish) return 1;
      if (flood >= 0.95) return smoothstep((flood - 0.95) / 0.05);
      if (frontY < itemY) return 1;
      const past = (frontY - itemY) / (height * 0.04);
      return 1 - clamp01(past);
    }

    ctx.save();
    ctx.beginPath();
    ctx.rect(left, bodyTop, width, height);
    ctx.clip();

    // Sky, distant ocean, and beach.
    const sky = ctx.createLinearGradient(0, bodyTop, 0, beachY);
    sky.addColorStop(0, "#6bb5cd");
    sky.addColorStop(1, "#dce5d0");
    ctx.fillStyle = sky;
    ctx.fillRect(left, bodyTop, width, height);

    const distantSea = ctx.createLinearGradient(0, horizonY, 0, beachY);
    distantSea.addColorStop(0, "#287f9b");
    distantSea.addColorStop(1, "#65b4b5");
    ctx.fillStyle = distantSea;
    ctx.fillRect(left, horizonY, width, bodyBottom - horizonY);

    ctx.fillStyle = "#e6c785";
    ctx.fillRect(left, beachY, width, bodyBottom - beachY);

    // Distant horizon line.
    ctx.strokeStyle = "rgba(225, 248, 241, 0.65)";
    ctx.lineWidth = Math.max(1, width * 0.004);
    ctx.beginPath();
    ctx.moveTo(left, horizonY);
    ctx.lineTo(right, horizonY);
    ctx.stroke();

    // ─── Original beach towels ───
    const origTowels = [
      { x: 0.16, color: "#e96663", angle: 0.055, yOff: 0.11 },
      { x: 0.58, color: "#477fb1", angle: -0.065, yOff: 0.145 },
    ];
    origTowels.forEach(({ x, color, angle, yOff }) => {
      const towelX = left + width * x;
      const towelY = beachY + height * yOff;
      const alpha = getItemAlpha(towelY);
      if (alpha <= 0) return;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(towelX, towelY);
      ctx.rotate(angle);
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, width * 0.2, height * 0.065);
      ctx.fillStyle = "rgba(255,255,255,0.72)";
      for (let stripe = 1; stripe <= 3; stripe += 1) {
        ctx.fillRect(width * stripe * 0.05, 0, width * 0.012, height * 0.065);
      }
      ctx.restore();
    });

    // ─── New beach items: bowls, towel, umbrella ───
    const newItems = [
      { type: "bowl", x: 0.35, yOff: 0.14, color: "#c46a3a", inner: "#d4845a" },
      { type: "bowl", x: 0.72, yOff: 0.17, color: "#3a7cbf", inner: "#5a9adf" },
      { type: "towel", x: 0.48, yOff: 0.19, color: "#5cb85c" },
      { type: "umbrella", x: 0.85, yOff: 0.08, color: "#e74c3c" },
    ];

    newItems.forEach((item) => {
      const ix = left + width * item.x;
      const iy = beachY + height * item.yOff;
      const alpha = getItemAlpha(iy);
      if (alpha <= 0) return;

      ctx.save();
      ctx.globalAlpha = alpha;

      if (item.type === "bowl") {
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.ellipse(ix, iy, width * 0.03, height * 0.018, 0, 0, Math.PI);
        ctx.fill();
        ctx.fillStyle = item.inner;
        ctx.beginPath();
        ctx.ellipse(ix, iy, width * 0.03, height * 0.008, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (item.type === "towel") {
        ctx.translate(ix, iy);
        ctx.rotate(-0.04);
        ctx.fillStyle = item.color;
        ctx.fillRect(0, 0, width * 0.18, height * 0.055);
        ctx.fillStyle = "rgba(255,255,255,0.6)";
        for (let s = 1; s <= 3; s++) {
          ctx.fillRect(width * s * 0.045, 0, width * 0.01, height * 0.055);
        }
      } else if (item.type === "umbrella") {
        const poleH = height * 0.12;
        ctx.strokeStyle = "#6b4226";
        ctx.lineWidth = Math.max(1.5, width * 0.004);
        ctx.beginPath();
        ctx.moveTo(ix, iy + poleH);
        ctx.lineTo(ix, iy);
        ctx.stroke();
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.arc(ix, iy, width * 0.04, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(ix, iy, width * 0.04, Math.PI, Math.PI * 1.25);
        ctx.lineTo(ix, iy);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.arc(ix, iy, width * 0.04, Math.PI * 1.75, Math.PI * 2);
        ctx.lineTo(ix, iy);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    });

    // ─── Wave crest and face (travels the full distance) ───
    if (waveProgress > 0 && waveProgress < 0.65) {
      const waveGradient = ctx.createLinearGradient(
        0,
        crestY,
        0,
        frontY + height * 0.04,
      );
      waveGradient.addColorStop(0, "#baf4ed");
      waveGradient.addColorStop(0.12, "#40bdcd");
      waveGradient.addColorStop(0.55, "#087b9d");
      waveGradient.addColorStop(1, "#064d70");

      const sway = Math.sin(elapsed * 1.6) * width * 0.012;
      const peakY = crestY - height * 0.025 * waveTravel;

      ctx.fillStyle = waveGradient;
      ctx.beginPath();
      ctx.moveTo(left, frontY);
      ctx.bezierCurveTo(
        left + width * 0.22,
        frontY - crestHeight * 0.28,
        left + width * 0.28 + sway,
        peakY,
        left + width * 0.5,
        crestY,
      );
      ctx.bezierCurveTo(
        left + width * 0.74 - sway,
        peakY,
        left + width * 0.82,
        frontY - crestHeight * 0.25,
        right,
        frontY,
      );
      ctx.lineTo(right, frontY + height * 0.035);
      ctx.quadraticCurveTo(
        left + width * 0.5,
        frontY + height * 0.045,
        left,
        frontY + height * 0.035,
      );
      ctx.closePath();
      ctx.fill();

      // Foam
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(235, 255, 247, 0.92)";
      ctx.lineWidth = Math.max(2, width * (0.012 + waveTravel * 0.018));
      ctx.beginPath();
      ctx.moveTo(left, frontY);
      ctx.bezierCurveTo(
        left + width * 0.22,
        frontY - crestHeight * 0.28,
        left + width * 0.28 + sway,
        peakY,
        left + width * 0.5,
        crestY,
      );
      ctx.bezierCurveTo(
        left + width * 0.74 - sway,
        peakY,
        left + width * 0.82,
        frontY - crestHeight * 0.25,
        right,
        frontY,
      );
      ctx.stroke();

      ctx.strokeStyle = "rgba(178, 247, 239, 0.82)";
      ctx.lineWidth = Math.max(1, width * 0.008);
      ctx.beginPath();
      ctx.moveTo(left, frontY + height * 0.012);
      ctx.bezierCurveTo(
        left + width * 0.25,
        frontY - crestHeight * 0.12,
        left + width * 0.38 + sway,
        crestY + height * 0.018,
        left + width * 0.5,
        crestY + height * 0.012,
      );
      ctx.bezierCurveTo(
        left + width * 0.7 - sway,
        crestY + height * 0.025,
        left + width * 0.84,
        frontY - crestHeight * 0.08,
        right,
        frontY + height * 0.012,
      );
      ctx.stroke();
    }

    // Birds (unchanged)
    if (waveProgress < 0.5) {
      const birds = [
        { start: 0.12, speed: 0.045, dir: 1, y: 0.19, scale: 0.8 },
        { start: 0.35, speed: 0.032, dir: -1, y: 0.12, scale: 1.0 },
        { start: 0.57, speed: 0.052, dir: 1, y: 0.25, scale: 0.7 },
        { start: 0.78, speed: 0.038, dir: -1, y: 0.16, scale: 0.9 },
        { start: 0.93, speed: 0.028, dir: 1, y: 0.29, scale: 0.65 },
      ];

      birds.forEach((bird, index) => {
        const travel =
          (((bird.start + bird.dir * bird.speed * elapsed) % 1) + 1) % 1;
        const x = left + width * (0.04 + travel * 0.92);
        const y =
          bodyTop +
          height * bird.y +
          Math.sin(elapsed * 1.3 + index) * height * 0.008;
        const span = width * 0.025 * bird.scale;

        ctx.strokeStyle = "rgba(45, 58, 60, 0.82)";
        ctx.lineWidth = Math.max(1, width * 0.004 * bird.scale);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x - span, y);
        ctx.quadraticCurveTo(x - span * 0.45, y - height * 0.012, x, y);
        ctx.quadraticCurveTo(x + span * 0.45, y - height * 0.012, x + span, y);
        ctx.stroke();
      });
    }

    // ─── Flood: fills from bodyBottom to bodyTop ───
    if (flood > 0) {
      const floodGradient = ctx.createLinearGradient(
        0,
        waterSurfaceY,
        0,
        bodyBottom,
      );
      floodGradient.addColorStop(0, "#38b9c8");
      floodGradient.addColorStop(0.45, "#08799d");
      floodGradient.addColorStop(1, "#063c68");
      ctx.fillStyle = floodGradient;
      ctx.fillRect(left, waterSurfaceY, width, bodyBottom - waterSurfaceY);
    }

    // ─── Floating items in water (fish phase) ───
    if (showFish) {
      const floatItems = [
        {
          type: "bowl",
          color: "#c46a3a",
          inner: "#d4845a",
          start: 0.2,
          speed: 0.018,
          dir: 1,
          yBase: 0.42,
          bobAmp: 0.012,
          bobFreq: 1.1,
          wobble: 0.03,
        },
        {
          type: "bowl",
          color: "#3a7cbf",
          inner: "#5a9adf",
          start: 0.65,
          speed: 0.025,
          dir: -1,
          yBase: 0.55,
          bobAmp: 0.015,
          bobFreq: 0.9,
          wobble: 0.025,
        },
        {
          type: "towel",
          color: "#5cb85c",
          start: 0.45,
          speed: 0.014,
          dir: 1,
          yBase: 0.48,
          bobAmp: 0.01,
          bobFreq: 1.4,
          wobble: 0.02,
        },
        {
          type: "umbrella",
          color: "#e74c3c",
          start: 0.8,
          speed: 0.02,
          dir: -1,
          yBase: 0.38,
          bobAmp: 0.018,
          bobFreq: 0.8,
          wobble: 0.04,
        },
      ];

      floatItems.forEach((item) => {
        const travel =
          (((item.start + item.dir * item.speed * fishTime) % 1) + 1) % 1;
        const ix = left + width * (0.05 + travel * 0.9);
        const iy =
          bodyTop +
          height * item.yBase +
          Math.sin(fishTime * item.bobFreq) * height * item.bobAmp;
        const rot = Math.sin(fishTime * item.wobble * 10) * 0.15;

        ctx.save();
        ctx.translate(ix, iy);
        ctx.rotate(rot);

        if (item.type === "bowl") {
          const bw = width * 0.028;
          const bh = height * 0.016;
          ctx.fillStyle = item.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, bw, bh, 0, 0, Math.PI);
          ctx.fill();
          ctx.fillStyle = item.inner;
          ctx.beginPath();
          ctx.ellipse(0, 0, bw, bh * 0.4, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (item.type === "towel") {
          const tw = width * 0.14;
          const th = height * 0.04;
          ctx.fillStyle = item.color;
          ctx.fillRect(-tw / 2, -th / 2, tw, th);
          ctx.fillStyle = "rgba(255,255,255,0.55)";
          for (let s = 1; s <= 3; s++) {
            ctx.fillRect(-tw / 2 + tw * s * 0.25, -th / 2, width * 0.008, th);
          }
        } else if (item.type === "umbrella") {
          const ur = width * 0.032;
          const poleH = height * 0.08;
          ctx.strokeStyle = "#6b4226";
          ctx.lineWidth = Math.max(1.5, width * 0.003);
          ctx.beginPath();
          ctx.moveTo(0, ur);
          ctx.lineTo(0, ur - poleH);
          ctx.stroke();
          ctx.fillStyle = item.color;
          ctx.beginPath();
          ctx.arc(0, ur - poleH, ur, Math.PI, 0);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "#fff";
          ctx.beginPath();
          ctx.arc(0, ur - poleH, ur, Math.PI, Math.PI * 1.25);
          ctx.lineTo(0, ur - poleH);
          ctx.closePath();
          ctx.fill();
          ctx.beginPath();
          ctx.arc(0, ur - poleH, ur, Math.PI * 1.75, Math.PI * 2);
          ctx.lineTo(0, ur - poleH);
          ctx.closePath();
          ctx.fill();
        }

        ctx.restore();
      });
    }

    // ─── Fish (original 5 + 3 extra) ───
    if (showFish) {
      for (let i = 0; i < 5; i += 1) {
        const seed = (i * 9301 + 49297) % 233280;
        const random = seed / 233280;
        const direction = i % 2 === 0 ? 1 : -1;
        const speed = 0.025 + random * 0.035;
        const startX = random;
        const travel = (((startX + direction * speed * fishTime) % 1) + 1) % 1;
        const fishX = left + width * (0.07 + travel * 0.86);
        const fishY =
          bodyTop +
          height * (0.3 + (i % 3) * 0.13) +
          Math.sin(fishTime * (1.2 + random) + i * 2.2) * height * 0.014;
        const fishSize = width * (0.035 + random * 0.015);

        ctx.fillStyle = ["#ffd166", "#ff7b72", "#8de0d0", "#f7a8d8", "#f3a45d"][
          i
        ];
        ctx.beginPath();
        ctx.ellipse(fishX, fishY, fishSize, fishSize * 0.48, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(fishX - direction * fishSize * 0.75, fishY);
        ctx.lineTo(fishX - direction * fishSize * 1.4, fishY - fishSize * 0.5);
        ctx.lineTo(fishX - direction * fishSize * 1.4, fishY + fishSize * 0.5);
        ctx.closePath();
        ctx.fill();
      }

      const extraFish = [
        {
          color: "#a78bfa",
          dir: 1,
          speed: 0.042,
          yBase: 0.62,
          size: 0.032,
          bobFreq: 1.6,
          startX: 0.1,
        },
        {
          color: "#34d399",
          dir: -1,
          speed: 0.018,
          yBase: 0.72,
          size: 0.028,
          bobFreq: 1.0,
          startX: 0.7,
        },
        {
          color: "#fbbf24",
          dir: 1,
          speed: 0.055,
          yBase: 0.35,
          size: 0.025,
          bobFreq: 2.0,
          startX: 0.4,
        },
      ];

      extraFish.forEach((f) => {
        const travel = (((f.startX + f.dir * f.speed * fishTime) % 1) + 1) % 1;
        const fx = left + width * (0.05 + travel * 0.9);
        const fy =
          bodyTop +
          height * f.yBase +
          Math.sin(fishTime * f.bobFreq) * height * 0.012;
        const fs = width * f.size;

        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.ellipse(fx, fy, fs, fs * 0.48, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(fx - f.dir * fs * 0.75, fy);
        ctx.lineTo(fx - f.dir * fs * 1.4, fy - fs * 0.5);
        ctx.lineTo(fx - f.dir * fs * 1.4, fy + fs * 0.5);
        ctx.closePath();
        ctx.fill();
      });
    }

    ctx.restore();
  }

  //End of: Tsunami Wave Simulation Function

  // Start of Fluid Dynamics Simulation Section
  //Start of: Aquarium Simulation Function

  function loadAquariumSimulation(ctx, bounds, time) {
    const { left, right, bodyTop, bodyBottom } = bounds;
    const x = left;
    const y = bodyTop;
    const w = right - left;
    const h = bodyBottom - bodyTop;

    if (!ctx || !(w > 0 && h > 0)) return;

    const t = Number.isFinite(time) ? time : 0;
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const easeOut = (v) => 1 - Math.pow(1 - v, 3);

    const fill = easeOut(clamp(t / 5, 0, 1));
    const waterHeight = h * fill;
    const waterTop = bodyBottom - waterHeight;
    const floorY = bodyBottom;
    const sandHeight = h * 0.15;
    const sandTop = floorY - sandHeight;

    ctx.save();

    // Clip the aquarium scene to the lamp tube.
    const radius = Math.min(w * 0.48, 28);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(right, y, right, floorY, radius);
    ctx.arcTo(right, floorY, x, floorY, radius);
    ctx.arcTo(x, floorY, x, y, radius);
    ctx.arcTo(x, y, right, y, radius);
    ctx.closePath();
    ctx.clip();

    if (waterHeight > 0) {
      // Layered water.
      const water = ctx.createLinearGradient(0, waterTop, 0, floorY);
      water.addColorStop(0, "rgba(92, 218, 239, 0.78)");
      water.addColorStop(0.45, "rgba(28, 151, 196, 0.88)");
      water.addColorStop(1, "rgba(10, 73, 119, 0.96)");
      ctx.fillStyle = water;
      ctx.fillRect(x, waterTop, w, waterHeight);

      // Gently moving surface.
      ctx.beginPath();
      const amplitude = Math.min(3, w * 0.025);
      for (let i = 0; i <= 24; i++) {
        const px = x + (w * i) / 24;
        const py =
          waterTop +
          Math.sin(i * 0.7 + t * 1.6) * amplitude +
          Math.sin(i * 0.31 - t) * amplitude * 0.45;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = "rgba(210, 250, 255, 0.8)";
      ctx.lineWidth = Math.max(1, w * 0.012);
      ctx.stroke();

      // Soft light rays.
      ctx.save();
      ctx.globalAlpha = 0.11;
      ctx.fillStyle = "#d9ffff";
      for (let i = 0; i < 4; i++) {
        const rayX =
          x + w * (0.12 + i * 0.24) + Math.sin(t * 0.25 + i) * w * 0.025;
        ctx.beginPath();
        ctx.moveTo(rayX, waterTop);
        ctx.lineTo(rayX + w * 0.12, floorY);
        ctx.lineTo(rayX + w * 0.23, floorY);
        ctx.lineTo(rayX + w * 0.08, waterTop);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Sandy seabed, occupying the bottom 15% of the tube.
      const sand = ctx.createLinearGradient(0, sandTop, 0, floorY);
      sand.addColorStop(0, "#e2c786");
      sand.addColorStop(1, "#ae8752");
      ctx.fillStyle = sand;
      ctx.fillRect(x, sandTop, w, sandHeight);

      // Gravel scattered over the sand.
      const gravelColors = [
        "#d8c79e",
        "#8c7b69",
        "#b3a287",
        "#596b70",
        "#e1d7bd",
      ];
      for (let i = 0; i < 44; i++) {
        const px = x + ((i * 37 + 11) % Math.max(1, Math.floor(w)));
        const size = 1.2 + ((i * 13) % 5) * 0.45;
        ctx.beginPath();
        ctx.ellipse(
          px,
          floorY - size * 0.55,
          size * 1.5,
          size * 0.75,
          0,
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = gravelColors[i % gravelColors.length];
        ctx.fill();
      }

      // Larger pebbles.
      const pebbles = [
        [0.16, 5, "#8b9c96"],
        [0.37, 4, "#c2ad8c"],
        [0.67, 6, "#758d91"],
        [0.86, 4, "#b8b09a"],
      ];
      for (const [px, size, color] of pebbles) {
        const r = (size * w) / 100;
        ctx.beginPath();
        ctx.ellipse(
          x + w * px,
          floorY - r * 0.55,
          r * 1.5,
          r * 0.75,
          -0.2,
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = color;
        ctx.fill();
      }

      // Coral roots are embedded inside the sand; branches grow upward.
      function drawCoral(cx, baseY, coralHeight, spread, color, phase) {
        ctx.save();
        ctx.translate(cx, baseY);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = Math.max(2, w * 0.032);

        const sway = Math.sin(t * 1.1 + phase) * w * 0.008;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(
          sway,
          -coralHeight * 0.3,
          -sway,
          -coralHeight * 0.7,
          sway * 0.5,
          -coralHeight,
        );
        ctx.stroke();

        const branches = [
          { start: 0.25, endX: -spread, endY: 0.62 },
          { start: 0.48, endX: spread * 0.82, endY: 0.78 },
          { start: 0.68, endX: -spread * 0.72, endY: 0.91 },
          { start: 0.38, endX: spread * 0.48, endY: 0.48 },
        ];

        for (const branch of branches) {
          const startY = -coralHeight * branch.start;
          const endY = -coralHeight * branch.endY;
          const endX = branch.endX + sway;

          ctx.beginPath();
          ctx.moveTo(0, startY);
          ctx.quadraticCurveTo(endX * 0.35, (startY + endY) * 0.5, endX, endY);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(endX, endY, Math.max(2, w * 0.018), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Keep the coral bases within the sand band, not at the tube edge.
      const coralBaseY = sandTop + sandHeight * 0.72;
      drawCoral(x + w * 0.16, coralBaseY, h * 0.12, w * 0.12, "#f07175", 0);
      drawCoral(x + w * 0.82, coralBaseY, h * 0.11, w * 0.1, "#f3b34f", 2);
      drawCoral(x + w * 0.52, coralBaseY, h * 0.1, w * 0.09, "#b879da", 4);

      // Small plants rooted in the sand.
      for (let i = 0; i < 5; i++) {
        const px = x + w * (0.27 + i * 0.105);
        const plantHeight = h * 0.045;
        ctx.beginPath();
        ctx.moveTo(px, floorY - 2);
        ctx.quadraticCurveTo(
          px + Math.sin(t + i) * 3,
          floorY - plantHeight * 0.55,
          px + Math.cos(t * 0.8 + i) * 4,
          floorY - plantHeight,
        );
        ctx.strokeStyle = i % 2 ? "#53c98c" : "#8cce69";
        ctx.lineWidth = Math.max(1.3, w * 0.018);
        ctx.lineCap = "round";
        ctx.stroke();
      }

      // Seven fish, with varied sizes, speeds, heights, and directions.
      // Direction controls both travel and which way the fish faces.
      const fish = [
        {
          color: "#ffb342",
          belly: "#ffe3a6",
          speed: 0.105,
          height: 0.25,
          size: 0.115,
          phase: 0.05,
          dir: 1,
        },
        {
          color: "#f26d7d",
          belly: "#ffd0c5",
          speed: 0.072,
          height: 0.48,
          size: 0.085,
          phase: 0.25,
          dir: -1,
        },
        {
          color: "#78e0d0",
          belly: "#d2fff0",
          speed: 0.14,
          height: 0.7,
          size: 0.072,
          phase: 0.48,
          dir: 1,
        },
        {
          color: "#ffd45b",
          belly: "#fff2b0",
          speed: 0.09,
          height: 0.37,
          size: 0.065,
          phase: 0.68,
          dir: -1,
        },
        {
          color: "#a78bfa",
          belly: "#e2d8ff",
          speed: 0.115,
          height: 0.58,
          size: 0.105,
          phase: 0.83,
          dir: 1,
        },
        {
          color: "#ff8c55",
          belly: "#ffe0bd",
          speed: 0.08,
          height: 0.3,
          size: 0.055,
          phase: 0.96,
          dir: -1,
        },
        {
          color: "#55c9ef",
          belly: "#d4f5ff",
          speed: 0.125,
          height: 0.76,
          size: 0.048,
          phase: 0.17,
          dir: 1,
        },
      ];

      function drawFish(f, index) {
        const fishW = Math.max(12, w * f.size);
        const fishH = fishW * 0.53;
        const progress = (t * f.speed + f.phase) % 1.25;

        // For left-facing fish, position moves left as progress advances.
        const travel = f.dir === 1 ? progress - 0.12 : 1.12 - progress;
        const px = x + w * travel;
        const swimHeight = Math.max(0, waterHeight - sandHeight);
        const py =
          waterTop +
          swimHeight * f.height +
          Math.sin(t * (1.1 + index * 0.18) + f.phase) * h * 0.018;

        if (py < waterTop + fishH || py > sandTop - fishH) return;

        ctx.save();
        ctx.translate(px, py);
        ctx.scale(f.dir, 1);

        const finBeat = Math.sin(t * 9 + f.phase);

        // Tail fin.
        ctx.beginPath();
        ctx.moveTo(-fishW * 0.36, 0);
        ctx.lineTo(-fishW * 0.64, -fishH * (0.55 + finBeat * 0.12));
        ctx.lineTo(-fishW * 0.59, fishH * (0.55 + finBeat * 0.12));
        ctx.closePath();
        ctx.fillStyle = f.color;
        ctx.fill();

        // Body.
        ctx.beginPath();
        ctx.ellipse(0, 0, fishW * 0.39, fishH * 0.48, 0, 0, Math.PI * 2);
        const body = ctx.createLinearGradient(0, -fishH, 0, fishH);
        body.addColorStop(0, f.belly);
        body.addColorStop(0.5, f.color);
        body.addColorStop(1, f.color);
        ctx.fillStyle = body;
        ctx.fill();

        // Pectoral fin moves gently.
        ctx.beginPath();
        ctx.moveTo(-fishW * 0.04, fishH * 0.12);
        ctx.quadraticCurveTo(
          fishW * (0.08 + finBeat * 0.04),
          fishH * 0.65,
          fishW * 0.2,
          fishH * 0.16,
        );
        ctx.closePath();
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.fill();

        // Eye and gill.
        ctx.beginPath();
        ctx.arc(
          fishW * 0.27,
          -fishH * 0.08,
          Math.max(1, fishW * 0.035),
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = "#132d3a";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(fishW * 0.16, 0, fishH * 0.2, -0.8, 0.8);
        ctx.strokeStyle = "rgba(30, 75, 85, 0.55)";
        ctx.lineWidth = 0.8;
        ctx.stroke();

        ctx.restore();
      }

      fish.forEach(drawFish);

      // Bubbles rise through the water.
      for (let i = 0; i < 7; i++) {
        const cycle = (t * (0.12 + i * 0.008) + i * 0.17) % 1;
        const bx =
          x +
          w * (0.12 + ((i * 29) % 76) / 100) +
          Math.sin(t * 1.4 + i) * w * 0.012;
        const by = floorY - cycle * waterHeight;
        const r = Math.max(1, w * (0.012 + (i % 3) * 0.003));

        if (by > waterTop + r && by < floorY - r) {
          ctx.beginPath();
          ctx.arc(bx, by, r, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(220, 250, 255, 0.62)";
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(
            bx - r * 0.3,
            by - r * 0.3,
            Math.max(0.5, r * 0.18),
            0,
            Math.PI * 2,
          );
          ctx.fillStyle = "rgba(255,255,255,0.72)";
          ctx.fill();
        }
      }
    }

    ctx.restore();
  }

  //End of: Aquarium Simulation Function

  //Start of: Fluid Goo Simulation Function
  function loadFluidGoo(ctx, bounds, time) {
    document.addEventListener("click", () => {
      window.location.href = "./fluidsimulation/fluidsimulation.html";
      // "https://www.product66.id/portfolio/lightright-lavalampstudio/fluidsimulation/fluidsimulation.html";
    });
  }
  //End of: Fluid Goo Simulation Function

  //Start of: Fluid Wave Simulation Function

  //USE THIS JUST IN CASE ALL ELSE FAILS
  // function loadFluidWave(ctx, bounds, time) {
  //   document.addEventListener("click", () => {
  //     window.location.href = "./waterwave-simulation/lavalamp-wave.html";
  //     // "https://www.product66.id/portfolio/lightright-lavalampstudio/waterwave-simulation/lavalamp-wave.html";
  //   });
  // }

  //Version 2:
  //I MAY HAVE TO SETTLE FOR THIS ONE
  // function loadFluidWave(ctx, bounds, time) {
  //   const { left, right, bodyTop, bodyBottom } = bounds;
  //   const width = right - left;
  //   const height = bodyBottom - bodyTop;
  //   const canvas = ctx?.canvas;

  //   if (!ctx || !canvas || width <= 0 || height <= 0) return;

  //   loadFluidWave.states ??= new WeakMap();
  //   let s = loadFluidWave.states.get(canvas);

  //   const overhang = width * 0.3;
  //   const simLeft = left - overhang;
  //   const simRight = right + overhang;
  //   const count = 100;
  //   const restY = bodyTop + height * 0.48;

  //   if (
  //     !s ||
  //     s.left !== left ||
  //     s.right !== right ||
  //     s.top !== bodyTop ||
  //     s.bottom !== bodyBottom
  //   ) {
  //     const points = Array.from({ length: count }, (_, i) => {
  //       const x = simLeft + ((simRight - simLeft) * i) / (count - 1);
  //       const fixed = i < 2 || i >= count - 2;
  //       return { x, y: restY, v: 0, fixed };
  //     });

  //     s = {
  //       left,
  //       right,
  //       top: bodyTop,
  //       bottom: bodyBottom,
  //       simLeft,
  //       simRight,
  //       points,
  //       pointer: null,
  //       transform: null,
  //       lastTime: null,
  //     };

  //     const doc = canvas.ownerDocument;

  //     s.onPointerMove = (event) => {
  //       const rect = canvas.getBoundingClientRect();
  //       if (!rect.width || !rect.height) return;

  //       const px = (event.clientX - rect.left) * (canvas.width / rect.width);
  //       const py = (event.clientY - rect.top) * (canvas.height / rect.height);
  //       let p = { x: px, y: py };

  //       try {
  //         if (s.transform) {
  //           const q = new DOMPoint(px, py).matrixTransform(
  //             s.transform.inverse(),
  //           );
  //           p = { x: q.x, y: q.y };
  //         }
  //       } catch {}

  //       const overCanvas =
  //         event.clientX >= rect.left &&
  //         event.clientX <= rect.right &&
  //         event.clientY >= rect.top &&
  //         event.clientY <= rect.bottom;

  //       doc.body.style.cursor = overCanvas ? "pointer" : "";
  //       s.pointer = overCanvas ? p : null;
  //     };

  //     s.onPointerLeave = () => {
  //       s.pointer = null;
  //       doc.body.style.cursor = "";
  //     };

  //     doc.addEventListener("pointermove", s.onPointerMove, true);
  //     canvas.addEventListener("pointerleave", s.onPointerLeave);
  //     loadFluidWave.states.set(canvas, s);
  //   }

  //   s.transform = ctx.getTransform();

  //   // ── Power & play state ──
  //   const powerBtn = document.getElementById("lampPowerToggle");
  //   const toggleBtn = document.getElementById("lampToggle");
  //   const isPowered = powerBtn?.getAttribute("aria-pressed") === "true";
  //   const isPlaying = toggleBtn?.getAttribute("aria-pressed") === "true";
  //   const active = isPowered && isPlaying;

  //   const points = s.points;
  //   const n = points.length - 1;

  //   // ── Mouse: wide, gentle dip ──
  //   if (active && s.pointer) {
  //     let nearest = -1;
  //     let nearestDist = Infinity;

  //     for (let i = 2; i < n - 1; i++) {
  //       const d = Math.hypot(
  //         points[i].x - s.pointer.x,
  //         points[i].y - s.pointer.y,
  //       );
  //       if (d < nearestDist) {
  //         nearestDist = d;
  //         nearest = i;
  //       }
  //     }

  //     const radius = height * 0.8;
  //     if (nearest >= 0 && nearestDist < radius) {
  //       const falloff = (1 - nearestDist / radius) ** 2;
  //       const dip = height * 0.08 * falloff;

  //       points[nearest].v += dip;
  //       for (let o = 1; o <= 3; o++) {
  //         const w = 1 - o * 0.25;
  //         if (nearest - o >= 0 && !points[nearest - o].fixed)
  //           points[nearest - o].v += dip * w;
  //         if (nearest + o < count && !points[nearest + o].fixed)
  //           points[nearest + o].v += dip * w;
  //       }
  //     }
  //   }

  //   // ── Physics: wave equation, 3 sub-steps ──
  //   if (active) {
  //     const now = Number.isFinite(time) ? time : performance.now();
  //     const dt =
  //       s.lastTime == null
  //         ? 1
  //         : Math.max(0.25, Math.min(2, (now - s.lastTime) / 16.67));
  //     s.lastTime = now;

  //     const damping = 0.99;
  //     const tension = 0.16;
  //     const gravity = 0.003;
  //     const subSteps = 3;
  //     const subDt = dt / subSteps;

  //     for (let step = 0; step < subSteps; step++) {
  //       for (let i = 1; i < count - 1; i++) {
  //         const p = points[i];
  //         if (p.fixed) continue;

  //         const l = points[i - 1];
  //         const r = points[i + 1];

  //         const waveAccel = ((l.y + r.y) * 0.5 - p.y) * tension;
  //         const gravAccel = (restY - p.y) * gravity;

  //         p.v = (p.v + waveAccel + gravAccel) * damping;
  //         p.y += p.v * subDt;
  //         p.y = Math.max(bodyTop + height * 0.12, Math.min(bodyBottom, p.y));
  //       }
  //     }
  //   } else {
  //     s.lastTime = null;
  //   }

  //   // ── Render ──
  //   ctx.save();

  //   const radius = Math.min(width * 0.48, 28);
  //   ctx.beginPath();
  //   ctx.moveTo(left + radius, bodyTop);
  //   ctx.arcTo(right, bodyTop, right, bodyBottom, radius);
  //   ctx.arcTo(right, bodyBottom, left, bodyBottom, radius);
  //   ctx.arcTo(left, bodyBottom, left, bodyTop, radius);
  //   ctx.arcTo(left, bodyTop, right, bodyTop, radius);
  //   ctx.closePath();
  //   ctx.clip();

  //   ctx.beginPath();
  //   ctx.moveTo(points[0].x, points[0].y);

  //   for (let i = 0; i < n; i++) {
  //     const p0 = points[Math.max(0, i - 1)];
  //     const p1 = points[i];
  //     const p2 = points[i + 1];
  //     const p3 = points[Math.min(n, i + 2)];

  //     ctx.bezierCurveTo(
  //       p1.x + (p2.x - p0.x) / 6,
  //       p1.y + (p2.y - p0.y) / 6,
  //       p2.x - (p3.x - p1.x) / 6,
  //       p2.y - (p3.y - p1.y) / 6,
  //       p2.x,
  //       p2.y,
  //     );
  //   }

  //   ctx.lineTo(simRight, bodyBottom);
  //   ctx.lineTo(simLeft, bodyBottom);
  //   ctx.closePath();
  //   ctx.fillStyle = "#00ccff";
  //   ctx.fill();

  //   ctx.restore();
  // }

  //----------------------------------------------
  //version 2:
  function loadFluidWave(ctx, bounds, time) {
    const { left, right, bodyTop, bodyBottom } = bounds;
    const width = right - left;
    const height = bodyBottom - bodyTop;
    const canvas = ctx?.canvas;

    if (!ctx || !canvas || width <= 0 || height <= 0) return;

    loadFluidWave.states ??= new WeakMap();
    let s = loadFluidWave.states.get(canvas);

    const overhang = width * 0.3;
    const simLeft = left - overhang;
    const simRight = right + overhang;
    const count = 20;
    const restY = bodyTop + height * 0.48;

    if (
      !s ||
      s.left !== left ||
      s.right !== right ||
      s.top !== bodyTop ||
      s.bottom !== bodyBottom
    ) {
      const points = Array.from({ length: count }, (_, i) => {
        const x = simLeft + ((simRight - simLeft) * i) / (count - 1);
        const fixed = i < 2 || i >= count - 2;
        return { x, y: restY, v: 0, fixed };
      });

      s = {
        left,
        right,
        top: bodyTop,
        bottom: bodyBottom,
        simLeft,
        simRight,
        points,
        pointer: null,
        transform: null,
        lastTime: null,
      };

      const doc = canvas.ownerDocument;

      s.onPointerMove = (event) => {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const px = (event.clientX - rect.left) * (canvas.width / rect.width);
        const py = (event.clientY - rect.top) * (canvas.height / rect.height);
        let p = { x: px, y: py };

        try {
          if (s.transform) {
            const q = new DOMPoint(px, py).matrixTransform(
              s.transform.inverse(),
            );
            p = { x: q.x, y: q.y };
          }
        } catch {}

        const overCanvas =
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom;

        doc.body.style.cursor = overCanvas ? "pointer" : "";
        s.pointer = overCanvas ? p : null;
      };

      s.onPointerLeave = () => {
        s.pointer = null;
        doc.body.style.cursor = "";
      };

      doc.addEventListener("pointermove", s.onPointerMove, true);
      canvas.addEventListener("pointerleave", s.onPointerLeave);
      loadFluidWave.states.set(canvas, s);
    }

    s.transform = ctx.getTransform();

    // ── Power & play ──
    const powerBtn = document.getElementById("lampPowerToggle");
    const toggleBtn = document.getElementById("lampToggle");
    const isPowered = powerBtn?.getAttribute("aria-pressed") === "true";
    const isPlaying = toggleBtn?.getAttribute("aria-pressed") === "true";
    const active = isPowered && isPlaying;

    const points = s.points;
    const n = points.length - 1;

    // ── Mouse: gentle position nudge ──
    if (active && s.pointer) {
      let nearest = -1,
        nearestDist = Infinity;
      for (let i = 2; i < n - 1; i++) {
        const d = Math.hypot(
          points[i].x - s.pointer.x,
          points[i].y - s.pointer.y,
        );
        if (d < nearestDist) {
          nearestDist = d;
          nearest = i;
        }
      }

      if (nearest >= 0 && nearestDist < height * 0.4) {
        const y = Math.max(
          bodyTop + height * 0.1,
          Math.min(bodyBottom, s.pointer.y),
        );
        points[nearest].y += (y - points[nearest].y) / 8;
        if (!points[nearest - 1].fixed)
          points[nearest - 1].y += (y - points[nearest - 1].y) / 20;
        if (!points[nearest + 1].fixed)
          points[nearest + 1].y += (y - points[nearest + 1].y) / 20;
      }
    }

    // ── Physics: spring + inertia + diffusion + volume conservation ──
    if (active) {
      const now = Number.isFinite(time) ? time : performance.now();
      const dt =
        s.lastTime == null
          ? 1
          : Math.max(0.25, Math.min(2, (now - s.lastTime) / 16.67));
      s.lastTime = now;

      const gravity = 0.02; // spring to rest (how strongly it pulls back)
      const damping = 0.02; // velocity loss per step (viscosity)
      const spread = 0.15; // surface smoothing (surface tension)

      // Step 1: Spring + integrate (gives inertia and overshoot)
      for (let i = 2; i < count - 2; i++) {
        const p = points[i];
        if (p.fixed) continue;

        p.v += (restY - p.y) * gravity * dt;
        p.v *= 1 - damping;
        p.y += p.v * dt;
      }

      // Step 2: Diffusion (smooths the surface, spreads the hump)
      // Each point moves toward its neighbors' average — like surface tension
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 2; i < count - 2; i++) {
          const p = points[i];
          if (p.fixed) continue;
          const avg = (points[i - 1].y + points[i + 1].y) * 0.5;
          p.y += (avg - p.y) * spread * dt;
        }
      }

      // Step 3: Volume conservation (THE key to "water in a container")
      // Total displacement must be zero — if one side goes down, another goes up
      let totalDisp = 0;
      let freeCount = 0;
      for (let i = 2; i < count - 2; i++) {
        totalDisp += points[i].y - restY;
        freeCount++;
      }
      const correction = totalDisp / freeCount;
      for (let i = 2; i < count - 2; i++) {
        points[i].y -= correction;
      }

      // Clamp
      for (let i = 2; i < count - 2; i++) {
        points[i].y = Math.max(
          bodyTop + height * 0.1,
          Math.min(bodyBottom, points[i].y),
        );
      }
    } else {
      s.lastTime = null;
    }

    // ── Render ──
    ctx.save();

    const radius = Math.min(width * 0.48, 28);
    ctx.beginPath();
    ctx.moveTo(left + radius, bodyTop);
    ctx.arcTo(right, bodyTop, right, bodyBottom, radius);
    ctx.arcTo(right, bodyBottom, left, bodyBottom, radius);
    ctx.arcTo(left, bodyBottom, left, bodyTop, radius);
    ctx.arcTo(left, bodyTop, right, bodyTop, radius);
    ctx.closePath();
    ctx.clip();

    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);

    for (let i = 0; i < n; i++) {
      const p0 = points[Math.max(0, i - 1)];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[Math.min(n, i + 2)];

      ctx.bezierCurveTo(
        p1.x + (p2.x - p0.x) / 6,
        p1.y + (p2.y - p0.y) / 6,
        p2.x - (p3.x - p1.x) / 6,
        p2.y - (p3.y - p1.y) / 6,
        p2.x,
        p2.y,
      );
    }

    ctx.lineTo(simRight, bodyBottom);
    ctx.lineTo(simLeft, bodyBottom);
    ctx.closePath();
    ctx.fillStyle = "#00ccff";
    ctx.fill();

    ctx.restore();
  }
  //End of: Fluid Wave Simulation Function

  // End of Fluid Dynamics Simulation Section

  function syncControls(toggle, grid) {
    const controls = toggle.closest(".background-effects-controls");
    if (!controls) return;

    const cosmicGrid = controls.querySelector(".background-effects-grid");
    const earthGrid = controls.querySelector(".background-earth-effects-grid");
    const fluidGrid = controls.querySelector(".background-fluid-effects-grid");
    const cosmicToggle = controls.querySelector(".background-effects-toggle");
    const earthToggle = controls.querySelector(
      ".background-effects-earth-toggle",
    );
    const fluidToggle = controls.querySelector(
      ".background-effects-fluid-toggle",
    );
    const cosmicSound = controls.querySelector(
      ".background-effects-cosmic-toggle",
    );
    const earthSound = controls.querySelector(
      ".background-effects-earth-sound-toggle",
    );
    const fluidSound = controls.querySelector(
      ".background-effects-fluid-sound-toggle",
    );

    const cosmicActive = activeCategory === "cosmic";
    const earthActive = activeCategory === "earth";
    const fluidActive = activeCategory === "fluid";

    cosmicToggle.setAttribute("aria-checked", String(cosmicActive));
    earthToggle.setAttribute("aria-checked", String(earthActive));
    fluidToggle.setAttribute("aria-checked", String(fluidActive));

    cosmicGrid.hidden = !cosmicActive;
    cosmicSound.hidden = !cosmicActive;
    earthGrid.hidden = !earthActive;
    earthSound.hidden = !earthActive;
    fluidGrid.hidden = !fluidActive;
    fluidSound.hidden = !fluidActive;

    for (const button of cosmicGrid.querySelectorAll(
      ".background-effect-button",
    )) {
      const selectedButton = cosmicActive && button.dataset.effect === selected;
      button.classList.toggle("active", selectedButton);
      button.setAttribute("aria-pressed", String(selectedButton));
    }

    for (const button of earthGrid.querySelectorAll(
      ".background-earth-effect-button",
    )) {
      const selectedButton = earthActive && button.dataset.effect === selected;
      button.classList.toggle("active", selectedButton);
      button.setAttribute("aria-pressed", String(selectedButton));
    }

    for (const button of fluidGrid.querySelectorAll(
      ".background-fluid-effect-button",
    )) {
      const selectedButton = fluidActive && button.dataset.effect === selected;
      button.classList.toggle("active", selectedButton);
      button.setAttribute("aria-pressed", String(selectedButton));
    }

    syncCosmicAudio();
    syncEarthAudio();
    syncFluidAudio();
  }

  function syncEarthAudio() {
    const earthSoundToggle = document.querySelector(
      ".background-effects-earth-sound-toggle",
    );
    if (earthSoundToggle) {
      earthSoundToggle.setAttribute("aria-pressed", String(earthSoundEnabled));
      earthSoundToggle.setAttribute(
        "aria-label",
        `Turn earth sound ${earthSoundEnabled ? "off" : "on"}`,
      );
      earthSoundToggle.title = `Turn earth sound ${earthSoundEnabled ? "off" : "on"}`;
      const label = earthSoundToggle.lastElementChild;
      if (label)
        label.textContent = `Earth sound: ${earthSoundEnabled ? "on" : "off"}`;
    }

    if (enabled && earthSoundEnabled) {
      if (earthAudio.paused) {
        earthAudio.play().catch((error) => {
          console.warn("Unable to play earth background sound.", error);
        });
      }
    } else {
      earthAudio.pause();
      earthAudio.currentTime = 0;
    }
  }

  function syncCosmicAudio() {
    const cosmicToggle = document.querySelector(
      ".background-effects-cosmic-toggle",
    );
    if (cosmicToggle) {
      cosmicToggle.setAttribute("aria-pressed", String(cosmicSoundEnabled));
      cosmicToggle.setAttribute(
        "aria-label",
        `Turn cosmic sound ${cosmicSoundEnabled ? "off" : "on"}`,
      );
      cosmicToggle.title = `Turn cosmic sound ${cosmicSoundEnabled ? "off" : "on"}`;
      const label = cosmicToggle.lastElementChild;
      if (label)
        label.textContent = `Cosmic sound: ${cosmicSoundEnabled ? "on" : "off"}`;
    }

    if (enabled && cosmicSoundEnabled) {
      if (cosmicAudio.paused) {
        cosmicAudio.play().catch((error) => {
          console.warn("Unable to play cosmic background sound.", error);
        });
      }
    } else {
      cosmicAudio.pause();
      cosmicAudio.currentTime = 0;
    }
  }

  function syncFluidAudio() {
    const fluidToggle = document.querySelector(
      ".background-effects-fluid-sound-toggle",
    );
    if (fluidToggle) {
      fluidToggle.setAttribute("aria-pressed", String(fluidSoundEnabled));
      fluidToggle.setAttribute(
        "aria-label",
        `Turn fluid sound ${fluidSoundEnabled ? "off" : "on"}`,
      );
      fluidToggle.title = `Turn fluid sound ${fluidSoundEnabled ? "off" : "on"}`;
      const label = fluidToggle.lastElementChild;
      if (label)
        label.textContent = `Fluid sound: ${fluidSoundEnabled ? "on" : "off"}`;
    }

    if (enabled && fluidSoundEnabled) {
      if (fluidAudio.paused) {
        fluidAudio.play().catch((error) => {
          console.warn("Unable to play fluid background sound.", error);
        });
      }
    } else {
      fluidAudio.pause();
      fluidAudio.currentTime = 0;
    }
  }
  //Cosmic Effects, Earth Effects and Fluid Effects Controls
  function injectControls() {
    const host = document.querySelector(".lamp-only-settings");
    if (!host || host.querySelector(".background-effects-controls")) return;

    const controls = document.createElement("section");
    controls.className = "background-effects-controls";
    controls.innerHTML = `
      <div class="section-label">✨Cosmic Effects</div>
      <button class="background-effects-toggle" type="button" role="switch" aria-checked="false">
        <span class="background-effects-toggle-track" aria-hidden="true"></span>
        <span>☄️Cosmic Effect</span>
      </button>

      <button class="plasma-fx-audio-toggle background-effects-cosmic-toggle" type="button"
        aria-pressed="false" aria-label="Turn cosmic sound on" title="Turn cosmic sound on" hidden>
        <span class="plasma-fx-audio-icon" aria-hidden="true">🎵</span>
        <span>Cosmic sound: off</span>
      </button>

      <div class="background-effects-grid" hidden></div>

     <div class="section-label">🌏Earth Effects</div>
      <button class="background-effects-earth-toggle" type="button" role="switch" aria-checked="false">
        <span class="background-effects-earth-toggle-track" aria-hidden="true"></span>
        <span>🌪️Earth Effect</span>
      </button>
      
      <button class="plasma-fx-audio-toggle background-effects-earth-sound-toggle" type="button"
        aria-pressed="false" aria-label="Turn earth sound on" title="Turn earth sound on" hidden>
        <span class="plasma-fx-audio-icon" aria-hidden="true">🎵</span>
        <span>Earth sound: off</span>
      </button>
   
      <div class="background-earth-effects-grid" hidden></div>
 
      <div class="section-label">💦Fluid Effects</div>  
      <button class="background-effects-fluid-toggle" type="button" role="switch" aria-checked="false">
        <span class="background-effects-fluid-toggle-track" aria-hidden="true"></span>
        <span>💦Fluid Effects</span> 
      </button>
      
      <button class="plasma-fx-audio-toggle background-effects-fluid-sound-toggle" type="button"
        aria-pressed="false" aria-label="Turn fluid sound on" title="Turn fluid sound on" hidden>
        <span class="plasma-fx-audio-icon" aria-hidden="true">🎵</span>
        <span>Fluid sound: off</span>
        </button>

       <div class="background-fluid-effects-grid" hidden></div>
     
    `;
    host.appendChild(controls);

    const toggle = controls.querySelector(".background-effects-toggle");
    const cosmicToggle = controls.querySelector(
      ".background-effects-cosmic-toggle",
    );

    const earthToggle = controls.querySelector(
      ".background-effects-earth-toggle",
    );
    const earthSoundToggle = controls.querySelector(
      ".background-effects-earth-sound-toggle",
    );

    const fluidToggle = controls.querySelector(
      ".background-effects-fluid-toggle",
    );

    const fluidSoundToggle = controls.querySelector(
      ".background-effects-fluid-sound-toggle",
    );
    const grid = controls.querySelector(".background-effects-grid");
    for (const [id, name] of EFFECTS) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "background-effect-button";
      button.dataset.effect = id;
      const thumbnail = document.createElement("img");
      thumbnail.className = "background-effect-thumbnail";
      thumbnail.alt = "";
      thumbnail.loading = "lazy";
      thumbnail.src = moduleUrl
        ? new URL(`thumbnails/${id}.svg`, moduleUrl).href
        : `background-effects/thumbnails/${id}.svg`;
      const label = document.createElement("span");
      label.className = "background-effect-name";
      label.textContent = name;
      button.append(thumbnail, label);
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        selected = id;
        activeCategory = "cosmic";
        enabled = true;
        save();
        syncControls(toggle, grid);
      });
      grid.appendChild(button);
    }

    const earthgrid = controls.querySelector(".background-earth-effects-grid");
    for (const [id, name] of EARTHEFFECTS) {
      const earthbutton = document.createElement("button");
      earthbutton.type = "button";
      earthbutton.className = "background-earth-effect-button";
      earthbutton.dataset.effect = id;
      const thumbnail = document.createElement("img");
      thumbnail.className = "background-effect-thumbnail";
      thumbnail.alt = "";
      thumbnail.loading = "lazy";
      thumbnail.src = moduleUrl
        ? new URL(`thumbnails/${id}.svg`, moduleUrl).href
        : `background-effects/thumbnails/${id}.svg`;
      const label = document.createElement("span");
      label.className = "background-effect-name";
      label.textContent = name;
      earthbutton.append(thumbnail, label);
      earthbutton.setAttribute("aria-pressed", "false");
      earthbutton.addEventListener("click", () => {
        selected = id;
        activeCategory = "earth";
        enabled = true;
        save();
        syncControls(toggle, grid);
      });
      earthgrid.appendChild(earthbutton);
    }

    const fluidgrid = controls.querySelector(".background-fluid-effects-grid");
    for (const [id, name] of FLUIDEFFECTS) {
      const fluidbutton = document.createElement("button");
      fluidbutton.type = "button";
      fluidbutton.className = "background-fluid-effect-button";
      fluidbutton.dataset.effect = id;
      const thumbnail = document.createElement("img");
      thumbnail.className = "background-effect-thumbnail";
      thumbnail.alt = "";
      thumbnail.loading = "lazy";
      thumbnail.src = moduleUrl
        ? new URL(`thumbnails/${id}.svg`, moduleUrl).href
        : `background-effects/thumbnails/${id}.svg`;
      const label = document.createElement("span");
      label.className = "background-effect-name";
      label.textContent = name;
      fluidbutton.append(thumbnail, label);
      fluidbutton.setAttribute("aria-pressed", "false");
      fluidbutton.addEventListener("click", () => {
        selected = id;
        activeCategory = "fluid";
        enabled = true;
        save();
        syncControls(toggle, grid);
      });
      fluidgrid.appendChild(fluidbutton);
    }

    toggle.addEventListener("click", () => {
      // REMOVE THIS IF THERE IS A PROBLEM
      activeCategory = activeCategory === "cosmic" ? null : "cosmic";
      enabled = activeCategory !== null;

      // ADD THIS BACK IN IF THERE IS A PROBLEM
      // enabled = !enabled;

      backgroundEffectToggleAudio.currentTime = 0;
      backgroundEffectToggleAudio.play().catch((error) => {
        console.warn(
          "Unable to play the background effect toggle sound.",
          error,
        );
      });
      save();
      syncControls(toggle, grid);
    });

    earthToggle.addEventListener("click", () => {
      // REMOVE THIS IF THERE IS A PROBLEM
      activeCategory = activeCategory === "earth" ? null : "earth";
      enabled = activeCategory !== null;

      // ADD THIS BACK IN IF THERE IS A PROBLEM
      // enabled = !enabled;

      earthToggleAudio.currentTime = 0;
      earthToggleAudio.play().catch((error) => {
        console.warn("Unable to play earth effect toggle sound.", error);
      });
      save();
      syncControls(toggle, grid);
    });

    cosmicToggle.addEventListener("click", () => {
      if (!enabled) return;
      cosmicSoundEnabled = !cosmicSoundEnabled;
      cosmicToggleAudio.currentTime = 0;
      cosmicToggleAudio.play().catch((error) => {
        console.warn("Unable to play cosmic sound toggle effect.", error);
      });
      syncControls(toggle, grid);
    });

    earthSoundToggle.addEventListener("click", () => {
      if (!enabled) return;
      earthSoundEnabled = !earthSoundEnabled;
      earthToggleAudio.currentTime = 0;
      earthToggleAudio.play().catch((error) => {
        console.warn("Unable to play earth sound toggle effect.", error);
      });
      syncControls(toggle, grid);
    });

    addHoverBurst(toggle);
    addHoverBurst(earthToggle);
    fluidToggle.addEventListener("click", () => {
      activeCategory = activeCategory === "fluid" ? null : "fluid";
      enabled = activeCategory !== null;

      fluidToggleAudio.currentTime = 0;
      fluidToggleAudio.play().catch((error) => {
        console.warn("Unable to play fluid effect toggle sound.", error);
      });

      save();
      syncControls(toggle, grid);
    });

    fluidSoundToggle.addEventListener("click", () => {
      if (!enabled || activeCategory !== "fluid") return;

      fluidSoundEnabled = !fluidSoundEnabled;
      fluidToggleAudio.currentTime = 0;
      fluidToggleAudio.play().catch((error) => {
        console.warn("Unable to play fluid sound toggle effect.", error);
      });

      syncControls(toggle, grid);
    });
  }

  let hoverParticleLayer = null;

  function getHoverParticleLayer() {
    if (hoverParticleLayer) return hoverParticleLayer;
    hoverParticleLayer = document.createElement("div");
    hoverParticleLayer.style.cssText =
      "position:fixed; inset:0; overflow:visible; z-index:5002; pointer-events:none;";
    document.body.appendChild(hoverParticleLayer);
    return hoverParticleLayer;
  }

  function burstBackgroundEffectParticles(toggle) {
    if (!toggle || toggle.matches(":disabled")) return;
    const bounds = toggle.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;
    const layer = getHoverParticleLayer();
    const shades = ["#ffffff", "#d7d9df", "#aeb2bb", "#ededf0"];

    for (let i = 0; i < 18; i += 1) {
      const particle = document.createElement("div");
      const size = 4 + Math.floor(seededRandom(i + 900) * 7);
      const angle = seededRandom(i + 920) * Math.PI * 2;
      const distance = 28 + seededRandom(i + 940) * 58;
      particle.className = "background-effect-hover-particle";
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = "0";
      particle.style.top = "0";
      particle.style.background = shades[i % shades.length];
      particle.style.opacity = "0";
      layer.appendChild(particle);

      if (window.gsap) {
        window.gsap.set(particle, {
          x: centerX,
          y: centerY,
          xPercent: -50,
          yPercent: -50,
          force3D: true,
          opacity: 0.9,
        });
        window.gsap.to(particle, {
          x: centerX + Math.cos(angle) * distance,
          y: centerY + Math.sin(angle) * distance,
          opacity: 0,
          scale: 0.35,
          duration: 0.55 + seededRandom(i + 960) * 0.35,
          ease: "power2.out",
          onComplete: () => particle.remove(),
        });
      } else {
        particle
          .animate(
            [
              {
                transform: `translate(${centerX}px, ${centerY}px) scale(1)`,
                opacity: 0.9,
              },
              {
                transform: `translate(${centerX + Math.cos(angle) * distance}px, ${centerY + Math.sin(angle) * distance}px) scale(.35)`,
                opacity: 0,
              },
            ],
            {
              duration: 550 + seededRandom(i + 960) * 350,
              easing: "cubic-bezier(.22,.61,.36,1)",
              fill: "forwards",
            },
          )
          .finished.finally(() => particle.remove());
      }
    }
  }

  function addHoverBurst(toggle) {
    toggle.addEventListener("pointerenter", () =>
      burstBackgroundEffectParticles(toggle),
    );
  }

  function init() {
    const linkId = "lava-lamp-background-effects-css";
    if (!document.getElementById(linkId)) {
      const link = document.createElement("link");
      link.id = linkId;
      link.rel = "stylesheet";
      link.href = moduleUrl
        ? new URL("background-effects.css", moduleUrl).href
        : "background-effects/background-effects.css";
      document.head.appendChild(link);
    }
    injectControls();
  }

  const api = {
    isEnabled: () => enabled,
    draw,
  };
  window.LavaLampBackgroundEffects = api;

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
