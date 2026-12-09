(function () {
  if (typeof THREE === "undefined") return;

  const loader = new THREE.TextureLoader();

  document.querySelectorAll(".p-globe-3d").forEach((container) => {
    const type = container.dataset.planet;
    const size = 90;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 3.1;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xffffff, 1.25);
    sun.position.set(4, 2, 4);
    scene.add(sun);

    const geo = new THREE.SphereGeometry(1, 32, 32);
    const mat = new THREE.MeshStandardMaterial({
      map: loader.load(`${type}.jpg`),
      roughness: type === "earth" ? 0.55 : 0.85,
      metalness: 0.05
    });
    const sphere = new THREE.Mesh(geo, mat);
    scene.add(sphere);

    let isDragging = false;
    let prevX = 0;

    container.addEventListener("pointerdown", (e) => {
      isDragging = true;
      prevX = e.clientX;
      container.setPointerCapture(e.pointerId);
    });
    container.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      prevX = e.clientX;
      sphere.rotation.y += dx * 0.015;
    });
    container.addEventListener("pointerup", () => {
      isDragging = false;
    });
    container.addEventListener("pointercancel", () => {
      isDragging = false;
    });

    function animate() {
      if (!isDragging) {
        sphere.rotation.y += 0.006;
      }
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }
    animate();
  });
})();

