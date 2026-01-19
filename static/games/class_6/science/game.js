const canvas = document.getElementById("world");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const CX = canvas.width / 2;
const CY = canvas.height / 2 + 40;
const R = 260;

let plants = [];
let deer = [];
let lions = [];

let sun = 0;
let rain = 0;

let discoveries = new Set();

function polar(r, a) {
  return { x: CX + Math.cos(a) * r, y: CY + Math.sin(a) * r };
}

/* -------- WORLD -------- */

function drawWorld() {
  let color = "#4caf50";
  if (sun > 4) color = "#cddc39";
  if (rain > 4) color = "#90caf9";

  const g = ctx.createRadialGradient(CX, CY, 80, CX, CY, R + 80);
  g.addColorStop(0, "#81c784");
  g.addColorStop(1, color);

  ctx.beginPath();
  ctx.arc(CX, CY, R, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();
}

function drawSun() {
  if (sun <= 0) return;
  ctx.beginPath();
  ctx.arc(CX - 200, CY - 240, 35 + sun * 2, 0, Math.PI * 2);
  ctx.fillStyle = sun > 4 ? "#ff7043" : "#ffeb3b";
  ctx.fill();
}

function drawRain() {
  if (rain <= 0) return;
  for (let i = 0; i < rain * 15; i++) {
    ctx.fillStyle = "rgba(100,150,255,0.6)";
    ctx.fillRect(Math.random()*canvas.width, Math.random()*canvas.height, 2, 8);
  }
}

/* -------- PLANTS (REAL PLANT SHAPE) -------- */

function drawPlants() {
  plants.forEach((p, i) => {
    const pos = polar(p.r, p.a);

    if (sun > 4 || rain > 4) p.life -= 0.6;
    else if (sun > 0 || rain > 0) p.life += 0.4;
    else p.life -= 0.2;

    if (p.life <= 0) {
      plants.splice(i, 1);
      return;
    }

    const height = Math.min(18, p.life);

    ctx.strokeStyle = "#2e7d32";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    ctx.lineTo(pos.x, pos.y - height);
    ctx.stroke();

    ctx.fillStyle = "#66bb6a";
    ctx.beginPath();
    ctx.ellipse(pos.x - 4, pos.y - height + 4, 4, 2, -0.5, 0, Math.PI * 2);
    ctx.ellipse(pos.x + 4, pos.y - height + 4, 4, 2, 0.5, 0, Math.PI * 2);
    ctx.fill();
  });
}

/* -------- ANIMALS -------- */

function drawAnimals(arr, emoji, predator=false) {
  arr.forEach((a, i) => {
    const pos = polar(a.r, a.a);
    a.a += a.speed;
    a.energy -= predator ? 0.15 : 0.06;

    if (predator && deer.length > 0 && Math.random() < 0.015) {
      deer.pop();
      a.energy += 50;
    }

    if (a.energy <= 0) {
      arr.splice(i, 1);
      return;
    }

    ctx.font = "24px serif";
    ctx.fillText(emoji, pos.x - 12, pos.y + 8);
  });
}

/* -------- DISCOVERY -------- */

function discover(text, key) {
  if (discoveries.has(key)) return;
  discoveries.add(key);

  const d = document.createElement("div");
  d.className = "discovery";
  d.textContent = text;
  document.getElementById("discoveries").appendChild(d);
}

/* -------- LOGIC -------- */

function logic() {
  if (sun > 4) discover("Too much sunlight dries plants", "oversun");
  if (rain > 4) discover("Too much rain rots plants", "overrain");
  if (lions.length > deer.length && deer.length > 0)
    discover("Too many predators reduce prey", "predator");
  if (lions.length && deer.length === 0)
    discover("Predators die without prey", "noprey");
  if (plants.length && deer.length)
    discover("Animals depend on plants for food", "food");
}

/* -------- DRAG & DROP -------- */

document.querySelectorAll(".tool").forEach(t => {
  t.addEventListener("dragstart", e => e.dataTransfer.setData("type", t.dataset.type));
});

canvas.addEventListener("dragover", e => e.preventDefault());

canvas.addEventListener("drop", e => {
  const type = e.dataTransfer.getData("type");
  const r = Math.random() * R;
  const a = Math.random() * Math.PI * 2;

  if (type === "sun") sun++;
  if (type === "rain") rain++;
  if (type === "grass") plants.push({ r, a, life: 6 });
  if (type === "deer") deer.push({ r, a, speed: 0.002, energy: 100 });
  if (type === "lion") lions.push({ r, a, speed: 0.003, energy: 120 });
});

/* -------- LOOP -------- */

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawWorld();
  drawSun();
  drawRain();
  drawPlants();
  drawAnimals(deer, "🦌");
  drawAnimals(lions, "🦁", true);
  logic();
  requestAnimationFrame(loop);
}

loop();
