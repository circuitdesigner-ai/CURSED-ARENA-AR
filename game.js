import * as THREE from "https://unpkg.com";
import { FilesetResolver, HandLandmarker } from "https://jsdelivr.net";
import { loadout, playSFX, showToast, spawnFloatingText, triggerFinisher } from "./armory.js";

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

let currentMode = null;
let myHP = 100;
let enemyHP = 100;
let peer = null;
let conn = null;
let activeRoomCode = "";
let lastMyAttackTime = 0;
let lastMyAttackName = "";

const video = document.getElementById("camera-feed");
const fxCanvas = document.getElementById("fx-canvas");
const fxCtx = fxCanvas.getContext("2d");
const statusLine = document.getElementById("status-line");

async function launchMode(mode) {
  currentMode = mode;
  statusLine.innerText = "⏳ Starting AR Camera...";
  const facing = mode === "jutsu" ? "user" : "environment";

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing }, audio: false });
    video.srcObject = stream;
    video.style.transform = facing === "user" ? "scaleX(-1)" : "none";

    document.getElementById("menu-screen").style.display = "none";
    document.getElementById("hud").style.display = "block";
    document.getElementById("reticle-wrap").style.display = mode === "laser" ? "block" : "none";
    document.getElementById("kills-pill").style.display = mode === "laser" ? "block" : "none";
    document.getElementById("active-weapon-pill").style.display = mode === "laser" ? "flex" : "none";
    document.getElementById("jutsu-dock").style.display = mode === "jutsu" ? "grid" : "none";

    if (mode === "laser") startLaserEngine();
    if (mode === "jutsu") startJutsuEngine();
  } catch (err) {
    statusLine.innerText = "❌ Camera permission needed";
    alert("Please allow Camera access in your browser settings to enter AR.");
  }
}

document.getElementById("btn-mode-laser").onclick = () => launchMode("laser");
document.getElementById("btn-mode-jutsu").onclick = () => launchMode("jutsu");
document.getElementById("exit-btn").onclick = () => location.reload();

let scene, camera, renderer, drones = new Array(), lasers = new Array(), kills = 0;
let weaponGroup = null, charmMesh = null, recoilZ = 0;

window.rebuild3DWeapon = function () {
  if (!scene) return;
  if (weaponGroup) scene.remove(weaponGroup);
  weaponGroup = new THREE.Group();

  const barrelLen = loadout.gun.id === "operator" ? 1.5 : (loadout.gun.id === "spectre" ? 0.75 : 1.1);
  const bodyMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.2, barrelLen),
    new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.85, roughness: 0.2 })
  );
  const trimMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.175, 0.05, barrelLen * 0.92),
    new THREE.MeshBasicMaterial({ color: loadout.skin.num })
  );
  trimMesh.position.y = 0.06;

  charmMesh = new THREE.Mesh(
    loadout.charm.id === "katana" ? new THREE.BoxGeometry(0.03, 0.16, 0.03) : new THREE.OctahedronGeometry(0.055, 0),
    new THREE.MeshBasicMaterial({ color: loadout.charm.hex })
  );
  charmMesh.position.set(-0.12, -0.06, -0.15);

  weaponGroup.add(bodyMesh, trimMesh, charmMesh);
  weaponGroup.position.set(0.38, -0.34, -0.75);
  weaponGroup.rotation.set(0.05, 0.12, 0);
  scene.add(weaponGroup);
};

