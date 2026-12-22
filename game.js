// 1. Real Uploaded Audio with 4.5-Second Controlled Burst Window
var SFX = {
  reload: new Audio("./reload.mp3"),
  light: new Audio("./fire-light.mp3"),
  heavy: new Audio("./fire-heavy.mp3")
};

var activeGunStopTimer = null;
var gunAudioPlaying = false;

function playGunSound(kind) {
  try {
    if (kind === "reload") {
      SFX.reload.currentTime = 0;
      SFX.reload.play().catch(function () {});
      return;
    }
    var clip = SFX.heavy;
    if (!clip) return;
    if (!gunAudioPlaying) {
      gunAudioPlaying = true;
      clip.currentTime = 0;
      clip.play().catch(function () {});
      clearTimeout(activeGunStopTimer);
      activeGunStopTimer = setTimeout(function () {
        clip.pause();
        clip.currentTime = 0;
        gunAudioPlaying = false;
      }, 4500);
    }
  } catch (e) {}
}

function stopGunSoundNow() {
  try {
    clearTimeout(activeGunStopTimer);
    if (SFX.heavy) {
      SFX.heavy.pause();
      SFX.heavy.currentTime = 0;
    }
    gunAudioPlaying = false;
  } catch (e) {}
}

// 2. Persistent Male & Female Anime Profile Names (Never Resets!)
var ANIME_NAMES = {
  male: [
    "Satoru Gojo", "Ryomen Sukuna", "Megumi Fushiguro", "Yuji Itadori",
    "Itachi Uchiha", "Kakashi Hatake", "Sasuke Uchiha", "Naruto Uzumaki",
    "Levi Ackerman", "Eren Yeager", "Tanjiro Kamado", "Zenitsu Agatsuma",
    "Sung Jin-Woo", "Killua Zoldyck", "Goku Ultra", "Vegeta Prince"
  ],
  female: [
    "Nobara Kugisaki", "Maki Zenin", "Mei Mei", "Mikasa Ackerman",
    "Nezuko Kamado", "Shinobu Kocho", "Mitsuri Kanroji", "Hinata Hyuga",
    "Sakura Haruno", "Tsunade Senju", "Zero Two", "Asuna Yuuki",
    "Makima Control", "Power Blood", "Yor Forger", "Frieren Mage"
  ]
};

var savedGender = localStorage.getItem("ca_gender") || "male";
var savedName = localStorage.getItem("ca_name") || ANIME_NAMES[savedGender].at(0);

var playerProfile = {
  gender: savedGender,
  name: savedName
};

function saveProfile() {
  localStorage.setItem("ca_gender", playerProfile.gender);
  localStorage.setItem("ca_name", playerProfile.name);
  updateProfileDisplay();
}

function updateProfileDisplay() {
  var chip = document.querySelector(".nav-chip");
  if (chip) chip.innerText = (playerProfile.gender === "male" ? "♂️ " : "♀️ ") + playerProfile.name;
}
function initProfileSelector() {
  var nav = document.querySelector(".glass-nav");
  if (!nav || document.getElementById("profile-pill-wrap")) return;

  var wrap = document.createElement("div");
  wrap.id = "profile-pill-wrap";
  wrap.style.cssText = "display:flex;align-items:center;gap:6px;background:rgba(4,7,18,0.55);padding:4px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.25);";

  var maleBtn = document.createElement("button");
  maleBtn.innerText = "♂️";
  maleBtn.style.cssText = "border:none;border-radius:50%;width:26px;height:26px;cursor:pointer;color:#fff;font-weight:900;";

  var femaleBtn = document.createElement("button");
  femaleBtn.innerText = "♀️";
  femaleBtn.style.cssText = "border:none;border-radius:50%;width:26px;height:26px;cursor:pointer;color:#fff;font-weight:900;";

  var nameSel = document.createElement("select");
  nameSel.id = "anime-name-select";
  nameSel.style.cssText = "background:transparent;border:none;color:#f8fafc;font-weight:800;font-size:0.72rem;outline:none;max-width:118px;";

  var customBtn = document.createElement("button");
  customBtn.innerText = "✏️";
  customBtn.style.cssText = "border:none;background:transparent;color:#fde047;cursor:pointer;font-size:0.78rem;";

  function populateNames(g, keepCurrent) {
    playerProfile.gender = g;
    maleBtn.style.background = g === "male" ? "#38bdf8" : "rgba(255,255,255,0.12)";
    femaleBtn.style.background = g === "female" ? "#f472b6" : "rgba(255,255,255,0.12)";
    nameSel.innerHTML = "";

    var list = ANIME_NAMES[g].slice();
    if (keepCurrent && list.indexOf(playerProfile.name) === -1) {
      list.unshift(playerProfile.name);
    }

    list.forEach(function (nm) {
      var opt = document.createElement("option");
      opt.value = nm;
      opt.innerText = nm;
      opt.style.background = "#0f172a";
      nameSel.appendChild(opt);
    });

    if (!keepCurrent) {
      playerProfile.name = list.at(0);
    }
    nameSel.value = playerProfile.name;
    saveProfile();
  }

  maleBtn.onclick = function () { populateNames("male", false); };
  femaleBtn.onclick = function () { populateNames("female", false); };
  nameSel.onchange = function () {
    playerProfile.name = nameSel.value;
    saveProfile();
  };
  customBtn.onclick = function () {
    var typed = prompt("Enter your custom Warrior Name:", playerProfile.name);
    if (typed && typed.trim().length > 0) {
      playerProfile.name = typed.trim();
      populateNames(playerProfile.gender, true);
    }
  };

  wrap.appendChild(maleBtn);
  wrap.appendChild(femaleBtn);
  wrap.appendChild(nameSel);
  wrap.appendChild(customBtn);
  nav.appendChild(wrap);
  populateNames(playerProfile.gender, true);
}

// 3. Massive 3D Armory Catalog (30 Guns, 40 Skins, 30 Charms + Root MP4 Cutscenes)
var BASE_GUN_ARCHETYPES = [
  { id: "vandal", name: "AK-47 Vandal", rarity: "ASSAULT RIFLE", dmg: 40, mag: 30, bolts: 2, barrel: 1.15, scope: "holo" },
  { id: "phantom", name: "M4A1 Phantom", rarity: "SILENCED CARBINE", dmg: 35, mag: 35, bolts: 3, barrel: 1.05, scope: "dot" },
  { id: "operator", name: "AWP Railgun", rarity: "HEAVY SNIPER", dmg: 85, mag: 10, bolts: 1, barrel: 1.55, scope: "sniper" },
  { id: "spectre", name: "MP5 Spectre", rarity: "HYPER SMG", dmg: 26, mag: 40, bolts: 3, barrel: 0.78, scope: "dot" },
  { id: "sheriff", name: "Desert Eagle", rarity: "HEAVY HANDCANNON", dmg: 60, mag: 8, bolts: 1, barrel: 0.65, scope: "none" },
  { id: "guardian", name: "SCAR-H DMR", rarity: "MARKSMAN RIFLE", dmg: 55, mag: 15, bolts: 1, barrel: 1.35, scope: "holo" }
];

