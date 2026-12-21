export const ARMORY = {
  guns: [
    { id: "vandal", name: "Vandal-X Pulse", ico: "🔫", dmg: 35, rate: "RAPID", bolts: 2, desc: "Twin-barrel plasma rifle" },
    { id: "phantom", name: "Phantom-V SMG", ico: "⚡", dmg: 25, rate: "ULTRA", bolts: 3, desc: "Triple-burst hyper SMG" },
    { id: "operator", name: "Operator Railgun", ico: "🎯", dmg: 70, rate: "HEAVY", bolts: 1, desc: "One-shot sniper beam" },
    { id: "spectre", name: "Cursed Blaster", ico: "🔮", dmg: 45, rate: "ARCANE", bolts: 2, desc: "High-impact spirit pistol" }
  ],
  skins: [
    { id: "cyan", name: "Cyber Cyan", ico: "💎", hex: "#38bdf8", num: 0x38bdf8, desc: "Neon electric blue finish" },
    { id: "void", name: "Void Amethyst", ico: "🟣", hex: "#c084fc", num: 0xc084fc, desc: "Hollow cursed purple aura" },
    { id: "oni", name: "Crimson Oni", ico: "👹", hex: "#f43f5e", num: 0xf43f5e, desc: "Demon blood red chassis" },
    { id: "gold", name: "Royal Sovereign", ico: "👑", hex: "#facc15", num: 0xfacc15, desc: "24K champion gold plating" }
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
    { id: "nova", name: "Solar Supernova", short: "SUPERNOVA", ico: "☀️", color: "#facc15", bg: "radial-gradient(circle, rgba(250,204,21,0.92), rgba(15,10,0,0.96))", desc: "Blinding golden star burst" }
  ]
};

export const loadout = {
  gun: ARMORY.guns.at(0),
  skin: ARMORY.skins.at(0),
  charm: ARMORY.charms.at(0),
  finisher: ARMORY.finishers.at(0)
};

let activeTab = "guns";
let audioCtx = null;

export function playSFX(type) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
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

export function showToast(text, color, ms = 2000) {
  const toast = document.getElementById("toast-banner");
  toast.style.display = "block";
  toast.style.border = `1px solid ${color}`;
  toast.style.color = color;
  toast.innerText = text;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.style.display = "none"; }, ms);
}

export function spawnFloatingText(text, color = "#facc15") {
  const el = document.createElement("div");
  el.className = "dmg-float";
  el.style.color = color;
  el.innerText = text;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 750);
}

export function triggerFinisher(finObj) {
  const f = finObj || loadout.finisher;
  const overlay = document.getElementById("finisher-overlay");
  playSFX("jutsu");
  if (navigator.vibrate) navigator.vibrate(300);
  overlay.style.display = "flex";
  overlay.style.background = f.bg;
  overlay.innerHTML = `<div class="finisher-banner" style="color:${f.color};">${f.ico} ${f.name}</div>`;
  setTimeout(() => { overlay.style.display = "none"; }, 1450);
}

export function updateLoadoutUI() {
  document.getElementById("menu-gun-name").innerText = `${loadout.gun.name} • ${loadout.skin.name}`;
  document.getElementById("menu-gun-extras").innerText = `Charm: ${loadout.charm.name} • Finisher: ${loadout.finisher.name}`;
  document.getElementById("stage-art").innerText = loadout.gun.ico;
  document.getElementById("stage-name").innerText = loadout.gun.name;
  document.getElementById("stage-name").style.color = loadout.skin.hex;
  document.getElementById("stage-sub").innerText = `Skin: ${loadout.skin.name} • Charm: ${loadout.charm.name}`;
  document.getElementById("stat-dmg").innerText = `${loadout.gun.dmg} DMG`;
  document.getElementById("stat-rate").innerText = loadout.gun.rate;
  document.getElementById("stat-fin").innerText = loadout.finisher.short;
  document.getElementById("aw-ico").innerText = loadout.gun.ico;
  document.getElementById("aw-title").innerText = `${loadout.gun.name} (${loadout.skin.name})`;
  document.getElementById("aw-sub").innerText = `${loadout.charm.ico} ${loadout.charm.name} • Tap to Swap`;
  const ret = document.getElementById("reticle-wrap");
  ret.style.borderColor = loadout.skin.hex;
  ret.style.boxShadow = `0 0 18px ${loadout.skin.hex}`;
  if (window.rebuild3DWeapon) window.rebuild3DWeapon();
}

function renderGrid() {
  const grid = document.getElementById("armory-grid");
  grid.innerHTML = "";
  const list = ARMORY[activeTab];
  const key = activeTab.slice(0, -1);
  const selectedId = loadout[key].id;

  list.forEach((item) => {
    const card = document.createElement("div");
    card.className = "item-card" + (item.id === selectedId ? " equipped" : "");
    card.innerHTML = `<div class="item-top"><span class="item-ico">${item.ico}</span><span class="item-badge">${item.id === selectedId ? "EQUIPPED" : "SELECT"}</span></div><div class="item-title">${item.name}</div><div class="item-desc">${item.desc}</div>`;
    card.onclick = () => {
      loadout[key] = item;
      updateLoadoutUI();
      renderGrid();
      playSFX("laser");
    };
    grid.appendChild(card);
  });
}

document.querySelectorAll(".a-tab").forEach((tab) => {
  tab.onclick = () => {
    document.querySelectorAll(".a-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    activeTab = tab.getAttribute("data-tab");
    renderGrid();
  };
});

document.getElementById("open-armory-btn").onclick = () => { renderGrid(); document.getElementById("armory-modal").style.display = "flex"; };
document.getElementById("active-weapon-pill").onclick = () => { renderGrid(); document.getElementById("armory-modal").style.display = "flex"; };
document.getElementById("close-armory-btn").onclick = () => { document.getElementById("armory-modal").style.display = "none"; };
document.getElementById("save-loadout-btn").onclick = () => { document.getElementById("armory-modal").style.display = "none"; };

updateLoadoutUI();
