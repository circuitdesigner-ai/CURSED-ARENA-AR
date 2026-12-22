// 1. Scroll-Reveal Animations
document.addEventListener("DOMContentLoaded", function () {
  var cards = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.1 });
    cards.forEach(function (c) { obs.observe(c); });
  } else {
    cards.forEach(function (c) { c.classList.add("visible"); });
  }
});

// 2. Tactical Armory Data
var ARMORY = {
  guns: [
    { id: "vandal", name: "Vandal-X Pulse", ico: "🔫", dmg: 35, rate: "RAPID", bolts: 2, desc: "Twin-barrel plasma rifle" },
    { id: "phantom", name: "Phantom-V SMG", ico: "⚡", dmg: 25, rate: "ULTRA", bolts: 3, desc: "Triple-burst hyper SMG" },
    { id: "operator", name: "Operator Railgun", ico: "🎯", dmg: 70, rate: "HEAVY", bolts: 1, desc: "One-shot sniper beam" },
    { id: "spectre", name: "Cursed Blaster", ico: "🔮", dmg: 45, rate: "ARCANE", bolts: 2, desc: "High-impact spirit pistol" }
  ],
  skins: [
    { id: "gold", name: "Royal Sovereign", ico: "👑", hex: "#fde047", num: 0xfde047, desc: "24K champion gold plating" },
    { id: "cyan", name: "Cyber Cyan", ico: "💎", hex: "#38bdf8", num: 0x38bdf8, desc: "Neon electric blue finish" },
    { id: "void", name: "Void Amethyst", ico: "🟣", hex: "#c084fc", num: 0xc084fc, desc: "Hollow cursed purple aura" },
    { id: "oni", name: "Crimson Oni", ico: "👹", hex: "#f43f5e", num: 0xf43f5e, desc: "Demon blood red chassis" }
  ],
  charms: [
    { id: "orb", name: "Mini Hollow Orb", ico: "🔮", hex: 0xa855f7, desc: "Spinning purple energy buddy" },
    { id: "finger", name: "Cursed Finger", ico: "🦴", hex: 0xf43f5e, desc: "Sealed special-grade relic" },
    { id: "katana", name: "Cyber Katana", ico: "🗡️", hex: 0x38bdf8, desc: "Mini glowing plasma blade" },
    { id: "drone", name: "Pocket Drone", ico: "🛸", hex: 0xfacc15, desc: "Golden scout companion" }
  ],
  finishers: [
    { id: "lightning", name: "Orbital Lightning", short: "LIGHTNING", ico: "⚡", color: "#38bdf8", bg: "radial-gradient(circle, rgba(56,189,248,0.92), rgba(5,8,17,0.96))", desc: "Sky thunderbolt obliteration" },
    { id: "collapse", name: "Hollow Collapse", short: "SINGULARITY", ico: "🟣", color: "#c084fc", bg: "radial-gradient(circle, rgba(168,85,247,0.92), rgba(0,0,0,0.98))", desc: "Black-hole purple implosion" },
    { id: "sakura", name: "Crimson Slash", short: "ONI SLASH", ico: "⚔️", color: "#f43f5e", bg: "radial-gradient(circle, rgba(244,63,94,0.92), rgba(5,8,17,0.96))", desc: "Anime katana screen slice" },
    { id: "nova", name: "Solar Supernova", short: "SUPERNOVA", ico: "☀️", color: "#fde047", bg: "radial-gradient(circle, rgba(250,204,21,0.92), rgba(15,10,0,0.96))", desc: "Blinding golden star burst" }
  ]
};

var loadout = {
  gun: ARMORY.guns[0],
  skin: ARMORY.skins[0],
  charm: ARMORY.charms[0],
  finisher: ARMORY.finishers[0]
};

var activeTab = "guns";
var currentMode = null;
var myHP = 100;
var enemyHP = 100;
var peer = null;
var conn = null;
var activeRoomCode = "";
var lastMyAttackTime = 0;
var lastMyAttackName = "";
var audioCtx = null;

