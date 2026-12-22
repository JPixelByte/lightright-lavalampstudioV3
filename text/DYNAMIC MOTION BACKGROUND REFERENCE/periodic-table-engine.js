"use strict";

/* Embedded data: atomic number, symbol, name, mass value, Pauling EN.
       A null electronegativity means no routinely reported Pauling value. */
const raw = `
1|H|Hydrogen|1.008|2.20
2|He|Helium|4.002602|
3|Li|Lithium|6.94|0.98
4|Be|Beryllium|9.0121831|1.57
5|B|Boron|10.81|2.04
6|C|Carbon|12.011|2.55
7|N|Nitrogen|14.007|3.04
8|O|Oxygen|15.999|3.44
9|F|Fluorine|18.998403163|3.98
10|Ne|Neon|20.1797|
11|Na|Sodium|22.98976928|0.93
12|Mg|Magnesium|24.305|1.31
13|Al|Aluminium|26.9815385|1.61
14|Si|Silicon|28.085|1.90
15|P|Phosphorus|30.973761998|2.19
16|S|Sulfur|32.06|2.58
17|Cl|Chlorine|35.45|3.16
18|Ar|Argon|39.948|
19|K|Potassium|39.0983|0.82
20|Ca|Calcium|40.078|1.00
21|Sc|Scandium|44.955908|1.36
22|Ti|Titanium|47.867|1.54
23|V|Vanadium|50.9415|1.63
24|Cr|Chromium|51.9961|1.66
25|Mn|Manganese|54.938044|1.55
26|Fe|Iron|55.845|1.83
27|Co|Cobalt|58.933194|1.88
28|Ni|Nickel|58.6934|1.91
29|Cu|Copper|63.546|1.90
30|Zn|Zinc|65.38|1.65
31|Ga|Gallium|69.723|1.81
32|Ge|Germanium|72.630|2.01
33|As|Arsenic|74.921595|2.18
34|Se|Selenium|78.971|2.55
35|Br|Bromine|79.904|2.96
36|Kr|Krypton|83.798|3.00
37|Rb|Rubidium|85.4678|0.82
38|Sr|Strontium|87.62|0.95
39|Y|Yttrium|88.90584|1.22
40|Zr|Zirconium|91.224|1.33
41|Nb|Niobium|92.90637|1.60
42|Mo|Molybdenum|95.95|2.16
43|Tc|Technetium|[97]|
44|Ru|Ruthenium|101.07|2.20
45|Rh|Rhodium|102.90550|2.28
46|Pd|Palladium|106.42|2.20
47|Ag|Silver|107.8682|1.93
48|Cd|Cadmium|112.414|1.69
49|In|Indium|114.818|1.78
50|Sn|Tin|118.710|1.96
51|Sb|Antimony|121.760|2.05
52|Te|Tellurium|127.60|2.10
53|I|Iodine|126.90447|2.66
54|Xe|Xenon|131.293|2.60
55|Cs|Caesium|132.90545196|0.79
56|Ba|Barium|137.327|0.89
57|La|Lanthanum|138.90547|1.10
58|Ce|Cerium|140.116|1.12
59|Pr|Praseodymium|140.90766|1.13
60|Nd|Neodymium|144.242|1.14
61|Pm|Promethium|[145]|
62|Sm|Samarium|150.36|1.17
63|Eu|Europium|151.964|1.20
64|Gd|Gadolinium|157.25|1.20
65|Tb|Terbium|158.92535|1.10
66|Dy|Dysprosium|162.500|1.22
67|Ho|Holmium|164.93033|1.23
68|Er|Erbium|167.259|1.24
69|Tm|Thulium|168.93422|1.25
70|Yb|Ytterbium|173.045|1.10
71|Lu|Lutetium|174.9668|1.27
72|Hf|Hafnium|178.49|1.30
73|Ta|Tantalum|180.94788|1.50
74|W|Tungsten|183.84|2.36
75|Re|Rhenium|186.207|1.90
76|Os|Osmium|190.23|2.20
77|Ir|Iridium|192.217|2.20
78|Pt|Platinum|195.084|2.28
79|Au|Gold|196.966569|2.54
80|Hg|Mercury|200.592|2.00
81|Tl|Thallium|204.38|1.62
82|Pb|Lead|207.2|2.33
83|Bi|Bismuth|208.98040|2.02
84|Po|Polonium|[209]|2.00
85|At|Astatine|[210]|2.20
86|Rn|Radon|[222]|
87|Fr|Francium|[223]|0.70
88|Ra|Radium|[226]|0.90
89|Ac|Actinium|[227]|1.10
90|Th|Thorium|232.0377|1.30
91|Pa|Protactinium|231.03588|1.50
92|U|Uranium|238.02891|1.38
93|Np|Neptunium|[237]|1.36
94|Pu|Plutonium|[244]|1.28
95|Am|Americium|[243]|1.30
96|Cm|Curium|[247]|1.30
97|Bk|Berkelium|[247]|1.30
98|Cf|Californium|[251]|1.30
99|Es|Einsteinium|[252]|1.30
100|Fm|Fermium|[257]|
101|Md|Mendelevium|[258]|
102|No|Nobelium|[259]|
103|Lr|Lawrencium|[266]|
104|Rf|Rutherfordium|[267]|
105|Db|Dubnium|[268]|
106|Sg|Seaborgium|[269]|
107|Bh|Bohrium|[270]|
108|Hs|Hassium|[277]|
109|Mt|Meitnerium|[278]|
110|Ds|Darmstadtium|[281]|
111|Rg|Roentgenium|[282]|
112|Cn|Copernicium|[285]|
113|Nh|Nihonium|[286]|
114|Fl|Flerovium|[289]|
115|Mc|Moscovium|[290]|
116|Lv|Livermorium|[293]|
117|Ts|Tennessine|[294]|
118|Og|Oganesson|[294]|
`.trim();

