// Ambient Cursor Spotlight
const cursorGlow = document.getElementById("cursorGlow");
window.addEventListener("mousemove", (e) => {
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

// Scroll Progress & Reveal
const progressBar = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
});

const observer = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Earth Layers Inspector
const layersData = {
  crust: {
    title: "Crust: Earth's Outer Shell",
    desc: "The crust is the thin, brittle rock layer on the outside of Earth. It is made of lighter silicate rocks and is thicker under continents (30–70 km) than under ocean basins (5–10 km).",
    specs: [
      "<strong>Major Elements:</strong> Oxygen (46.6%), Silicon (27.7%), Aluminum (8.1%), Iron (5.0%)",
      "<strong>Physical State:</strong> Solid rigid rock",
      "<strong>Function:</strong> Forms continents and ocean floors, broken into moving tectonic plates"
    ]
  },
  mantle: {
    title: "Mantle: The Middle Layer",
    desc: "The mantle is about 2,900 km thick and makes up most of Earth's volume. Even though it is solid rock, high heat lets it flow very slowly over millions of years.",
    specs: [
      "<strong>Major Elements:</strong> Oxygen, Silicon, Magnesium, Iron",
      "<strong>Physical State:</strong> Hot solid rock that flows slowly",
      "<strong>Function:</strong> Carries heat upward through convection currents that move the plates above"
    ]
  },
  "outer-core": {
    title: "Outer Core: Liquid Metal Layer",
    desc: "The outer core is a layer of liquid iron and nickel about 2,200 km thick. As this liquid metal moves around, it creates Earth's magnetic field.",
    specs: [
      "<strong>Major Elements:</strong> Iron (~85%) and Nickel (~10%)",
      "<strong>Physical State:</strong> Liquid metal (4,000°C to 5,500°C)",
      "<strong>Function:</strong> Generates Earth's magnetic field, which blocks solar wind"
    ]
  },
  "inner-core": {
    title: "Inner Core: Solid Metal Center",
    desc: "The inner core is a solid ball of iron and nickel with a radius of about 1,220 km. Even though temperatures reach around 5,500°C, the weight of the layers above keeps it solid.",
    specs: [
      "<strong>Major Elements:</strong> Iron and Nickel",
      "<strong>Physical State:</strong> Solid metal under extreme pressure",
      "<strong>Function:</strong> Releases heat that helps drive movement in the outer core and mantle"
    ]
  }
};

function selectLayer(key) {
  const data = layersData[key];
  if (!data) return;
  document.getElementById("layerTitle").textContent = data.title;
  document.getElementById("layerDesc").textContent = data.desc;
  document.getElementById("layerSpecs").innerHTML = data.specs.map((s) => `<li>${s}</li>`).join("");
  document.querySelectorAll(".layer-btn").forEach((b) => b.classList.toggle("active", b.dataset.layer === key));
}

document.querySelectorAll(".layer-btn, .layer-ring").forEach((el) => {
  el.addEventListener("click", () => selectLayer(el.dataset.layer));
});

// 3D Tilt on Planet & Process Cards
document.querySelectorAll(".p-card, .process-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(600px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-2px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// Interactive Quick Check Quiz
document.querySelectorAll(".quiz-q").forEach((q) => {
  const answer = q.dataset.answer;
  q.querySelectorAll(".q-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      q.querySelectorAll(".q-opt").forEach((b) => b.classList.remove("correct", "wrong"));
      btn.classList.add(btn.dataset.opt === answer ? "correct" : "wrong");
    });
  });
});

