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

    sCtx.clearRect(0, 0, width, height);

    const starCount = Math.min(220, Math.max(90, Math.floor((width * height) / 9500)));
    const colors = [
      "rgba(255, 255, 255, ",
      "rgba(255, 255, 255, ",
      "rgba(196, 181, 253, ",
      "rgba(219, 234, 254, "
    ];

    for (let i = 0; i < starCount; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const size = Math.random() < 0.78 ? 1 : 1.6;
      const alpha = (Math.random() * 0.45 + 0.15).toFixed(2);
      const colorBase = colors[i % colors.length];

      sCtx.fillStyle = `${colorBase}${alpha})`;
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