var video = document.getElementById("camera-feed");
var fxCanvas = document.getElementById("fx-canvas");
var fxCtx = fxCanvas.getContext("2d");
var statusLine = document.getElementById("status-line");

function playSFX(type) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    var now = audioCtx.currentTime;
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.type = type === "laser" ? (loadout.gun.id === "operator" ? "square" : "sawtooth") : "triangle";
    osc.frequency.setValueAtTime(type === "laser" ? (loadout.gun.id === "operator" ? 420 : 960) : 95, now);
    osc.frequency.exponentialRampToValueAtTime(type === "laser" ? 90 : 680, now + (type === "laser" ? 0.16 : 0.6));
    gain.gain.setValueAtTime(type === "laser" ? 0.2 : 0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (type === "laser" ? 0.16 : 0.65));
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(now + (type === "laser" ? 0.16 : 0.65));
  } catch (e) {}
}

function showToast(text, color, ms) {
  var toast = document.getElementById("toast-banner");
  toast.style.display = "block";
  toast.style.border = "1px solid " + color;
  toast.style.color = color;
  toast.innerText = text;
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { toast.style.display = "none"; }, ms || 2000);
}

function spawnFloatingText(text, color) {
  var el = document.createElement("div");
  el.className = "dmg-float";
  el.style.color = color || "#fde047";
  el.innerText = text;
  document.body.appendChild(el);
  setTimeout(function () { el.remove(); }, 750);
}

function triggerFinisher(finObj) {
  var f = finObj || loadout.finisher;
  var overlay = document.getElementById("finisher-overlay");
  playSFX("jutsu");
  if (navigator.vibrate) navigator.vibrate(300);
  overlay.style.display = "flex";
  overlay.style.background = f.bg;
  overlay.innerHTML = '<div class="finisher-banner" style="color:' + f.color + ';">' + f.ico + " " + f.name + "</div>";
  setTimeout(function () { overlay.style.display = "none"; }, 1450);
}

function updateLoadoutUI() {
  document.getElementById("equipped-summary").innerText = loadout.gun.name.split(" ")[0] + " • " + loadout.skin.name.split(" ")[1];
  document.getElementById("stage-art").innerText = loadout.gun.ico;
  document.getElementById("stage-name").innerText = loadout.gun.name;
  document.getElementById("stage-name").style.color = loadout.skin.hex;
  document.getElementById("stage-sub").innerText = loadout.skin.name + " • " + loadout.charm.name + " • " + loadout.finisher.name;
  document.getElementById("aw-ico").innerText = loadout.gun.ico;
  document.getElementById("aw-title").innerText = loadout.gun.name + " (" + loadout.skin.name + ")";
  document.getElementById("aw-sub").innerText = loadout.charm.ico + " " + loadout.charm.name;
  var ret = document.getElementById("reticle-wrap");
  ret.style.borderColor = loadout.skin.hex;
  ret.style.boxShadow = "0 0 18px " + loadout.skin.hex;
}

function renderArmoryGrid() {
  var grid = document.getElementById("armory-grid");
  grid.innerHTML = "";
  var list = ARMORY[activeTab];
  var key = activeTab.slice(0, -1);
  var selectedId = loadout[key].id;

  list.forEach(function (item) {
    var card = document.createElement("div");
    card.className = "item-card" + (item.id === selectedId ? " equipped" : "");
    card.innerHTML =
      '<div class="item-top"><span class="item-ico">' + item.ico + '</span><span class="item-badge">' + (item.id === selectedId ? "EQUIPPED" : "SELECT") + '</span></div>' +
      '<div class="item-title">' + item.name + '</div>' +
      '<div class="item-desc">' + item.desc + '</div>';
    card.onclick = function () {
      loadout[key] = item;
      updateLoadoutUI();
      renderArmoryGrid();
      playSFX("laser");
    };
    grid.appendChild(card);
  });
}

