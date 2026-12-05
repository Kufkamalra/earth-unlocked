const starCanvas = document.getElementById("starfield");
const sCtx = starCanvas.getContext("2d");
let stars = [];
let shootingStar = null;

function resizeStarfield() {
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
  stars = Array.from({ length: 130 }, () => ({
    x: Math.random() * starCanvas.width,
    y: Math.random() * starCanvas.height,
    r: Math.random() * 1.4 + 0.3,
    a: Math.random() * 0.7 + 0.2,
    v: Math.random() * 0.16 + 0.03
  }));
}

function drawStarfield() {
  sCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);

  for (const s of stars) {
    s.y -= s.v;
    if (s.y < 0) {
      s.y = starCanvas.height;
      s.x = Math.random() * starCanvas.width;
    }
    sCtx.beginPath();
    sCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    sCtx.fillStyle = `rgba(226, 232, 240, ${s.a})`;
    sCtx.fill();
  }

  // Occasional shooting star
  if (!shootingStar && Math.random() < 0.004) {
    shootingStar = {
      x: Math.random() * starCanvas.width * 0.8,
      y: Math.random() * starCanvas.height * 0.4,
      vx: 7,
      vy: 3.5,
      life: 1
    };
  }
  if (shootingStar) {
    sCtx.beginPath();
    sCtx.moveTo(shootingStar.x, shootingStar.y);
    sCtx.lineTo(shootingStar.x - shootingStar.vx * 5, shootingStar.y - shootingStar.vy * 5);
    sCtx.strokeStyle = `rgba(196, 181, 253, ${shootingStar.life})`;
    sCtx.lineWidth = 1.6;
    sCtx.stroke();
    shootingStar.x += shootingStar.vx;
    shootingStar.y += shootingStar.vy;
    shootingStar.life -= 0.03;
    if (shootingStar.life <= 0) shootingStar = null;
  }

  requestAnimationFrame(drawStarfield);
}

window.addEventListener("resize", resizeStarfield);
resizeStarfield();
drawStarfield();