function startLaserEngine() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.domElement.style.cssText = "position:fixed;inset:0;z-index:3;pointer-events:none;";
  document.body.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 1.5));
  const light = new THREE.DirectionalLight(0xffffff, 2.8);
  light.position.set(2, 5, 3);
  scene.add(light);

  window.rebuild3DWeapon();
  for (let i = 0; i < 4; i++) spawnDrone();

  window.addEventListener("pointerdown", (e) => {
    if (currentMode !== "laser" || e.target.closest("button") || e.target.closest("#active-weapon-pill")) return;
    fireLaser();
  });

  function animate() {
    requestAnimationFrame(animate);
    const t = performance.now() * 0.003;
    if (weaponGroup) {
      recoilZ *= 0.82;
      weaponGroup.position.z = -0.75 + recoilZ;
      weaponGroup.position.y = -0.34 + Math.sin(t * 1.4) * 0.008;
      if (charmMesh) {
        charmMesh.rotation.z = Math.sin(t * 2.5) * 0.35;
        charmMesh.rotation.y += 0.04;
      }
    }
    drones.forEach((d) => {
      d.rotation.y += 0.03;
      d.children.at(1).rotation.x += 0.05;
      d.position.x += d.userData.speedX;
      d.position.y += Math.sin(t * 0.7 + d.userData.bob) * 0.012;
      if (Math.abs(d.position.x) > 4.2) d.userData.speedX *= -1;
    });
    for (let i = lasers.length - 1; i >= 0; i--) {
      const b = lasers.at(i);
      b.position.z -= 1.35;
      b.position.x *= 0.85;
      b.position.y *= 0.85;
      if (b.position.z < -18) { scene.remove(b); lasers.splice(i, 1); }
    }
    renderer.render(scene, camera);
  }
  animate();
}

function spawnDrone() {
  const group = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.45, 1),
    new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.9, metalness: 0.7, roughness: 0.2 })
  );
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.75, 0.06, 12, 32),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  group.add(core, ring);
  group.position.set((Math.random() - 0.5) * 7, (Math.random() - 0.3) * 3.5, -5 - Math.random() * 6);
  group.userData = { speedX: (Math.random() - 0.5) * 0.03, bob: Math.random() * Math.PI * 2, hp: 70 };
  scene.add(group);
  drones.push(group);
}

function fireLaser() {
  playSFX("laser");
  recoilZ = 0.14;
  const ret = document.getElementById("reticle-wrap");
  ret.style.transform = "translate(-50%, -50%) scale(1.32)";
  setTimeout(() => { ret.style.transform = "translate(-50%, -50%) scale(1)"; }, 95);

  const offsets = loadout.gun.bolts === 1 ? new Array(0) : (loadout.gun.bolts === 3 ? new Array(-0.35, 0, 0.35) : new Array(-0.3, 0.3));
  const radius = loadout.gun.id === "operator" ? 0.08 : 0.04;

  for (const ox of offsets) {
    const bolt = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, 1.5, 8),
      new THREE.MeshBasicMaterial({ color: loadout.skin.num })
    );
    bolt.rotation.x = Math.PI / 2;
    bolt.position.set(ox, -0.35, -0.6);
    scene.add(bolt);
    lasers.push(bolt);
  }

  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
  const hits = raycaster.intersectObjects(drones, true);

  if (hits.length > 0) {
    let hitDrone = hits.at(0).object;
    while (hitDrone.parent && !drones.includes(hitDrone)) hitDrone = hitDrone.parent;
    hitDrone.userData.hp -= loadout.gun.dmg;
    hitDrone.scale.set(1.28, 1.28, 1.28);
    setTimeout(() => hitDrone.scale.set(1, 1, 1), 80);

    if (hitDrone.userData.hp <= 0) {
      scene.remove(hitDrone);
      drones = drones.filter((d) => d !== hitDrone);
      kills++;
      document.getElementById("kills-pill").innerText = `${kills} KILLS`;
      triggerFinisher();
      sendAttack(`${loadout.gun.name} FINISHER`, loadout.gun.dmg);
      spawnDrone();
    } else {
      spawnFloatingText(`-${loadout.gun.dmg}`, loadout.skin.hex);
    }
  } else {
    sendAttack(loadout.gun.name, Math.round(loadout.gun.dmg * 0.4));
  }
}
// Mode 2: AI Hand Jutsus
let landmarker = null;
let jutsuCooldown = 0;

