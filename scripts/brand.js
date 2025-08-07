document.querySelectorAll(".logo-stage img").forEach((logo) => {
  // Set initial state
  gsap.set(logo, { opacity: 1, scale: 1, transformOrigin: "center center" });

  // Hover in animation
  logo.addEventListener("mouseenter", () => {
    gsap.to(logo, {
      duration: 0.4,
      scale: 1.1,
      opacity: 1,
      ease: "power2.out",
    });
  });

  // Hover out animation
  logo.addEventListener("mouseleave", () => {
    gsap.to(logo, {
      duration: 0.4,
      scale: 1,
      opacity: 1,
      ease: "power2.inOut",
    });
  });
});
