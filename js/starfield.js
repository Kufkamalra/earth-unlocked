/* Static Deep-Space Starfield (drawn once on load & debounced resize) */
(function () {
  const starCanvas = document.getElementById("starfield");
  if (!starCanvas) return;

  const sCtx = starCanvas.getContext("2d");

  function drawStaticStars() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = window.innerWidth;
    const height = window.innerHeight;

    starCanvas.width = Math.floor(width * dpr);
    starCanvas.height = Math.floor(height * dpr);
    starCanvas.style.width = `${width}px`;
    starCanvas.style.height = `${height}px`;
    sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    sCtx.fillStyle = "#000000";
    sCtx.fillRect(0, 0, width, height);

    const starCount = Math.min(290, Math.max(130, Math.floor((width * height) / 7000)));

    for (let i = 0; i < starCount; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const size = Math.random() < 0.8 ? 1 : 1.6;

      if (i % 4 === 0) {
        sCtx.fillStyle = "rgba(196, 181, 253, 0.65)";
      } else {
        const alpha = (0.45 + Math.random() * 0.4).toFixed(2);
        sCtx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      }

      sCtx.fillRect(x, y, size, size);
    }
  }

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawStaticStars, 150);
  });

  drawStaticStars();
})();

