// 1. Real Uploaded Audio (Exact paths matching assets/sfx/)
var SFX = {
  reload: new Audio("./assets/sfx/reload.mp3"),
  light: new Audio("./assets/sfx/fire-light.mp3"),
  heavy: new Audio("./assets/sfx/fire-heavy.mp3")
};

function playGunSound(kind) {
  try {
    var clip = SFX[kind];
    if (clip) {
      clip.currentTime = 0;
      clip.play().catch(function () {});
    }
  } catch (e) {}
}

// 2. Massive 3D Armory Catalog (30 Guns, 40 Skins, 30 Charms + Exact MP4 Cutscenes)
var BASE_GUN_ARCHETYPES = [
  { id: "vandal", name: "Vandal-X", rarity: "ASSAULT RIFLE", dmg: 40, mag: 30, bolts: 2, sfx: "light", barrel: 1.15, scope: "holo" },
  { id: "phantom", name: "Phantom-V", rarity: "SILENCED CARBINE", dmg: 35, mag: 35, bolts: 3, sfx: "light", barrel: 1.05, scope: "dot" },
  { id: "operator", name: "Operator", rarity: "RAILGUN SNIPER", dmg: 85, mag: 10, bolts: 1, sfx: "heavy", barrel: 1.55, scope: "sniper" },
  { id: "spectre", name: "Spectre-9", rarity: "HYPER SMG", dmg: 26, mag: 40, bolts: 3, sfx: "light", barrel: 0.78, scope: "dot" },
  { id: "sheriff", name: "Revolver-X", rarity: "HEAVY HANDCANNON", dmg: 60, mag: 8, bolts: 1, sfx: "heavy", barrel: 0.65, scope: "none" },
  { id: "guardian", name: "Guardian", rarity: "MARKSMAN DMR", dmg: 55, mag: 15, bolts: 1, sfx: "heavy", barrel: 1.35, scope: "holo" }
];

var GUN_PREFIXES = ["MYSTIC", "CURSED", "CYBER", "VOID", "ONI"];
var generatedGuns = [];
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
      sfx: base.sfx,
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
var generatedSkins = [];
SKIN_TIERS.forEach(function (tier, tIdx) {
  SKIN_PALETTES.forEach(function (pal, idx) {
    generatedSkins.push({
      id: "skin_" + tIdx + "_" + idx,
      name: tier + " " + pal[0],
      ico: pal[1],
      hex: pal[2],
      primary: pal[3],
      trim: pal[4],
      metalness: 0.55 + tIdx * 0.12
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
var generatedCharms = [];
CHARM_VARIANTS.forEach(function (v, vIdx) {
  CHARM_SHAPES.forEach(function (c, cIdx) {
    generatedCharms.push({
      id: "charm_" + vIdx + "_" + cIdx,
      name: v + " " + c[0],
      ico: c[1],
      hex: c[2],
      shape: c[3]
    });
  });
});

var ARMORY = {
  guns: generatedGuns,       // 30 Guns
  skins: generatedSkins,     // 40 Skins
  charms: generatedCharms,   // 30 Charms
  finishers: [
    { id: "chidori", name: "CHIDORI STRIKE", ico: "⚡", color: "#38bdf8", mp4: "./assets/sfx/Chidori.mp4", bg: "radial-gradient(circle, rgba(56,189,248,0.92), rgba(6,9,19,0.96))" },
    { id: "purple", name: "HOLLOW PURPLE", ico: "🟣", color: "#c084fc", mp4: "./assets/sfx/Hollow purple.mp4", bg: "radial-gradient(circle, rgba(168,85,247,0.92), rgba(0,0,0,0.98))" },
    { id: "kame", name: "KAMEHAMEHA", ico: "🔵", color: "#60a5fa", mp4: "./assets/sfx/Kamehameha.mp4", bg: "radial-gradient(circle, rgba(59,130,246,0.92), rgba(6,9,19,0.96))" },
    { id: "domain", name: "UNLIMITED VOID", ico: "⛩️", color: "#fb7185", mp4: "./assets/sfx/Domain.mp4", bg: "radial-gradient(circle, rgba(225,29,72,0.92), rgba(0,0,0,0.98))" },
    { id: "demon", name: "DEMON SLAYER", ico: "🌊", color: "#38bdf8", mp4: "./assets/sfx/Demon Slayer.mp4", bg: "radial-gradient(circle, rgba(14,165,233,0.92), rgba(6,9,19,0.96))" },
    { id: "pull", name: "UNIVERSAL PULL", ico: "☄️", color: "#f97316", mp4: "./assets/sfx/Universal pull.mp4", bg: "radial-gradient(circle, rgba(249,115,22,0.92), rgba(6,9,19,0.96))" }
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
var ammo = 30;
var maxAmmo = 30;
var isADS = false;
var myHP = 100;
var enemyHP = 100;
var peer = null;
var conn = null;
var lastMyAttackTime = 0;
var lastMyAttackName = "";

var backVideo = document.getElementById("camera-back");
var frontVideo = document.getElementById("camera-front");
var cutsceneVideo = document.getElementById("cutscene-video");

// 3. Detailed Multi-Part 3D Gun & 3D Charm Mesh Builder
function create3DGunModel(overrideGun, overrideSkin, overrideCharm) {
  var g = overrideGun || loadout.gun;
  var s = overrideSkin || loadout.skin;
  var c = overrideCharm || loadout.charm;

  var group = new THREE.Group();
  var bodyMat = new THREE.MeshStandardMaterial({ color: s.primary, metalness: s.metalness || 0.75, roughness: 0.22 });
  var darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.3 });
  var glowMat = new THREE.MeshBasicMaterial({ color: s.trim });

  var barrelLen = g.barrel || 1.1;
  var receiver = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, barrelLen), bodyMat);
  var shroud = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, barrelLen * 0.6), darkMat);
  shroud.position.set(0, 0.02, -barrelLen * 0.45);

  var barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.48, 12), darkMat);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.03, -barrelLen * 0.55 - 0.18);

  var muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.09, 12), glowMat);
  muzzle.rotation.x = Math.PI / 2;
  muzzle.position.set(0, 0.03, -barrelLen * 0.55 - 0.42);

  var topRail = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.028, barrelLen * 0.88), glowMat);
  topRail.position.y = 0.098;

  // Dynamic Scope based on gun archetype
  if (g.scope !== "none") {
    var scopeLen = g.scope === "sniper" ? 0.44 : 0.24;
    var scope = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.045, scopeLen, 14), darkMat);
    scope.rotation.x = Math.PI / 2;
    scope.position.set(0, 0.15, -0.05);
    var lens = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, scopeLen + 0.01, 14), glowMat);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, 0.15, -0.05);
    group.add(scope, lens);
  }

  var mag = new THREE.Mesh(new THREE.BoxGeometry(0.085, g.type === "operator" ? 0.18 : 0.3, 0.14), bodyMat);
  mag.position.set(0, -0.18, -0.12);
  mag.rotation.x = 0.22;

  var grip = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.24, 0.12), darkMat);
  grip.position.set(0, -0.16, 0.24);
  grip.rotation.x = -0.25;

  if (g.type !== "sheriff") {
    var stock = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.16, 0.38), darkMat);
    stock.position.set(0, -0.02, barrelLen * 0.5 + 0.16);
    group.add(stock);
  }

  // Distinct 3D Charm Geometry
  var charmGeo;
  if (c.shape === "katana") charmGeo = new THREE.BoxGeometry(0.02, 0.22, 0.03);
  else if (c.shape === "cube") charmGeo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
  else if (c.shape === "finger") charmGeo = new THREE.CylinderGeometry(0.025, 0.03, 0.14, 8);
  else charmGeo = new THREE.OctahedronGeometry(0.06, 0);

  var charm = new THREE.Mesh(charmGeo, new THREE.MeshBasicMaterial({ color: c.hex }));
  charm.position.set(-0.11, -0.05, -0.15);
  charm.name = "charm";

  group.add(receiver, shroud, barrel, muzzle, topRail, mag, grip, charm);
  return group;
}