var GUN_PREFIXES = ["TACTICAL", "CURSED", "CYBER", "VOID", "ONI"];
var generatedGuns = new Array();
GUN_PREFIXES.forEach(function (pref, pIdx) {
  BASE_GUN_ARCHETYPES.forEach(function (base, bIdx) {
    generatedGuns.push({
      id: pref.toLowerCase() + "_" + base.id,
      type: base.id,
      name: pref + " " + base.name,
      rarity: base.rarity,
      dmg: base.dmg + pIdx * 3,
      mag: base.mag,
      bolts: base.bolts,
      sfx: "heavy",
      barrel: base.barrel,
      scope: base.scope,
      ico: bIdx === 2 ? "🎯" : (bIdx === 4 ? "🔮" : "🔫")
    });
  });
});

var SKIN_PALETTES = [
  ["LOTUS PETAL", "🌸", "#f472b6", 0xf472b6, 0xfde047],
  ["EMERALD JADE", "🐉", "#34d399", 0x10b981, 0xfacc15],
  ["CRIMSON ONI", "👹", "#f43f5e", 0xe11d48, 0x38bdf8],
  ["HOLLOW PURPLE", "🟣", "#c084fc", 0x9333ea, 0xf472b6],
  ["CYBER CYAN", "💎", "#38bdf8", 0x0284c7, 0xffffff],
  ["ROYAL GOLD", "👑", "#facc15", 0xeab308, 0x0f172a],
  ["INFERNO BLAZE", "🔥", "#fb923c", 0xea580c, 0xfef08a],
  ["SHADOW OBSIDIAN", "🖤", "#94a3b8", 0x1e293b, 0xef4444],
  ["ARCTIC FROST", "❄️", "#7dd3fc", 0xbae6fd, 0x0284c7],
  ["TOXIC VENOM", "🧪", "#a3e635", 0x65a30d, 0x111827]
];
var SKIN_TIERS = ["PRIME", "ULTRA", "EXOTIC", "MYTHIC"];
var generatedSkins = new Array();
SKIN_TIERS.forEach(function (tier, tIdx) {
  SKIN_PALETTES.forEach(function (pal, idx) {
    generatedSkins.push({
      id: "skin_" + tIdx + "_" + idx,
      name: tier + " " + pal.at(0),
      ico: pal.at(1),
      hex: pal.at(2),
      primary: pal.at(3),
      trim: pal.at(4),
      metalness: 0.65 + tIdx * 0.1
    });
  });
});

var CHARM_SHAPES = [
  ["HOLLOW ORB", "🔮", 0xa855f7, "orb"],
  ["CURSED FINGER", "🦴", 0xf43f5e, "finger"],
  ["CYBER KATANA", "🗡️", 0x38bdf8, "katana"],
  ["DRAGON CORE", "🐉", 0xf59e0b, "dragon"],
  ["DOMAIN CUBE", "🧊", 0x6366f1, "cube"],
  ["SOLAR STAR", "☀️", 0xfacc15, "star"]
];
var CHARM_VARIANTS = ["ARCANE", "RADIANT", "CURSED", "DIVINE", "NEON"];
var generatedCharms = new Array();
CHARM_VARIANTS.forEach(function (v, vIdx) {
  CHARM_SHAPES.forEach(function (c, cIdx) {
    generatedCharms.push({
      id: "charm_" + vIdx + "_" + cIdx,
      name: v + " " + c.at(0),
      ico: c.at(1),
      hex: c.at(2),
      shape: c.at(3)
    });
  });
});

var ARMORY = {
  guns: generatedGuns,
  skins: generatedSkins,
  charms: generatedCharms,
  finishers: [
    { id: "chidori", name: "CHIDORI STRIKE", ico: "⚡", color: "#38bdf8", mp4: "./Chidori.mp4", bg: "radial-gradient(circle, rgba(56,189,248,0.92), rgba(6,9,19,0.96))" },
    { id: "purple", name: "HOLLOW PURPLE", ico: "🟣", color: "#c084fc", mp4: "./Hollow purple.mp4", bg: "radial-gradient(circle, rgba(168,85,247,0.92), rgba(0,0,0,0.98))" },
    { id: "kame", name: "KAMEHAMEHA", ico: "🔵", color: "#60a5fa", mp4: "./Kamehameha.mp4", bg: "radial-gradient(circle, rgba(59,130,246,0.92), rgba(6,9,19,0.96))" },
    { id: "domain", name: "UNLIMITED VOID", ico: "⛩️", color: "#fb7185", mp4: "./Domain.mp4", bg: "radial-gradient(circle, rgba(225,29,72,0.92), rgba(0,0,0,0.98))" },
    { id: "demon", name: "DEMON SLAYER", ico: "🌊", color: "#38bdf8", mp4: "./Demon Slayer.mp4", bg: "radial-gradient(circle, rgba(14,165,233,0.92), rgba(6,9,19,0.96))" },
    { id: "pull", name: "UNIVERSAL PULL", ico: "☄️", color: "#f97316", mp4: "./Universal pull.mp4", bg: "radial-gradient(circle, rgba(249,115,22,0.92), rgba(6,9,19,0.96))" }
  ]
};

var loadout = {
  gun: ARMORY.guns.at(0),
  skin: ARMORY.skins.at(0),
  charm: ARMORY.charms.at(0),
  finisher: ARMORY.finishers.at(0)
};

var selectedMode = "laser";
var currentMode = null;
var activeCat = "guns";
var ammo = 30;
var maxAmmo = 30;
var isADS = false;
var myHP = 100;
var enemyHP = 100;
var peer = null;
var connections = new Array();
var isHost = false;
var lastMyAttackTime = 0;
var lastMyAttackName = "";

