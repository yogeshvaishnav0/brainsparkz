const canvas = document.getElementById("world");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

const RADIUS = 5;

let BOX = {};
function updateBox() {
  BOX = {
    x: canvas.width / 2 - 260,
    y: canvas.height / 2 - 140,
    w: 520,
    h: 280
  };
}
updateBox();

let particles = [];
let temperature = 20;
let discoveries = new Set();

function discover(text, key) {
  if (discoveries.has(key)) return;
  discoveries.add(key);
  const d = document.createElement("div");
  d.className = "discovery";
  d.textContent = text;
  document.getElementById("discoveries").appendChild(d);
}

function resetSystem() {
  particles = [];
  temperature = 20;
  discoveries.clear();
  document.getElementById("discoveries").innerHTML =
    `<div class="discoveries-title">💡 Discoveries</div>`;

  const cols = 10;
  const rows = 10;

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const px = BOX.x + 40 + x * ((BOX.w - 80) / (cols - 1));
      const py = BOX.y + 40 + y * ((BOX.h - 80) / (rows - 1));

      particles.push({
        x: px,
        y: py,
        vx: 0,
        vy: 0,
        homeX: px,
        homeY: py
      });
    }
  }
}

function addHeat() {
  temperature = Math.min(100, temperature + 10);
}

function removeHeat() {
  temperature = Math.max(0, temperature - 10);
}

/* ---------- DRAW ---------- */

function drawContainer() {
  ctx.strokeStyle = "#0d47a1";
  ctx.lineWidth = 4;
  ctx.strokeRect(BOX.x, BOX.y, BOX.w, BOX.h);

  ctx.fillStyle = "rgba(13,71,161,0.06)";
  ctx.fillRect(BOX.x, BOX.y, BOX.w, BOX.h);
}

function drawParticles() {
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, RADIUS, 0, Math.PI * 2);
    ctx.fillStyle =
      temperature < 30 ? "#1565c0" :
      temperature < 70 ? "#1e88e5" :
      "#ff7043";
    ctx.fill();
  });
}

/* ---------- PHYSICS ---------- */

function updateParticles() {
  particles.forEach(p => {
    if (temperature < 30) {
      // SOLID
      p.vx += (p.homeX - p.x) * 0.02;
      p.vy += (p.homeY - p.y) * 0.02;
      p.vx += (Math.random() - 0.5) * 0.15;
      p.vy += (Math.random() - 0.5) * 0.15;

      discover("In solids, particles vibrate but stay fixed", "solid");
      discover("Solids have fixed shape and volume", "solid_shape");
    }
    else if (temperature < 70) {
      // LIQUID
      p.vx += (Math.random() - 0.5) * 0.7;
      p.vy += (Math.random() - 0.5) * 0.7;

      discover("In liquids, particles slide past each other", "liquid");
      discover("Liquids have fixed volume but no fixed shape", "liquid_shape");
    }
    else {
      // GAS
      p.vx += (Math.random() - 0.5) * 2.2;
      p.vy += (Math.random() - 0.5) * 2.2;

      discover("In gases, particles move very fast", "gas");
      discover("Gases fill the entire container", "gas_fill");
    }

    // damping
    p.vx *= 0.92;
    p.vy *= 0.92;

    // move
    p.x += p.vx;
    p.y += p.vy;

    // HARD BOUNDARY (radius-aware)
    if (p.x < BOX.x + RADIUS) {
      p.x = BOX.x + RADIUS;
      p.vx *= -0.6;
    }
    if (p.x > BOX.x + BOX.w - RADIUS) {
      p.x = BOX.x + BOX.w - RADIUS;
      p.vx *= -0.6;
    }
    if (p.y < BOX.y + RADIUS) {
      p.y = BOX.y + RADIUS;
      p.vy *= -0.6;
    }
    if (p.y > BOX.y + BOX.h - RADIUS) {
      p.y = BOX.y + BOX.h - RADIUS;
      p.vy *= -0.6;
    }

    if (temperature > 50)
      discover("Heating increases kinetic energy", "kinetic");
    if (temperature < 20)
      discover("Cooling reduces particle motion", "cooling");
  });
}

/* ---------- LOOP ---------- */

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  updateBox();
  drawContainer();
  updateParticles();
  drawParticles();
  requestAnimationFrame(loop);
}

resetSystem();
loop();