// 4. Live 3D Rotating Showcase inside the Home Lobby
var lobbyScene, lobbyCam, lobbyRenderer, lobbyGun;
function initLobby3D() {
  var box = document.getElementById("lobby-3d-stage");
  if (!box || typeof THREE === "undefined") return;
  lobbyScene = new THREE.Scene();
  lobbyCam = new THREE.PerspectiveCamera(45, (box.clientWidth || 340) / (box.clientHeight || 160), 0.1, 20);
  lobbyCam.position.set(0, 0.15, 2.35);

  lobbyRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  lobbyRenderer.setSize(box.clientWidth || 340, box.clientHeight || 160);
  lobbyRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  box.innerHTML = "";
  box.appendChild(lobbyRenderer.domElement);

  lobbyScene.add(new THREE.AmbientLight(0xffffff, 1.5));
  var keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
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

// 5. Lobby Navigation & 3D Snapshot Armory Cards
document.querySelectorAll(".nav-btn").forEach(function (btn) {
  btn.onclick = function () {
AI Mode
All
News
Images
Videos
Books
Shopping
Forums
Short videos
Web
Flights
Finance
Maps
Understanding AI at Microsoft
AI principles | OECD
Understanding AI at Microsoft
Artificial Intelligence (AI) | United Nations
What are AI agents? Definition, examples, and types | Google ...
Artificial Intelligence (AI): What It Is, How It Works, Types ...
What Is Artificial Intelligence (AI)? | Built In
ISO - What is artificial intelligence (AI)?
Artificial intelligence (AI) is the ability of computer systems to do tasks that usually need human intelligence—like learning, reasoning, spotting patterns, understanding language, and making decisions. Founded as an academic field in 1956, it now powers everything from everyday search and spam filters to generative assistants and autonomous software.
How It Works Under the Hood
Instead of writing millions of rigid if/then rules for every edge case, modern AI mostly learns from examples, math, and compute:


Google Cloud
 
+1
Machine Learning (ML): Finds patterns in data to classify things, predict numbers, or recommend content.
Deep Learning & Neural Networks: Multi-layered networks—often running on GPUs—that handle messy inputs like photos, audio, and code.
Natural Language Processing (NLP) & LLMs: Systems built to read, translate, and write human text; multimodal models add images, video, and sound.
AI Agents: Models wired up to tools (search, APIs, files, code) so they can plan multi-step actions rather than just reply once.

Capability vs. Reality
Stage	What It Means	Where We Are
Narrow AI (ANI)	Built for specific tasks (chat, vision, fraud checks, routing)	Here now—includes today's assistants and models.
General AI (AGI)	Broad, human-level versatility across almost any cognitive task	Active research goal, not a settled reality.
Superintelligence (ASI)	Theoretical systems far beyond human intellect	Hypothetical.
Capability vs. Reality
Export to Sheets
Common Uses & Trade-Offs
You already run into AI in Google AI Mode, map navigation, email filters, medical imaging, banking fraud alerts, and software tools like Google Gemini or ChatGPT. The catch is that outputs are probabilistic—bad or skewed training data can bake in bias, models can invent plausible-sounding errors, and privacy, copyright, and energy costs remain real bottlenecks.


ChatGPT
 
+7
Are you looking for:
Hands-on tools to try (for writing, coding, research, or images)
How to learn AI (math, Python, prompting, or building agents)
Recent news or policy (models, regulation, or industry shifts)
Share your goal so I can point you to the right starting spot.




You can fix all four issues directly inside your CURSED-ARENA-AR repository on GitHub by updating game.js, armory.js, and index.html. Since your project currently runs on pure HTML, CSS, and JavaScript without a 3D engine or hand-tracking library, each feature needs a specific code update.
1. Fix the Front Camera (game.js)
Mobile browsers often default to the rear camera (environment) or block camera access if constraints aren't explicitly set.
Force the front camera: In game.js, update your navigator.mediaDevices.getUserMedia call to specifically request facingMode: "user".
javascript
const stream = await navigator.mediaDevices.getUserMedia({
  video: { facingMode: "user" },
  audio: false
});
videoElement.srcObject = stream;
Use code with caution.
Check permissions & video attributes: Make sure your <video> tag in index.html includes autoplay playsinline muted, and verify in your phone's Chrome site settings (tap the icon next to the URL bar) that Camera is set to Allow.
2. Switch to 3D Guns & Add 20–50 Skins/Charms (index.html & armory.js)
Right now, your repo has no .glb or .gltf 3D model files—meaning your weapons are likely 2D overlays or basic shapes.
Load a 3D engine: Add Three.js (via CDN) to index.html so the browser can render 3D models over your camera feed.
Upload 3D models: Create an assets/models/ folder in your repository and upload low-poly .glb weapon models and charm models (you can grab free ones from Kenney or Sketchfab).
Structure 30–50 items cleanly in armory.js: Instead of hardcoding every gun separately, use one base 3D model per weapon type and swap textures/colors dynamically via a data array:
javascript
const WEAPONS = [
  { id: "ak47", name: "Cursed Rifle", model: "assets/models/rifle.glb" },
  // Add 5–10 base models...
];

const SKINS = [
  { id: "hollow_purple", name: "Hollow Purple", color: "#8a2be2", metalness: 0.8 },
  { id: "sukuna_red", name: "Malevolent Crimson", color: "#b30000", metalness: 0.6 },
  // Duplicate and tweak hex colors/textures to easily reach 30–50 skins
];

const CHARMS = [
  { id: "finger", name: "Cursed Finger", model: "assets/models/charm_finger.glb" },
  // Attach to a child bone/socket on the weapon mesh
];
Use code with caution.
3. Make Hand Jutsus Trigger Video Cutscenes (game.js)
Your assets/sfx/ folder already has the cutscene files (Chidori.mp4, Domain.mp4, Hollow purple.mp4, Kamehameha.mp4), so the missing piece is connecting hand detection to video playback.
Add hand tracking: Include MediaPipe Hands (@mediapipe/tasks-vision) in index.html to read the 21 hand landmarks from your front camera feed in real time.
Map gestures to your .mp4 files: Check finger landmark positions (e.g., fingers extended vs. curled, or two hands close together) and trigger a full-screen <video> overlay:
javascript
function triggerJutsuCutscene(mp4Path) {
  const cutscenePlayer = document.getElementById("cutscene-video");
  cutscenePlayer.src = mp4Path; // e.g., "assets/sfx/Hollow purple.mp4"
  cutscenePlayer.style.display = "block";
  cutscenePlayer.muted = false;
  cutscenePlayer.play();

  cutscenePlayer.onended = () => {
    cutscenePlayer.style.display = "none";
  };
}
Use code with caution.
Mobile autoplay rule: Mobile browsers block unmuted videos from playing automatically unless the user has tapped the screen at least once beforehand. Add a "Start Arena" button on load so the browser unlocks audio/video playback for your jutsu cutscenes.
If you paste your game.js or armory.js code here, I can:
Rewrite your camera & MediaPipe hand-tracking setup directly into your file
Build the Three.js 3D weapon, skin, and charm loader tailored to your current code structure




Seeing your actual code makes the exact root causes crystal clear—you already built a 3D Three.js gun generator and a MediaPipe hand tracker in game.js, but four specific bugs in game.js are breaking them at runtime.
Why Your Features Are Currently Failing
Cutscenes & Sound Files 404 (Wrong Folder Path): Your screenshot shows all .mp3 and .mp4 files are inside assets/sfx/ (and named Hollow purple.mp4, Universal pull.mp4 with spaces and capitals), whereas game.js points to ./chidori.mp4 and ./hollow-purple.mp4 in the root folder.
Broken MediaPipe CDN URLs: In startDualCamJutsuEngine(), your import("https://jsdelivr.net") and modelAssetPath: "https://googleapis.com" are truncated domain names instead of full file URLs, causing hand tracking to silently fail.
Front Camera Blocked on Mobile Dual-Cam: Mobile browsers throw an error or freeze when opening both environment and user cameras simultaneously. Falling back gracefully (or switching cameras cleanly when entering Jutsu mode) ensures the front camera always renders.
3D Guns & 30–50 Items: Your create3DGunModel() builds a 3D block rifle, and your armory grid CSS locks into 4 columns without vertical scrolling (overflow: hidden on .lobby-view). Adding overflow-y: auto to .cards-grid lets you cleanly browse 30+ guns, 40+ skins, and 30+ charms rendered as live 3D rotating previews.
Step 1: Update style.css (Enable Armory Scrolling for 30–50 Items)
Replace your .cards-grid rule in style.css with this so 30–50 items scroll smoothly on mobile:
css
.cards-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  overflow-y: auto;
  padding-right: 4px;
  padding-bottom: 16px;
}

.armory-card {
  min-height: 115px;
}
Use code with caution.
Step 2: Replace game.js (Fixed Paths, Front Camera, MediaPipe & 100+ 3D Armory Items)
Copy and paste this complete, fixed game.js into your repository (you can also delete the unused armory.js file since game.js handles the entire armory):
javascript
// 1. Real Uploaded Audio (Exact paths matching assets/sfx/)
var SFX = {
  reload: new Audio("./assets/sfx/reload.mp3"),
  light: new Audio("./assets/sfx/fire-light.mp3"),
  heavy: new Audio("./assets/sfx/fire-heavy.mp3")
};

function playGunSound(kind) {
  try {
    var clip = SFX[kind];
    if (clip) {
      clip.currentTime = 0;
      clip.play().catch(function () {});
    }
  } catch (e) {}
}

// 2. Massive 3D Armory Catalog (30 Guns, 40 Skins, 30 Charms + Exact MP4 Cutscenes)
var BASE_GUN_ARCHETYPES = [
  { id: "vandal", name: "Vandal-X", rarity: "ASSAULT RIFLE", dmg: 40, mag: 30, bolts: 2, sfx: "light", barrel: 1.15, scope: "holo" },
  { id: "phantom", name: "Phantom-V", rarity: "SILENCED CARBINE", dmg: 35, mag: 35, bolts: 3, sfx: "light", barrel: 1.05, scope: "dot" },
  { id: "operator", name: "Operator", rarity: "RAILGUN SNIPER", dmg: 85, mag: 10, bolts: 1, sfx: "heavy", barrel: 1.55, scope: "sniper" },
  { id: "spectre", name: "Spectre-9", rarity: "HYPER SMG", dmg: 26, mag: 40, bolts: 3, sfx: "light", barrel: 0.78, scope: "dot" },
  { id: "sheriff", name: "Revolver-X", rarity: "HEAVY HANDCANNON", dmg: 60, mag: 8, bolts: 1, sfx: "heavy", barrel: 0.65, scope: "none" },
  { id: "guardian", name: "Guardian", rarity: "MARKSMAN DMR", dmg: 55, mag: 15, bolts: 1, sfx: "heavy", barrel: 1.35, scope: "holo" }
];

var GUN_PREFIXES = ["MYSTIC", "CURSED", "CYBER", "VOID", "ONI"];
var generatedGuns = [];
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
      sfx: base.sfx,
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
var generatedSkins = [];
SKIN_TIERS.forEach(function (tier, tIdx) {
  SKIN_PALETTES.forEach(function (pal, idx) {
    generatedSkins.push({
      id: "skin_" + tIdx + "_" + idx,
      name: tier + " " + pal[0],
      ico: pal[1],
      hex: pal[2],
      primary: pal[3],
      trim: pal[4],
      metalness: 0.55 + tIdx * 0.12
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
var generatedCharms = [];
CHARM_VARIANTS.forEach(function (v, vIdx) {
  CHARM_SHAPES.forEach(function (c, cIdx) {
    generatedCharms.push({
      id: "charm_" + vIdx + "_" + cIdx,
      name: v + " " + c[0],
      ico: c[1],
      hex: c[2],
      shape: c[3]
    });
  });
});

var ARMORY = {
  guns: generatedGuns,       // 30 Guns
  skins: generatedSkins,     // 40 Skins
  charms: generatedCharms,   // 30 Charms
  finishers: [
    { id: "chidori", name: "CHIDORI STRIKE", ico: "⚡", color: "#38bdf8", mp4: "./assets/sfx/Chidori.mp4", bg: "radial-gradient(circle, rgba(56,189,248,0.92), rgba(6,9,19,0.96))" },
    { id: "purple", name: "HOLLOW PURPLE", ico: "🟣", color: "#c084fc", mp4: "./assets/sfx/Hollow purple.mp4", bg: "radial-gradient(circle, rgba(168,85,247,0.92), rgba(0,0,0,0.98))" },
    { id: "kame", name: "KAMEHAMEHA", ico: "🔵", color: "#60a5fa", mp4: "./assets/sfx/Kamehameha.mp4", bg: "radial-gradient(circle, rgba(59,130,246,0.92), rgba(6,9,19,0.96))" },
    { id: "domain", name: "UNLIMITED VOID", ico: "⛩️", color: "#fb7185", mp4: "./assets/sfx/Domain.mp4", bg: "radial-gradient(circle, rgba(225,29,72,0.92), rgba(0,0,0,0.98))" },
    { id: "demon", name: "DEMON SLAYER", ico: "🌊", color: "#38bdf8", mp4: "./assets/sfx/Demon Slayer.mp4", bg: "radial-gradient(circle, rgba(14,165,233,0.92), rgba(6,9,19,0.96))" },
    { id: "pull", name: "UNIVERSAL PULL", ico: "☄️", color: "#f97316", mp4: "./assets/sfx/Universal pull.mp4", bg: "radial-gradient(circle, rgba(249,115,22,0.92), rgba(6,9,19,0.96))" }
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
var ammo = 30;
var maxAmmo = 30;
var isADS = false;
var myHP = 100;
var enemyHP = 100;
var peer = null;
var conn = null;
var lastMyAttackTime = 0;
var lastMyAttackName = "";

var backVideo = document.getElementById("camera-back");
var frontVideo = document.getElementById("camera-front");
var cutsceneVideo = document.getElementById("cutscene-video");

// 3. Detailed Multi-Part 3D Gun & 3D Charm Mesh Builder
function create3DGunModel(overrideGun, overrideSkin, overrideCharm) {
  var g = overrideGun || loadout.gun;
  var s = overrideSkin || loadout.skin;
  var c = overrideCharm || loadout.charm;

  var group = new THREE.Group();
  var bodyMat = new THREE.MeshStandardMaterial({ color: s.primary, metalness: s.metalness || 0.75, roughness: 0.22 });
  var darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.3 });
  var glowMat = new THREE.MeshBasicMaterial({ color: s.trim });

  var barrelLen = g.barrel || 1.1;
  var receiver = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, barrelLen), bodyMat);
  var shroud = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, barrelLen * 0.6), darkMat);
  shroud.position.set(0, 0.02, -barrelLen * 0.45);

  var barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.48, 12), darkMat);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.03, -barrelLen * 0.55 - 0.18);

  var muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.09, 12), glowMat);
  muzzle.rotation.x = Math.PI / 2;
  muzzle.position.set(0, 0.03, -barrelLen * 0.55 - 0.42);

  var topRail = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.028, barrelLen * 0.88), glowMat);
  topRail.position.y = 0.098;

  // Dynamic Scope based on gun archetype
  if (g.scope !== "none") {
    var scopeLen = g.scope === "sniper" ? 0.44 : 0.24;
    var scope = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.045, scopeLen, 14), darkMat);
    scope.rotation.x = Math.PI / 2;
    scope.position.set(0, 0.15, -0.05);
    var lens = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, scopeLen + 0.01, 14), glowMat);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, 0.15, -0.05);
    group.add(scope, lens);
  }

  var mag = new THREE.Mesh(new THREE.BoxGeometry(0.085, g.type === "operator" ? 0.18 : 0.3, 0.14), bodyMat);
  mag.position.set(0, -0.18, -0.12);
  mag.rotation.x = 0.22;

  var grip = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.24, 0.12), darkMat);
  grip.position.set(0, -0.16, 0.24);
  grip.rotation.x = -0.25;

  if (g.type !== "sheriff") {
    var stock = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.16, 0.38), darkMat);
    stock.position.set(0, -0.02, barrelLen * 0.5 + 0.16);
    group.add(stock);
  }

  // Distinct 3D Charm Geometry
  var charmGeo;
  if (c.shape === "katana") charmGeo = new THREE.BoxGeometry(0.02, 0.22, 0.03);
  else if (c.shape === "cube") charmGeo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
  else if (c.shape === "finger") charmGeo = new THREE.CylinderGeometry(0.025, 0.03, 0.14, 8);
  else charmGeo = new THREE.OctahedronGeometry(0.06, 0);

  var charm = new THREE.Mesh(charmGeo, new THREE.MeshBasicMaterial({ color: c.hex }));
  charm.position.set(-0.11, -0.05, -0.15);
  charm.name = "charm";

  group.add(receiver, shroud, barrel, muzzle, topRail, mag, grip, charm);
  return group;
}

