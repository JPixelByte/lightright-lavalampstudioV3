(() => {
  const fxSettingsPanel = document.getElementById("plasmaFxSettings");
  const lampSettingsPanels = document.querySelectorAll(".lamp-only-settings");
  const physicsModeControls = document.querySelector(".physics-mode-controls");
  const streamerColorControl = document.getElementById("fxStreamerColor");
  const fillColorControl = document.getElementById("fxFillColor");
  const intensityControl = document.getElementById("fxIntensity");
  const amountControl = document.getElementById("fxAmount");
  const intensityValue = document.getElementById("fxIntensityValue");
  const amountValue = document.getElementById("fxAmountValue");
  const settingsTitle = document.getElementById("plasmaFxSettingsTitle");
  const moodsTitle = document.getElementById("fxCustomMoodsTitle");
  const moodsContainer = document.getElementById("fxCustomMoods");
  const saveMoodButton = document.getElementById("saveFxMood");
  const toast = document.getElementById("toast");
  const fxSettingsByMode = {
    plasma: {
      streamerColor: "#c2eeff",
      fillColor: "#121b3e",
      intensity: 100,
      amount: 13,
    },
    lightning: {
      streamerColor: "#fff8dc",
      fillColor: "#17121e",
      intensity: 100,
      amount: 9,
    },
  };
  const moodsStorageKey = "light-right.fx-custom-moods.v1";
  let activeMode = "plasma";
  let toastTimer;
  let customMoodsByMode = loadCustomMoods();

  function showFxToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 1800);
  }

  function isValidFxSettings(settings) {
    return settings && typeof settings === "object" &&
      /^#[0-9a-f]{6}$/i.test(settings.streamerColor) &&
      /^#[0-9a-f]{6}$/i.test(settings.fillColor) &&
      Number.isInteger(settings.intensity) && settings.intensity >= 0 && settings.intensity <= 150 &&
      Number.isInteger(settings.amount) && settings.amount >= 1 && settings.amount <= 30;
  }

  function isValidFxMood(mood) {
    return mood && typeof mood.name === "string" && mood.name.trim() &&
      isValidFxSettings(mood.settings);
  }

  function loadCustomMoods() {
    try {
      const saved = localStorage.getItem(moodsStorageKey);
      if (!saved) return { plasma: [], lightning: [] };
      const parsed = JSON.parse(saved);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new TypeError("Saved FX moods must be grouped by ball mode");
      }
      return {
        plasma: Array.isArray(parsed.plasma) ? parsed.plasma.filter(isValidFxMood).slice(0, 12) : [],
        lightning: Array.isArray(parsed.lightning) ? parsed.lightning.filter(isValidFxMood).slice(0, 12) : [],
      };
    } catch (error) {
      console.warn("Special FX moods could not be loaded:", error);
      showFxToast("Special FX moods could not be loaded from this browser");
      return { plasma: [], lightning: [] };
    }
  }

  function persistCustomMoods(moods) {
    try {
      localStorage.setItem(moodsStorageKey, JSON.stringify(moods));
      return true;
    } catch (error) {
      console.warn("Special FX moods could not be saved:", error);
      showFxToast("Special FX moods could not be saved in this browser");
      return false;
    }
  }

  function dispatchSettings(mode) {
    window.dispatchEvent(new CustomEvent("plasmafxsettingschange", {
      detail: { mode, settings: { ...fxSettingsByMode[mode] } },
    }));
  }

  function syncControls(settings) {
    streamerColorControl.value = settings.streamerColor;
    fillColorControl.value = settings.fillColor;
    intensityControl.value = String(settings.intensity);
    amountControl.value = String(settings.amount);
    intensityValue.textContent = `${settings.intensity}%`;
    amountValue.textContent = String(settings.amount);
  }

  function renderCustomMoods() {
    const moods = customMoodsByMode[activeMode];
    moodsContainer.replaceChildren();
    moodsTitle.textContent = `Custom ${activeMode === "plasma" ? "Plasma" : "Lightning"} Moods`;
    moodsContainer.setAttribute(
      "aria-label",
      `Saved ${activeMode === "plasma" ? "Plasma" : "Lightning"} moods`,
    );

    if (!moods.length) {
      const emptyMessage = document.createElement("div");
      emptyMessage.className = "custom-moods-empty";
      emptyMessage.textContent = "Your saved FX moods will appear here";
      moodsContainer.appendChild(emptyMessage);
      return;
    }

    moods.forEach((mood, index) => {
      const item = document.createElement("div");
      item.className = "custom-mood";

      const applyButton = document.createElement("button");
      applyButton.type = "button";
      applyButton.className = "preset-button custom-mood-button";
      applyButton.title = mood.name;
      const swatch = document.createElement("span");
      swatch.className = "fx-mood-swatch";
      swatch.style.backgroundColor = mood.settings.streamerColor;
      swatch.setAttribute("aria-hidden", "true");
      applyButton.append(swatch, document.createTextNode(mood.name));
      applyButton.addEventListener("click", () => {
        fxSettingsByMode[activeMode] = { ...mood.settings };
        syncControls(fxSettingsByMode[activeMode]);
        dispatchSettings(activeMode);
        showFxToast(`${mood.name} mood applied`);
      });

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "custom-mood-remove";
      removeButton.setAttribute("aria-label", `Remove ${mood.name}`);
      removeButton.title = `Remove ${mood.name}`;
      removeButton.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
      removeButton.addEventListener("click", () => {
        const remaining = customMoodsByMode[activeMode].filter((_, moodIndex) => moodIndex !== index);
        const updated = { ...customMoodsByMode, [activeMode]: remaining };
        if (!persistCustomMoods(updated)) return;
        customMoodsByMode = updated;
        renderCustomMoods();
        showFxToast(`${mood.name} mood removed`);
      });

      item.append(applyButton, removeButton);
      moodsContainer.appendChild(item);
    });
  }

  function saveCurrentMood() {
    const moods = customMoodsByMode[activeMode];
    if (moods.length >= 12) {
      showFxToast(`You can save up to 12 ${activeMode === "plasma" ? "Plasma" : "Lightning"} moods`);
      return;
    }

    const name = window.prompt(`Name this ${activeMode === "plasma" ? "Plasma" : "Lightning"} mood:`);
    if (name === null) return;
    const trimmedName = name.trim();
    if (!trimmedName) {
      showFxToast("Enter a name to save this mood");
      return;
    }

    const mood = {
      name: trimmedName,
      settings: { ...fxSettingsByMode[activeMode] },
    };
    const updated = {
      ...customMoodsByMode,
      [activeMode]: [...moods, mood],
    };
    if (!persistCustomMoods(updated)) return;
    customMoodsByMode = updated;
    renderCustomMoods();
    showFxToast(`${trimmedName} mood saved`);
  }

  function setActiveMode(active, mode) {
    activeMode = mode === "lightning" ? "lightning" : "plasma";
    fxSettingsPanel.hidden = !active;
    lampSettingsPanels.forEach(panel => {
      panel.hidden = active;
    });
    physicsModeControls.hidden = active;
    if (!active) return;

    settingsTitle.textContent = `${activeMode === "plasma" ? "Plasma" : "Lightning"} Ball appearance`;
    syncControls(fxSettingsByMode[activeMode]);
    renderCustomMoods();
    dispatchSettings(activeMode);
  }

  streamerColorControl.addEventListener("input", () => {
    fxSettingsByMode[activeMode].streamerColor = streamerColorControl.value;
    dispatchSettings(activeMode);
  });
  fillColorControl.addEventListener("input", () => {
    fxSettingsByMode[activeMode].fillColor = fillColorControl.value;
    dispatchSettings(activeMode);
  });
  intensityControl.addEventListener("input", () => {
    fxSettingsByMode[activeMode].intensity = Number(intensityControl.value);
    intensityValue.textContent = `${intensityControl.value}%`;
    dispatchSettings(activeMode);
  });
  amountControl.addEventListener("input", () => {
    fxSettingsByMode[activeMode].amount = Number(amountControl.value);
    amountValue.textContent = amountControl.value;
    dispatchSettings(activeMode);
  });
  saveMoodButton.addEventListener("click", saveCurrentMood);
  window.addEventListener("plasmafxstatechange", event => {
    setActiveMode(event.detail.active, event.detail.mode);
  });

  syncControls(fxSettingsByMode.plasma);
  renderCustomMoods();
  dispatchSettings("plasma");
  dispatchSettings("lightning");
})();
