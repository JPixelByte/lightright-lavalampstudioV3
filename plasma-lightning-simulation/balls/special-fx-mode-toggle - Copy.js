(() => {
  const app = document.querySelector(".app");
  const physicsModeSwitch = document.getElementById("physics-mode-switch");
  const fxModeSwitch = document.getElementById("special-fx-mode-switch");
  const ballModeSwitch = document.getElementById("plasma-lightning-mode-switch");
  const fxAudioToggle = document.getElementById("plasma-fx-audio-toggle");
  const fxNote = document.querySelector(".plasma-lightning-mode-note");
  const lightningToggleAudio = new Audio("./soundeffects/thunder.mp3");
  const plasmaToggleAudio = new Audio("./soundeffects/plasma.mp3");
  const fxAmbientAudio = {
    plasma: new Audio("./soundeffects/virtual_vibes-electric-shock.mp3"),
    lightning: new Audio("./soundeffects/sparksfly6.mp3"),
  };
  let previousRenderer = "classic";
  let fxAmbientEnabled = false;
  let fxAmbientRequest = 0;
  Object.values(fxAmbientAudio).forEach(sound => {
    sound.loop = true;
    sound.volume = 0.35;
  });

  function setFxAudioButtonState(isPlaying) {
    fxAudioToggle.setAttribute("aria-pressed", String(isPlaying));
    fxAudioToggle.setAttribute(
      "aria-label",
      `Turn electricity sound ${isPlaying ? "off" : "on"}`,
    );
    fxAudioToggle.title = `Turn electricity sound ${isPlaying ? "off" : "on"}`;
    fxAudioToggle.lastElementChild.textContent = `Electricity sound: ${isPlaying ? "on" : "off"}`;
  }

  function stopFxAmbientAudio() {
    fxAmbientRequest += 1;
    fxAmbientEnabled = false;
    Object.values(fxAmbientAudio).forEach(sound => {
      sound.pause();
      sound.currentTime = 0;
    });
    setFxAudioButtonState(false);
  }

  function playFxAmbientAudio(mode) {
    const sound = fxAmbientAudio[mode];
    const request = ++fxAmbientRequest;
    sound.currentTime = 0;
    return sound.play().then(() => {
      if (
        request !== fxAmbientRequest ||
        !fxAmbientEnabled ||
        fxModeSwitch.getAttribute("aria-checked") !== "true" ||
        currentBallMode() !== mode
      ) {
        sound.pause();
        sound.currentTime = 0;
        return;
      }
      setFxAudioButtonState(true);
    }).catch(error => {
      if (request !== fxAmbientRequest) return;
      stopFxAmbientAudio();
      console.warn(`Unable to play the ${mode} ball electricity sound.`, error);
    });
  }

  function playBallSound(mode) {
    const sound = mode === "lightning" ? lightningToggleAudio : plasmaToggleAudio;
    sound.currentTime = 0;
    sound.play().catch(error => {
      console.warn(`Unable to play ${mode} ball mode sound.`, error);
    });
  }

  function dispatchPhysicsMode(active) {
    return window.dispatchEvent(new CustomEvent("physicsmodechange", {
      cancelable: true,
      detail: { active },
    }));
  }

  function dispatchFxMode(active, mode) {
    return window.dispatchEvent(new CustomEvent("plasmafxchange", {
      cancelable: true,
      detail: { active, mode },
    }));
  }

  function dispatchFxState(active, mode) {
    window.dispatchEvent(new CustomEvent("plasmafxstatechange", {
      detail: { active, mode },
    }));
  }

  function setPhysicsSwitchState(active) {
    physicsModeSwitch.setAttribute("aria-checked", String(active));
    physicsModeSwitch.setAttribute(
      "aria-label",
      `Switch to ${active ? "classic lava lamp" : "Physics Simulation"} mode`,
    );
    physicsModeSwitch.title = active
      ? "Switch to classic lava lamp"
      : "Switch to Paper.js simulation";
    document.querySelector(".physics-mode-note").textContent = active
      ? "Paper.js simulation · GUI controls active"
      : "Classic lamp active · its controls are unchanged";
  }

  function currentBallMode() {
    return ballModeSwitch.getAttribute("aria-checked") === "true"
      ? "lightning"
      : "plasma";
  }

  function updateFxNote(mode, renderer) {
    const ballName = mode === "lightning" ? "Lightning Ball" : "Plasma Ball";
    const savedMode = renderer === "paper" ? "Physics Simulation" : "classic lamp";
    fxNote.textContent = `${ballName} active · ${savedMode} will return when FX is turned off`;
  }

  fxModeSwitch.addEventListener("click", () => {
    const enteringFxMode = fxModeSwitch.getAttribute("aria-checked") !== "true";
    const mode = currentBallMode();

    if (enteringFxMode) {
      const sourceRenderer = app.dataset.renderer === "paper" ? "paper" : "classic";
      if (sourceRenderer === "paper" && !dispatchPhysicsMode(false)) return;

      if (!dispatchFxMode(true, mode)) {
        if (sourceRenderer === "paper") dispatchPhysicsMode(true);
        fxNote.textContent = "Special FX could not start; your current lamp mode is unchanged";
        console.error("Plasma/Lightning renderer could not start.");
        return;
      }

      previousRenderer = sourceRenderer;
      app.dataset.renderer = mode;
      fxModeSwitch.setAttribute("aria-checked", "true");
      fxModeSwitch.setAttribute("aria-label", "Disable Special FX mode");
      fxModeSwitch.title = "Restore the lamp mode that was active before FX";
      physicsModeSwitch.disabled = true;
      ballModeSwitch.disabled = false;
      fxAudioToggle.hidden = false;
      playBallSound(mode);
      updateFxNote(mode, previousRenderer);
      dispatchFxState(true, mode);
      return;
    }

    if (!dispatchFxMode(false, mode)) return;
    if (previousRenderer === "paper" && !dispatchPhysicsMode(true)) {
      dispatchFxMode(true, mode);
      fxNote.textContent = "Physics Simulation could not resume; Special FX remains active";
      console.error("Physics Simulation could not be restored after Special FX.");
      return;
    }

    app.dataset.renderer = previousRenderer;
    fxModeSwitch.setAttribute("aria-checked", "false");
    fxModeSwitch.setAttribute("aria-label", "Enable Special FX mode");
    fxModeSwitch.title = "Enable Plasma or Lightning Ball mode";
    physicsModeSwitch.disabled = false;
    ballModeSwitch.disabled = true;
    fxAudioToggle.hidden = true;
    stopFxAmbientAudio();
    playBallSound(mode);
    setPhysicsSwitchState(previousRenderer === "paper");
    fxNote.textContent = "FX off · your current lamp mode is unchanged";
    dispatchFxState(false, mode);
  });

  ballModeSwitch.addEventListener("click", () => {
    if (fxModeSwitch.getAttribute("aria-checked") !== "true") return;

    const mode = currentBallMode() === "plasma" ? "lightning" : "plasma";
    if (!dispatchFxMode(true, mode)) {
      fxNote.textContent = "Could not switch ball effects; the current effect remains active";
      console.error(`Unable to switch to ${mode} ball mode.`);
      return;
    }

    ballModeSwitch.setAttribute("aria-checked", String(mode === "lightning"));
    ballModeSwitch.setAttribute(
      "aria-label",
      `Switch to ${mode === "lightning" ? "Plasma" : "Lightning"} Ball`,
    );
    ballModeSwitch.title = `Switch to ${mode === "lightning" ? "Plasma" : "Lightning"} Ball`;
    app.dataset.renderer = mode;
    playBallSound(mode);
    if (fxAmbientEnabled) {
      Object.values(fxAmbientAudio).forEach(sound => {
        sound.pause();
        sound.currentTime = 0;
      });
      playFxAmbientAudio(mode);
    }
    updateFxNote(mode, previousRenderer);
    dispatchFxState(true, mode);
  });

  fxAudioToggle.addEventListener("click", () => {
    if (fxModeSwitch.getAttribute("aria-checked") !== "true") return;
    if (fxAmbientEnabled) {
      stopFxAmbientAudio();
      return;
    }

    fxAmbientEnabled = true;
    fxAudioToggle.disabled = true;
    playFxAmbientAudio(currentBallMode()).finally(() => {
      fxAudioToggle.disabled = false;
    });
  });
})();
