const orbitCanvas = document.getElementById("orbitCanvas");
const oCtx = orbitCanvas.getContext("2d");
let orbitPaused = false;
let selectedPlanet = "earth";

const planets = [
  { id: "mercury", r: 42, size: 4, speed: 0.028, angle: 0.4, color: "#94a3b8" },
  { id: "venus", r: 68, size: 6.5, speed: 0.018, angle: 2.1, color: "#f59e0b" },
  { id: "earth", r: 96, size: 7.5, speed: 0.012, angle: 4.0, color: "#38bdf8" },
  { id: "mars", r: 124, size: 5.5, speed: 0.008, angle: 1.2, color: "#ef4444" }
];

const planetInfo = {
  mercury:
    "<strong>Mercury (0.39 AU):</strong> Gets about 9,080 W/m² of sunlight. With almost no atmosphere, temperatures swing from -180°C at night to 430°C during the day.",
  venus:
    "<strong>Venus (0.72 AU):</strong> Gets about 2,601 W/m² of sunlight. Its thick CO₂ atmosphere traps heat and pushes surface temperatures to around 465°C, so water cannot stay liquid.",
  earth:
    "<strong>Earth (1.00 AU):</strong> Gets about 1,361 W/m² of sunlight. Combined with our atmosphere, average surface temperature stays near 15°C, which lets liquid water cover 71% of the surface.",
  mars:
    "<strong>Mars (1.52 AU):</strong> Gets about 586 W/m² of sunlight, less than half of Earth. Its thin air holds very little heat, leaving the planet frozen at around -65°C on average."
};

function drawOrbits() {
  const cx = 145;
  const cy = orbitCanvas.height / 2;
  oCtx.clearRect(0, 0, orbitCanvas.width, orbitCanvas.height);

  // Habitable Zone band
  oCtx.beginPath();
  oCtx.arc(cx, cy, 96, 0, Math.PI * 2);
  oCtx.strokeStyle = "rgba(124, 58, 237, 0.2)";
  oCtx.lineWidth = 26;
  oCtx.stroke();

  // Sun
  const sunGrad = oCtx.createRadialGradient(cx, cy, 4, cx, cy, 22);
  sunGrad.addColorStop(0, "#fef08a");
  sunGrad.addColorStop(1, "#ea580c");
  oCtx.beginPath();
  oCtx.arc(cx, cy, 18, 0, Math.PI * 2);
  oCtx.fillStyle = sunGrad;
  oCtx.fill();

  for (const p of planets) {
    if (!orbitPaused) p.angle += p.speed;
    oCtx.beginPath();
    oCtx.arc(cx, cy, p.r, 0, Math.PI * 2);
    oCtx.strokeStyle = p.id === selectedPlanet ? "rgba(196, 181, 253, 0.75)" : "rgba(148, 163, 184, 0.2)";
    oCtx.lineWidth = 1.2;
    oCtx.stroke();

    const px = cx + Math.cos(p.angle) * p.r;
    const py = cy + Math.sin(p.angle) * p.r;
    oCtx.beginPath();
    oCtx.arc(px, py, p.size, 0, Math.PI * 2);
    oCtx.fillStyle = p.color;
    oCtx.fill();

    if (p.id === selectedPlanet) {
      oCtx.beginPath();
      oCtx.arc(px, py, p.size + 4, 0, Math.PI * 2);
      oCtx.strokeStyle = "#e0f2fe";
      oCtx.lineWidth = 1.5;
      oCtx.stroke();
    }
  }

  oCtx.fillStyle = "#C4B5FD";
  oCtx.font = "11px JetBrains Mono, monospace";
  oCtx.fillText("HABITABLE ZONE", 295, 36);
  oCtx.fillStyle = "#94a3b8";
  oCtx.font = "12px Inter, sans-serif";
  oCtx.fillText("Liquid water possible", 295, 56);
  oCtx.fillText("between ~0.95 – 1.37 AU", 295, 74);

  requestAnimationFrame(drawOrbits);
}
drawOrbits();

document.getElementById("toggleOrbitBtn").addEventListener("click", (e) => {
  orbitPaused = !orbitPaused;
  e.target.textContent = orbitPaused ? "Play" : "Pause";
});

document.querySelectorAll("#solarPills .pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedPlanet = btn.dataset.planet;
    document.querySelectorAll("#solarPills .pill").forEach((b) => b.classList.toggle("active", b === btn));
    document.getElementById("solarReadout").innerHTML = planetInfo[selectedPlanet];
  });
});

// Interactive Orbital Distance Slider
const auSlider = document.getElementById("auSlider");
const auValue = document.getElementById("auValue");
const sliderStats = document.getElementById("sliderStats");

auSlider.addEventListener("input", () => {
  const au = parseFloat(auSlider.value);
  auValue.textContent = `${au.toFixed(2)} AU`;
  const energy = Math.round(1361 / (au * au));
  const temp = Math.round(288 / Math.sqrt(au) - 273);

  let stateClass = "liquid";
  let stateText = "Liquid Water";
  if (temp >= 100) {
    stateClass = "boiling";
    stateText = "Boiling / Vapor";
  } else if (temp <= 0) {
    stateClass = "frozen";
    stateText = "Frozen Ice";
  }

  sliderStats.innerHTML = `
    <span>Solar Energy: <strong>${energy.toLocaleString()} W/m²</strong></span>
    <span>Est. Temp: <strong>${temp}°C</strong></span>
    <span class="water-badge ${stateClass}">${stateText}</span>
  `;
});

