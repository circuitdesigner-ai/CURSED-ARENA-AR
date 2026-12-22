// 1. Tactical Weapons, Skins, Charms & Finishers Catalog
function getGunSVG(id, accentColor) {
  if (id === "viper") {
    return '<svg viewBox="0 0 260 110" width="230" height="96"><rect x="65" y="22" width="145" height="24" rx="4" fill="#1e293b" stroke="' + accentColor + '" stroke-width="2.5"/><rect x="75" y="16" width="110" height="8" rx="2" fill="' + accentColor + '"/><polygon points="75,46 112,46 98,98 62,98" fill="#0f172a" stroke="#475569" stroke-width="2"/><rect x="115" y="46" width="26" height="16" rx="4" fill="none" stroke="' + accentColor + '" stroke-width="2.5"/><circle cx="155" cy="48" r="5" fill="' + accentColor + '"/></svg>';
  }
  if (id === "nova") {
    return '<svg viewBox="0 0 260 110" width="230" height="96"><rect x="70" y="20" width="140" height="28" rx="4" fill="#334155" stroke="' + accentColor + '" stroke-width="2.5"/><rect x="95" y="24" width="38" height="22" rx="3" fill="' + accentColor + '"/><polygon points="65,48 98,48 82,98 50,98" fill="#cbd5e1"/><rect x="145" y="48" width="55" height="8" fill="#1e293b"/></svg>';
  }
  if (id === "echo") {
    return '<svg viewBox="0 0 260 110" width="230" height="96"><rect x="55" y="26" width="135" height="22" rx="3" fill="#1e293b" stroke="' + accentColor + '" stroke-width="2.5"/><rect x="190" y="31" width="48" height="10" fill="#475569"/><polygon points="125,48 145,48 136,96 116,96" fill="' + accentColor + '"/><polygon points="75,48 98,48 88,88 66,88" fill="#0f172a"/><polygon points="15,28 55,28 55,46 22,58" fill="none" stroke="#64748b" stroke-width="3"/></svg>';
  }
  return '<svg viewBox="0 0 260 110" width="230" height="96"><rect x="45" y="24" width="175" height="26" rx="4" fill="#0f172a" stroke="' + accentColor + '" stroke-width="2.5"/><rect x="110" y="10" width="44" height="14" rx="2" fill="' + accentColor + '"/><polygon points="130,50 155,50 148,96 123,96" fill="#334155"/><polygon points="82,50 105,50 96,92 74,92" fill="#1e293b"/><polygon points="12,26 45,26 45,54 12,64" fill="#1e293b"/></svg>';
}

