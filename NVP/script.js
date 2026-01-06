// SWIPER
new Swiper(".mySwiper", {
  loop: true,
  autoplay: { delay: 2500 },
  pagination: { el: ".swiper-pagination" }
});

// BOTÓN
const btn = document.getElementById("showFireworks");
const fireworksSection = document.getElementById("fireworksSection");

btn.addEventListener("click", () => {
  fireworksSection.classList.remove("hidden");
  fireworksSection.scrollIntoView({ behavior: "smooth" });
  btn.disabled = true;
  startFireworks();
});

// FUEGOS ARTIFICIALES
function startFireworks() {
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor(x, y, color, size = 2) {
      this.x = x;
      this.y = y;
      this.vx = (Math.random() - 0.5) * (4 + Math.random() * 6);
      this.vy = (Math.random() - 0.5) * (4 + Math.random() * 6);
      this.life = 80 + Math.floor(Math.random() * 40);
      this.color = color;
      this.size = size;
    }
    update() {
      this.vy += 0.06; // gravity
      this.x += this.vx;
      this.y += this.vy;
      this.life--;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
  }

  class HeartParticle extends Particle {
    constructor(x, y, color, size = 6) {
      super(x, y, color, size);
      this.size = size;
      this.vx *= 0.6;
      this.vy *= 0.6;
      this.life = 100 + Math.floor(Math.random() * 60);
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.fillStyle = this.color;
      const s = this.size / 6; // scale
      ctx.beginPath();
      ctx.moveTo(0, -8 * s);
      ctx.bezierCurveTo(12 * s, -20 * s, 30 * s, -6 * s, 0, 12 * s);
      ctx.bezierCurveTo(-30 * s, -6 * s, -12 * s, -20 * s, 0, -8 * s);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  let particles = [];

  function firework() {
    const colors = ["#ff4f81", "#00eaff", "#ffe600", "#ff7eb3", "#7effc7"];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const x = Math.random() * canvas.width;
    const y = Math.random() * (canvas.height / 2);

    const count = 100 + Math.floor(Math.random() * 80);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle(x, y, color, 2 + Math.random() * 3));
    }

    // ocasionalmente lanzar un corazón grande
    if (Math.random() < 0.25) {
      heartBurst(x, y);
    }
  }

  function heartBurst(x, y) {
    const heartColors = ["#ff4f81", "#ff9a9e", "#ffd1dc"];
    const color = heartColors[Math.floor(Math.random() * heartColors.length)];
    const count = 6 + Math.floor(Math.random() * 6);
    for (let i = 0; i < count; i++) {
      const size = 8 + Math.random() * 14;
      const hp = new HeartParticle(x + (Math.random() - 0.5) * 30, y + (Math.random() - 0.5) * 30, color, size);
      hp.vx = (Math.random() - 0.5) * 4;
      hp.vy = (Math.random() - 1.5) * 4;
      particles.push(hp);
    }
  }

  function animate() {
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.update();
      p.draw();
      if (p.life <= 0 || p.x < -50 || p.x > canvas.width + 50 || p.y > canvas.height + 50) {
        particles.splice(i, 1);
      }
    }

    requestAnimationFrame(animate);
  }

  // generar ráfagas con ligeramente distinta cadencia para más dinamismo
  setInterval(firework, 700);
  setInterval(() => { if (Math.random() < 0.6) firework(); }, 1200);
  animate();
}