const JUTSUS = {
  purple: { name: "HOLLOW PURPLE", color: "#c084fc", bg: "radial-gradient(circle, rgba(168,85,247,0.88), rgba(5,8,17,0.96))", dmg: 35 },
  red: { name: "REVERSAL: RED", color: "#f43f5e", bg: "radial-gradient(circle, rgba(244,63,94,0.88), rgba(5,8,17,0.96))", dmg: 30 },
  chidori: { name: "CHIDORI: 1000 BIRDS", color: "#38bdf8", bg: "radial-gradient(circle, rgba(56,189,248,0.9), rgba(5,8,17,0.96))", dmg: 30 },
  rasengan: { name: "RASENGAN", color: "#0ea5e9", bg: "radial-gradient(circle, rgba(14,165,233,0.85), rgba(5,8,17,0.94))", dmg: 25 },
  clone: { name: "SHADOW CLONE JUTSU", color: "#38bdf8", bg: "radial-gradient(circle, rgba(56,189,248,0.82), rgba(5,8,17,0.94))", dmg: 25 },
  domain: { name: "DOMAIN EXPANSION", color: "#fb7185", bg: "radial-gradient(circle, rgba(225,29,72,0.92), rgba(0,0,0,0.98))", dmg: 45 }
};

document.querySelectorAll(".j-slot").forEach((btn) => {
  btn.onclick = () => {
    const key = btn.getAttribute("data-j");
    if (JUTSUS[key]) triggerJutsu(key);
  };
});

async function startJutsuEngine() {
  showToast("⏳ Loading AI Hand Tracker...", "#38bdf8", 2800);
  try {
    const vision = await FilesetResolver.forVisionTasks(
      "https://jsdelivr.net"
    );
    landmarker = await HandLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath: "https://googleapis.com",
        delegate: "GPU"
      },
      runningMode: "VIDEO",
      numHands: 2
    });
    showToast("✅ Hands Ready • Make a Sign or Tap Below", "#10b981", 2400);
    requestAnimationFrame(jutsuLoop);
  } catch (e) {
    showToast("Tap any Jutsu icon below to cast!", "#c084fc", 3000);
  }
}

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function triggerJutsu(key) {
  if (Date.now() < jutsuCooldown) return;
  const j = JUTSUS[key];
  jutsuCooldown = Date.now() + 3000;
  const slot = document.querySelector(`.j-slot[data-j="${key}"]`);
  if (slot) {
    slot.classList.add("lit");
    setTimeout(() => slot.classList.remove("lit"), 1600);
  }
  triggerFinisher({ name: j.name, ico: "🔮", color: j.color, bg: j.bg });
  spawnFloatingText(`-${j.dmg} DMG`, j.color);
  sendAttack(j.name, j.dmg);
}

function detectJutsu(hands) {
  if (!hands.length || Date.now() < jutsuCooldown) return;
  const h = hands.at(0);
  const wrist = h.at(0), thumbTip = h.at(4), indexTip = h.at(8), middleTip = h.at(12), ringTip = h.at(16), pinkyTip = h.at(20);
  const pinch = dist(thumbTip, indexTip) < 0.055;
  const indexUp = dist(indexTip, wrist) > 0.26;
  const middleUp = dist(middleTip, wrist) > 0.26;
  const ringDown = dist(ringTip, wrist) < 0.18;
  const pinkyDown = dist(pinkyTip, wrist) < 0.18;
  const allOpen = indexUp && middleUp && dist(ringTip, wrist) > 0.24 && dist(pinkyTip, wrist) > 0.22;
  const fist = dist(indexTip, wrist) < 0.16 && dist(middleTip, wrist) < 0.16;

  if (pinch && middleUp) return triggerJutsu("purple");
  if (indexUp && !middleUp && ringDown && pinkyDown) return triggerJutsu("red");
  if (indexUp && middleUp && ringDown && pinkyDown) return triggerJutsu("chidori");
  if (allOpen && Math.abs(h.at(9).x - 0.5) < 0.18 && Math.abs(h.at(9).y - 0.5) < 0.18) return triggerJutsu("rasengan");
  if (hands.length === 2 && dist(hands.at(0).at(9), hands.at(1).at(9)) < 0.17) return triggerJutsu("clone");
  if (fist && wrist.y < 0.36) return triggerJutsu("domain");
}

