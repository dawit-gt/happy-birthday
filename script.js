// ===== FLOATING EMOJIS =====
const emojis = ["🎀", "💅", "👑", "✨", "🌸", "💗", "🎂", "🦋", "💖", "🌷"];
const floaterContainer = document.getElementById("floaters");

function spawnEmoji() {
  const el = document.createElement("div");
  el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  el.style.cssText = `
    position: absolute;
    left: ${Math.random() * 100}vw;
    bottom: -50px;
    font-size: ${1 + Math.random() * 1.5}rem;
    animation: float ${5 + Math.random() * 8}s linear forwards;
    pointer-events: none;
    user-select: none;
    opacity: 0.5;
  `;
  floaterContainer.appendChild(el);
  setTimeout(() => el.remove(), 13000);
}
setInterval(spawnEmoji, 700);


// ===== REVEAL GLOWUP ON SCROLL =====
function revealGlowup() {
  document.getElementById("glowup-section").scrollIntoView({ behavior: "smooth" });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("visible");
  });
}, { threshold: 0.2 });

document.querySelectorAll(".photo-card").forEach(card => observer.observe(card));


// ===== VIBE CHECK =====
const vibes = [
  "💅 Main character energy. Always has been.",
  "🌸 Chaotic cute. Somehow still iconic.",
  "👑 She woke up like this. Allegedly.",
  "🎀 Menace to society. We love her anyway.",
  "✨ Unhinged bestie energy. Never change.",
  "🦋 Going through a villain era. We're here for it.",
  "💖 Soft queen with unhinged potential.",
  "🔮 Mysterious. Suspicious. Fabulous.",
  "🎂 The birthday girl! Obviously the moment.",
  "🌷 Delicate chaos wrapped in a cute outfit.",
];

function getVibe() {
  const btn = document.getElementById("vibeBtn");
  const result = document.getElementById("vibeResult");
  
  btn.textContent = "🔮 Reading your aura...";
  btn.disabled = true;
  result.textContent = "";

  // Spinning effect
  let count = 0;
  const interval = setInterval(() => {
    result.textContent = vibes[Math.floor(Math.random() * vibes.length)];
    count++;
    if (count > 12) {
      clearInterval(interval);
      const final = vibes[Math.floor(Math.random() * vibes.length)];
      result.textContent = final;
      btn.textContent = "✨ Try Again ✨";
      btn.disabled = false;
    }
  }, 100);
}


// ===== CONFETTI =====
function launchConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  const colors = ["#FF6EB4", "#FF1493", "#FFD700", "#C8A8E9", "#FF69B4", "#FFF"];
  const pieces = Array.from({ length: 150 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    w: 8 + Math.random() * 10,
    h: 4 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    speed: 2 + Math.random() * 4,
    angle: Math.random() * 360,
    spin: (Math.random() - 0.5) * 4,
    drift: (Math.random() - 0.5) * 2,
  }));

  let frame;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
      ctx.rotate((p.angle * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
      p.y += p.speed;
      p.x += p.drift;
      p.angle += p.spin;
      if (p.y > canvas.height) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }
    });
    frame = requestAnimationFrame(draw);
  }

  draw();
  setTimeout(() => cancelAnimationFrame(frame), 5000);
}