// --------- Utility ----------
// --------- Background Music ----------
 document.addEventListener('DOMContentLoaded', () => {
      const audio = document.getElementById('bg-music');
      // Wait for user interaction before playing
      window.addEventListener('click', () => {
        if (audio.paused) {
          audio.play().catch(err => console.log("Autoplay blocked:", err));
        }
      }, { once: true });
    });



const qs = (s) => document.querySelector(s);

const noBtn = qs("#noBtn");
const yesBtn = qs("#yesBtn");
const hint = qs("#hint");
const canvas = qs("#fx");
const ctx = canvas?.getContext("2d");

function resizeCanvas(){
  if(!canvas) return;
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// --------- "No" button runs away ----------
let noClicks = 0;

function moveNoButton(){
  if(!noBtn) return;

  const padding = 18;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  // keep it within viewport bounds
  const maxX = vw - noBtn.offsetWidth - padding;
  const maxY = vh - noBtn.offsetHeight - padding;

  const x = Math.max(padding, Math.floor(Math.random() * maxX));
  const y = Math.max(padding, Math.floor(Math.random() * maxY));

  noBtn.style.position = "fixed";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
  noBtn.style.zIndex = 5;

  noBtn.animate(
    [{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }],
    { duration: 220, easing: "ease-out" }
  );
}

function updateHint(){
  if(!hint) return;
  const lines = [
    "(psst… try clicking “No” 😅)",
    "Okay, it’s getting shy… 😳",
    "You can’t catch it 😈",
    "Just say yes 😭💘",
    "I’ll be extra nice!! 🥺",
  ];
  hint.textContent = lines[Math.min(noClicks, lines.length - 1)];
}

noBtn?.addEventListener("mouseenter", () => {
  // subtle dodge on hover
  moveNoButton();
});

noBtn?.addEventListener("click", () => {
  noClicks++;
  updateHint();
  moveNoButton();
  sparkleBurst(window.innerWidth/2, window.innerHeight/2, 24);
});

// --------- Confetti / Sparkles ----------
const particles = [];

function sparkleBurst(x, y, count = 30){
  for(let i=0; i<count; i++){
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 5;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      life: 60 + Math.random() * 25,
      size: 2 + Math.random() * 3,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      // pick from a few “valentine” tones (no need for perfect color accuracy)
      c: ["#ff4fd8", "#ff2e6f", "#ffd28a", "#ffffff"][Math.floor(Math.random()*4)]
    });
  }
}

function celebrate(){
  sparkleBurst(window.innerWidth * 0.2, window.innerHeight * 0.25, 40);
  sparkleBurst(window.innerWidth * 0.8, window.innerHeight * 0.25, 40);
  sparkleBurst(window.innerWidth * 0.5, window.innerHeight * 0.2, 60);
}

window.addEventListener("valentine:celebrate", celebrate);

yesBtn?.addEventListener("click", (e) => {
  // small celebration immediately
  const r = yesBtn.getBoundingClientRect();
  sparkleBurst(r.left + r.width/2, r.top + r.height/2, 50);
});

// render loop
function tick(){
  if(!ctx || !canvas){
    requestAnimationFrame(tick);
    return;
  }
  ctx.clearRect(0,0,window.innerWidth, window.innerHeight);

  for(let i = particles.length - 1; i >= 0; i--){
    const p = particles[i];
    p.life -= 1;
    p.vy += 0.08; // gravity
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;

    const alpha = Math.max(0, Math.min(1, p.life / 60));
    ctx.globalAlpha = alpha;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.c;
    // draw a tiny diamond/star-like sparkle
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.lineTo(p.size, 0);
    ctx.lineTo(0, p.size);
    ctx.lineTo(-p.size, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    if(p.life <= 0) particles.splice(i,1);
  }

  ctx.globalAlpha = 1;
  requestAnimationFrame(tick);
}
tick();