var ARMORY = {
  guns: [
    { id: "viper", name: "VIPER", rarity: "LEGENDARY SIDEARM", dmg: 35, mag: 15, bolts: 2, desc: "Precision heavy tactical pistol" },
    { id: "nova", name: "NOVA", rarity: "EXOTIC REVOLVER", dmg: 55, mag: 8, bolts: 1, desc: "High-caliber plasma hand cannon" },
    { id: "echo", name: "ECHO", rarity: "RAPID SMG", dmg: 25, mag: 35, bolts: 3, desc: "Ultra-fast triple-burst SMG" },
    { id: "vega", name: "VEGA", rarity: "ASSAULT RIFLE", dmg: 45, mag: 30, bolts: 2, desc: "Heavy rail-assisted combat rifle" }
  ],
  skins: [
    { id: "oni", name: "CRIMSON ONI", ico: "👹", hex: "#f43f5e", num: 0xf43f5e, desc: "Red anodized tactical frame" },
    { id: "sakura", name: "MYSTIC BLOOM", ico: "🌸", hex: "#f472b6", num: 0xf472b6, desc: "Rose-gold & petal finish" },
    { id: "cyan", name: "CYBER PULSE", ico: "💎", hex: "#38bdf8", num: 0x38bdf8, desc: "Electric neon blue chassis" },
    { id: "gold", name: "SHAKA GOLD", ico: "👑", hex: "#fde047", num: 0xfde047, desc: "24K champion gold plating" }
  ],
  charms: [
    { id: "dragon", name: "GOLDEN DRAGON", ico: "🐉", hex: 0xf59e0b, desc: "Coiled imperial dragon buddy" },
    { id: "crow", name: "SHADOW CROW", ico: "🐦‍⬛", hex: 0xa855f7, desc: "Obsidian spirit raven charm" },
    { id: "heart", name: "PIXEL HEART", ico: "❤️", hex: 0xf43f5e, desc: "8-bit crimson life charm" },
    { id: "glove", name: "KNOCKOUT GLOVE", ico: "🥊", hex: 0xef4444, desc: "Heavyweight red boxing charm" }
  ],
  finishers: [
    { id: "lightning", name: "ORBITAL STRIKE", ico: "⚡", color: "#38bdf8", mp4: "./assets/finishers/lightning.mp4", bg: "radial-gradient(circle, rgba(56,189,248,0.92), rgba(7,12,24,0.96))" },
    { id: "sakura", name: "LOTUS SLASH", ico: "🌸", color: "#f472b6", mp4: "./assets/finishers/sakura.mp4", bg: "radial-gradient(circle, rgba(244,114,182,0.92), rgba(7,12,24,0.96))" },
    { id: "collapse", name: "HOLLOW VOID", ico: "🟣", color: "#c084fc", mp4: "./assets/finishers/collapse.mp4", bg: "radial-gradient(circle, rgba(168,85,247,0.92), rgba(0,0,0,0.98))" },
    { id: "nova", name: "SOLAR BLAST", ico: "☀️", color: "#fde047", mp4: "./assets/finishers/nova.mp4", bg: "radial-gradient(circle, rgba(250,204,21,0.92), rgba(15,10,0,0.96))" }
  ]
};

var loadout = {
  gun: ARMORY.guns[0],
  skin: ARMORY.skins[0],
  charm: ARMORY.charms[0],
  finisher: ARMORY.finishers[0]
};

var selectedMode = "laser";
var currentMode = null;
var activeCat = "guns";
var ammo = 15;
var maxAmmo = 15;
var isADS = false;
var myHP = 100;
var enemyHP = 100;
var peer = null;
var conn = null;
var lastMyAttackTime = 0;
var lastMyAttackName = "";
var audioCtx = null;

var video = document.getElementById("camera-feed");
var fxCanvas = document.getElementById("fx-canvas");
var fxCtx = fxCanvas.getContext("2d");
var cutsceneVideo = document.getElementById("cutscene-video");

// 2. Lobby Navigation & Armory Rendering
document.querySelectorAll(".nav-btn").forEach(function (btn) {
  btn.onclick = function () {
    document.querySelectorAll(".nav-btn").forEach(function (b) { b.classList.remove("active"); });
    document.querySelectorAll(".lobby-view").forEach(function (v) { v.classList.remove("active"); });
    btn.classList.add("active");
    document.getElementById("view-" + btn.getAttribute("data-view")).classList.add("active");
  };
});

document.getElementById("pick-laser").onclick = function () {
  selectedMode = "laser";
  document.getElementById("pick-laser").classList.add("active");
  document.getElementById("pick-jutsu").classList.remove("active");
};

document.getElementById("pick-jutsu").onclick = function () {
  selectedMode = "jutsu";
  document.getElementById("pick-jutsu").classList.add("active");
  document.getElementById("pick-laser").classList.remove("active");
};

document.querySelectorAll(".sub-tab").forEach(function (tab) {
  tab.onclick = function () {
    document.querySelectorAll(".sub-tab").forEach(function (t) { t.classList.remove("active"); });
    tab.classList.add("active");
    activeCat = tab.getAttribute("data-cat");
    renderArmoryCards();
  };
});