var backVideo = document.getElementById("camera-back");
var frontVideo = document.getElementById("camera-front");
var cutsceneVideo = document.getElementById("cutscene-video");
// 4. Photorealistic Multi-Part 3D Tactical Weapon & Charm Builder
function create3DGunModel(overrideGun, overrideSkin, overrideCharm) {
  var g = overrideGun || loadout.gun;
  var s = overrideSkin || loadout.skin;
  var c = overrideCharm || loadout.charm;

  var group = new THREE.Group();
  var bodyMat = new THREE.MeshStandardMaterial({ color: s.primary, metalness: s.metalness || 0.78, roughness: 0.2 });
  var gunmetalMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.9, roughness: 0.25 });
  var polymerMat = new THREE.MeshStandardMaterial({ color: 0x090d16, metalness: 0.3, roughness: 0.65 });
  var glowMat = new THREE.MeshBasicMaterial({ color: s.trim });

  var barrelLen = g.barrel || 1.1;
  var receiver = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.17, barrelLen), bodyMat);
  var upperReceiver = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.06, barrelLen * 0.92), gunmetalMat);
  upperReceiver.position.set(0, 0.09, 0);

  var shroud = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.13, barrelLen * 0.62), gunmetalMat);
  shroud.position.set(0, 0.02, -barrelLen * 0.48);

  var barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.52, 16), gunmetalMat);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.03, -barrelLen * 0.56 - 0.2);

  var suppressor = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.24, 16), polymerMat);
  suppressor.rotation.x = Math.PI / 2;
  suppressor.position.set(0, 0.03, -barrelLen * 0.56 - 0.44);

  var muzzleRing = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.006, 8, 20), glowMat);
  muzzleRing.position.set(0, 0.03, -barrelLen * 0.56 - 0.55);

  var topRail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.022, barrelLen * 0.95), glowMat);
  topRail.position.y = 0.125;

  var laserBox = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.16), polymerMat);
  laserBox.position.set(0.07, 0.01, -barrelLen * 0.55);
  var laserDot = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), glowMat);
  laserDot.position.set(0.07, 0.01, -barrelLen * 0.55 - 0.085);

  if (g.scope !== "none") {
    var scopeLen = g.scope === "sniper" ? 0.48 : 0.24;
    var scope = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.048, scopeLen, 16), polymerMat);
    scope.rotation.x = Math.PI / 2;
    scope.position.set(0, 0.175, -0.04);
    var lens = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, scopeLen + 0.01, 16), glowMat);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, 0.175, -0.04);
    group.add(scope, lens);
  }

  var mag = new THREE.Mesh(new THREE.BoxGeometry(0.08, g.type === "operator" ? 0.18 : 0.32, 0.14), bodyMat);
  mag.position.set(0, -0.19, -0.12);
  mag.rotation.x = 0.24;

  var grip = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.25, 0.12), polymerMat);
  grip.position.set(0, -0.16, 0.24);
  grip.rotation.x = -0.26;

  if (g.type !== "sheriff") {
    var stock = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.16, 0.42), polymerMat);
    stock.position.set(0, -0.01, barrelLen * 0.5 + 0.18);
    var buttpad = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 0.04), glowMat);
    buttpad.position.set(0, -0.01, barrelLen * 0.5 + 0.39);
    group.add(stock, buttpad);
  }

  var charmGeo;
  if (c.shape === "katana") charmGeo = new THREE.BoxGeometry(0.02, 0.22, 0.03);
  else if (c.shape === "cube") charmGeo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
  else if (c.shape === "finger") charmGeo = new THREE.CylinderGeometry(0.025, 0.03, 0.14, 8);
  else charmGeo = new THREE.OctahedronGeometry(0.06, 0);

  var charm = new THREE.Mesh(charmGeo, new THREE.MeshBasicMaterial({ color: c.hex }));
  charm.position.set(-0.11, -0.05, -0.15);
  charm.name = "charm";

  group.add(receiver, upperReceiver, shroud, barrel, suppressor, muzzleRing, topRail, laserBox, laserDot, mag, grip, charm);
  return group;
}
// 5. Live 3D Rotating Showcase inside the Home Lobby
var lobbyScene, lobbyCam, lobbyRenderer, lobbyGun;
function initLobby3D() {
  var box = document.getElementById("lobby-3d-stage");
  if (!box || typeof THREE === "undefined") return;
  lobbyScene = new THREE.Scene();
  lobbyCam = new THREE.PerspectiveCamera(45, (box.clientWidth || 340) / (box.clientHeight || 160), 0.1, 20);
  lobbyCam.position.set(0, 0.14, 2.3);

  lobbyRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  lobbyRenderer.setSize(box.clientWidth || 340, box.clientHeight || 160);
  lobbyRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  box.innerHTML = "";
  box.appendChild(lobbyRenderer.domElement);

  lobbyScene.add(new THREE.AmbientLight(0xffffff, 1.8));
  var keyLight = new THREE.DirectionalLight(0xffffff, 3.5);
  keyLight.position.set(3, 4, 4);
  lobbyScene.add(keyLight);

  refreshLobby3DGun();

  function spinLobby() {
    requestAnimationFrame(spinLobby);
    if (lobbyGun) {
      lobbyGun.rotation.y = Math.sin(performance.now() * 0.0014) * 0.75 + 1.1;
      var ch = lobbyGun.getObjectByName("charm");
      if (ch) ch.rotation.z = Math.sin(performance.now() * 0.004) * 0.35;
    }
    lobbyRenderer.render(lobbyScene, lobbyCam);
  }
  spinLobby();
}

function refreshLobby3DGun() {
  if (!lobbyScene) return;
  if (lobbyGun) lobbyScene.remove(lobbyGun);
  lobbyGun = create3DGunModel();
  lobbyGun.rotation.y = 1.1;
  lobbyScene.add(lobbyGun);
}

// 6. Lobby Navigation & High-Res 3D Armory Cards
document.querySelectorAll(".nav-btn").forEach(function (btn) {
  btn.onclick = function () {
    document.querySelectorAll(".nav-btn").forEach(function (b) { b.classList.remove("active"); });
    document.querySelectorAll(".lobby-view").forEach(function (v) { v.classList.remove("active"); });
    btn.classList.add("active");
    var viewEl = document.getElementById("view-" + btn.getAttribute("data-view"));
    if (viewEl) viewEl.classList.add("active");
  };
});

var pickLaserBtn = document.getElementById("pick-laser");
var pickJutsuBtn = document.getElementById("pick-jutsu");
if (pickLaserBtn) {
  pickLaserBtn.onclick = function () {
    selectedMode = "laser";
    pickLaserBtn.classList.add("active");
    if (pickJutsuBtn) pickJutsuBtn.classList.remove("active");
  };
}
if (pickJutsuBtn) {
  pickJutsuBtn.onclick = function () {
    selectedMode = "jutsu";
    pickJutsuBtn.classList.add("active");
    if (pickLaserBtn) pickLaserBtn.classList.remove("active");
  };
}

document.querySelectorAll(".sub-tab").forEach(function (tab) {
  tab.onclick = function () {
    document.querySelectorAll(".sub-tab").forEach(function (t) { t.classList.remove("active"); });
    tab.classList.add("active");
    activeCat = tab.getAttribute("data-cat");
    renderArmoryCards();
  };
});