const names = [
  "Hydrogen",
  "Helium",
  "Lithium",
  "Beryllium",
  "Boron",
  "Carbon",
  "Nitrogen",
  "Oxygen",
  "Fluorine",
  "Neon",
  "Sodium",
  "Magnesium",
  "Aluminium",
  "Silicon",
  "Phosphorus",
  "Sulfur",
  "Chlorine",
  "Argon",
  "Potassium",
  "Calcium",
  "Scandium",
  "Titanium",
  "Vanadium",
  "Chromium",
  "Manganese",
  "Iron",
  "Cobalt",
  "Nickel",
  "Copper",
  "Zinc",
  "Gallium",
  "Germanium",
  "Arsenic",
  "Selenium",
  "Bromine",
  "Krypton",
  "Rubidium",
  "Strontium",
  "Yttrium",
  "Zirconium",
  "Niobium",
  "Molybdenum",
  "Technetium",
  "Ruthenium",
  "Rhodium",
  "Palladium",
  "Silver",
  "Cadmium",
  "Indium",
  "Tin",
  "Antimony",
  "Tellurium",
  "Iodine",
  "Xenon",
  "Caesium",
  "Barium",
  "Lanthanum",
  "Cerium",
  "Praseodymium",
  "Neodymium",
  "Promethium",
  "Samarium",
  "Europium",
  "Gadolinium",
  "Terbium",
  "Dysprosium",
  "Holmium",
  "Erbium",
  "Thulium",
  "Ytterbium",
  "Lutetium",
  "Hafnium",
  "Tantalum",
  "Tungsten",
  "Rhenium",
  "Osmium",
  "Iridium",
  "Platinum",
  "Gold",
  "Mercury",
  "Thallium",
  "Lead",
  "Bismuth",
  "Polonium",
  "Astatine",
  "Radon",
  "Francium",
  "Radium",
  "Actinium",
  "Thorium",
  "Protactinium",
  "Uranium",
  "Neptunium",
  "Plutonium",
  "Americium",
  "Curium",
  "Berkelium",
  "Californium",
  "Einsteinium",
  "Fermium",
  "Mendelevium",
  "Nobelium",
  "Lawrencium",
  "Rutherfordium",
  "Dubnium",
  "Seaborgium",
  "Bohrium",
  "Hassium",
  "Meitnerium",
  "Darmstadtium",
  "Roentgenium",
  "Copernicium",
  "Nihonium",
  "Flerovium",
  "Moscovium",
  "Livermorium",
  "Tennessine",
  "Oganesson",
];

const elements = raw.split(/\n/).map((line) => {
  const [number, symbol, name, mass, electronegativity] = line.split("|");
  return {
    number: Number(number),
    symbol,
    name,
    mass,
    electronegativity: electronegativity || null,
  };
});

const grid = document.querySelector("#grid");
const dialog = document.querySelector("#details");
const helpModal = document.querySelector("#help-modal");
const helpToggle = document.querySelector("#help-toggle");
const helpClose = document.querySelector("#help-close");
const imagePreview = document.querySelector("#image-preview");
const previewImage = document.querySelector("#preview-image");
const imageClose = document.querySelector("#image-close");
const copyElementButton = document.querySelector("#copy-element");
const copyStatus = document.querySelector("#copy-status");
const themeButton = document.querySelector("#theme");
const filterInputs = [...document.querySelectorAll("input[data-category]")];
const resetFiltersButton = document.querySelector("#reset-filters");
const audioToggle = document.querySelector("#audio-toggle");
const soundVolume = document.querySelector("#sound-volume");
const ambientAudio = document.querySelector("#ambient-audio");
const audioStatus = document.querySelector("#audio-status");
const audioWave = document.querySelector("#audio-wave");
const audioFileInput = document.querySelector("#audio-file-input");
const filterEffectAudio = new Audio("sounds/filter-reaction.mp3");
const linkEffectAudio = new Audio("sounds/chemistry-links.mp3");
const backgroundThumbAudio = new Audio("sounds/fluttermix.mp3");
const fireButtonAudio = new Audio("sounds/firemix.mp3");
const defaultBackground = "images/paperjs-meta-balls-thumb.svg";
let lastTrigger = null;
let helpTrigger = null;
let imageTrigger = null;
let selectedElement = null;
let audioContext = null;
let masterVolume = 0.45;
let ambientEnabled = false;
ambientAudio.volume = masterVolume;

function syncAudioVisualState() {
  const isPlaying =
    !ambientAudio.paused && !ambientAudio.ended && ambientEnabled;
  audioWave.classList.toggle("is-active", isPlaying);
  audioToggle.classList.toggle("is-playing", isPlaying);
  document
    .querySelector(".audio-player")
    ?.classList.toggle("is-active", isPlaying);
  audioToggle.setAttribute(
    "aria-label",
    isPlaying
      ? "Pause ambient chemistry audio"
      : "Play ambient chemistry audio",
  );
  audioToggle.setAttribute("aria-pressed", String(isPlaying));
}

audioToggle.dataset.state = "paused";

function setAudioStatus(message) {
  audioStatus.textContent = message || "";
}
filterEffectAudio.preload = "auto";
linkEffectAudio.preload = "auto";

function positionOf(n) {
  if (n === 1) return [1, 1];
  if (n === 2) return [18, 1];

  if (n >= 3 && n <= 4) return [n - 2, 2];
  if (n >= 5 && n <= 10) return [n + 8, 2];

  if (n >= 11 && n <= 12) return [n - 10, 3];
  if (n >= 13 && n <= 18) return [n, 3];

  if (n >= 19 && n <= 36) return [n - 18, 4];
  if (n >= 37 && n <= 54) return [n - 36, 5];

  if (n === 55) return [1, 6];
  if (n === 56) return [2, 6];
  if (n >= 57 && n <= 71) return [n - 54, 8];
  if (n >= 72 && n <= 86) return [n - 68, 6];

  if (n === 87) return [1, 7];
  if (n === 88) return [2, 7];
  if (n >= 89 && n <= 103) return [n - 86, 9];
  if (n >= 104 && n <= 118) return [n - 100, 7];

  return [1, 1];
}

function groupOf(n) {
  if (n === 1) return 1;
  if (n === 2) return 18;
  if (n >= 3 && n <= 4) return n - 2;
  if (n >= 5 && n <= 10) return n + 8;
  if (n >= 11 && n <= 12) return n - 10;
  if (n >= 13 && n <= 18) return n;
  if (n >= 19 && n <= 36) return n - 18;
  if (n >= 37 && n <= 54) return n - 36;
  if (n === 55 || n === 87) return 1;
  if (n === 56 || n === 88) return 2;
  if (n >= 57 && n <= 71) return 3;
  if (n >= 72 && n <= 86) return n - 68;
  if (n >= 89 && n <= 103) return 3;
  if (n >= 104 && n <= 118) return n - 100;
  return 1;
}

function categoryOf(n) {
  if (n === 1) return ["nonmetal", "Nonmetal"];
  if ((n >= 57 && n <= 71) || (n >= 89 && n <= 103)) {
    return ["inner", n <= 71 ? "Lanthanide" : "Actinide"];
  }

  const group = groupOf(n);
  if (group === 1) return ["alkali", "Alkali metal"];
  if (group === 2) return ["alkaline", "Alkaline earth metal"];
  if (group >= 3 && group <= 12) return ["transition", "Transition metal"];
  if (group === 17) return ["halogen", "Halogen"];
  if (group === 18) return ["noble", "Noble gas"];

  if ([5, 14, 32, 33, 51, 52, 84].includes(n)) {
    return ["metalloid", "Metalloid"];
  }
  if ([6, 7, 8, 15, 16, 34].includes(n)) {
    return ["nonmetal", "Nonmetal"];
  }
  return ["post", "Post-transition metal"];
}

