(() => {
  "use strict";

  const moduleUrl = document.currentScript?.src || "";
  const shells = [
    ["classic", "Classic", "M31 18 C31 18 28 34 25 43 C21 54 18 72 18 89 L18 104 L64 104 L64 89 C64 72 61 54 57 43 C54 34 51 18 51 18 Z"],
    ["classic", "Classic Wide", "M27 18 C27 18 24 34 20 46 C16 58 12 75 12 90 L12 104 L70 104 L70 90 C70 75 66 58 62 46 C58 34 55 18 55 18 Z"],
    ["tall", "Tall Slim", "M35 18 C35 18 33 35 32 47 C31 61 28 77 28 89 L28 104 L54 104 L54 89 C54 77 51 61 50 47 C49 35 47 18 47 18 Z"],
    ["tall", "Tall Flared", "M29 18 C29 18 27 36 23 49 C19 62 19 80 23 104 L59 104 C63 80 63 62 59 49 C55 36 53 18 53 18 Z"],
    ["round", "Round", "M20 18 C20 18 19 33 17 46 C12 58 12 75 18 104 L64 104 C70 75 70 58 65 46 C63 33 62 18 62 18 Z"],
    ["round", "Wide Round", "M18 18 C18 18 15 34 12 48 C7 62 8 82 14 104 L68 104 C74 82 75 62 70 48 C67 34 64 18 64 18 Z"],
    ["tapered", "Tapered", "M28 18 C28 18 27 34 25 47 C23 62 20 83 16 104 L66 104 C62 83 59 62 57 47 C55 34 54 18 54 18 Z"],
    ["tapered", "Tapered Flare", "M34 18 C34 18 33 35 35 49 C38 64 44 82 50 104 L32 104 C38 82 44 64 47 49 C49 35 48 18 48 18 Z"],
    ["classic", "Classic Hourglass", "M31 18 C31 18 29 34 27 45 C24 55 24 66 30 104 L52 104 C58 66 58 55 55 45 C53 34 51 18 51 18 Z"],
    ["tall", "Tall Cylinder", "M33 18 C33 18 32 38 32 52 C32 70 32 88 32 104 L50 104 C50 88 50 70 50 52 C50 38 49 18 49 18 Z"],
    ["round", "Soft Round", "M22 18 C22 18 20 34 16 48 C12 62 13 82 20 104 L62 104 C69 82 70 62 66 48 C62 34 60 18 60 18 Z"],
    ["tapered", "Narrow Taper", "M38 18 C38 18 37 34 36 48 C35 64 33 84 29 104 L53 104 C49 84 47 64 46 48 C45 34 44 18 44 18 Z"],
  ];

  function addStyles() {
    if (document.getElementById("test-preset-library-css")) return;
    const link = document.createElement("link");
    link.id = "test-preset-library-css";
    link.rel = "stylesheet";
    link.href = new URL("preset-library.css", moduleUrl).href;
    document.head.appendChild(link);
  }

  function shellSvg(path) {
    return `
      <svg class="preset-shell-preview" viewBox="0 0 82 122" aria-hidden="true">
        <rect class="cap" x="23" y="8" width="36" height="12" rx="5"></rect>
        <path class="glass" d="${path}"></path>
        <rect class="cap" x="15" y="104" width="52" height="12" rx="5"></rect>
      </svg>
    `;
  }

  function init() {
    addStyles();
    const lampSettings = document.querySelector(".lamp-only-settings");
    if (!lampSettings || document.querySelector(".preset-library-trigger")) return;

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "preset-library-trigger";
    trigger.textContent = "Preset · Shell Library";
    lampSettings.appendChild(trigger);

    const modal = document.createElement("aside");
    modal.className = "preset-library-modal";
    modal.setAttribute("aria-label", "Shell preset library");
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = `
      <div class="preset-library-head">
        <div>
          <div class="preset-library-title">Preset Library</div>
          <div class="preset-library-subtitle">Glass shell containers</div>
        </div>
        <button class="preset-library-close" type="button" aria-label="Close shell preset library">×</button>
      </div>
      <div class="preset-library-grid"></div>
    `;
    document.querySelector(".app").appendChild(modal);

    const grid = modal.querySelector(".preset-library-grid");
    const shapeSelect = document.getElementById("shape");

    shells.forEach(([shape, name, path]) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "preset-shell-card";
      card.innerHTML = `${shellSvg(path)}<span class="preset-shell-name">${name}</span>`;
      card.addEventListener("click", () => {
        if (shapeSelect) {
          shapeSelect.value = shape;
          shapeSelect.dispatchEvent(new Event("change", { bubbles: true }));
        }
        grid.querySelectorAll(".preset-shell-card").forEach(item => item.classList.remove("active"));
        card.classList.add("active");
      });
      grid.appendChild(card);
    });

    const open = () => {
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      trigger.setAttribute("aria-expanded", "true");
    };
    const close = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      trigger.setAttribute("aria-expanded", "false");
      trigger.focus({ preventScroll: true });
    };

    trigger.setAttribute("aria-expanded", "false");
    trigger.addEventListener("click", open);
    modal.querySelector(".preset-library-close").addEventListener("click", close);
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && modal.classList.contains("open")) close();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