function syncLobbyUI() {
  document.getElementById("home-rarity").innerText = loadout.gun.rarity;
  document.getElementById("home-gun-name").innerText = loadout.gun.name;
  document.getElementById("home-gun-name").style.color = loadout.skin.hex;
  document.getElementById("home-skin-charm").innerText = loadout.skin.name + " • " + loadout.charm.name + " • " + loadout.finisher.name;
  document.getElementById("hero-svg-box").innerHTML = getGunSVG(loadout.gun.id, loadout.skin.hex);
  document.getElementById("armory-equipped-txt").innerText = "EQUIPPED: " + loadout.gun.name + " • " + loadout.skin.name;
  maxAmmo = loadout.gun.mag;
  ammo = maxAmmo;
  document.getElementById("ammo-display").innerText = ammo + " / ∞";
}

function renderArmoryCards() {
  var row = document.getElementById("armory-cards");
  row.innerHTML = "";
  var list = ARMORY[activeCat];
  var key = activeCat.slice(0, -1);
  var equippedId = loadout[key].id;

  list.forEach(function (item) {
    var card = document.createElement("div");
    card.className = "armory-card" + (item.id === equippedId ? " equipped" : "");
    var art = activeCat === "guns" ? getGunSVG(item.id, loadout.skin.hex) : '<span style="font-size:2.4rem;">' + item.ico + '</span>';
    card.innerHTML =
      '<div class="card-art">' + art + '</div>' +
      '<div class="card-foot"><span class="card-name">' + item.name + '</span><span class="card-host">' + (item.id === equippedId ? "EQUIPPED" : "") + '</span></div>';
    card.onclick = function () {
      loadout[key] = item;
      syncLobbyUI();
      renderArmoryCards();
      playSFX("laser");
    };
    row.appendChild(card);
  });
}

syncLobbyUI();
renderArmoryCards();
// 3. Audio, Toast & Cutscene Finisher Engine
function playSFX(type) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    var now = audioCtx.currentTime;
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.type = type === "laser" ? (loadout.gun.id === "nova" ? "square" : "sawtooth") : "triangle";
    osc.frequency.setValueAtTime(type === "laser" ? (loadout.gun.id === "nova" ? 420 : 940) : 110, now);
    osc.frequency.exponentialRampToValueAtTime(type === "laser" ? 95 : 660, now + (type === "laser" ? 0.15 : 0.55));
    gain.gain.setValueAtTime(type === "laser" ? 0.2 : 0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (type === "laser" ? 0.15 : 0.6));
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(now + (type === "laser" ? 0.15 : 0.6));
  } catch (e) {}
}

function showToast(text, color, ms) {
  var toast = document.getElementById("toast-banner");
  toast.style.display = "block";
  toast.style.border = "1px solid " + color;
  toast.style.color = color;
  toast.innerText = text;
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { toast.style.display = "none"; }, ms || 1800);
}

function playCutsceneOrOverlay(mp4Path, title, color, bg) {
  playSFX("jutsu");
  if (navigator.vibrate) navigator.vibrate(260);
  var overlay = document.getElementById("finisher-overlay");
  overlay.style.display = "flex";
  overlay.style.background = bg;
  overlay.innerHTML = '<div class="finisher-banner" style="color:' + color + ';">' + title + '</div>';

  if (mp4Path) {
    cutsceneVideo.src = mp4Path;
    cutsceneVideo.play().then(function () {
      overlay.style.display = "none";
      cutsceneVideo.style.display = "block";
      cutsceneVideo.onended = function () { cutsceneVideo.style.display = "none"; };
    }).catch(function () {
      setTimeout(function () { overlay.style.display = "none"; }, 1400);
    });
  } else {
    setTimeout(function () { overlay.style.display = "none"; }, 1400);
  }
}

