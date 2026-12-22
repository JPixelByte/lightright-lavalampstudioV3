const plasmaLightningModeSwitch = document.querySelector(".plasma-lightning-mode-switch");

const lightningToggleAudio = new Audio();
lightningToggleAudio.src = "./soundeffects/thunder.mp3";

const plasmaToggleAudio = new Audio();
plasmaToggleAudio.src = "./soundeffects/plasma.mp3";


function playLightningToggleSound() {
 lightningToggleAudio.currentTime = 0; // Reset to the beginning
  lightningToggleAudio.play().catch((error) => {
    console.warn("Unable to play physics toggle sound.", error);
  });
}

function playPlasmaToggleSound() {
 plasmaToggleAudio.currentTime = 0; // Reset to the beginning
  plasmaToggleAudio.play().catch((error) => {
    console.warn("Unable to play physics toggle sound.", error);
  });
}

if (plasmaLightningModeSwitch) {
 plasmaLightningModeSwitch.addEventListener("click", () => {
    const isPlasmaLightningMode = plasmaLightningModeSwitch.getAttribute("aria-checked") === "true";
    const enteringPlasmaLightningMode = !isPlasmaLightningMode;
    const note = document.querySelector(".plasma-lightning-mode-note");
    const app = document.querySelector(".app");

   
    playPlasmaToggleSound();

    if (enteringPlasmaLightningMode && !window.paper) {
      note.textContent = "Paper.js did not load; classic lamp remains active";
      console.error("Paper.js failed to load; renderer mode was not changed.");
      return;
    }

    const modeEvent = new CustomEvent("physicsmodechange", {
      cancelable: true,
      detail: { active: enteringPlasmaLightningMode },
    });
    if (!window.dispatchEvent(modeEvent)) return;

    plasmaLightningModeSwitch.setAttribute("aria-checked", String(enteringPlasmaLightningMode ));
    app.dataset.renderer = enteringPlasmaLightningMode ? "paper" : "classic";
    if (!enteringPlasmaLightningMode ) {
      document.getElementById("lampCanvas").style.removeProperty("visibility");
      document.getElementById("lampPowerToggle").style.removeProperty("visibility");
      document.getElementById("lampToggle").style.removeProperty("visibility");

      playLightningToggleSound();
    }
    plasmaLightningModeSwitch.setAttribute(
      "aria-label",
      `Switch to ${enteringPlasmaLightningMode ? "classic lava lamp" : "Physics Simulation"} mode`,
    );
    plasmaLightningModeSwitch.title = enteringPlasmaLightningMode 
      ? "Switch to classic lava lamp"
      : "Switch to Paper.js simulation";
    note.textContent = enteringPlasmaLightningMode 
      ? "Paper.js simulation · GUI controls active"
      : "Classic lamp active · its controls are unchanged";
  });
}