document.querySelectorAll(".a-tab").forEach(function (tab) {
  tab.onclick = function () {
    document.querySelectorAll(".a-tab").forEach(function (t) { t.classList.remove("active"); });
    tab.classList.add("active");
    activeTab = tab.getAttribute("data-tab");
    renderArmoryGrid();
  };
});

updateLoadoutUI();
renderArmoryGrid();
// 3. Camera & Mode Launcher
async function launchMode(mode) {
  currentMode = mode;
  statusLine.innerText = "⏳ Starting AR Camera...";
  var facing = mode === "jutsu" ? "user" : "environment";

  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("Camera API unavailable");
    }
    var stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing }, audio: false });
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
    statusLine.innerText = "❌ Camera Error: " + err.message;
    alert("Please allow Camera access in Chrome or Safari to enter AR.");
  }
}

document.getElementById("btn-mode-laser").onclick = function () { launchMode("laser"); };
document.getElementById("btn-mode-jutsu").onclick = function () { launchMode("jutsu"); };
document.getElementById("exit-btn").onclick = function () { location.reload(); };

// 4. 3D Weapon, Charm, Drones & Lasers (Mode 1)
var scene, camera, renderer, drones = [], lasers = [], kills = 0;
var weaponGroup = null, charmMesh = null, recoilZ = 0;

function rebuild3DWeapon() {
  if (!scene || typeof THREE === "undefined") return;
  if (weaponGroup) scene.remove(weaponGroup);
  weaponGroup = new THREE.Group();

  var barrelLen = loadout.gun.id === "operator" ? 1.5 : (loadout.gun.id === "spectre" ? 0.75 : 1.1);
  var bodyMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.2, barrelLen),
    new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.85, roughness: 0.2 })
  );
  var trimMesh = new THREE.Mesh(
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
}

function startLaserEngine() {
  if (typeof THREE === "undefined") {
    showToast("3D Engine loading, tap screen to fire!", "#fde047", 2500);
    return;
  }
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.domElement.style.cssText = "position:fixed;inset:0;z-index:3;pointer-events:none;";
  document.body.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 1.5));
  var light = new THREE.DirectionalLight(0xffffff, 2.8);
  light.position.set(2, 5, 3);
  scene.add(light);

  rebuild3DWeapon();
  for (var i = 0; i < 4; i++) spawnDrone();

  window.addEventListener("pointerdown", function (e) {
    if (currentMode !== "laser" || e.target.closest("button")) return;
    fireLaser();
  });

  function animate() {
    requestAnimationFrame(animate);
    var t = performance.now() * 0.003;
    if (weaponGroup) {
      recoilZ *= 0.82;
      weaponGroup.position.z = -0.75 + recoilZ;
      weaponGroup.position.y = -0.34 + Math.sin(t * 1.4) * 0.008;
      if (charmMesh) {
        charmMesh.rotation.z = Math.sin(t * 2.5) * 0.35;
        charmMesh.rotation.y += 0.04;
      }
    }
    drones.forEach(function (d) {
      d.rotation.y += 0.03;
      d.children[1].rotation.x += 0.05;
      d.position.x += d.userData.speedX;
      d.position.y += Math.sin(t * 0.7 + d.userData.bob) * 0.012;
      if (Math.abs(d.position.x) > 4.2) d.userData.speedX *= -1;
    });
    for (var i = lasers.length - 1; i >= 0; i--) {
      var b = lasers[i];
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
  var group = new THREE.Group();
  var core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.45, 1),
    new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.9, metalness: 0.7, roughness: 0.2 })
  );
  var ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.75, 0.06, 12, 32),
    new THREE.MeshBasicMaterial({ color: 0xfde047 })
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
  var ret = document.getElementById("reticle-wrap");
  ret.style.transform = "translate(-50%, -50%) scale(1.32)";
  setTimeout(function () { ret.style.transform = "translate(-50%, -50%) scale(1)"; }, 95);

  var offsets = loadout.gun.bolts === 1 ? [0] : (loadout.gun.bolts === 3 ? [-0.35, 0, 0.35] : [-0.3, 0.3]);
  var radius = loadout.gun.id === "operator" ? 0.08 : 0.04;

  for (var i = 0; i < offsets.length; i++) {
    var bolt = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, 1.5, 8),
      new THREE.MeshBasicMaterial({ color: loadout.skin.num })
    );
    bolt.rotation.x = Math.PI / 2;
    bolt.position.set(offsets[i], -0.35, -0.6);
    scene.add(bolt);
    lasers.push(bolt);
  }

  var raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
  var hits = raycaster.intersectObjects(drones, true);

  if (hits.length > 0) {
    var hitDrone = hits[0].object;
    while (hitDrone.parent && drones.indexOf(hitDrone) === -1) hitDrone = hitDrone.parent;
    hitDrone.userData.hp -= loadout.gun.dmg;
    hitDrone.scale.set(1.28, 1.28, 1.28);
    setTimeout(function () { hitDrone.scale.set(1, 1, 1); }, 80);

    if (hitDrone.userData.hp <= 0) {
      scene.remove(hitDrone);
      drones = drones.filter(function (d) { return d !== hitDrone; });
      kills++;
      document.getElementById("kills-pill").innerText = kills + " KILLS";
      triggerFinisher();
      sendAttack(loadout.gun.name + " FINISHER", loadout.gun.dmg);
      spawnDrone();
    } else {
      spawnFloatingText("-" + loadout.gun.dmg, loadout.skin.hex);
    }
  } else {
    sendAttack(loadout.gun.name, Math.round(loadout.gun.dmg * 0.4));
  }
}
// 7. Viral Clip Recorder
var recCanvas = document.createElement("canvas");
var recCtx = recCanvas.getContext("2d");
var recorder = null;
var chunks = new Array();
var recording = false;
var recTimer = null;
var recSecs = 0;
var recBtn = document.getElementById("rec-btn");
var recLabel = document.getElementById("rec-label");