// 4. Launch AR Camera & Landscape HUD
document.getElementById("btn-play").onclick = async function () {
  currentMode = selectedMode;
  var facing = currentMode === "jutsu" ? "user" : "environment";
  try {
    var stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing }, audio: false });
    video.srcObject = stream;
    video.style.transform = facing === "user" ? "scaleX(-1)" : "none";

    document.getElementById("lobby-screen").style.display = "none";
    document.getElementById("hud").style.display = "block";
    document.getElementById("fps-controls").style.display = currentMode === "laser" ? "block" : "none";
    document.getElementById("crosshair").style.display = currentMode === "laser" ? "block" : "none";
    document.getElementById("jutsu-dock").style.display = currentMode === "jutsu" ? "flex" : "none";

    if (currentMode === "laser") startLaserEngine();
    if (currentMode === "jutsu") startJutsuEngine();
  } catch (err) {
    alert("Camera permission needed! Please tap Allow in Chrome or Safari.");
  }
};

document.getElementById("exit-btn").onclick = function () { location.reload(); };

// 5. AIM, FIRE & RELOAD Controls + 3D Gun & Charm
var scene, camera, renderer, drones = new Array(), lasers = new Array(), kills = 0;
var weaponGroup = null, charmMesh = null, recoilZ = 0;

document.getElementById("btn-aim").onclick = function () {
  isADS = !isADS;
  document.getElementById("btn-aim").classList.toggle("active", isADS);
  document.getElementById("crosshair").classList.toggle("ads", isADS);
  video.style.transform = isADS ? "scale(1.35)" : "scale(1)";
  if (camera) {
    camera.fov = isADS ? 46 : 70;
    camera.updateProjectionMatrix();
  }
};

document.getElementById("btn-reload").onclick = function () {
  showToast("↻ RELOADING...", "#fde047", 900);
  playSFX("laser");
  setTimeout(function () {
    ammo = maxAmmo;
    document.getElementById("ammo-display").innerText = ammo + " / ∞";
  }, 600);
};

document.getElementById("btn-fire").onclick = function () {
  if (currentMode !== "laser") return;
  if (ammo <= 0) {
    showToast("EMPTY! TAP YELLOW RELOAD ↻", "#f43f5e", 1200);
    return;
  }
  ammo--;
  document.getElementById("ammo-display").innerText = ammo + " / ∞";
  fireLaser();
};

function build3DWeapon() {
  if (!scene || typeof THREE === "undefined") return;
  if (weaponGroup) scene.remove(weaponGroup);
  weaponGroup = new THREE.Group();

  var len = loadout.gun.id === "vega" ? 1.35 : (loadout.gun.id === "echo" ? 0.95 : 0.72);
  var body = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.18, len),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.25 })
  );
  var trim = new THREE.Mesh(
    new THREE.BoxGeometry(0.155, 0.045, len * 0.92),
    new THREE.MeshBasicMaterial({ color: loadout.skin.num })
  );
  trim.position.y = 0.055;

  charmMesh = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.05, 0),
    new THREE.MeshBasicMaterial({ color: loadout.charm.hex })
  );
  charmMesh.position.set(-0.11, -0.05, -0.12);

  weaponGroup.add(body, trim, charmMesh);
  weaponGroup.position.set(0.45, -0.32, -0.72);
  weaponGroup.rotation.set(0.04, 0.1, 0);
  scene.add(weaponGroup);
}