function syncLobbyUI() {
  var rarityEl = document.getElementById("home-rarity");
  var gunNameEl = document.getElementById("home-gun-name");
  var skinCharmEl = document.getElementById("home-skin-charm");
  var armoryEqEl = document.getElementById("armory-equipped-txt");
  var ammoEl = document.getElementById("ammo-display");

  if (rarityEl) rarityEl.innerText = loadout.gun.rarity + " • " + loadout.gun.dmg + " DMG";
  if (gunNameEl) {
    gunNameEl.innerText = loadout.gun.name;
    gunNameEl.style.color = loadout.skin.hex;
  }
  if (skinCharmEl) skinCharmEl.innerText = loadout.skin.name + " • " + loadout.charm.name + " • " + loadout.finisher.name;
  if (armoryEqEl) armoryEqEl.innerText = "EQUIPPED: " + loadout.gun.name + " • " + loadout.skin.name;

  maxAmmo = loadout.gun.mag;
  ammo = maxAmmo;
  if (ammoEl) ammoEl.innerText = ammo + " / ∞";
  refreshLobby3DGun();
}

var thumbCache = {};
function get3DThumbnail(cat, item) {
  var cacheKey = cat + "_" + item.id;
  if (thumbCache[cacheKey]) return thumbCache[cacheKey];
  if (typeof THREE === "undefined" || cat === "finishers") return null;

  var r = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  r.setSize(220, 130);
  var s = new THREE.Scene();
  var c = new THREE.PerspectiveCamera(40, 220 / 130, 0.1, 10);
  c.position.set(0, 0.1, 1.85);
  s.add(new THREE.AmbientLight(0xffffff, 1.8));
  var dl = new THREE.DirectionalLight(0xffffff, 3.4);
  dl.position.set(2, 3, 4);
  s.add(dl);

  var mesh;
  if (cat === "guns") mesh = create3DGunModel(item, loadout.skin, loadout.charm);
  else if (cat === "skins") mesh = create3DGunModel(loadout.gun, item, loadout.charm);
  else if (cat === "charms") {
    mesh = create3DGunModel(loadout.gun, loadout.skin, item);
    c.position.set(-0.22, -0.05, 0.85);
  }
  mesh.rotation.y = 0.98;
  s.add(mesh);
  r.render(s, c);
  var dataUrl = r.domElement.toDataURL();
  r.dispose();
  thumbCache[cacheKey] = dataUrl;
  return dataUrl;
}

function renderArmoryCards() {
  var row = document.getElementById("armory-cards");
  if (!row) return;
  row.innerHTML = "";
  var list = ARMORY[activeCat];
  var key = activeCat.slice(0, -1);
  var equippedId = loadout[key].id;

  list.forEach(function (item) {
    var card = document.createElement("div");
    card.className = "armory-card" + (item.id === equippedId ? " equipped" : "");
    var imgUrl = get3DThumbnail(activeCat, item);

    var artDiv = document.createElement("div");
    artDiv.className = "card-art";
    if (imgUrl) {
      var img = document.createElement("img");
      img.src = imgUrl;
      artDiv.appendChild(img);
    } else {
      artDiv.innerText = item.ico || "🔫";
    }

    var footDiv = document.createElement("div");
    footDiv.className = "card-foot";
    var nameSpan = document.createElement("span");
    nameSpan.className = "card-name";
    nameSpan.innerText = item.name;
    var tagSpan = document.createElement("span");
    tagSpan.className = "card-tag";
    tagSpan.innerText = item.id === equippedId ? "✓" : "";
    footDiv.appendChild(nameSpan);
    footDiv.appendChild(tagSpan);

    card.appendChild(artDiv);
    card.appendChild(footDiv);

    card.onclick = function () {
      loadout[key] = item;
      if (activeCat !== "guns") thumbCache = {};
      syncLobbyUI();
      renderArmoryCards();
      playGunSound("reload");
    };
    row.appendChild(card);
  });
}

window.addEventListener("load", function () {
  initProfileSelector();
  initLobby3D();
  syncLobbyUI();
  renderArmoryCards();
});
// 7. Cutscene Player & Dual-Camera Launcher (Back Full-Screen + Front Corner in ALL Modes)
function showToast(text, color, ms) {
  var toast = document.getElementById("toast-banner");
  if (!toast) return;
  toast.style.display = "block";
  toast.style.border = "1px solid " + color;
  toast.style.color = color;
  toast.innerText = text;
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { toast.style.display = "none"; }, ms || 1800);
}

function playCutsceneOrOverlay(mp4Path, title, color, bg) {
  if (navigator.vibrate) navigator.vibrate(260);
  var overlay = document.getElementById("finisher-overlay");
  if (overlay) {
    overlay.style.display = "flex";
    overlay.style.background = bg;
    overlay.innerHTML = "";
    var banner = document.createElement("div");
    banner.className = "finisher-banner";
    banner.style.color = color;
    banner.innerText = title;
    overlay.appendChild(banner);
  }

  if (mp4Path && cutsceneVideo) {
    cutsceneVideo.src = encodeURI(mp4Path);
    cutsceneVideo.muted = false;
    cutsceneVideo.currentTime = 0;
    cutsceneVideo.play().then(function () {
      if (overlay) overlay.style.display = "none";
      cutsceneVideo.style.display = "block";
      cutsceneVideo.onended = function () { cutsceneVideo.style.display = "none"; };
    }).catch(function () {
      cutsceneVideo.muted = true;
      cutsceneVideo.play().then(function () {
        if (overlay) overlay.style.display = "none";
        cutsceneVideo.style.display = "block";
        cutsceneVideo.onended = function () { cutsceneVideo.style.display = "none"; };
      }).catch(function () {
        setTimeout(function () { if (overlay) overlay.style.display = "none"; }, 1400);
      });
    });
  } else {
    setTimeout(function () { if (overlay) overlay.style.display = "none"; }, 1400);
  }
}

var backCamStreamRef = null;
var frontCamStreamRef = null;
var isSwappedCam = false;

async function startBothCameras() {
  try {
    backCamStreamRef = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { exact: "environment" }, width: { ideal: 640 }, height: { ideal: 480 } },
      audio: false
    });
  } catch (e) {
    backCamStreamRef = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
      audio: false
    });
  }
  backVideo.srcObject = backCamStreamRef;
  backVideo.style.transform = "none";
  await backVideo.play();

  try {
    frontCamStreamRef = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user", width: { ideal: 320 }, height: { ideal: 240 } },
      audio: false
    });
    frontVideo.srcObject = frontCamStreamRef;
    await frontVideo.play();
  } catch (errFront) {
    backCamStreamRef.getTracks().forEach(function (t) { t.stop(); });
    frontCamStreamRef = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user" },
      audio: false
    });
    frontVideo.srcObject = frontCamStreamRef;
    backVideo.srcObject = frontCamStreamRef;
    backVideo.style.transform = "scaleX(-1)";
    await frontVideo.play();
    await backVideo.play();
  }
}