function updateCategoryHighlights() {
  const active = new Set(
    filterInputs
      .filter((input) => input.checked)
      .map((input) => input.dataset.category),
  );
  const anySelected = active.size > 0;

  document.querySelectorAll(".cell").forEach((cell) => {
    const category = cell.dataset.category;
    const show = !anySelected || active.has(category);
    cell.classList.toggle("is-highlighted", anySelected && show);
    cell.classList.toggle("dimmed", anySelected && !show);
  });
}

function ensureAudio() {
  if (!audioContext) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) {
      audioToggle.setAttribute(
        "aria-label",
        "Audio is not supported in this browser",
      );
      return null;
    }
    audioContext = new AudioCtor();
  }
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
  return audioContext;
}

// Was hoping to remove the couple of developer console errors in the logs.
// Unlock the existing audio context after the visitor interacts.
// function unlockAudio() {
//   if (audioContext.state === "suspended") {
//     audioContext.resume().catch(console.error);
//   }

//   document.removeEventListener("click", unlockAudio);
//   document.removeEventListener("keydown", unlockAudio);
// }

// document.addEventListener("click", unlockAudio);
// document.addEventListener("keydown", unlockAudio);

function playTone(
  frequency,
  duration = 0.12,
  type = "sine",
  gainValue = 0.04,
  slide = 50,
) {
  const ctx = ensureAudio();
  if (!ctx) return;

  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
  oscillator.frequency.linearRampToValueAtTime(
    frequency + slide,
    ctx.currentTime + duration,
  );

  gainNode.gain.setValueAtTime(0.0001, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(
    gainValue * masterVolume,
    ctx.currentTime + 0.015,
  );
  gainNode.gain.exponentialRampToValueAtTime(
    0.0001,
    ctx.currentTime + duration,
  );

  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);
  oscillator.start();
  oscillator.stop(ctx.currentTime + duration + 0.04);
}

function playClickSound() {
  playTone(440, 0.08, "triangle", 0.06, 90);
  setTimeout(() => playTone(660, 0.11, "sine", 0.04, 40), 40);
}

function playFileEffect(audio, filename) {
  audio.currentTime = 0;
  audio.volume = masterVolume;
  audio.play().catch((error) => {
    audioStatus.textContent = `Could not play sounds/${filename}. Check that the audio file is available.`;
    console.error(
      `Sound effect playback failed for sounds/${filename}:`,
      error,
    );
  });
}

function toggleAmbientAudio() {
  if (ambientEnabled) {
    ambientAudio.pause();
    ambientEnabled = false;
    setAudioStatus("Background audio paused.");
    syncAudioVisualState();
    return;
  }

  setAudioStatus("");
  ambientEnabled = true;
  ambientAudio.volume = masterVolume;
  syncAudioVisualState();
  ambientAudio
    .play()
    .then(() => {
      if (ambientEnabled) {
        setAudioStatus("Background audio playing.");
        syncAudioVisualState();
      }
    })
    .catch((error) => {
      if (!ambientEnabled) return;
      ambientEnabled = false;
      setAudioStatus(
        "Could not play sounds/amberdelicspace1.mp3. Check that the audio file is available.",
      );
      syncAudioVisualState();
      console.error("Ambient audio playback failed:", error);
    });
}

function closeDetails() {
  if (!dialog.open || dialog.dataset.closing === "true") return;
  dialog.dataset.closing = "true";
  const card = dialog.querySelector(".card");
  const closeDialog = () => dialog.close();
  if (
    window.gsap &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    gsap.killTweensOf(card);
    gsap.to(card, {
      autoAlpha: 0,
      scale: 0.975,
      y: 12,
      duration: 0.34,
      ease: "power3.in",
      clearProps: "opacity,transform,visibility",
      onComplete: closeDialog,
    });
  } else {
    closeDialog();
  }
}

function copyWithFallback(text) {
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
  }
}

async function copyElementDetails() {
  if (!selectedElement) return;
  const [, category] = categoryOf(selectedElement.number);
  const mass = selectedElement.mass.startsWith("[")
    ? `${selectedElement.mass} u (representative isotope mass number)`
    : `${selectedElement.mass} u`;
  const electronegativity = selectedElement.electronegativity
    ? `${selectedElement.electronegativity} (Pauling scale)`
    : "Not routinely reported";
  const text = [
    `${selectedElement.name} (${selectedElement.symbol})`,
    `Atomic number: ${selectedElement.number}`,
    `Category: ${category}`,
    `Atomic mass: ${mass}`,
    `Electronegativity: ${electronegativity}`,
  ].join("\n");

  try {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
      } catch (clipboardError) {
        if (!copyWithFallback(text)) throw clipboardError;
      }
    } else if (!copyWithFallback(text)) {
      throw new Error("Clipboard access is unavailable.");
    }
    copyStatus.textContent = `Copied ${selectedElement.name} details.`;
  } catch (error) {
    copyStatus.textContent =
      "Could not copy element details. Please select and copy them manually.";
    console.error("Could not copy element details:", error);
  }
}

function closeImagePreview() {
  if (!imagePreview.open || imagePreview.dataset.closing === "true") return;
  imagePreview.dataset.closing = "true";
  const card = imagePreview.querySelector(".image-preview-card");
  const closeDialog = () => imagePreview.close();
  if (
    window.gsap &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    gsap.killTweensOf(card);
    gsap.to(card, {
      autoAlpha: 0,
      scale: 0.97,
      y: 12,
      duration: 0.28,
      ease: "power2.in",
      clearProps: "opacity,transform,visibility",
      onComplete: closeDialog,
    });
  } else {
    closeDialog();
  }
}

function openImagePreview(trigger) {
  imageTrigger = trigger;
  previewImage.src = trigger.dataset.image;
  previewImage.alt = trigger.dataset.alt;
  imagePreview.showModal();
  delete imagePreview.dataset.closing;
  const card = imagePreview.querySelector(".image-preview-card");
  if (
    window.gsap &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    gsap.killTweensOf(card);
    gsap.fromTo(
      card,
      { autoAlpha: 0, scale: 0.96, y: 16 },
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 0.42,
        ease: "power3.out",
        clearProps: "opacity,transform,visibility",
        overwrite: "auto",
      },
    );
  }
  imageClose.focus();
}

function closeHelp() {
  if (!helpModal.open || helpModal.dataset.closing === "true") return;
  helpModal.dataset.closing = "true";
  const card = helpModal.querySelector(".help-card");
  const closeDialog = () => helpModal.close();
  if (
    window.gsap &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    gsap.killTweensOf(card);
    gsap.to(card, {
      autoAlpha: 0,
      scale: 0.985,
      y: 12,
      duration: 0.22,
      ease: "power2.in",
      clearProps: "opacity,transform,visibility",
      onComplete: closeDialog,
    });
  } else {
    closeDialog();
  }
}