function startLaserEngine() {
  if (typeof THREE === "undefined") return;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.domElement.style.cssText = "position:fixed;inset:0;z-index:3;pointer-events:none;";
  document.body.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 1.5));
  var dir = new THREE.DirectionalLight(0xffffff, 2.8);
  dir.position.set(2, 5, 3);
  scene.add(dir);

  build3DWeapon();
  for (var i = 0; i < 4; i++) spawnDrone();

  function animate() {
    requestAnimationFrame(animate);
    var t = performance.now() * 0.003;
    if (weaponGroup) {
      recoilZ *= 0.8;
      var targetX = isADS ? 0.0 : 0.45;
      weaponGroup.position.x += (targetX - weaponGroup.position.x) * 0.25;
      weaponGroup.position.z = -0.72 + recoilZ;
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
      if (Math.abs(d.position.x) > 5.5) d.userData.speedX *= -1;
    });
    for (var i = lasers.length - 1; i >= 0; i--) {
      var b = lasers[i];
      b.position.z -= 1.4;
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
    new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.9 })
  );
  var ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.75, 0.06, 12, 32),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  group.add(core, ring);
  group.position.set((Math.random() - 0.5) * 9, (Math.random() - 0.3) * 3.2, -5 - Math.random() * 6);
  group.userData = { speedX: (Math.random() - 0.5) * 0.035, bob: Math.random() * 6.28, hp: 70 };
  scene.add(group);
  drones.push(group);
}

function fireLaser() {
  playSFX("laser");
  recoilZ = 0.14;
  var offsets = loadout.gun.bolts === 1 ? new Array(0) : (loadout.gun.bolts === 3 ? new Array(-0.3, 0, 0.3) : new Array(-0.25, 0.25));
  for (var i = 0; i < offsets.length; i++) {
    var bolt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 1.5, 8),
      new THREE.MeshBasicMaterial({ color: loadout.skin.num })
    );
    bolt.rotation.x = Math.PI / 2;
    bolt.position.set(offsets[i], -0.3, -0.6);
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
    if (hitDrone.userData.hp <= 0) {
      scene.remove(hitDrone);
      drones = drones.filter(function (d) { return d !== hitDrone; });
      kills++;
      document.getElementById("kills-pill").innerText = kills + " KILLS";
      playCutsceneOrOverlay(loadout.finisher.mp4, loadout.finisher.ico + " " + loadout.finisher.name, loadout.finisher.color, loadout.finisher.bg);
      sendAttack(loadout.gun.name + " FINISHER", loadout.gun.dmg);
      spawnDrone();
    } else {
      showToast("-" + loadout.gun.dmg + " HIT", loadout.skin.hex, 700);
    }
  } else {
    sendAttack(loadout.gun.name, Math.round(loadout.gun.dmg * 0.4));
  }
}
// 6. Mode 2: Hand Jutsu AR & Cutscenes
var jutsuCooldown = 0;

var JUTSUS = {
  purple: { name: "HOLLOW PURPLE", color: "#c084fc", mp4: "./assets/cutscenes/hollow-purple.mp4", bg: "radial-gradient(circle, rgba(168,85,247,0.88), rgba(5,8,17,0.96))", dmg: 35 },
  red: { name: "REVERSAL: RED", color: "#f43f5e", mp4: "./assets/cutscenes/red.mp4", bg: "radial-gradient(circle, rgba(244,63,94,0.88), rgba(5,8,17,0.96))", dmg: 30 },
  chidori: { name: "CHIDORI: 1000 BIRDS", color: "#38bdf8", mp4: "./assets/cutscenes/chidori.mp4", bg: "radial-gradient(circle, rgba(56,189,248,0.9), rgba(5,8,17,0.96))", dmg: 30 },
  rasengan: { name: "RASENGAN", color: "#0ea5e9", mp4: "./assets/cutscenes/rasengan.mp4", bg: "radial-gradient(circle, rgba(14,165,233,0.85), rgba(5,8,17,0.94))", dmg: 25 },
  clone: { name: "SHADOW CLONE JUTSU", color: "#38bdf8", mp4: "./assets/cutscenes/shadow-clone.mp4", bg: "radial-gradient(circle, rgba(56,189,248,0.82), rgba(5,8,17,0.94))", dmg: 25 },
  domain: { name: "DOMAIN EXPANSION", color: "#fb7185", mp4: "./assets/cutscenes/domain.mp4", bg: "radial-gradient(circle, rgba(225,29,72,0.92), rgba(0,0,0,0.98))", dmg: 45 }
};

