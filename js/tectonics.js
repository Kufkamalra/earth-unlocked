const tecCanvas = document.getElementById("tectonicCanvas");
const tCtx = tecCanvas.getContext("2d");
let tecMode = "divergent";
let tecTick = 0;

const tecCaptions = {
  divergent:
    "<strong>Seafloor Spreading (Divergent):</strong> Plates pull apart at mid-ocean ridges like the Mid-Atlantic Ridge. Magma rises into the gap and cools into new ocean crust.",
  convergent:
    "<strong>Mountain Building (Convergent):</strong> Two continental plates push into each other. Neither sinks easily, so the rock folds upward into mountain ranges like the Himalayas.",
  subduction:
    "<strong>Subduction and Volcanoes:</strong> A dense ocean plate slides under a continental plate. Water from the sinking plate helps melt mantle rock, which rises to form volcanoes.",
  transform:
    "<strong>Earthquakes (Transform):</strong> Plates slide sideways past each other along faults like the San Andreas. Friction locks them until the stress snaps and causes an earthquake."
};

function drawTectonics() {
  tecTick += 0.03;
  const w = tecCanvas.width;
  const h = tecCanvas.height;
  tCtx.clearRect(0, 0, w, h);

  tCtx.fillStyle = "#7c2d12";
  tCtx.fillRect(0, 80, w, h - 80);

  const shift = Math.sin(tecTick) * 14;

  if (tecMode === "divergent") {
    tCtx.fillStyle = "#f97316";
    tCtx.beginPath();
    tCtx.moveTo(w / 2 - 18, h);
    tCtx.lineTo(w / 2, 52);
    tCtx.lineTo(w / 2 + 18, h);
    tCtx.fill();

    tCtx.fillStyle = "#334155";
    tCtx.fillRect(10 - Math.abs(shift), 52, w / 2 - 22, 30);
    tCtx.fillRect(w / 2 + 12 + Math.abs(shift), 52, w / 2 - 22, 30);
  } else if (tecMode === "convergent") {
    tCtx.fillStyle = "#475569";
    tCtx.fillRect(20 + Math.abs(shift) * 0.6, 54, w / 2 - 20, 30);
    tCtx.fillRect(w / 2 - Math.abs(shift) * 0.6, 54, w / 2 - 20, 30);

    tCtx.fillStyle = "#64748b";
    tCtx.beginPath();
    tCtx.moveTo(w / 2 - 42, 54);
    tCtx.lineTo(w / 2, 22 - Math.abs(shift) * 0.4);
    tCtx.lineTo(w / 2 + 42, 54);
    tCtx.fill();
  } else if (tecMode === "subduction") {
    tCtx.fillStyle = "#475569";
    tCtx.fillRect(w / 2 - 10, 50, w / 2, 32);

    tCtx.save();
    tCtx.translate(w / 2, 65);
    tCtx.rotate(0.45);
    tCtx.fillStyle = "#334155";
    tCtx.fillRect(-170 + (tecTick * 12) % 30, -10, 190, 22);
    tCtx.restore();

    tCtx.fillStyle = "#94a3b8";
    tCtx.beginPath();
    tCtx.moveTo(w / 2 + 45, 50);
    tCtx.lineTo(w / 2 + 70, 22);
    tCtx.lineTo(w / 2 + 95, 50);
    tCtx.fill();
    tCtx.fillStyle = "#ef4444";
    tCtx.beginPath();
    tCtx.arc(w / 2 + 70, 18, 4 + Math.abs(Math.sin(tecTick * 2)) * 3, 0, Math.PI * 2);
    tCtx.fill();
  } else if (tecMode === "transform") {
    tCtx.fillStyle = "#334155";
    tCtx.fillRect(20, 35, w - 40, 55);
    tCtx.fillStyle = "#475569";
    tCtx.fillRect(20 + shift, 102, w - 40, 55);

    const pulse = (tecTick * 22) % 55;
    tCtx.beginPath();
    tCtx.arc(w / 2, 96, pulse, 0, Math.PI * 2);
    tCtx.strokeStyle = `rgba(245, 158, 11, ${1 - pulse / 55})`;
    tCtx.lineWidth = 2;
    tCtx.stroke();
  }

  requestAnimationFrame(drawTectonics);
}
drawTectonics();

document.querySelectorAll(".sim-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    tecMode = btn.dataset.mode;
    document.querySelectorAll(".sim-btn").forEach((b) => b.classList.toggle("active", b === btn));
    document.getElementById("tectonicCaption").innerHTML = tecCaptions[tecMode];
  });
});