function openHelp() {
  helpTrigger = document.activeElement;
  helpModal.showModal();
  delete helpModal.dataset.closing;
  helpToggle.setAttribute("aria-expanded", "true");
  const card = helpModal.querySelector(".help-card");
  if (
    window.gsap &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    gsap.killTweensOf(card);
    gsap.fromTo(
      card,
      { autoAlpha: 0, scale: 0.97, y: 18 },
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 0.38,
        ease: "power3.out",
        clearProps: "opacity,transform,visibility",
        overwrite: "auto",
      },
    );
  } else if (window.gsap) {
    gsap.set(card, { clearProps: "opacity,transform,visibility" });
  }
  helpClose.focus();
}

function openDetails(element, button, category) {
  lastTrigger = button;
  selectedElement = element;
  copyStatus.textContent = "";
  document.querySelector("#d-number").textContent =
    `ATOMIC NUMBER ${element.number}`;
  document.querySelector("#d-symbol").textContent = element.symbol;
  document.querySelector("#d-name").textContent = element.name;
  document.querySelector("#d-category").textContent = category;
  document.querySelector("#d-mass").textContent = element.mass.startsWith("[")
    ? `${element.mass} u (mass number; no standard atomic weight)`
    : `${element.mass} u`;
  document.querySelector("#d-en").textContent = element.electronegativity
    ? `${element.electronegativity} (Pauling scale)`
    : "Not routinely reported";

  dialog.showModal();
  delete dialog.dataset.closing;
  const card = dialog.querySelector(".card");
  if (
    window.gsap &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    gsap.killTweensOf(card);
    gsap.fromTo(
      card,
      { autoAlpha: 0, scale: 0.94, y: 24 },
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 0.65,
        ease: "power3.out",
        clearProps: "opacity,transform,visibility",
        overwrite: "auto",
      },
    );
  } else if (window.gsap) {
    gsap.set(card, { clearProps: "opacity,transform,visibility" });
  }
  playClickSound();
  dialog.querySelector(".close").focus();
}

function addElement(element) {
  const [col, row] = positionOf(element.number);
  const [className, category] = categoryOf(element.number);

  const button = document.createElement("button");
  button.type = "button";
  button.className = `cell ${className}`;
  button.dataset.category = className;
  button.style.gridColumn = String(col);
  button.style.gridRow = String(row);
  button.setAttribute(
    "aria-label",
    `${element.name}, atomic number ${element.number}, symbol ${element.symbol}`,
  );
  button.innerHTML =
    `<span class="num">${element.number}</span>` +
    `<span class="sym">${element.symbol}</span>` +
    `<span class="nm">${element.name}</span>` +
    `<span class="mass">${element.mass}</span>`;
  button.addEventListener("click", () =>
    openDetails(element, button, category),
  );
  grid.append(button);
}

elements.forEach(addElement);

for (const [text, row] of [
  ["57–71 · Lanthanides", 6],
  ["89–103 · Actinides", 7],
]) {
  const label = document.createElement("div");
  label.className = "placeholder";
  label.style.gridColumn = "3 / 18";
  label.style.gridRow = String(row);
  label.textContent = text;
  grid.append(label);
}

dialog.querySelector(".close").addEventListener("click", () => closeDetails());
dialog.addEventListener("close", () => lastTrigger?.focus());
dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeDetails();
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDetails();
});
copyElementButton.addEventListener("click", copyElementDetails);

document.querySelectorAll(".footer-image").forEach((button) => {
  button.addEventListener("click", () => openImagePreview(button));
});
imageClose.addEventListener("click", closeImagePreview);
imagePreview.addEventListener("close", () => {
  delete imagePreview.dataset.closing;
  imageTrigger?.focus();
});
imagePreview.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeImagePreview();
});
imagePreview.addEventListener("click", (event) => {
  if (event.target === imagePreview) closeImagePreview();
});

helpToggle.addEventListener("click", openHelp);
helpClose.addEventListener("click", closeHelp);
helpModal.addEventListener("close", () => {
  delete helpModal.dataset.closing;
  helpToggle.setAttribute("aria-expanded", "false");
  helpTrigger?.focus();
});
helpModal.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeHelp();
});
helpModal.addEventListener("click", (event) => {
  if (event.target === helpModal) closeHelp();
});

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  themeButton.classList.toggle("is-dark", isDark);
  themeButton.classList.toggle("is-light", !isDark);
  const label = themeButton.querySelector(".theme-toggle-label");
  if (label) {
    label.textContent = isDark ? "Light" : "Dark";
  }
  themeButton.setAttribute(
    "aria-label",
    `Switch to ${isDark ? "light" : "dark"} theme`,
  );
  themeButton.setAttribute("aria-pressed", String(isDark));
  try {
    localStorage.setItem("periodic-table-theme", theme);
  } catch (_) {
    // Theme still works for this page view if storage is unavailable.
  }
  playTone(isDark ? 240 : 420, 0.1, "square", 0.04, 25);
}

function setAllFilters(checked) {
  filterInputs.forEach((input) => {
    input.checked = checked;
  });
  updateCategoryHighlights();
}

filterInputs.forEach((input) => {
  input.addEventListener("change", () => {
    updateCategoryHighlights();
    playFileEffect(filterEffectAudio, "filter-reaction.mp3");
  });
});
resetFiltersButton.addEventListener("click", () => setAllFilters(true));
resetFiltersButton.addEventListener("pointerenter", () =>
  playFileEffect(fireButtonAudio, "firemix.mp3"),
);
resetFiltersButton.addEventListener("focus", () =>
  playFileEffect(fireButtonAudio, "firemix.mp3"),
);
document
  .querySelectorAll(".links a, .site-footer .footer-copy a")
  .forEach((link) => {
    link.addEventListener("pointerenter", () =>
      playFileEffect(linkEffectAudio, "chemistry-links.mp3"),
    );
    link.addEventListener("focus", () =>
      playFileEffect(linkEffectAudio, "chemistry-links.mp3"),
    );
  });

const h2oStage = document.getElementById("h2o-stage");
const waterwaveShell = document.getElementById("waterwave-shell");
const waterwaveToggle = document.getElementById("waterwave-toggle");
const waterwaveModeButtons = [
  ...document.querySelectorAll(".waterwave-mode-btn"),
];
const h2oAtoms = [...document.querySelectorAll(".h2o-atom")];
const hydrogenAtoms = [...document.querySelectorAll(".h2o-hydrogen")];
const oxygenAtom = document.querySelector(".h2o-oxygen");
const reactionBurst = document.getElementById("h2o-burst");
const h2oParticleLayer = document.getElementById("h2o-particle-layer");
const waterwaveCanvas = document.getElementById("waterwave-canvas");

let h2oReactionActive = false;
let waterwaveVisible = false;
let waterWaveMode = "normal";
let waterWaveDelayTimer = null;
let dragAtom = null;
let dragPointerOffsetX = 0;
let dragPointerOffsetY = 0;
let matchedHydrogens = new Set();
let h2oSequence = 0;

function resetH2OAtoms() {
  hydrogenAtoms.forEach((atom) => {
    atom.style.left = "";
    atom.style.top = "";
    atom.dataset.reacted = "";
  });
  oxygenAtom.style.left = "";
  oxygenAtom.style.top = "";
}

