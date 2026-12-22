(() => {
  const physicsModeSwitch = document.getElementById("physics-mode-switch");
  if (!physicsModeSwitch) return;

  const particleLayer = document.createElement("div");
  particleLayer.style.cssText =
    "position:fixed;inset:0;overflow:visible;z-index:5001;pointer-events:none;";
  document.body.appendChild(particleLayer);

  function burstPhysicsParticles() {
    const bounds = physicsModeSwitch.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;

    for (let i = 0; i < 66; i++) {
      const particle = document.createElement("div");
      const size = gsap.utils.random(4, 11, 1);
      const angle = Math.random() * Math.PI * 2;
      const distance = gsap.utils.random(35, 85);

      particle.className = "dot";
      particleLayer.appendChild(particle);
      gsap.set(particle, {
        width: size,
        height: size,
        x: centerX,
        y: centerY,
        xPercent: -50,
        yPercent: -50,
        force3D: true,
      });
      gsap.to(particle, {
        x: centerX + Math.cos(angle) * distance,
        y: centerY + Math.sin(angle) * distance,
        opacity: 0,
        scale: 0.4,
        duration: gsap.utils.random(0.55, 0.9),
        ease: "power2.out",
        onComplete: () => particle.remove(),
      });
    }
  }

  physicsModeSwitch.addEventListener("pointerenter", burstPhysicsParticles);
})();
