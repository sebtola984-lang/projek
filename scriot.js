// ===== Animated network background =====
const canvas = document.getElementById("network");
const ctx = canvas.getContext("2d");
let points = [];

function resize() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  const count = Math.floor(canvas.width / 25);
  points = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    r: Math.random() * 2 + 1,
  }));
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of points) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.fill();
  }
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = points[i].x - points[j].x;
      const dy = points[i].y - points[j].y;
      const dist = Math.hypot(dx, dy);
      if (dist < 110) {
        ctx.beginPath();
        ctx.moveTo(points[i].x, points[i].y);
        ctx.lineTo(points[j].x, points[j].y);
        ctx.strokeStyle = `rgba(255,255,255,${0.35 * (1 - dist / 110)})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(draw);
}

window.addEventListener("resize", resize);
resize();
draw();

// ===== Language switch =====
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.documentElement.lang = btn.dataset.lang;
  });
});

// ===== Search toggle =====
document.getElementById("searchBtn").addEventListener("click", () => {
  const box = document.getElementById("searchBox");
  box.classList.toggle("open");
  if (box.classList.contains("open")) box.querySelector("input").focus();
});

// ===== Mobile menu =====
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

// Tap to open dropdowns on mobile
document.querySelectorAll(".has-drop > a").forEach((link) => {
  link.addEventListener("click", (e) => {
    if (window.innerWidth <= 900) {
      e.preventDefault();
      link.parentElement.classList.toggle("open");
    }
  });
});

// ===== Active link highlight =====
document.querySelectorAll(".main-nav > ul > li > a").forEach((a) => {
  a.addEventListener("click", () => {
    document.querySelectorAll(".main-nav a.active").forEach((x) => x.classList.remove("active"));
    a.classList.add("active");
  });
});