function hideWaterWave() {
  if (waterWaveDelayTimer) {
    clearTimeout(waterWaveDelayTimer);
    waterWaveDelayTimer = null;
  }
  if (!waterwaveVisible && waterwaveShell.hidden) return;
  waterwaveVisible = false;
  waterwaveShell.hidden = true;
  waterwaveToggle.hidden = true;
  waterwaveToggle.setAttribute("aria-hidden", "true");
  if (h2oParticleLayer) {
    h2oParticleLayer.innerHTML = "";
  }
  resetH2OAtoms();
  matchedHydrogens.clear();
  h2oSequence = 0;
  h2oReactionActive = false;
  h2oStage.classList.remove("is-reacting");
}

let waterWaveScope = null;
let waterWavePath = null;
let waterWaveSprings = [];
let waterWavePointerX = null;

function setWaterWaveMode(mode) {
  const nextMode = mode === "mirrored" ? "mirrored" : "normal";
  waterWaveMode = nextMode;
  waterwaveModeButtons.forEach((button) => {
    const active = button.dataset.waveMode === nextMode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  if (waterwaveVisible && !waterwaveShell.hidden) {
    if (waterWavePath) {
      waterWavePath.remove();
      waterWavePath = null;
    }
    waterWaveScope = null;
    initializePaperWaterWave();
    requestAnimationFrame(() => resizeWaterWaveCanvas());
  }
}

function resizeWaterWaveCanvas() {
  if (!waterwaveShell || !waterwaveCanvas) return;
  const rect = waterwaveShell.getBoundingClientRect();
  const width = Math.max(
    1,
    Math.round(rect.width || waterwaveShell.clientWidth || 400),
  );
  const height = Math.max(
    1,
    Math.round(rect.height || waterwaveShell.clientHeight || 180),
  );
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  waterwaveCanvas.width = Math.max(1, Math.round(width * ratio));
  waterwaveCanvas.height = Math.max(1, Math.round(height * ratio));
  waterwaveCanvas.style.width = `${width}px`;
  waterwaveCanvas.style.height = `${height}px`;

  if (waterWavePointerX === null) {
    waterWavePointerX = width * 0.5;
  }

  if (waterWaveScope && waterWaveScope.view) {
    waterWaveScope.view.viewSize = new waterWaveScope.Size(width, height);
    waterWaveScope.view.update();
  }
}

function initializePaperWaterWave() {
  if (!window.paper || !waterwaveCanvas || waterWaveScope) return;

  waterWaveScope = new paper.PaperScope();
  waterWaveScope.setup(waterwaveCanvas);
  if (waterWavePointerX === null) {
    waterWavePointerX = waterWaveScope.view.size.width * 0.5;
  }

  function createWavePath() {
    const path = new waterWaveScope.Path({
      fillColor: waterWaveMode === "mirrored" ? "#2EC6D1" : "#4ACFE3",
      strokeColor:
        waterWaveMode === "mirrored"
          ? "rgba(170,245,255,0.9)"
          : "rgba(142,241,255,0.9)",
      strokeWidth: 1.2,
      opacity: 0.98,
    });

    const size = waterWaveScope.view.size.clone();
    const isMirrored = waterWaveMode === "mirrored";
    const segments = 96;
    const left = -size.width * 0.01;
    const right = size.width * 1.01;
    const baseline = isMirrored ? size.height * 0.52 : size.height * 0.82;
    const amplitude = isMirrored ? 26 : 16;
    const frequency = isMirrored ? 1.8 : 2.8;
    const phase = isMirrored ? 0.85 : 0.42;
    const pointerShift =
      ((waterWavePointerX ?? size.width * 0.5) - size.width * 0.5) /
      Math.max(size.width * 0.5, 1);

    path.add(new waterWaveScope.Point(left, size.height));

    for (let i = 0; i <= segments; i++) {
      const x = left + (i / segments) * (size.width + 8);
      const ratio = i / segments;
      const wave = Math.sin(ratio * Math.PI * 2 * frequency + phase);
      const pointerLift =
        pointerShift *
        (isMirrored ? 18 : 12) *
        (1 - Math.abs(ratio - 0.5) * 1.7);
      const y = baseline + wave * amplitude + pointerLift;
      path.add(new waterWaveScope.Point(x, y));
    }

    path.add(new waterWaveScope.Point(right, size.height));
    path.closed = true;
    return path;
  }

  function updateWave() {
    if (!waterWavePath) return;

    const width = waterWaveScope.view.size.width;
    const height = waterWaveScope.view.size.height;
    const isMirrored = waterWaveMode === "mirrored";
    const pointerX = waterWavePointerX ?? width * 0.5;
    const time = performance.now() * 0.0015;
    const left = -width * 0.01;
    const right = width * 1.01;
    const baseline = isMirrored ? height * 0.52 : height * 0.82;
    const amplitude = isMirrored ? 26 : 16;
    const frequency = isMirrored ? 1.8 : 2.8;
    const phase = isMirrored ? 0.85 : 0.42;
    const pointerShift =
      ((pointerX - width * 0.5) / Math.max(width * 0.5, 1)) *
      (isMirrored ? 18 : 12);

    const segCount = waterWavePath.segments.length;
    waterWavePath.segments[0].point.x = left;
    waterWavePath.segments[0].point.y = height;

    for (let i = 1; i < segCount - 1; i++) {
      const segment = waterWavePath.segments[i];
      const ratio = i / Math.max(segCount - 2, 1);
      const x = left + ratio * (width * 1.02);
      const wave = Math.sin(ratio * Math.PI * 2 * frequency + phase + time);
      const pointerLift = pointerShift * (1 - Math.abs(ratio - 0.5) * 1.7);
      segment.point.x = x;
      segment.point.y = baseline + wave * amplitude + pointerLift;
    }

    waterWavePath.segments[segCount - 1].point.x = right;
    waterWavePath.segments[segCount - 1].point.y = height;
  }

  waterWavePath = createWavePath();
  waterWaveScope.view.onFrame = function () {
    updateWave();
  };
  waterWaveScope.view.onResize = function () {
    if (waterWavePath) waterWavePath.remove();
    waterWavePath = createWavePath();
  };

  waterwaveCanvas.onpointermove = (event) => {
    const rect = waterwaveCanvas.getBoundingClientRect();
    waterWavePointerX = clamp(event.clientX - rect.left, 0, rect.width || 1);
  };

  waterwaveCanvas.onpointerleave = () => {
    waterWavePointerX = waterwaveCanvas.getBoundingClientRect().width * 0.5;
  };
}

function spawnParticleBurst(
  x,
  y,
  amount = 24,
  spread = 120,
  color = "#8fe8ff",
) {
  if (!h2oParticleLayer) return;
  const stageRect = h2oStage.getBoundingClientRect();
  const originX = x - stageRect.left;
  const originY = y - stageRect.top;

  for (let i = 0; i < amount; i++) {
    const particle = document.createElement("span");
    particle.className = "h2o-particle";
    particle.style.left = `${originX}px`;
    particle.style.top = `${originY}px`;
    particle.style.background = `radial-gradient(circle, rgba(255,255,255,0.95), ${color} 35%, rgba(58, 166, 230, 0.72) 65%, rgba(58, 166, 230, 0) 100%)`;
    h2oParticleLayer.appendChild(particle);

    const angle = (Math.PI * 2 * i) / amount + (Math.random() * 1.2 - 0.6);
    const velocity = 18 + Math.random() * spread * 0.45;
    const deltaX = Math.cos(angle) * velocity;
    const deltaY = Math.sin(angle) * velocity;
    const life = 450 + Math.random() * 500;

    gsap.to(particle, {
      x: deltaX,
      y: deltaY,
      opacity: 0,
      scale: 0.4,
      duration: life / 1000,
      ease: "power2.out",
      onComplete: () => particle.remove(),
    });
  }
}

function triggerWaterDrops() {
  if (!h2oParticleLayer) return;
  const dropCount = 3;
  for (let i = 0; i < dropCount; i++) {
    const drop = document.createElement("span");
    drop.className = "h2o-drop";
    drop.style.left = `${50 + i * 16}%`;
    drop.style.animationDelay = `${i * 0.18}s`;
    h2oParticleLayer.appendChild(drop);
    setTimeout(() => drop.remove(), 1250 + i * 180);
  }
}

function queueWaterWave() {
  if (waterWaveDelayTimer) {
    clearTimeout(waterWaveDelayTimer);
  }
  if (waterwaveVisible && !waterwaveShell.hidden) return;
  waterwaveVisible = false;
  waterwaveShell.hidden = true;
  waterwaveToggle.hidden = true;
  waterwaveToggle.setAttribute("aria-hidden", "true");
  triggerWaterDrops();
  waterWaveDelayTimer = setTimeout(() => {
    showWaterWave();
  }, 2000);
}

function showWaterWave() {
  if (waterWaveDelayTimer) {
    clearTimeout(waterWaveDelayTimer);
    waterWaveDelayTimer = null;
  }
  waterwaveVisible = true;
  waterwaveShell.hidden = false;
  waterwaveToggle.hidden = false;
  waterwaveToggle.setAttribute("aria-hidden", "false");
  waterwaveToggle.textContent = "Hide wave";
  gsap.set(waterwaveShell, {
    autoAlpha: 0,
    y: 18,
    scaleY: 0.96,
    filter: "blur(3px)",
    clearProps: "transform,opacity,filter",
  });
  setTimeout(() => {
    initializePaperWaterWave();
    requestAnimationFrame(() => {
      resizeWaterWaveCanvas();
    });
  }, 180);
  if (window.gsap) {
    gsap.to(waterwaveShell, {
      autoAlpha: 1,
      y: 0,
      scaleY: 1,
      filter: "blur(0px)",
      duration: 0.9,
      ease: "power3.out",
    });
  }
}

function triggerH2OReaction(stage = "first") {
  if (h2oReactionActive) return;
  const isFinal = stage === "second";
  h2oReactionActive = true;
  h2oStage.classList.add("is-reacting");

  const oxygenRect = oxygenAtom.getBoundingClientRect();
  const x = oxygenRect.left + oxygenRect.width / 2;
  const y = oxygenRect.top + oxygenRect.height / 2;

  playTone(
    isFinal ? 120 : 180,
    isFinal ? 0.18 : 0.12,
    isFinal ? "square" : "triangle",
    isFinal ? 0.1 : 0.07,
    isFinal ? 90 : 60,
  );
  setTimeout(
    () => {
      playTone(
        isFinal ? 220 : 260,
        isFinal ? 0.2 : 0.14,
        "sine",
        isFinal ? 0.08 : 0.05,
        isFinal ? 110 : 70,
      );
    },
    isFinal ? 120 : 90,
  );

  if (isFinal) {
    spawnParticleBurst(x, y, 42, 140, "#9ae7ff");
  }

  if (window.gsap) {
    gsap.fromTo(
      reactionBurst,
      { scale: isFinal ? 0.75 : 0.45, opacity: 0 },
      {
        scale: isFinal ? 1.9 : 1.3,
        opacity: 1,
        duration: isFinal ? 0.58 : 0.42,
        ease: "power2.out",
        onComplete: () => {
          gsap.to(reactionBurst, {
            opacity: 0,
            scale: isFinal ? 2.3 : 1.6,
            duration: isFinal ? 0.6 : 0.45,
            ease: "power2.in",
          });
        },
      },
    );
    gsap.to([...hydrogenAtoms, oxygenAtom], {
      scale: isFinal ? 1.05 : 0.9,
      duration: isFinal ? 0.28 : 0.22,
      ease: "power2.inOut",
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        if (isFinal) {
          setTimeout(() => {
            queueWaterWave();
            setTimeout(() => {
              h2oReactionActive = false;
              h2oStage.classList.remove("is-reacting");
            }, 260);
          }, 140);
          return;
        }

        setTimeout(() => {
          h2oReactionActive = false;
          h2oStage.classList.remove("is-reacting");
        }, 220);
      },
    });
  } else {
    if (isFinal) {
      queueWaterWave();
    }
    setTimeout(
      () => {
        h2oReactionActive = false;
        h2oStage.classList.remove("is-reacting");
      },
      isFinal ? 500 : 300,
    );
  }
}

function handleHydrogenReaction(atom) {
  if (h2oReactionActive || atom.dataset.type !== "hydrogen") return;
  if (h2oSequence === 0) {
    h2oSequence = 1;
    atom.dataset.reacted = "true";
    triggerH2OReaction("first");
    return;
  }
  if (h2oSequence === 1) {
    h2oSequence = 2;
    atom.dataset.reacted = "true";
    triggerH2OReaction("second");
  }
}

function checkHydrogenAlignment() {
  if (h2oReactionActive) return;
  const oxygenRect = oxygenAtom.getBoundingClientRect();
  const oxygenCenter = {
    x: oxygenRect.left + oxygenRect.width / 2,
    y: oxygenRect.top + oxygenRect.height / 2,
  };

  hydrogenAtoms.forEach((atom) => {
    const rect = atom.getBoundingClientRect();
    const center = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
    const distance = Math.hypot(
      center.x - oxygenCenter.x,
      center.y - oxygenCenter.y,
    );
    const close = distance <= 80;

    if (close) {
      matchedHydrogens.add(atom);
      if (atom.dataset.reacted !== "true") {
        handleHydrogenReaction(atom);
      }
    } else {
      matchedHydrogens.delete(atom);
      atom.dataset.reacted = "";
    }
  });
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function startDraggingAtom(atom, event) {
  if (h2oReactionActive || atom.dataset.type === "oxygen") return;
  event.preventDefault();
  dragAtom = atom;
  const stageRect = h2oStage.getBoundingClientRect();
  const atomRect = atom.getBoundingClientRect();
  dragPointerOffsetX = event.clientX - atomRect.left;
  dragPointerOffsetY = event.clientY - atomRect.top;
  atom.setPointerCapture?.(event.pointerId);
  atom.style.zIndex = "5";
  const x = clamp(
    atomRect.left - stageRect.left,
    10,
    stageRect.width - atomRect.width - 10,
  );
  const y = clamp(
    atomRect.top - stageRect.top,
    10,
    stageRect.height - atomRect.height - 10,
  );
  atom.style.left = `${x}px`;
  atom.style.top = `${y}px`;
}

function handlePointerMove(event) {
  if (!dragAtom) return;
  event.preventDefault();
  const stageRect = h2oStage.getBoundingClientRect();
  const x = clamp(
    event.clientX - stageRect.left - dragPointerOffsetX,
    10,
    stageRect.width - dragAtom.clientWidth - 10,
  );
  const y = clamp(
    event.clientY - stageRect.top - dragPointerOffsetY,
    10,
    stageRect.height - dragAtom.clientHeight - 10,
  );
  dragAtom.style.left = `${x}px`;
  dragAtom.style.top = `${y}px`;
  checkHydrogenAlignment();
}

function endDraggingAtom() {
  if (!dragAtom) return;
  dragAtom.style.zIndex = "";
  const atom = dragAtom;
  dragAtom = null;
  if (atom.dataset.type === "hydrogen") {
    const currentLeft = parseFloat(atom.style.left || "0");
    const currentTop = parseFloat(atom.style.top || "0");
    if (!Number.isFinite(currentLeft) || !Number.isFinite(currentTop)) {
      atom.style.left = "";
      atom.style.top = "";
    }
  }
  matchedHydrogens.clear();
}

h2oAtoms.forEach((atom) => {
  atom.addEventListener("pointerdown", (event) => {
    startDraggingAtom(atom, event);
  });
  atom.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (atom.dataset.type === "hydrogen") {
        matchedHydrogens.add(atom);
        checkHydrogenAlignment();
      }
    }
  });
});