function jutsuLoop() {
  if (landmarker && video.readyState >= 2) {
    const res = landmarker.detectForVideo(video, performance.now());
    const hands = res.landmarks || new Array();
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);

    for (const h of hands) {
      const palm = h.at(9);
      const x = (1 - palm.x) * fxCanvas.width;
      const y = palm.y * fxCanvas.height;
      const grad = fxCtx.createRadialGradient(x, y, 6, x, y, 95);
      grad.addColorStop(0, "rgba(192,132,252,0.92)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      fxCtx.fillStyle = grad;
      fxCtx.beginPath();
      fxCtx.arc(x, y, 95, 0, Math.PI * 2);
      fxCtx.fill();
    }
    detectJutsu(hands);
  }
  requestAnimationFrame(jutsuLoop);
}
// 4-Letter Room Multiplayer
function randomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 4; i++) out += chars.charAt(Math.floor(Math.random() * chars.length));
  return out;
}

document.getElementById("create-room-btn").onclick = () => {
  if (typeof Peer === "undefined") return;
  const code = randomCode();
  activeRoomCode = code;
  statusLine.innerText = "Creating room...";
  peer = new Peer("lwj-" + code);
  peer.on("open", () => {
    document.getElementById("code-banner").style.display = "flex";
    document.getElementById("room-code-display").innerText = code;
    statusLine.innerText = `Share ${code} with a friend, then pick a mode!`;
  });
  peer.on("connection", (c) => {
    conn = c;
    bindConnection();
    statusLine.innerText = "✅ Friend Joined! Pick any mode to battle!";
  });
};

document.getElementById("share-code-btn").onclick = () => {
  if (navigator.clipboard && activeRoomCode) {
    navigator.clipboard.writeText(activeRoomCode);
    document.getElementById("share-code-btn").innerText = "COPIED!";
    setTimeout(() => { document.getElementById("share-code-btn").innerText = "COPY CODE"; }, 1500);
  }
};

document.getElementById("join-room-btn").onclick = () => {
  if (typeof Peer === "undefined") return;
  const code = document.getElementById("join-code-input").value.trim().toUpperCase();
  if (code.length !== 4) { statusLine.innerText = "Enter a 4-letter code first"; return; }
  statusLine.innerText = `Joining ${code}...`;
  peer = new Peer();
  peer.on("open", () => {
    conn = peer.connect("lwj-" + code);
    bindConnection();
  });
};

function bindConnection() {
  conn.on("open", () => {
    statusLine.innerText = "🔥 CONNECTED! Pick a Mode to Battle!";
    syncHP();
  });
  conn.on("data", (data) => {
    if (data.type === "attack") {
      if (Date.now() - lastMyAttackTime < 1500) {
        triggerClash(lastMyAttackName, data.name);
      } else {
        takeDamage(data.damage, `⚠️ HIT BY ${data.name}`, data.finisher);
      }
    } else if (data.type === "hp") {
      enemyHP = data.hp;
      updateHPUI();
    } else if (data.type === "clash_win") {
      takeDamage(40, "💥 LOST JUTSU CLASH!", null);
    }
  });
}

function sendAttack(name, damage) {
  lastMyAttackTime = Date.now();
  lastMyAttackName = name;
  if (conn && conn.open) conn.send({ type: "attack", name, damage, finisher: loadout.finisher });
}

function takeDamage(dmg, msg, attackerFinisher) {
  myHP = Math.max(0, myHP - dmg);
  updateHPUI();
  syncHP();
  if (navigator.vibrate) navigator.vibrate(250);
  const vig = document.getElementById("vignette");
  vig.style.boxShadow = "inset 0 0 90px #f43f5e";
  setTimeout(() => { vig.style.boxShadow = "none"; }, 350);
  showToast(msg, "#f43f5e", 1800);
  spawnFloatingText(`-${dmg} HP`, "#f43f5e");

  if (myHP <= 0) {
    if (attackerFinisher) triggerFinisher(attackerFinisher);
    setTimeout(() => {
      alert("💀 ELIMINATED! Tap OK for Rematch.");
      myHP = 100; enemyHP = 100;
      updateHPUI(); syncHP();
    }, 1200);
  }
}