document.querySelectorAll(".j-slot").forEach(function (btn) {
  btn.onclick = function () {
    var key = btn.getAttribute("data-j");
    if (JUTSUS[key]) triggerJutsu(key);
  };
});

function triggerJutsu(key) {
  if (Date.now() < jutsuCooldown) return;
  var j = JUTSUS[key];
  jutsuCooldown = Date.now() + 2600;
  playCutsceneOrOverlay(j.mp4, "🔮 " + j.name, j.color, j.bg);
  sendAttack(j.name, j.dmg);
}

function startJutsuEngine() {
  showToast("🔮 Wave your hand or tap any Jutsu below!", "#38bdf8", 3000);
  var lastMotionTime = 0;
  var prevFrame = null;
  var scanCanvas = document.createElement("canvas");
  var scanCtx = scanCanvas.getContext("2d", { willReadFrequently: true });
  scanCanvas.width = 64;
  scanCanvas.height = 48;

  function motionLoop() {
    if (currentMode !== "jutsu") return;
    if (video.readyState >= 2) {
      scanCtx.drawImage(video, 0, 0, 64, 48);
      var data = scanCtx.getImageData(0, 0, 64, 48).data;
      if (prevFrame) {
        var sumX = 0, sumY = 0, count = 0;
        for (var i = 0; i < data.length; i += 16) {
          if (Math.abs(data[i] - prevFrame[i]) > 45) {
            sumX += (i / 4) % 64;
            sumY += Math.floor((i / 4) / 64);
            count++;
          }
        }
        fxCanvas.width = window.innerWidth;
        fxCanvas.height = window.innerHeight;
        fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);

        if (count > 8) {
          var cx = (1 - (sumX / count) / 64) * fxCanvas.width;
          var cy = ((sumY / count) / 48) * fxCanvas.height;
          var grad = fxCtx.createRadialGradient(cx, cy, 8, cx, cy, 105);
          grad.addColorStop(0, "rgba(192, 132, 252, 0.9)");
          grad.addColorStop(0.5, "rgba(56, 189, 248, 0.5)");
          grad.addColorStop(1, "rgba(0, 0, 0, 0)");
          fxCtx.fillStyle = grad;
          fxCtx.beginPath();
          fxCtx.arc(cx, cy, 105, 0, Math.PI * 2);
          fxCtx.fill();
        }

        if (count > 95 && Date.now() - lastMotionTime > 3200) {
          lastMotionTime = Date.now();
          var keys = Object.keys(JUTSUS);
          triggerJutsu(keys[Math.floor(Math.random() * keys.length)]);
        }
      }
      prevFrame = new Uint8ClampedArray(data);
    }
    requestAnimationFrame(motionLoop);
  }
  motionLoop();
}

// 7. 4-Letter Room PvP Multiplayer
function randomCode() {
  var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  var out = "";
  for (var i = 0; i < 4; i++) out += chars.charAt(Math.floor(Math.random() * chars.length));
  return out;
}

document.getElementById("create-room-btn").onclick = function () {
  if (typeof Peer === "undefined") {
    document.getElementById("pvp-msg").innerText = "Network unavailable — try refreshing";
    return;
  }
  var code = randomCode();
  document.getElementById("pvp-msg").innerText = "Creating room...";
  peer = new Peer("lwj-" + code);
  peer.on("open", function () {
    document.getElementById("room-code-display").innerText = code;
    document.getElementById("pvp-msg").innerText = "Share " + code + " with your rival, then go to HOME and tap PLAY!";
  });
  peer.on("connection", function (c) {
    conn = c;
    bindConnection();
    document.getElementById("pvp-msg").innerText = "✅ Rival Joined! Switch to HOME and tap PLAY!";
  });
};

