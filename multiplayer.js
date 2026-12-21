// Load PeerJS dynamically for zero-login P2P multiplayer
const peerScript = document.createElement("script");
peerScript.src = "https://unpkg.com";
document.head.appendChild(peerScript);

let peer = null;
let conn = null;
let myHP = 100;
let enemyHP = 100;
let lastMyJutsuTime = 0;
let lastMyJutsuName = "";

// Inject Multiplayer UI into your existing Menu & HUD
window.addEventListener("DOMContentLoaded", () => {
  const menu = document.getElementById("menu-screen");
  if (menu) {
    const mpBox = document.createElement("div");
    mpBox.style.cssText = "margin-top:16px;padding:14px;border-radius:14px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.15);width:100%;max-width:320px;";
    mpBox.innerHTML = `
      <div style="font-size:0.85rem;color:#94a3b8;margin-bottom:8px;font-weight:bold;">⚔️ 2-PLAYER ROOM (NO LOGIN)</div>
      <button id="create-room-btn" style="width:100%;padding:12px;border:none;border-radius:10px;background:#10b981;color:#fff;font-weight:800;cursor:pointer;margin-bottom:8px;">CREATE ROOM CODE</button>
      <div id="room-code-display" style="font-size:1.4rem;font-weight:900;letter-spacing:4px;color:#38bdf8;margin:6px 0;display:none;"></div>
      <div style="display:flex;gap:6px;">
        <input id="join-code-input" maxlength="4" placeholder="CODE" style="flex:1;padding:10px;border-radius:10px;border:1px solid #334155;background:#0f172a;color:#fff;text-transform:uppercase;text-align:center;font-weight:800;letter-spacing:2px;" />
        <button id="join-room-btn" style="padding:10px 16px;border:none;border-radius:10px;background:#f59e0b;color:#000;font-weight:800;cursor:pointer;">JOIN</button>
      </div>
      <div id="mp-status" style="font-size:0.8rem;color:#cbd5e1;margin-top:8px;">Solo Mode Ready</div>
    `;
    menu.appendChild(mpBox);

    document.getElementById("create-room-btn").onclick = createRoom;
    document.getElementById("join-room-btn").onclick = joinRoom;
  }

  // Add Enemy HP badge to HUD
  const topBar = document.querySelector(".top-bar");
  if (topBar) {
    const enemyBadge = document.createElement("div");
    enemyBadge.className = "badge";
    enemyBadge.id = "enemy-hp-label";
    enemyBadge.style.borderColor = "#f43f5e";
    enemyBadge.innerText = "FOE: 100";
    topBar.insertBefore(enemyBadge, topBar.lastElementChild);
  }
});

function randomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function createRoom() {
  const code = randomCode();
  const status = document.getElementById("mp-status");
  const display = document.getElementById("room-code-display");
  status.innerText = "Creating room...";

  peer = new Peer("lwj-" + code);
  peer.on("open", () => {
    display.style.display = "block";
    display.innerText = code;
    status.innerText = "Tell friend to enter " + code + ", then pick a Mode!";
  });

  peer.on("connection", (connection) => {
    conn = connection;
    setupConnection();
    status.innerText = "✅ Friend Connected! Start any Mode!";
  });

  peer.on("error", () => {
    status.innerText = "Code busy, tap Create again.";
  });
}

function joinRoom() {
  const raw = document.getElementById("join-code-input").value.trim().toUpperCase();
  if (raw.length !== 4) return alert("Enter a 4-letter room code!");
  const status = document.getElementById("mp-status");
  status.innerText = "Connecting to " + raw + "...";

  peer = new Peer();
  peer.on("open", () => {
    conn = peer.connect("lwj-" + raw);
    setupConnection();
  });
}

function setupConnection() {
  const status = document.getElementById("mp-status");
  conn.on("open", () => {
    status.innerText = "🔥 CONNECTED! Tap a Mode to Battle!";
    syncHP();
  });

  conn.on("data", (data) => {
    if (data.type === "jutsu") {
      handleIncomingAttack(data);
    } else if (data.type === "hp") {
      enemyHP = data.hp;
      updateHPUI();
    } else if (data.type === "clash_win") {
      takeDamage(40, "💥 LOST JUTSU CLASH!");
    }
  });
}

// Call this whenever YOUR phone casts a jutsu or shoots a laser
window.sendAttack = function(name, damage) {
  lastMyJutsuTime = Date.now();
  lastMyJutsuName = name;
  if (conn && conn.open) {
    conn.send({ type: "jutsu", name, damage });
  }
};

function handleIncomingAttack(data) {
  // Check if BOTH players fired within 1.5 seconds -> JUTSU CLASH!
  if (Date.now() - lastMyJutsuTime < 1500) {
    triggerClash(lastMyJutsuName, data.name);
    return;
  }
  takeDamage(data.damage, `⚠️ HIT BY ${data.name}!`);
}

function takeDamage(amount, message) {
  myHP = Math.max(0, myHP - amount);
  updateHPUI();
  syncHP();

  // Screen flash + vibration
  if (navigator.vibrate) navigator.vibrate([150, 50, 150]);
  document.body.style.boxShadow = "inset 0 0 80px #ef4444";
  setTimeout(() => (document.body.style.boxShadow = "none"), 400);

  const banner = document.getElementById("jutsu-banner");
  if (banner) {
    banner.style.display = "block";
    banner.style.border = "2px solid #ef4444";
    banner.innerText = message;
    setTimeout(() => (banner.style.display = "none"), 1800);
  }

  if (myHP <= 0) {
    alert("💀 DEFEATED! Tap OK for rematch.");
    myHP = 100;
    enemyHP = 100;
    updateHPUI();
    syncHP();
  }
}

function triggerClash(myMove, enemyMove) {
  let taps = 0;
  const overlay = document.createElement("div");
  overlay.style.cssText = "position:fixed;inset:0;z-index:50;background:radial-gradient(circle,#7e22ce,#000);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;";
  overlay.innerHTML = `
    <h2 style="font-size:2rem;color:#facc15;margin-bottom:10px;">⚡ JUTSU CLASH! ⚡</h2>
    <p style="margin-bottom:20px;">${myMove} VS ${enemyMove}</p>
    <button id="clash-tap-btn" style="width:200px;height:200px;border-radius:50%;border:4px solid #fff;background:#ec4899;color:#fff;font-size:1.5rem;font-weight:900;">TAP FAST!</button>
  `;
  document.body.appendChild(overlay);

  document.getElementById("clash-tap-btn").onclick = () => {
    taps++;
    if (taps >= 12) {
      overlay.remove();
      if (conn && conn.open) conn.send({ type: "clash_win" });
      alert("🔥 YOU WON THE CLASH! (-40 Enemy HP)");
    }
  };

  setTimeout(() => {
    if (document.body.contains(overlay)) overlay.remove();
  }, 3000);
}

function syncHP() {
  if (conn && conn.open) conn.send({ type: "hp", hp: myHP });
}

function updateHPUI() {
  const myLabel = document.getElementById("hp-label");
  const enemyLabel = document.getElementById("enemy-hp-label");
  if (myLabel) myLabel.innerText = "HP: " + myHP;
  if (enemyLabel) enemyLabel.innerText = "FOE: " + enemyHP;
}