document.getElementById("btn-play").onclick = async function () {
  currentMode = selectedMode;
  try {
    document.getElementById("lobby-screen").style.display = "none";
    document.getElementById("hud").style.display = "block";
    document.getElementById("fps-controls").style.display = currentMode === "laser" ? "block" : "none";
    document.getElementById("crosshair").style.display = currentMode === "laser" ? "block" : "none";
    document.getElementById("pip-wrapper").style.display = "block";
    document.getElementById("jutsu-dock").style.display = currentMode === "jutsu" ? "flex" : "none";

    var pipBadge = document.getElementById("gesture-readout");
    if (pipBadge && currentMode === "laser") {
      pipBadge.innerText = (playerProfile.gender === "male" ? "♂️ " : "♀️ ") + playerProfile.name;
    }

    buildSquadRoomBar();
    await startBothCameras();

    if (currentMode === "laser") {
      startLaserEngine();
    } else {
      startHandTrackingEngine();
    }
  } catch (err) {
    alert("Camera error: " + err.message + ". Please allow Camera permission in your browser.");
  }
};

document.getElementById("exit-btn").onclick = function () {
  stopMachineGun();
  stopGunSoundNow();
  if (backCamStreamRef) backCamStreamRef.getTracks().forEach(function (t) { t.stop(); });
  if (frontCamStreamRef) frontCamStreamRef.getTracks().forEach(function (t) { t.stop(); });
  document.getElementById("hud").style.display = "none";
  document.getElementById("lobby-screen").style.display = "flex";
  updateProfileDisplay();
};
// 8. Mode 1: 3D Gun AR (Tap to Fire + Hold for Machine Gun Mode ON + 4.5s Audio)
var scene, camera, renderer, drones = new Array(), lasers = new Array(), kills = 0;
var weaponGroup = null, recoilZ = 0;
var autoFireTimer = null;
var holdStartTimer = null;
var isMachineGunActive = false;

document.getElementById("btn-aim").onclick = function () {
  isADS = !isADS;
  document.getElementById("btn-aim").classList.toggle("active", isADS);
  document.getElementById("crosshair").classList.toggle("ads", isADS);
  backVideo.style.transform = isADS ? "scale(1.35)" : "scale(1)";
  if (camera) {
    camera.fov = isADS ? 46 : 70;
    camera.updateProjectionMatrix();
  }
};

document.getElementById("btn-reload").onclick = function () {
  stopMachineGun();
  stopGunSoundNow();
  playGunSound("reload");
  showToast("↻ RELOADING...", "#fde047", 1000);
  setTimeout(function () {
    ammo = maxAmmo;
    document.getElementById("ammo-display").innerText = ammo + " / ∞";
  }, 600);
};

function performSingleShot() {
  if (currentMode !== "laser") return;
  if (ammo <= 0) {
    if (isMachineGunActive) {
      ammo = 100000;
    } else {
      playGunSound("reload");
      showToast("EMPTY! TAP RELOAD ↻ OR HOLD FIRE", "#f43f5e", 1400);
      return;
    }
  }
  ammo--;
  document.getElementById("ammo-display").innerText = isMachineGunActive ? (ammo + " MG 🔥") : (ammo + " / ∞");
  fireLaser();
}

function startMachineGun() {
  if (isMachineGunActive) return;
  isMachineGunActive = true;
  ammo = 100000;
  document.getElementById("ammo-display").innerText = "100000 MG 🔥";
  showToast("⚡ MACHINE GUN MODE ON (100,000 BULLETS)!", "#facc15", 2400);
  autoFireTimer = setInterval(function () {
    performSingleShot();
  }, 90);
}

function stopMachineGun() {
  clearTimeout(holdStartTimer);
  clearInterval(autoFireTimer);
  holdStartTimer = null;
  autoFireTimer = null;
  if (isMachineGunActive) {
    isMachineGunActive = false;
    ammo = maxAmmo;
    document.getElementById("ammo-display").innerText = ammo + " / ∞";
    showToast("MACHINE GUN MODE OFF", "#94a3b8", 1000);
  }
}

var fireBtn = document.getElementById("btn-fire");
function onFireHoldStart(e) {
  if (e && e.cancelable) e.preventDefault();
  performSingleShot();
  clearTimeout(holdStartTimer);
  holdStartTimer = setTimeout(function () {
    startMachineGun();
  }, 220);
}
fireBtn.addEventListener("touchstart", onFireHoldStart, { passive: false });
fireBtn.addEventListener("touchend", stopMachineGun);
fireBtn.addEventListener("touchcancel", stopMachineGun);
fireBtn.addEventListener("mousedown", onFireHoldStart);
fireBtn.addEventListener("mouseup", stopMachineGun);
fireBtn.addEventListener("mouseleave", stopMachineGun);

function startLaserEngine() {
  if (typeof THREE === "undefined") return;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
  var canvas = document.getElementById("webgl-canvas");
  renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  scene.add(new THREE.AmbientLight(0xffffff, 1.5));
  var dir = new THREE.DirectionalLight(0xffffff, 3.0);
  dir.position.set(2, 5, 3);
  scene.add(dir);

  weaponGroup = create3DGunModel();
  weaponGroup.position.set(0.45, -0.32, -0.72);
  weaponGroup.rotation.set(0.04, 0.08, 0);
  scene.add(weaponGroup);

  for (var i = 0; i < 4; i++) spawnDrone();

  function animate() {
    requestAnimationFrame(animate);
    var t = performance.now() * 0.003;
    if (weaponGroup) {
      recoilZ *= 0.8;
      var targetX = isADS ? 0.0 : 0.45;
      weaponGroup.position.x += (targetX - weaponGroup.position.x) * 0.25;
      weaponGroup.position.z = -0.72 + recoilZ;
      var ch = weaponGroup.getObjectByName("charm");
      if (ch) {
        ch.rotation.z = Math.sin(t * 2.6) * 0.35;
        ch.rotation.y += 0.04;
      }
    }
    drones.forEach(function (d) {
      d.rotation.y += 0.03;
      if (d.children && d.children.at(1)) d.children.at(1).rotation.x += 0.05;
      d.position.x += d.userData.speedX;
      d.position.y += Math.sin(t * 0.7 + d.userData.bob) * 0.012;
      if (Math.abs(d.position.x) > 5.5) d.userData.speedX *= -1;
    });
    for (var i = lasers.length - 1; i >= 0; i--) {
      var b = lasers.at(i);
      b.position.z -= 1.55;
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
  playGunSound("heavy");
  recoilZ = isMachineGunActive ? 0.09 : 0.14;
  var offsets = isMachineGunActive ? new Array(-0.18, 0.18) : (loadout.gun.bolts === 1 ? new Array(0) : (loadout.gun.bolts === 3 ? new Array(-0.3, 0, 0.3) : new Array(-0.25, 0.25)));
  for (var i = 0; i < offsets.length; i++) {
    var bolt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 1.8, 8),
      new THREE.MeshBasicMaterial({ color: isMachineGunActive ? 0xfacc15 : loadout.skin.primary })
    );
    bolt.rotation.x = Math.PI / 2;
    bolt.position.set(offsets.at(i), -0.3, -0.6);
    scene.add(bolt);
    lasers.push(bolt);
  }

  var raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
  var hits = raycaster.intersectObjects(drones, true);

  if (hits.length > 0) {
    var hitDrone = hits.at(0).object;
    while (hitDrone.parent && drones.indexOf(hitDrone) === -1) hitDrone = hitDrone.parent;
    hitDrone.userData.hp -= loadout.gun.dmg;
    if (hitDrone.userData.hp <= 0) {
      scene.remove(hitDrone);
      drones = drones.filter(function (d) { return d !== hitDrone; });
      kills++;
      document.getElementById("kills-pill").innerText = kills + " KILLS";
      playCutsceneOrOverlay(loadout.finisher.mp4, playerProfile.name + ": " + loadout.finisher.ico + " " + loadout.finisher.name, loadout.finisher.color, loadout.finisher.bg);
      sendAttack(loadout.gun.name + " FINISHER", loadout.gun.dmg);
      spawnDrone();
    } else {
      showToast("-" + loadout.gun.dmg + " HIT", loadout.skin.hex, 500);
    }
  } else {
    sendAttack(loadout.gun.name, Math.round(loadout.gun.dmg * 0.4));
  }
}
// 9. Mode 2: 9-Sign Jutsu Definitions & 8-Player Squad HUD Bar
var jutsuCooldown = 0;