document.addEventListener("pointermove", handlePointerMove);
document.addEventListener("pointerup", endDraggingAtom);
document.addEventListener("pointercancel", endDraggingAtom);
window.addEventListener("resize", () => {
  if (waterwaveVisible) {
    resizeWaterWaveCanvas();
  }
});
waterwaveToggle.addEventListener("click", () => {
  if (waterwaveVisible || !waterwaveShell.hidden) {
    hideWaterWave();
  }
});

waterwaveModeButtons.forEach((button) => {
  button.addEventListener("click", () =>
    setWaterWaveMode(button.dataset.waveMode),
  );
});

const backgroundThumbs = [...document.querySelectorAll(".background-thumb")];
const paperThumbs = [...document.querySelectorAll(".paperjs-thumb")];
const animatedBackgroundCanvas = document.createElement("canvas");
animatedBackgroundCanvas.id = "paperjs-bg-layer";
animatedBackgroundCanvas.setAttribute("aria-hidden", "true");
document.body.append(animatedBackgroundCanvas);

const animatedBackgroundCtx = animatedBackgroundCanvas.getContext("2d");
let activePaperEffect = "meta-balls";
let paperEffectFrame = null;
let paperNodes = [];

function setPageBackground(imagePath) {
  const safeImage = imagePath || defaultBackground;
  document.body.dataset.bg = safeImage;
  backgroundThumbs.forEach((button) => {
    const active = button.dataset.bg === safeImage;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.body.classList.remove("paperjs-active");
}

function resizePaperCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  animatedBackgroundCanvas.width = Math.max(1, Math.round(width * ratio));
  animatedBackgroundCanvas.height = Math.max(1, Math.round(height * ratio));
  animatedBackgroundCanvas.style.width = `${width}px`;
  animatedBackgroundCanvas.style.height = `${height}px`;
  if (animatedBackgroundCtx) {
    animatedBackgroundCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
}

function seedPaperNodes() {
  const count =
    activePaperEffect === "meta-balls"
      ? 10
      : activePaperEffect === "voronoi"
        ? 12
        : activePaperEffect === "future-splash"
          ? 7
          : 9;
  paperNodes = Array.from({ length: count }, (_, index) => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: 35 + Math.random() * 110,
    vx: (Math.random() - 0.5) * 1.1,
    vy: (Math.random() - 0.5) * 1.1,
    hue: [180, 210, 260, 45, 330, 110][index % 6],
    alpha: 0.15 + Math.random() * 0.4,
  }));
}