function triggerClash(myMove, enemyMove) {
  let taps = 0;
  const overlay = document.createElement("div");
  overlay.style.cssText = "position:fixed;inset:0;z-index:50;background:radial-gradient(circle,#7e22ce,#03050a);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;";
  overlay.innerHTML = `<h2 style="font-size:2rem;color:#facc15;margin-bottom:10px;">⚡ JUTSU CLASH! ⚡</h2><p style="margin-bottom:20px;">${myMove} VS ${enemyMove}</p><button id="clash-tap-btn" style="width:190px;height:190px;border-radius:50%;border:4px solid #fff;background:#ec4899;color:#fff;font-size:1.4rem;font-weight:900;">TAP FAST!</button>`;
  document.body.appendChild(overlay);
  document.getElementById("clash-tap-btn").onclick = () => {
    taps++;
    if (taps >= 12) {
      overlay.remove();
      if (conn && conn.open) conn.send({ type: "clash_win" });
      triggerFinisher(loadout.finisher);
    }
  };
  setTimeout(() => { if (document.body.contains(overlay)) overlay.remove(); }, 3000);
}

function syncHP() { if (conn && conn.open) conn.send({ type: "hp", hp: myHP }); }
function updateHPUI() {
  document.getElementById("hp-text").innerText = myHP;
  document.getElementById("foe-text").innerText = enemyHP;
  document.getElementById("hp-bar").style.width = `${myHP}%`;
  document.getElementById("foe-bar").style.width = `${enemyHP}%`;
}

// Viral Clip Recorder
const recCanvas = document.createElement("canvas");
const recCtx = recCanvas.getContext("2d");
let recorder = null, chunks = new Array(), recording = false, recTimer = null, recSecs = 0;
const recBtn = document.getElementById("rec-btn");
const recLabel = document.getElementById("rec-label");

function drawCompositeFrame() {
  if (!recording) return;
  recCanvas.width = window.innerWidth;
  recCanvas.height = window.innerHeight;
  if (video.readyState >= 2) {
    recCtx.save();
    if (currentMode === "jutsu") { recCtx.translate(recCanvas.width, 0); recCtx.scale(-1, 1); }
    recCtx.drawImage(video, 0, 0, recCanvas.width, recCanvas.height);
    recCtx.restore();
  }
  if (renderer && renderer.domElement) recCtx.drawImage(renderer.domElement, 0, 0, recCanvas.width, recCanvas.height);
  recCtx.drawImage(fxCanvas, 0, 0, recCanvas.width, recCanvas.height);
  recCtx.fillStyle = "rgba(5, 8, 17, 0.72)";
  recCtx.fillRect(14, recCanvas.height - 46, 220, 30);
  recCtx.fillStyle = loadout.skin.hex;
  recCtx.font = "900 13px sans-serif";
  recCtx.fillText("⚡ CURSED ARENA AR", 24, recCanvas.height - 26);
  requestAnimationFrame(drawCompositeFrame);
}

recBtn.onclick = () => {
  if (!recording) {
    recording = true; recSecs = 0; drawCompositeFrame();
    const stream = recCanvas.captureStream(30);
    recorder = new MediaRecorder(stream);
    chunks = new Array();
    recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: "video/webm" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "cursed-arena-clip.webm";
      a.click();
    };
    recorder.start();
    recBtn.classList.add("active");
    recLabel.innerText = "0:00";
    recTimer = setInterval(() => {
      recSecs++;
      recLabel.innerText = `0:${recSecs < 10 ? "0" + recSecs : recSecs}`;
    }, 1000);
  } else {
    recording = false; clearInterval(recTimer); recorder.stop();
    recBtn.classList.remove("active"); recLabel.innerText = "REC CLIP";
  }
};
