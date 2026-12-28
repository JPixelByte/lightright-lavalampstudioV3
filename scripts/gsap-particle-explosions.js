gsap.registerPlugin(Draggable, InertiaPlugin, Physics2DPlugin);

// Elements & config
// const emitter = document.getElementById("emitter");
const emitter = document.getElementById("audio-player");
const fluidDynamicThumbnail = document.querySelector(".fluid-dynamics-img");
const fluidDynamicThumbnail2 = document.querySelector(".fd-thumbnail2"); 

// we'll put all the dots into this container so we can move the "explosion" anywhere
const container = document.createElement("div");
const container2 = document.createElement("div");
// Tweakables
const emitterSize = 100;
const emitterSize2 = 40;
const dotQuantity = 15;
const dotQuantity2 = 77;
const dotSizeMax = 20;
const dotSizeMax2 = 10;
const dotSizeMin = 10;
const dotSizeMin2 = 5;
const speed = 3;
const speed2 = 1;
const gravity = 3;
const gravity2 = 2;

// Setup the container
container.style.cssText =
  "position:fixed; left:0; top:0; overflow:visible; z-index:5000; pointer-events:none; transform-origin:0 0;";
document.body.appendChild(container);

container2.style.cssText =
  "position:fixed; left:0; top:0; overflow:visible; z-index:6000; pointer-events:none; transform-origin:0 0;";
document.body.appendChild(container2);

// Build the explosion timeline once (reuse for performance)
const explosion = createExplosion(container);
const explosion2 = createExplosion2(container2);

function createExplosion(container) {
  const tl = gsap.timeline();
  for (let i = 0; i < dotQuantity; i++) {
    const dot = document.createElement("div");
    dot.className = "dot";
    const size = gsap.utils.random(dotSizeMin, dotSizeMax, 1);
    container.appendChild(dot);

    const angle = Math.random() * Math.PI * 4; // radians
    const length = Math.random() * (emitterSize / 2 - size / 2);

    // Place dot within emitter and size it
    gsap.set(dot, {
      x: Math.cos(angle) * length,
      y: Math.sin(angle) * length,
      width: size,
      height: size,
      xPercent: -50,
      yPercent: -50,
      force3D: true,
    });

    // Animate via Physics2D (GSAP plugin)
    tl.to(
      dot,
      {
        physics2D: {
          angle: (angle * 180) / Math.PI,
          velocity: (100 + Math.random() * 250) * speed,
          gravity: 500 * gravity,
        },
        duration: 1 + Math.random(),
      },
      0,
    ).to(
      dot,
      {
        opacity: 0,
        duration: 0.2,
        ease: "power2.inOut",
      },
      0.7,
    );

    // If you'd rather not do physics, you can swap the physics2D block for:
    // { x: Math.cos(angle) * length * 6, y: Math.sin(angle) * length * 6, duration: 1 + Math.random() }
  }
  return tl;
}

function createExplosion2(container2) {
  const tl2 = gsap.timeline();
  for (let i = 0; i < dotQuantity2; i++) {
    const dot2 = document.createElement("div");
    dot2.className = "dot2";
    const size2 = gsap.utils.random(dotSizeMin2, dotSizeMax2, 1);
    container2.appendChild(dot2);

    const angle = Math.random() * Math.PI * 4; // radians
    const length = Math.random() * (emitterSize2 / 2 - size2 / 2);

    // Place dot within emitter and size it
    gsap.set(dot2, {
      x: Math.cos(angle) * length,
      y: Math.sin(angle) * length,
      width: size2,
      height: size2,
      xPercent: -50,
      yPercent: -50,
      force3D: true,
    });

    // Animate via Physics2D (GSAP plugin)
    tl2.to(
      dot2,
      {
        physics2D: {
          angle: (angle * 180) / Math.PI,
          velocity: (100 + Math.random() * 250) * speed2,
          gravity: 500 * gravity2,
        },
        duration: 1 + Math.random(),
      },
      0,
    ).to(
      dot2,
      {
        opacity: 0,
        duration: 0.2,
        ease: "power2.inOut",
      },
      0.7,
    );

    // If you'd rather not do physics, you can swap the physics2D block for:
    // { x: Math.cos(angle) * length * 6, y: Math.sin(angle) * length * 6, duration: 1 + Math.random() }
  }
  return tl2;
}
// Move the container to the center of an element and play the explosion
function explode(element) {
  const fullscreenApp = document.fullscreenElement;
  const containerParent = fullscreenApp || document.body;
  if (container.parentElement !== containerParent) {
    containerParent.appendChild(container);
  }

  const bounds = element.getBoundingClientRect();
  gsap.set(container, {
    x: bounds.left + bounds.width / 2,
    y: bounds.top + bounds.height / 2,
  });
  explosion.play(0);
}
function explode2(element) {
  const fullscreenApp = document.fullscreenElement;
  const containerParent = fullscreenApp || document.body;
  if (container.parentElement !== containerParent) {
    containerParent.appendChild(container);
  }

  const bounds = element.getBoundingClientRect();
  gsap.set(container2, {
    x: bounds.left + bounds.width / 2,
    y: bounds.top + bounds.height / 2,
  });
  explosion2.play(0);
}

explode(fluidDynamicThumbnail,fluidDynamicThumbnail2);
explode2(fluidDynamicThumbnail,fluidDynamicThumbnail2);
fluidDynamicThumbnail.addEventListener("mouseenter", () => explode2(fluidDynamicThumbnail));
fluidDynamicThumbnail2.addEventListener("mouseenter", () => explode2(fluidDynamicThumbnail2));
// Go boom on load and on click
explode(emitter);
emitter.addEventListener("mouseenter", () => explode(emitter));
document.addEventListener("fullscreenchange", () => {
  requestAnimationFrame(() => explode(emitter));
    // requestAnimationFrame(() => explode(fluidDynamicThumbnail));
});

// Make the emitter draggable (requires InertiaPlugin for inertia:true)
Draggable.create("#emitter","fd-thumbnail1", "fd-thumbnail2",{
  inertia: true,
  bounds: window,
  edgeResistance: 0.7,
});