function drawMetaBalls(time) {
  const ctx = animatedBackgroundCtx;
  const width = window.innerWidth;
  const height = window.innerHeight;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(9, 14, 24, 0.20)";
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < paperNodes.length; i += 1) {
    const node = paperNodes[i];
    node.x += node.vx;
    node.y += node.vy;
    if (node.x < -node.radius || node.x > width + node.radius) node.vx *= -1;
    if (node.y < -node.radius || node.y > height + node.radius) node.vy *= -1;

    const grad = ctx.createRadialGradient(
      node.x,
      node.y,
      0,
      node.x,
      node.y,
      node.radius * 1.6,
    );
    grad.addColorStop(
      0,
      `hsla(${node.hue}, 85%, 75%, ${0.28 + Math.sin(time * 0.002 + i) * 0.1})`,
    );
    grad.addColorStop(
      0.45,
      `hsla(${(node.hue + 30) % 360}, 80%, 64%, ${0.22})`,
    );
    grad.addColorStop(1, `hsla(${(node.hue + 50) % 360}, 75%, 52%, 0)`);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.radius * 1.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalCompositeOperation = "screen";
  ctx.globalCompositeOperation = "source-over";
}

function drawVoronoi(time) {
  const ctx = animatedBackgroundCtx;
  const width = window.innerWidth;
  const height = window.innerHeight;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(8, 12, 18, 0.24)";
  ctx.fillRect(0, 0, width, height);

  const points = Array.from({ length: 12 }, (_, index) => ({
    x: ((index * 97 + time * 0.07) % (width + 120)) - 60,
    y: ((index * 71 + time * 0.11) % (height + 120)) - 60,
  }));

  for (let i = 0; i < points.length; i += 1) {
    const p = points[i];
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo((p.x + width * 0.25) % width, (p.y + height * 0.18) % height);
    ctx.lineTo((p.x + width * 0.52) % width, (p.y + height * 0.78) % height);
    ctx.lineTo((p.x + width * 0.12) % width, (p.y + height * 0.92) % height);
    ctx.closePath();
    ctx.fillStyle = `hsla(${160 + i * 18}, 80%, 65%, ${0.08 + i * 0.01})`;
    ctx.fill();
    ctx.strokeStyle = `hsla(${190 + i * 13}, 90%, 80%, ${0.26})`;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
}

function drawFutureSplash(time) {
  const ctx = animatedBackgroundCtx;
  const width = window.innerWidth;
  const height = window.innerHeight;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(7, 11, 17, 0.14)";
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 10; i += 1) {
    const y = height * (0.18 + i * 0.08);
    const amplitude = 12 + i * 7;
    ctx.beginPath();
    for (let x = 0; x <= width; x += 18) {
      const offset = Math.sin(x * 0.05 + time * 0.004 + i) * amplitude;
      if (x === 0) ctx.moveTo(x, y + offset);
      else ctx.lineTo(x, y + offset);
    }
    ctx.strokeStyle = `hsla(${190 + i * 11}, 85%, 72%, ${0.35})`;
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }

  for (let i = 0; i < 32; i += 1) {
    const x = (i / 32) * width + Math.sin(time * 0.004 + i) * 30;
    const y = height * 0.7 + Math.sin(time * 0.01 + i * 1.7) * 30;
    const radius = 12 + (i % 5) * 8;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${200 + i * 5}, 85%, 75%, ${0.1})`;
    ctx.fill();
  }
}

function drawCandyCrash(time) {
  const ctx = animatedBackgroundCtx;
  const width = window.innerWidth;
  const height = window.innerHeight;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(10, 12, 20, 0.18)";
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 18; i += 1) {
    const x = ((i * 97 + time * 0.12) % (width + 40)) - 20;
    const y = ((i * 53 + time * 0.07) % (height + 40)) - 20;
    const radius = 18 + (i % 5) * 8;
    const hue = [40, 175, 215, 290, 330, 95][i % 6];
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${hue}, 85%, 70%, 0.35)`;
    ctx.fill();
  }

  ctx.beginPath();
  for (let i = 0; i < 18; i += 1) {
    const px = (i * 71 + time * 0.1) % width;
    const py = height * 0.35 + Math.sin((i + time * 0.01) * 1.5) * 60;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 2;
  ctx.stroke();
}