var JUTSUS = {
  domain:  { name: "DOMAIN EXPANSION",       ico: "🫰", color: "#fb7185", mp4: "./Domain.mp4",         bg: "radial-gradient(circle, rgba(225,29,72,0.95), rgba(0,0,0,0.98))", dmg: 50 },
  pull:    { name: "UNIVERSAL PULL",         ico: "👍", color: "#f97316", mp4: "./Universal pull.mp4", bg: "radial-gradient(circle, rgba(249,115,22,0.92), rgba(6,9,19,0.96))", dmg: 35 },
  demon:   { name: "WATER SLASH 10TH FORM",  ico: "👌", color: "#38bdf8", mp4: "./Demon Slayer.mp4",   bg: "radial-gradient(circle, rgba(56,189,248,0.92), rgba(6,9,19,0.96))", dmg: 35 },
  red:     { name: "CURSED TECHNIQUE RED",   ico: "👈", color: "#ef4444", mp4: "./Hollow purple.mp4",  bg: "radial-gradient(circle, rgba(239,68,68,0.92), rgba(6,9,19,0.96))", dmg: 40 },
  blue:    { name: "CURSED TECHNIQUE BLUE",  ico: "👉", color: "#3b82f6", mp4: "./Chidori.mp4",        bg: "radial-gradient(circle, rgba(59,130,246,0.92), rgba(6,9,19,0.96))", dmg: 40 },
  shinra:  { name: "ALMIGHTY PUSH",          ico: "🤚", color: "#eab308", mp4: "./Universal pull.mp4", bg: "radial-gradient(circle, rgba(234,179,8,0.92), rgba(6,9,19,0.96))", dmg: 40 },
  kame:    { name: "KAMEHAMEHA WAVE",        ico: "🖐", color: "#60a5fa", mp4: "./Kamehameha.mp4",     bg: "radial-gradient(circle, rgba(59,130,246,0.92), rgba(6,9,19,0.96))", dmg: 45 },
  purple:  { name: "HOLLOW PURPLE",          ico: "🤏", color: "#c084fc", mp4: "./Hollow purple.mp4",  bg: "radial-gradient(circle, rgba(168,85,247,0.95), rgba(0,0,0,0.98))", dmg: 55 },
  chidori: { name: "CHIDORI: 1000 BIRDS",    ico: "🤟", color: "#7dd3fc", mp4: "./Chidori.mp4",        bg: "radial-gradient(circle, rgba(14,165,233,0.92), rgba(6,9,19,0.96))", dmg: 40 }
};

function buildSquadRoomBar() {
  var dock = document.getElementById("jutsu-dock");
  if (dock) {
    dock.innerHTML = "";
    dock.style.maxWidth = "94vw";
    dock.style.overflowX = "auto";
    Object.keys(JUTSUS).forEach(function (k) {
      var j = JUTSUS[k];
      var b = document.createElement("button");
      b.className = "j-pill";
      b.innerText = j.ico + " " + j.name.split(" ").at(0);
      b.onclick = function () { triggerJutsu(k); };
      dock.appendChild(b);
    });
  }

  if (!document.getElementById("ingame-pvp-bar")) {
    var bar = document.createElement("div");
    bar.id = "ingame-pvp-bar";
    bar.style.cssText = "position:fixed;top:56px;left:18px;z-index:22;display:flex;gap:6px;align-items:center;background:rgba(6,9,19,0.78);backdrop-filter:blur(16px);padding:6px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.25);pointer-events:auto;";

    var hostBtn = document.createElement("button");
    hostBtn.innerText = "⚡ HOST 8P";
    hostBtn.style.cssText = "padding:5px 10px;border-radius:999px;border:none;background:#10b981;color:#fff;font-weight:900;font-size:0.68rem;cursor:pointer;";

    var codeTxt = document.createElement("span");
    codeTxt.id = "hud-room-code";
    codeTxt.innerText = "----";
    codeTxt.style.cssText = "color:#7dd3fc;font-weight:900;font-size:0.82rem;letter-spacing:2px;padding:0 4px;";

    var squadCount = document.createElement("span");
    squadCount.id = "hud-squad-count";
    squadCount.innerText = "1/8";
    squadCount.style.cssText = "color:#6ee7b7;font-weight:900;font-size:0.68rem;background:rgba(16,185,129,0.2);padding:3px 7px;border-radius:999px;";

    var inp = document.createElement("input");
    inp.id = "hud-join-input";
    inp.maxLength = 4;
    inp.placeholder = "CODE";
    inp.style.cssText = "width:52px;padding:4px 6px;border-radius:999px;border:1px solid rgba(255,255,255,0.3);background:rgba(0,0,0,0.45);color:#fff;text-align:center;font-weight:900;font-size:0.7rem;text-transform:uppercase;";

    var joinBtn = document.createElement("button");
    joinBtn.innerText = "JOIN";
    joinBtn.style.cssText = "padding:5px 10px;border-radius:999px;border:none;background:#38bdf8;color:#fff;font-weight:900;font-size:0.68rem;cursor:pointer;";

    var flipBtn = document.createElement("button");
    flipBtn.innerText = "🔄";
    flipBtn.title = "Swap Front/Back View";
    flipBtn.style.cssText = "padding:5px 8px;border-radius:999px;border:1px solid rgba(255,255,255,0.3);background:rgba(255,255,255,0.12);color:#fff;font-weight:900;font-size:0.72rem;cursor:pointer;";

    hostBtn.onclick = function () { createPvPRoom(); };
    joinBtn.onclick = function () { joinPvPRoom(inp.value.trim().toUpperCase()); };
    flipBtn.onclick = function () {
      isSwappedCam = !isSwappedCam;
      if (backCamStreamRef && frontCamStreamRef) {
        backVideo.srcObject = isSwappedCam ? frontCamStreamRef : backCamStreamRef;
        backVideo.style.transform = isSwappedCam ? "scaleX(-1)" : "none";
        frontVideo.srcObject = isSwappedCam ? backCamStreamRef : frontCamStreamRef;
      }
      showToast("🔄 Camera View Swapped", "#38bdf8", 1000);
    };

    bar.appendChild(hostBtn);
    bar.appendChild(codeTxt);
    bar.appendChild(squadCount);
    bar.appendChild(inp);
    bar.appendChild(joinBtn);
    bar.appendChild(flipBtn);
    document.getElementById("hud").appendChild(bar);
  }
}