function drawCompositeFrame() {
  if (!recording) return;
  recCanvas.width = window.innerWidth;
  recCanvas.height = window.innerHeight;
  if (video.readyState >= 2) {
    recCtx.save();
    if (currentMode === "jutsu") {
      recCtx.translate(recCanvas.width, 0);
      recCtx.scale(-1, 1);
    }
    recCtx.drawImage(video, 0, 0, recCanvas.width, recCanvas.height);
    recCtx.restore();
  }
  if (renderer && renderer.domElement) {
    recCtx.drawImage(renderer.domElement, 0, 0, recCanvas.width, recCanvas.height);
  }
  recCtx.drawImage(fxCanvas, 0, 0, recCanvas.width, recCanvas.height);
  recCtx.fillStyle = "rgba(6, 7, 13, 0.78)";
  recCtx.fillRect(14, recCanvas.height - 46, 220, 30);
  recCtx.fillStyle = "#fde047";
  recCtx.font = "900 13px sans-serif";
  recCtx.fillText("✦ CURSED ARENA AR", 24, recCanvas.height - 26);
  requestAnimationFrame(drawCompositeFrame);
}

recBtn.onclick = function () {
  if (!recording) {
    recording = true;
    recSecs = 0;
    drawCompositeFrame();
    var stream = recCanvas.captureStream(30);
    recorder = new MediaRecorder(stream);
    chunks = new Array();
    recorder.ondataavailable = function (e) {
      if (e.data.size > 0) chunks.push(e.data);
    };
    recorder.onstop = function () {
      var blob = new Blob(chunks, { type: "video/webm" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "cursed-arena-prime.webm";
      a.click();
    };
    recorder.start();
    recBtn.classList.add("active");
    recLabel.innerText = "0:00";
    recTimer = setInterval(function () {
      recSecs++;
      recLabel.innerText = "0:" + (recSecs < 10 ? "0" + recSecs : recSecs);
    }, 1000);
  } else {
    recording = false;
    clearInterval(recTimer);
    recorder.stop();
    recBtn.classList.remove("active");
    recLabel.innerText = "REC CLIP";
  }
};
