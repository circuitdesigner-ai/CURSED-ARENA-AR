<canvas id="fx-canvas" style="position:fixed;inset:0;width:100%;height:100%;z-index:4;pointer-events:none;"></canvas>
<video id="cutscene-video" playsinline style="position:fixed;inset:0;width:100%;height:100%;object-fit:cover;z-index:20;display:none;"></video>
<div id="jutsu-banner" style="position:fixed;bottom:90px;left:50%;transform:translateX(-50%);z-index:15;background:rgba(0,0,0,0.75);padding:10px 18px;border-radius:999px;font-weight:800;display:none;"></div>

<script type="module">
  import { FilesetResolver, HandLandmarker } from "https://jsdelivr.net";

  const video = document.getElementById("camera-feed");
  const canvas = document.getElementById("fx-canvas");
  const ctx = canvas.getContext("2d");
  const banner = document.getElementById("jutsu-banner");
  const cutscene = document.getElementById("cutscene-video");

  let landmarker = null;
  let cooldown = 0;

  async function initHands() {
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
    requestAnimationFrame(loop);
  }

  function dist(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  function triggerCutscene(name, src, color) {
    cooldown = Date.now() + 3500;
    banner.style.display = "block";
    banner.style.border = `2px solid ${color}`;
    banner.innerText = name;

    if (src) {
      cutscene.src = src;
      cutscene.style.display = "block";
      cutscene.play().catch(() => {});
      cutscene.onended = () => {
        cutscene.style.display = "none";
        banner.style.display = "none";
      };
    } else {
      setTimeout(() => { banner.style.display = "none"; }, 1800);
    }
  }

  function detectJutsu(hands) {
    if (!hands.length || Date.now() < cooldown) return;
    const h = hands[0];
    const thumbTip = h[4], indexTip = h[8], middleTip = h[12], ringTip = h[16], pinkyTip = h[20];
    const wrist = h[0];

    // 1. Hollow Purple: thumb + index pinched, other fingers extended
    const pinched = dist(thumbTip, indexTip) < 0.06;
    const fingersOpen = dist(middleTip, wrist) > 0.25 && dist(pinkyTip, wrist) > 0.22;
    if (pinched && fingersOpen) {
      triggerCutscene("🟣 HOLLOW PURPLE", "./assets/cutscenes/hollow-purple.mp4", "#c084fc");
      return;
    }

    // 2. Shadow Clone: two hands close together
    if (hands.length === 2 && dist(hands[0][9], hands[1][9]) < 0.16) {
      triggerCutscene("👥 SHADOW CLONE JUTSU", "./assets/cutscenes/shadow-clone.mp4", "#38bdf8");
      return;
    }

    // 3. Domain Expansion: fist/closed palm held high near top of frame
    const fist = dist(indexTip, wrist) < 0.16 && dist(middleTip, wrist) < 0.16;
    if (fist && wrist.y < 0.35) {
      triggerCutscene("⛩️ DOMAIN EXPANSION", "./assets/cutscenes/domain.mp4", "#f43f5e");
    }
  }

  function drawAura(hands) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const h of hands) {
      const palm = h[9];
      const x = (1 - palm.x) * canvas.width;
      const y = palm.y * canvas.height;
      const grad = ctx.createRadialGradient(x, y, 5, x, y, 90);
      grad.addColorStop(0, "rgba(192,132,252,0.85)");
      grad.addColorStop(1, "rgba(56,189,248,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, 90, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop() {
    if (landmarker && video.readyState >= 2) {
      const res = landmarker.detectForVideo(video, performance.now());
      drawAura(res.landmarks || []);
      detectJutsu(res.landmarks || []);
    }
    requestAnimationFrame(loop);
  }

  const origStart = window.startGame;
  window.startGame = async function(mode) {
    await origStart(mode);
    if (mode === "jutsu" && !landmarker) initHands();
  };
</script>