function renderPaperEffect(time) {
  if (!document.body.classList.contains("paperjs-active")) return;
  if (activePaperEffect === "meta-balls") drawMetaBalls(time);
  else if (activePaperEffect === "voronoi") drawVoronoi(time);
  else if (activePaperEffect === "future-splash") drawFutureSplash(time);
  else drawCandyCrash(time);
  paperEffectFrame = requestAnimationFrame(renderPaperEffect);
}

function activatePaperEffect(effectName) {
  activePaperEffect = effectName || "meta-balls";
  seedPaperNodes();
  document.body.classList.add("paperjs-active");
  paperThumbs.forEach((button) => {
    const active = button.dataset.paperEffect === effectName;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  if (paperEffectFrame) cancelAnimationFrame(paperEffectFrame);
  paperEffectFrame = requestAnimationFrame(renderPaperEffect);
  playFileEffect(backgroundThumbAudio, "fluttermix.mp3");
}

backgroundThumbs.forEach((button) => {
  button.addEventListener("pointerenter", () =>
    playFileEffect(backgroundThumbAudio, "fluttermix.mp3"),
  );
  button.addEventListener("focus", () =>
    playFileEffect(backgroundThumbAudio, "fluttermix.mp3"),
  );
  button.addEventListener("click", () => {
    const target = button.dataset.bg || defaultBackground;
    const current = document.body.dataset.bg || defaultBackground;
    const nextImage = current === target ? defaultBackground : target;
    setPageBackground(nextImage);
    if (paperEffectFrame) cancelAnimationFrame(paperEffectFrame);
    document.body.classList.remove("paperjs-active");
    playFileEffect(backgroundThumbAudio, "fluttermix.mp3");
  });
});

paperThumbs.forEach((button) => {
  button.addEventListener("pointerenter", () =>
    playFileEffect(backgroundThumbAudio, "fluttermix.mp3"),
  );
  button.addEventListener("focus", () =>
    playFileEffect(backgroundThumbAudio, "fluttermix.mp3"),
  );
  button.addEventListener("click", () =>
    activatePaperEffect(button.dataset.paperEffect || "meta-balls"),
  );
});

setPageBackground(defaultBackground);
resizePaperCanvas();
window.addEventListener("resize", resizePaperCanvas);
activatePaperEffect("meta-balls");

audioToggle.addEventListener("click", () => {
  if (ambientAudio.paused || !ambientEnabled) {
    toggleAmbientAudio();
  } else {
    ambientAudio.pause();
    ambientEnabled = false;
    setAudioStatus("Background audio paused.");
    syncAudioVisualState();
  }
});

audioFileInput.addEventListener("change", (event) => {
  const [file] = event.target.files || [];
  if (!file) return;

  const objectUrl = URL.createObjectURL(file);
  ambientAudio.src = objectUrl;
  ambientAudio.load();
  ambientAudio.currentTime = 0;
  setAudioStatus(`Loaded ${file.name}.`);

  ambientAudio
    .play()
    .then(() => {
      ambientEnabled = true;
      syncAudioVisualState();
    })
    .catch(() => {
      ambientEnabled = false;
      syncAudioVisualState();
      setAudioStatus("Audio file selected. Press play to start.");
    });
});

ambientAudio.addEventListener("play", () => {
  ambientEnabled = true;
  syncAudioVisualState();
  setAudioStatus("Background audio playing.");
});

ambientAudio.addEventListener("pause", () => {
  ambientEnabled = false;
  syncAudioVisualState();
  if (ambientAudio.currentTime > 0 && !ambientAudio.ended) {
    setAudioStatus("Background audio paused.");
  }
});

ambientAudio.addEventListener("error", () => {
  ambientEnabled = false;
  syncAudioVisualState();
  setAudioStatus(
    "Could not load sounds/amberdelicspace1.mp3. Check that the audio file is available.",
  );
  console.error("Ambient audio file failed to load:", ambientAudio.currentSrc);
});

soundVolume.addEventListener("input", (event) => {
  masterVolume = Number(event.target.value) / 100;
  ambientAudio.volume = masterVolume;
  syncAudioVisualState();
});

syncAudioVisualState();

window.addEventListener("load", () => {
  requestAnimationFrame(() => {
    document.body.classList.add("is-ready");
  });
});

try {
  setTheme(localStorage.getItem("periodic-table-theme") || "light");
} catch (_) {
  setTheme("light");
}

themeButton.addEventListener("click", () => {
  const current = document.documentElement.dataset.theme;
  setTheme(current === "dark" ? "light" : "dark");
});

function animatePage() {
  if (!window.gsap) return;
  gsap.from(".hero > *", {
    y: 18,
    duration: 0.8,
    stagger: 0.12,
    ease: "power2.out",
  });
  gsap.from(".cell", {
    scale: 0.7,
    duration: 0.5,
    stagger: 0.015,
    delay: 0.1,
    ease: "back.out(1.5)",
  });
}
if (document.readyState === "complete") {
  animatePage();
} else {
  window.addEventListener("load", animatePage, { once: true });
}
setAllFilters(true);