function triggerJutsu(key) {
  if (Date.now() < jutsuCooldown) return;
  var j = JUTSUS[key];
  if (!j) return;
  jutsuCooldown = Date.now() + 3000;
  var readout = document.getElementById("gesture-readout");
  if (readout) readout.innerText = j.ico + " " + j.name;
  playCutsceneOrOverlay(j.mp4, playerProfile.name + ": " + j.ico + " " + j.name, j.color, j.bg);
  sendAttack(j.name, j.dmg);
}
function loadClassicHandsScript() {
  return new Promise(function (resolve, reject) {
    if (window.Hands) return resolve(window.Hands);
    var host = "cdn.jsdelivr.net";
    var pkg = "/npm/@mediapipe/hands@0.4.1646424915/hands.js";
    var sc = document.createElement("script");
    sc.src = "https://" + host + pkg;
    sc.crossOrigin = "anonymous";
    sc.onload = function () { resolve(window.Hands); };
    sc.onerror = reject;
    document.head.appendChild(sc);
  });
}

async function startHandTrackingEngine() {
  var readout = document.getElementById("gesture-readout");
  if (readout) readout.innerText = "LOADING HAND AI...";

  var pipCanvas = document.getElementById("pip-canvas");
  var pipCtx = pipCanvas.getContext("2d");

  function dist(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  try {
    var HandsClass = await loadClassicHandsScript();
    var cdnBase = "https://" + "cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1646424915/";
    var handsTracker = new HandsClass({
      locateFile: function (file) {
        return cdnBase + file;
      }
    });

    handsTracker.setOptions({
      maxNumHands: 2,
      modelComplexity: 1,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5
    });

    handsTracker.onResults(function (res) {
      pipCanvas.width = 195;
      pipCanvas.height = 122;
      pipCtx.clearRect(0, 0, 195, 122);

      var allHands = res.multiHandLandmarks || new Array();
      for (var i = 0; i < allHands.length; i++) {
        var lm = allHands.at(i);
        pipCtx.fillStyle = "#f472b6";
        for (var j = 0; j < lm.length; j++) {
          var pt = lm.at(j);
          pipCtx.beginPath();
          pipCtx.arc(pt.x * 195, pt.y * 122, j === 8 || j === 4 ? 4.5 : 2.5, 0, Math.PI * 2);
          pipCtx.fill();
        }
      }

      if (allHands.length > 0 && Date.now() >= jutsuCooldown) {
        var h0 = allHands.at(0);
        var wrist = h0.at(0);
        var thumb = h0.at(4);
        var index = h0.at(8);
        var middle = h0.at(12);
        var ring = h0.at(16);
        var pinky = h0.at(20);

        var indexUp = dist(index, wrist) > 0.23;
        var middleUp = dist(middle, wrist) > 0.23;
        var ringUp = dist(ring, wrist) > 0.21;
        var pinkyUp = dist(pinky, wrist) > 0.19;

        var snapPinch = dist(thumb, middle) < 0.08;
        var okPinch = dist(thumb, index) < 0.08;
        var thumbUp = thumb.y < wrist.y - 0.12 && !indexUp && !middleUp && !ringUp;
        var pointLeft = indexUp && !middleUp && !ringUp && index.x > wrist.x + 0.12;
        var pointRight = indexUp && !middleUp && !ringUp && index.x < wrist.x - 0.12;
        var rockSign = indexUp && pinkyUp && !middleUp && !ringUp;
        var allFive = indexUp && middleUp && ringUp && pinkyUp;

        if (snapPinch && indexUp) triggerJutsu("domain");
        else if (rockSign) triggerJutsu("chidori");
        else if (okPinch && middleUp && ringUp) triggerJutsu("demon");
        else if (okPinch && !middleUp) triggerJutsu("purple");
        else if (thumbUp) triggerJutsu("pull");
        else if (pointLeft) triggerJutsu("red");
        else if (pointRight) triggerJutsu("blue");
        else if (allFive && dist(index, pinky) > 0.21) triggerJutsu("kame");
        else if (allFive) triggerJutsu("shinra");
      }
    });

    if (readout) readout.innerText = "✋ HAND AI LIVE: 🫰 🤏 🤟 👍 👌";

    async function processFrame() {
      if (currentMode !== "jutsu") return;
      if (frontVideo.readyState >= 2) {
        await handsTracker.send({ image: frontVideo });
      }
      requestAnimationFrame(processFrame);
    }
    processFrame();
  } catch (err) {
    if (readout) readout.innerText = "SHOW SIGN OR TAP PILLS BELOW";
  }
}
// 10. 8-Player Online Squad Room Generator & Relay
function randomCode() {
  var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  var out = "";
  for (var i = 0; i < 4; i++) out += chars.charAt(Math.floor(Math.random() * chars.length));
  return out;
}

function ensurePeerLibrary() {
  return new Promise(function (resolve, reject) {
    if (typeof Peer !== "undefined") return resolve();
    var host = "unpkg.com";
    var path = "/peerjs@1.5.4/dist/peerjs.min.js";
    var sc = document.createElement("script");
    sc.src = "https://" + host + path;
    sc.onload = resolve;
    sc.onerror = reject;
    document.head.appendChild(sc);
  });
}

function updateSquadCountUI() {
  var openCount = connections.filter(function (c) { return c && c.open; }).length;
  var total = Math.min(8, openCount + 1);
  var badge = document.getElementById("hud-squad-count");
  if (badge) badge.innerText = total + "/8";
}

function broadcastToSquad(payload, excludeConn) {
  connections.forEach(function (c) {
    if (c && c.open && c !== excludeConn) {
      c.send(payload);
    }
  });
}

async function createPvPRoom() {
  var code = randomCode();
  var disp = document.getElementById("room-code-display");
  var hudDisp = document.getElementById("hud-room-code");
  var msgEl = document.getElementById("pvp-msg");

  isHost = true;
  connections = new Array();

  if (disp) disp.innerText = code;
  if (hudDisp) hudDisp.innerText = code;
  if (msgEl) msgEl.innerText = "8P ROOM CODE: " + code + " — Connecting...";
  showToast("⚡ 8P SQUAD CODE: " + code + " (" + playerProfile.name + ")", "#34d399", 3500);

  try {
    await ensurePeerLibrary();
    if (peer) { try { peer.destroy(); } catch (e) {} }
    peer = new Peer("lwj-" + code);
    peer.on("open", function () {
      if (msgEl) msgEl.innerText = "✅ 8-PLAYER LOBBY LIVE! Code: " + code;
      updateSquadCountUI();
    });
    peer.on("connection", function (c) {
      if (connections.length >= 7) {
        c.close();
        return;
      }
      connections.push(c);
      bindConnection(c);
      if (msgEl) msgEl.innerText = "🔥 " + (connections.length + 1) + "/8 Warriors in Squad!";
      showToast("🔥 NEW RIVAL JOINED (" + (connections.length + 1) + "/8)!", "#34d399", 2500);
    });
    peer.on("error", function (err) {
      if (msgEl) msgEl.innerText = "Room " + code + " ready (" + err.type + ")";
    });
  } catch (e) {
    if (msgEl) msgEl.innerText = "Room " + code + " generated";
  }
  return code;
}

async function joinPvPRoom(code) {
  if (!code || code.length !== 4) {
    showToast("Enter 4-letter code first", "#f43f5e", 1800);
    return;
  }
  isHost = false;
  connections = new Array();
  var msgEl = document.getElementById("pvp-msg");
  var hudDisp = document.getElementById("hud-room-code");
  if (hudDisp) hudDisp.innerText = code;
  if (msgEl) msgEl.innerText = "Joining 8P Squad " + code + "...";

  try {
    await ensurePeerLibrary();
    if (peer) { try { peer.destroy(); } catch (e) {} }
    peer = new Peer();
    peer.on("open", function () {
      var c = peer.connect("lwj-" + code);
      connections.push(c);
      bindConnection(c);
    });
  } catch (e) {
    if (msgEl) msgEl.innerText = "Network error joining " + code;
  }
}

document.getElementById("create-room-btn").onclick = createPvPRoom;
document.getElementById("join-room-btn").onclick = function () {
  var val = document.getElementById("join-code-input").value.trim().toUpperCase();
  joinPvPRoom(val);
};
function bindConnection(c) {
  c.on("open", function () {
    var msgEl = document.getElementById("pvp-msg");
    if (msgEl) msgEl.innerText = "🔥 CONNECTED TO 8P SQUAD!";
    showToast("🔥 CONNECTED TO SQUAD!", "#38bdf8", 2500);
    updateSquadCountUI();
    syncHP();
  });

  c.on("close", function () {
    connections = connections.filter(function (item) { return item !== c; });
    updateSquadCountUI();
  });

  c.on("data", function (data) {
    if (isHost) {
      broadcastToSquad(data, c);
    }

    if (data.type === "attack") {
      if (Date.now() - lastMyAttackTime < 1500) {
        triggerClash(lastMyAttackName, data.name);
      } else {
        takeDamage(data.damage, "⚠️ HIT BY " + (data.sender || "RIVAL") + ": " + data.name, data.finisher);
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
  broadcastToSquad({
    type: "attack",
    sender: playerProfile.name,
    name: name,
    damage: damage,
    finisher: loadout.finisher
  });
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
  overlay.style.cssText = "position:fixed;inset:0;z-index:50;background:radial-gradient(circle,#7e22ce,#060913);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;";

  var h2 = document.createElement("h2");
  h2.style.cssText = "font-size:2rem;color:#fde047;margin-bottom:8px;";
  h2.innerText = "⚡ JUTSU CLASH! ⚡";

  var p = document.createElement("p");
  p.style.marginBottom = "16px";
  p.innerText = myMove + " VS " + enemyMove;

  var btn = document.createElement("button");
  btn.style.cssText = "width:150px;height:150px;border-radius:50%;border:4px solid #fff;background:#ec4899;color:#fff;font-size:1.3rem;font-weight:900;";
  btn.innerText = "TAP FAST!";

  overlay.appendChild(h2);
  overlay.appendChild(p);
  overlay.appendChild(btn);
  document.body.appendChild(overlay);

  btn.onclick = function () {
    taps++;
    if (taps >= 12) {
      overlay.remove();
      broadcastToSquad({ type: "clash_win", sender: playerProfile.name });
      playCutsceneOrOverlay(loadout.finisher.mp4, loadout.finisher.ico + " " + loadout.finisher.name, loadout.finisher.color, loadout.finisher.bg);
    }
  };
  setTimeout(function () { if (document.body.contains(overlay)) overlay.remove(); }, 3000);
}

function syncHP() {
  broadcastToSquad({ type: "hp", hp: myHP, sender: playerProfile.name });
}

function updateHPUI() {
  document.getElementById("hp-text").innerText = myHP;
  document.getElementById("foe-text").innerText = enemyHP;
  document.getElementById("hp-bar").style.width = myHP + "%";
  document.getElementById("foe-bar").style.width = enemyHP + "%";
}

// 11. Viral Clip Recorder (Includes Dual Cameras, Cutscenes & Player Name)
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
  if (backVideo.readyState >= 2) {
    recCtx.drawImage(backVideo, 0, 0, recCanvas.width, recCanvas.height);
  }
  var webglCanvas = document.getElementById("webgl-canvas");
  if (webglCanvas) {
    recCtx.drawImage(webglCanvas, 0, 0, recCanvas.width, recCanvas.height);
  }
  if (cutsceneVideo && cutsceneVideo.style.display === "block" && cutsceneVideo.readyState >= 2) {
    recCtx.drawImage(cutsceneVideo, 0, 0, recCanvas.width, recCanvas.height);
  }
  if (frontVideo.readyState >= 2) {
    recCtx.save();
    recCtx.translate(recCanvas.width - 18, 56);
    recCtx.scale(-1, 1);
    recCtx.drawImage(frontVideo, 0, 0, 195, 122);
    recCtx.restore();
  }
  recCtx.fillStyle = "rgba(255,255,255,0.85)";
  recCtx.font = "900 16px sans-serif";
  recCtx.fillText("CURSED ARENA AR • " + playerProfile.name, 20, recCanvas.height - 20);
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
      a.download = "cursed-arena-8p.webm";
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