// 4. Live 3D Rotating Showcase inside the Home Lobby
var lobbyScene, lobbyCam, lobbyRenderer, lobbyGun;
function initLobby3D() {
  var box = document.getElementById("lobby-3d-stage");
  if (!box || typeof THREE === "undefined") return;
  lobbyScene = new THREE.Scene();
  lobbyCam = new THREE.PerspectiveCamera(45, (box.clientWidth || 340) / (box.clientHeight || 160), 0.1, 20);
  lobbyCam.position.set(0, 0.15, 2.35);

  lobbyRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  lobbyRenderer.setSize(box.clientWidth || 340, box.clientHeight || 160);
  lobbyRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  box.innerHTML = "";
  box.appendChild(lobbyRenderer.domElement);

  lobbyScene.add(new THREE.AmbientLight(0xffffff, 1.5));
  var keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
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

// 5. Lobby Navigation & 3D Snapshot Armory Cards
document.querySelectorAll(".nav-btn").forEach(function (btn) {
  btn.onclick = function () {
Use code with caution.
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
document.getElementById("home-rarity").innerText = loadout.gun.rarity + " • " + loadout.gun.dmg + " DMG";
document.getElementById("home-gun-name").innerText = loadout.gun.name;
document.getElementById("home-gun-name").style.color = loadout.skin.hex;
document.getElementById("home-skin-charm").innerText = loadout.skin.name + " • " + loadout.charm.name + " • " + loadout.finisher.name;
document.getElementById("armory-equipped-txt").innerText = "EQUIPPED: " + loadout.gun.name + " • " + loadout.skin.name;
maxAmmo = loadout.gun.mag;
ammo = maxAmmo;
document.getElementById("ammo-display").innerText = ammo + " / ∞";
refreshLobby3DGun();
}
// Render real 3D thumbnail snapshots for Guns, Skins, and Charms!
var thumbCache = {};
function get3DThumbnail(cat, item) {
var cacheKey = cat + "_" + item.id;
if (thumbCache[cacheKey]) return thumbCache[cacheKey];
if (typeof THREE === "undefined" || cat === "finishers") return null;
var r = new THREE.WebGLRenderer({ alpha: true, antialias: true });
r.setSize(160, 96);
var s = new THREE.Scene();
var c = new THREE.PerspectiveCamera(42, 160 / 96, 0.1, 10);
c.position.set(0, 0.1, 1.9);
s.add(new THREE.AmbientLight(0xffffff, 1.6));
var dl = new THREE.DirectionalLight(0xffffff, 3.0);
dl.position.set(2, 3, 4);
s.add(dl);
var mesh;
if (cat === "guns") mesh = create3DGunModel(item, loadout.skin, loadout.charm);
else if (cat === "skins") mesh = create3DGunModel(loadout.gun, item, loadout.charm);
else if (cat === "charms") {
mesh = create3DGunModel(loadout.gun, loadout.skin, item);
c.position.set(-0.22, -0.05, 0.85);
}
mesh.rotation.y = 0.95;
s.add(mesh);
r.render(s, c);
var dataUrl = r.domElement.toDataURL();
r.dispose();
thumbCache[cacheKey] = dataUrl;
return dataUrl;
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
var imgUrl = get3DThumbnail(activeCat, item);
var artHtml = imgUrl
? ''
: (item.ico || "🫯");
card.innerHTML =
'' + artHtml + '' +
'' + item.name + '' + (item.id === equippedId ? "✓" : "") + '';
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
initLobby3D();
syncLobbyUI();
renderArmoryCards();
});
// 6. Cutscene Player & Camera Launcher (Fixes Front Camera + Full-Screen Cutscenes)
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
if (navigator.vibrate) navigator.vibrate(260);
var overlay = document.getElementById("finisher-overlay");
overlay.style.display = "flex";
overlay.style.background = bg;
overlay.innerHTML = '' + title + '';
if (mp4Path) {
cutsceneVideo.src = encodeURI(mp4Path);
cutsceneVideo.muted = false;
cutsceneVideo.currentTime = 0;
cutsceneVideo.play().then(function () {
overlay.style.display = "none";
cutsceneVideo.style.display = "block";
cutsceneVideo.onended = function () { cutsceneVideo.style.display = "none"; };
}).catch(function () {
// Fallback if device blocks unmuted autoplay
cutsceneVideo.muted = true;
cutsceneVideo.play().then(function () {
overlay.style.display = "none";
cutsceneVideo.style.display = "block";
cutsceneVideo.onended = function () { cutsceneVideo.style.display = "none"; };
}).catch(function () {
setTimeout(function () { overlay.style.display = "none"; }, 1400);
});
});
} else {
setTimeout(function () { overlay.style.display = "none"; }, 1400);
}
}
document.getElementById("btn-play").onclick = async function () {
currentMode = selectedMode;
try {
document.getElementById("lobby-screen").style.display = "none";
document.getElementById("hud").style.display = "block";
document.getElementById("fps-controls").style.display = currentMode === "laser" ? "block" : "none";
document.getElementById("crosshair").style.display = currentMode === "laser" ? "block" : "none";
document.getElementById("pip-wrapper").style.display = currentMode === "jutsu" ? "block" : "none";
document.getElementById("jutsu-dock").style.display = currentMode === "jutsu" ? "flex" : "none";
if (currentMode === "laser") {
var backStream = await navigator.mediaDevices.getUserMedia({
video: { facingMode: "environment" },
audio: false
});
backVideo.srcObject = backStream;
await backVideo.play();
startLaserEngine();
} else {
await startDualCamJutsuEngine();
}
} catch (err) {
alert("Camera error: " + err.message + ". Make sure Camera permission is allowed in browser settings.");
}
};
document.getElementById("exit-btn").onclick = function () { location.reload(); };
// 7. Mode 1: 3D Gun AR
var scene, camera, renderer, drones = [], lasers = [], kills = 0;
var weaponGroup = null, recoilZ = 0;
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
playGunSound("reload");
showToast("↻ RELOADING...", "#fde047", 1000);
setTimeout(function () {
ammo = maxAmmo;
document.getElementById("ammo-display").innerText = ammo + " / ∞";
}, 750);
};
document.getElementById("btn-fire").onclick = function () {
if (currentMode !== "laser") return;
if (ammo <= 0) {
playGunSound("reload");
showToast("EMPTY! TAP YELLOW RELOAD ↻", "#f43f5e", 1200);
return;
}
ammo--;
document.getElementById("ammo-display").innerText = ammo + " / ∞";
fireLaser();
};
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
d.children[1].rotation.x += 0.05;
d.position.x += d.userData.speedX;
d.position.y += Math.sin(t * 0.7 + d.userData.bob) * 0.012;
if (Math.abs(d.position.x) > 5.5) d.userData.speedX *= -1;
});
for (var i = lasers.length - 1; i >= 0; i--) {
var b = lasers[i];
b.position.z -= 1.45;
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
playGunSound(loadout.gun.sfx);
recoilZ = 0.14;
var offsets = loadout.gun.bolts === 1 ? [0] : (loadout.gun.bolts === 3 ? [-0.3, 0, 0.3] : [-0.25, 0.25]);
for (var i = 0; i < offsets.length; i++) {
var bolt = new THREE.Mesh(
new THREE.CylinderGeometry(0.04, 0.04, 1.5, 8),
new THREE.MeshBasicMaterial({ color: loadout.skin.primary })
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
// 8. Mode 2: Front-Camera Hand Jutsu Engine (Fixed MediaPipe URLs + Exact MP4 Cutscenes)
var jutsuCooldown = 0;
var JUTSUS = {
demon: { name: "WATER SLASH: 10TH FORM", color: "#38bdf8", mp4: "./assets/sfx/Demon Slayer.mp4", bg: "radial-gradient(circle, rgba(56,189,248,0.92), rgba(6,9,19,0.96))", dmg: 35 },
pull: { name: "UNIVERSAL PULL", color: "#f97316", mp4: "./assets/sfx/Universal pull.mp4", bg: "radial-gradient(circle, rgba(249,115,22,0.92), rgba(6,9,19,0.96))", dmg: 35 },
domain: { name: "DOMAIN EXPANSION", color: "#fb7185", mp4: "./assets/sfx/Domain.mp4", bg: "radial-gradient(circle, rgba(225,29,72,0.94), rgba(0,0,0,0.98))", dmg: 50 },
kame: { name: "KAMEHAMEHA WAVE", color: "#60a5fa", mp4: "./assets/sfx/Kamehameha.mp4", bg: "radial-gradient(circle, rgba(59,130,246,0.92), rgba(6,9,19,0.96))", dmg: 40 },
chidori: { name: "CHIDORI: 1000 BIRDS", color: "#7dd3fc", mp4: "./assets/sfx/Chidori.mp4", bg: "radial-gradient(circle, rgba(14,165,233,0.92), rgba(6,9,19,0.96))", dmg: 35 },
purple: { name: "HOLLOW PURPLE", color: "#c084fc", mp4: "./assets/sfx/Hollow purple.mp4", bg: "radial-gradient(circle, rgba(168,85,247,0.92), rgba(0,0,0,0.98))", dmg: 45 }
};
document.querySelectorAll(".j-slot, .j-pill").forEach(function (btn) {
btn.onclick = function () {
var key = btn.getAttribute("data-j");
if (JUTSUS[key]) triggerJutsu(key);
};
});
function triggerJutsu(key) {
if (Date.now() < jutsuCooldown) return;
var j = JUTSUS[key];
jutsuCooldown = Date.now() + 2800;
var readout = document.getElementById("gesture-readout");
if (readout) readout.innerText = "🔥 " + j.name;
playCutsceneOrOverlay(j.mp4, "🔮 " + j.name, j.color, j.bg);
sendAttack(j.name, j.dmg);
}
async function startDualCamJutsuEngine() {
var readout = document.getElementById("gesture-readout");
if (readout) readout.innerText = "STARTING FRONT CAM...";
// 1) Start Front Camera FIRST so mobile browsers never block it
var frontStream = await navigator.mediaDevices.getUserMedia({
video: { facingMode: { ideal: "user" } },
audio: false
});
frontVideo.srcObject = frontStream;
await frontVideo.play();
// Mirror front camera on main screen too if back camera cannot run simultaneously on this phone
backVideo.srcObject = frontStream;
backVideo.style.transform = "scaleX(-1)";
await backVideo.play();
// 2) Try opening Back Camera for main background (if supported alongside Front Cam)
try {
var backStream = await navigator.mediaDevices.getUserMedia({
video: { facingMode: { exact: "environment" } },
audio: false
});
backVideo.srcObject = backStream;
backVideo.style.transform = "none";
await backVideo.play();
} catch (e) {
// Device only allows 1 camera at a time -> Front Camera stays active on both!
}
// 3) Load Real MediaPipe Tasks-Vision CDN
var detector = null;
try {
var visionPkg = await import("jsdelivr.net");
var wasm = await visionPkg.FilesetResolver.forVisionTasks(
"jsdelivr.net"
);
detector = await visionPkg.HandLandmarker.createFromOptions(wasm, {
baseOptions: {
modelAssetPath: "googleapis.com",
delegate: "GPU"
},
runningMode: "VIDEO",
numHands: 2
});
if (readout) readout.innerText = "👌 OK 👍 PULL 🫰 DOMAIN";
} catch (err) {
if (readout) readout.innerText = "TAP JUTSU PILLS BELOW";
}
var pipCanvas = document.getElementById("pip-canvas");
var pipCtx = pipCanvas.getContext("2d");
function d(a, b) {
return Math.hypot(a.x - b.x, a.y - b.y);
}
function handLoop() {
if (currentMode !== "jutsu") return;
if (detector && frontVideo.readyState >= 2) {
var res = detector.detectForVideo(frontVideo, performance.now());
var hands = res.landmarks || [];
pipCanvas.width = 195;
pipCanvas.height = 122;
pipCtx.clearRect(0, 0, 195, 122);
for (var i = 0; i < hands.length; i++) {
var palm = hands[i][9];
var px = palm.x * 195;
var py = palm.y * 122;
var grad = pipCtx.createRadialGradient(px, py, 3, px, py, 34);
grad.addColorStop(0, "rgba(192, 132, 252, 0.95)");
grad.addColorStop(1, "rgba(0, 0, 0, 0)");
pipCtx.fillStyle = grad;
pipCtx.beginPath();
pipCtx.arc(px, py, 34, 0, Math.PI * 2);
pipCtx.fill();
}
if (hands.length > 0 && Date.now() >= jutsuCooldown) {
var h0 = hands[0];
var wrist = h0[0], thumb = h0[4], index = h0[8], middle = h0[12], ring = h0[16], pinky = h0[20];
var okPinch = d(thumb, index) < 0.06;
var snapPinch = d(thumb, middle) < 0.06;
var indexUp = d(index, wrist) > 0.25;
var middleUp = d(middle, wrist) > 0.25;
var ringUp = d(ring, wrist) > 0.23;
var pinkyUp = d(pinky, wrist) > 0.21;
var thumbUp = thumb.y < wrist.y - 0.13 && !indexUp && !middleUp;
if (okPinch && middleUp) triggerJutsu("demon");
else if (thumbUp) triggerJutsu("pull");
else if (snapPinch && indexUp) triggerJutsu("domain");
else if (indexUp && middleUp && ringUp && pinkyUp) triggerJutsu("kame");
else if (indexUp && middleUp && !ringUp) triggerJutsu("chidori");
else if (indexUp && !middleUp && !ringUp) triggerJutsu("purple");
}
}
requestAnimationFrame(handLoop);
}
handLoop();
}
// 9. 4-Letter Room PvP Multiplayer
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
document.getElementById("pvp-msg").innerText = "Share " + code + " with your rival, then go to HOME and tap LAUNCH AR!";
});
peer.on("connection", function (c) {
conn = c;
bindConnection();
document.getElementById("pvp-msg").innerText = "✅ Rival Joined! Switch to HOME and tap LAUNCH AR!";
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
document.getElementById("pvp-msg").innerText = "🔥 CONNECTED! Switch to HOME and tap LAUNCH AR!";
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
overlay.style.cssText = "position:fixed;inset:0;z-index:50;background:radial-gradient(circle,#7e22ce,#060913);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;";
overlay.innerHTML = '⚡ JUTSU CLASH! ⚡' + myMove + " VS " + enemyMove + 'TAP FAST!';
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
// 10. Viral Clip Recorder
var recCanvas = document.createElement("canvas");
var recCtx = recCanvas.getContext("2d");
var recorder = null;
var chunks = [];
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
if (currentMode === "jutsu" && frontVideo.readyState >= 2) {
recCtx.save();
recCtx.translate(recCanvas.width - 18, 56);
recCtx.scale(-1, 1);
recCtx.drawImage(frontVideo, 0, 0, 195, 122);
recCtx.restore();
}
requestAnimationFrame(drawCompositeFrame);
}
recBtn.onclick = function () {
if (!recording) {
recording = true;
recSecs = 0;
drawCompositeFrame();
var stream = recCanvas.captureStream(30);
recorder = new MediaRecorder(stream);
chunks = [];
recorder.ondataavailable = function (e) { if (e.data.size > 0) chunks.push(e.data); };
recorder.onstop = function () {
var blob = new Blob(chunks, { type: "video/webm" });
var a = document.createElement("a");
a.href = URL.createObjectURL(blob);
a.download = "cursed-arena-ultra.webm";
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
