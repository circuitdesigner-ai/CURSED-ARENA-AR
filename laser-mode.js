import * as THREE from "https://unpkg.com";

let scene, camera, renderer, audioCtx;
let drones = [];
let lasers = [];
let laserModeActive = false;
let droneScore = 0;

// Hook into startGame('laser')
const prevStartGame = window.startGame;
window.startGame = async function (mode) {
  await prevStartGame(mode);
  if (mode === "laser") {
    initLaserMode();
  }
};

function initLaserMode() {
  if (laserModeActive) return;
  laserModeActive = true;

  // 1. Setup Transparent 3D Overlay
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 0);

  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.domElement.style.cssText = "position:fixed;inset:0;z-index:3;pointer-events:none;";
  document.body.appendChild(renderer.domElement);

  // Lighting for 3D Drones
  scene.add(new THREE.AmbientLight(0xffffff, 1.2));
  const dirLight = new THREE.DirectionalLight(0x38bdf8, 2.5);
  dirLight.position.set(2, 5, 3);
  scene.add(dirLight);

  // 2. Add Score Badge & Tap-to-Fire Hint
  const topBar = document.querySelector(".top-bar");
  if (topBar) {
    const scoreBadge = document.createElement("div");
    scoreBadge.className = "badge";
    scoreBadge.id = "drone-score";
    scoreBadge.innerText = "KILLS: 0";
    topBar.insertBefore(scoreBadge, topBar.lastElementChild);
  }

  // Spawn initial wave of 4 AR drones around the player
  for (let i = 0; i < 4; i++) spawnDrone();

  // 3. Tap Anywhere to Fire Twin Lasers
  window.addEventListener("pointerdown", (e) => {
    if (!laserModeActive || e.target.tagName === "BUTTON") return;
    fireLaser();
  });

  window.addEventListener("resize", () => {
    if (!renderer) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  animateLaserMode();
}

function spawnDrone() {
  const group = new THREE.Group();

  // Glowing Core Sphere
  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.45, 1),
    new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.9,
      metalness: 0.7,
      roughness: 0.2
    })
  );
  group.add(core);

  // Outer Sci-Fi Ring
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.75, 0.06, 12, 32),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  group.add(ring);

  // Place randomly in front of the player's camera
  group.position.set(
    (Math.random() - 0.5) * 7,
    (Math.random() - 0.3) * 3.5,
    -5 - Math.random() * 6
  );

  group.userData = {
    speedX: (Math.random() - 0.5) * 0.03,
    bobOffset: Math.random() * Math.PI * 2,
    hp: 2
  };

  scene.add(group);
  drones.push(group);
}

function fireLaser() {
  playLaserSound();

  // Visual Crosshair Pulse
  const ch = document.getElementById("crosshair");
  if (ch) {
    ch.style.transform = "translate(-50%, -50%) scale(1.35)";
    ch.style.borderColor = "#f43f5e";
    setTimeout(() => {
      ch.style.transform = "translate(-50%, -50%) scale(1)";
      ch.style.borderColor = "#38bdf8";
    }, 100);
  }

  // Spawn Twin Neon Laser Bolts from bottom corners toward center reticle
  [-0.35, 0.35].forEach((offsetX) => {
    const bolt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 1.4, 8),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    bolt.rotation.x = Math.PI / 2;
    bolt.position.set(offsetX, -0.5, -0.5);
    scene.add(bolt);
    lasers.push(bolt);
  });

  // Raycast from center crosshair to check if a Drone is locked on
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
  const hits = raycaster.intersectObjects(drones, true);

  if (hits.length > 0) {
    // Hit a 3D Drone!
    let hitDrone = hits[0].object;
    while (hitDrone.parent && !drones.includes(hitDrone)) {
      hitDrone = hitDrone.parent;
    }

    hitDrone.userData.hp -= 1;
    hitDrone.scale.set(1.25, 1.25, 1.25);
    setTimeout(() => hitDrone.scale.set(1, 1, 1), 80);

    if (hitDrone.userData.hp <= 0) {
      scene.remove(hitDrone);
      drones = drones.filter((d) => d !== hitDrone);
      droneScore++;
      const scoreEl = document.getElementById("drone-score");
      if (scoreEl) scoreEl.innerText = "KILLS: " + droneScore;

      // Destroying a drone also blasts your multiplayer opponent for 15 DMG!
      if (window.sendAttack) window.sendAttack("⚡ DRONE STRIKE", 15);
      spawnDrone();
    }
  } else {
    // Direct PvP Laser Shot (deals 10 DMG over 4-letter room code)
    if (window.sendAttack) window.sendAttack("🔫 PLASMA BOLT", 10);
  }
}

function playLaserSound() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(880, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(140, audioCtx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.14);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.14);
  } catch (e) {}
}

function animateLaserMode() {
  requestAnimationFrame(animateLaserMode);
  const t = performance.now() * 0.002;

  // Move & spin drones
  drones.forEach((d) => {
    d.rotation.y += 0.03;
    d.children[1].rotation.x += 0.05;
    d.position.x += d.userData.speedX;
    d.position.y += Math.sin(t + d.userData.bobOffset) * 0.012;
    if (Math.abs(d.position.x) > 4.2) d.userData.speedX *= -1;
  });

  // Fly laser bolts forward into the room
  for (let i = lasers.length - 1; i >= 0; i--) {
    const bolt = lasers[i];
    bolt.position.z -= 1.2;
    bolt.position.x *= 0.85;
    bolt.position.y *= 0.85;
    if (bolt.position.z < -18) {
      scene.remove(bolt);
      lasers.splice(i, 1);
    }
  }

  renderer.render(scene, camera);
}
