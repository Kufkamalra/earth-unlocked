(function () {
  if (typeof THREE === "undefined") return;

  const container = document.getElementById("hero3d");
  if (!container) return;

  const scene = new THREE.Scene();
  const width = container.clientWidth || 520;
  const height = container.clientHeight || 620;

  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.set(0, 1.15, 6.2);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const loader = new THREE.TextureLoader();

  function loadSharpTexture(path) {
    const tex = loader.load(path);
    tex.anisotropy = maxAniso;
    return tex;
  }

  const ambient = new THREE.AmbientLight(0xffffff, 0.32);
  scene.add(ambient);

  const sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.position.set(5, 2.5, 4);
  scene.add(sun);

  const systemGroup = new THREE.Group();
  scene.add(systemGroup);

  // Earth with fixed 23.5-degree axial tilt
  const earthTilt = new THREE.Group();
  earthTilt.rotation.z = (23.5 * Math.PI) / 180;
  systemGroup.add(earthTilt);

  const earthRadius = 1.32;
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(earthRadius, 64, 64),
    new THREE.MeshStandardMaterial({
      map: loadSharpTexture("earth.jpg"),
      roughness: 0.55,
      metalness: 0.05
    })
  );
  earthTilt.add(earth);

  // 3D Cloud Layer (slightly larger transparent sphere)
  const cloudsTex = loadSharpTexture("earth-clouds.jpg");
  const clouds = new THREE.Mesh(
    new THREE.SphereGeometry(earthRadius * 1.012, 64, 64),
    new THREE.MeshStandardMaterial({
      map: cloudsTex,
      alphaMap: cloudsTex,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
      roughness: 0.9
    })
  );
  earthTilt.add(clouds);

  // Soft Atmospheric Blue Fresnel Rim Glow
  const atmosMat = new THREE.ShaderMaterial({
    vertexShader: `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vNormal;
      void main() {
        float intensity = pow(0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
        gl_FragColor = vec4(0.28, 0.62, 1.0, 1.0) * intensity * 0.85;
      }
    `,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false
  });
  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(earthRadius * 1.045, 64, 64),
    atmosMat
  );
  earthTilt.add(atmosphere);

  // Moon orbital plane tilted at 5.14 degrees relative to Earth's equator
  const moonPlane = new THREE.Group();
  moonPlane.rotation.z = (5.14 * Math.PI) / 180;
  systemGroup.add(moonPlane);

  const orbitRadius = 2.35;
  const orbitPts = [];
  for (let i = 0; i < 128; i++) {
    const a = (i / 128) * Math.PI * 2;
    orbitPts.push(new THREE.Vector3(Math.cos(a) * orbitRadius, 0, Math.sin(a) * orbitRadius));
  }
  const orbitLine = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(orbitPts),
    new THREE.LineBasicMaterial({ color: 0xc4b5fd, transparent: true, opacity: 0.25 })
  );
  moonPlane.add(orbitLine);

  // Tidally locked Moon orbiting counterclockwise (~1/27th of Earth's spin speed)
  const moonPivot = new THREE.Group();
  moonPlane.add(moonPivot);

  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 36, 36),
    new THREE.MeshStandardMaterial({
      map: loadSharpTexture("moon.jpg"),
      roughness: 0.9,
      metalness: 0.02
    })
  );
  moon.position.set(orbitRadius, 0, 0);
  moonPivot.add(moon);

  // Smooth damped mouse drag (stays naturally at viewed angle)
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let velX = 0;
  let velY = 0;
  const damping = 0.92;
  container.style.cursor = "grab";

  container.addEventListener("pointerdown", (e) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
    velX = 0;
    velY = 0;
    container.style.cursor = "grabbing";
    container.setPointerCapture(e.pointerId);
  });
  container.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    prevX = e.clientX;
    prevY = e.clientY;
    velX = dx * 0.008;
    velY = dy * 0.006;
    systemGroup.rotation.y += velX;
    systemGroup.rotation.x += velY;
  });
  container.addEventListener("pointerup", () => {
    isDragging = false;
    container.style.cursor = "grab";
  });
  container.addEventListener("pointercancel", () => {
    isDragging = false;
    container.style.cursor = "grab";
  });

  window.addEventListener("resize", () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  const earthSpinSpeed = 0.006;
  const cloudSpinSpeed = 0.0075;
  const moonOrbitSpeed = earthSpinSpeed / 27;

  function animate() {
    earth.rotation.y += earthSpinSpeed;
    clouds.rotation.y += cloudSpinSpeed;
    moonPivot.rotation.y += moonOrbitSpeed;

    if (!isDragging) {
      systemGroup.rotation.y += velX;
      systemGroup.rotation.x += velY;
      velX *= damping;
      velY *= damping;
    }

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
})();