document.getElementById("join-room-btn").onclick = function () {
  if (typeof Peer === "undefined") return;
  var code = document.getElementById("join-code-input").value.trim().toUpperCase();
  if (code.length !== 4) {
    document.getElementById("pvp-msg").innerText = "Enter a 4-letter code first";
    return;
  }
  document.getElementById("pvp-msg").innerText = "Joining " + code + "...";
  peer = new Peer();
  peer.on("open", function () {
    conn = peer.connect("lwj-" + code);
    bindConnection();
  });
};

function bindConnection() {
  conn.on("open", function () {
    document.getElementById("pvp-msg").innerText = "🔥 CONNECTED! Switch to HOME and tap PLAY!";
    syncHP();
  });
  conn.on("data", function (data) {
    if (data.type === "attack") {
      if (Date.now() - lastMyAttackTime < 1500) {
        triggerClash(lastMyAttackName, data.name);
      } else {
        takeDamage(data.damage, "⚠️ HIT BY " + data.name, data.finisher);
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
  if (conn && conn.open) conn.send({ type: "attack", name: name, damage: damage, finisher: loadout.finisher });
}

function takeDamage(dmg, msg, attackerFinisher) {
  myHP = Math.max(0, myHP - dmg);
  updateHPUI();
  syncHP();
  if (navigator.vibrate) navigator.vibrate(250);
  var vig = document.getElementById("vignette");
  vig.style.boxShadow = "inset 0 0 90px #f43f5e";
  setTimeout(function () { vig.style.boxShadow = "none"; }, 350);
  showToast(msg, "#f43f5e", 1800);

  if (myHP <= 0) {
    if (attackerFinisher) {
      playCutsceneOrOverlay(attackerFinisher.mp4, attackerFinisher.ico + " " + attackerFinisher.name, attackerFinisher.color, attackerFinisher.bg);
    }
    setTimeout(function () {
      alert("💀 ELIMINATED! Tap OK for Rematch.");
      myHP = 100;
      enemyHP = 100;
      updateHPUI();
      syncHP();
    }, 1500);
  }
}

function triggerClash(myMove, enemyMove) {
  var taps = 0;
  var overlay = document.createElement("div");
  overlay.style.cssText = "position:fixed;inset:0;z-index:50;background:radial-gradient(circle,#7e22ce,#070c18);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;";
  overlay.innerHTML = '<h2 style="font-size:2rem;color:#fde047;margin-bottom:8px;">⚡ JUTSU CLASH! ⚡</h2><p style="margin-bottom:16px;">' + myMove + " VS " + enemyMove + '</p><button id="clash-tap-btn" style="width:150px;height:150px;border-radius:50%;border:4px solid #fff;background:#ec4899;color:#fff;font-size:1.3rem;font-weight:900;">TAP FAST!</button>';
  document.body.appendChild(overlay);
  document.getElementById("clash-tap-btn").onclick = function () {
    taps++;
    if (taps >= 12) {
      overlay.remove();
      if (conn && conn.open) conn.send({ type: "clash_win" });
      playCutsceneOrOverlay(loadout.finisher.mp4, loadout.finisher.ico + " " + loadout.finisher.name, loadout.finisher.color, loadout.finisher.bg);
    }
  };
  setTimeout(function () { if (document.body.contains(overlay)) overlay.remove(); }, 3000);
}

function syncHP() {
  if (conn && conn.open) conn.send({ type: "hp", hp: myHP });
}

function updateHPUI() {
  document.getElementById("hp-text").innerText = myHP;
  document.getElementById("foe-text").innerText = enemyHP;
  document.getElementById("hp-bar").style.width = myHP + "%";
  document.getElementById("foe-bar").style.width = enemyHP + "%";
}

// 8. Viral Clip Recorder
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
    recorder.ondataavailable = function (e) { if (e.data.size > 0) chunks.push(e.data); };
    recorder.onstop = function () {
      var blob = new Blob(chunks, { type: "video/webm" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "cursed-arena-landscape.webm";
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
recLabel.innerText = "REC";
}
};
