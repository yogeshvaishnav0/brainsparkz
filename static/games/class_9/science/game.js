
const canvas = document.getElementById("circuit");
const ctx = canvas.getContext("2d");

canvas.width = 900;
canvas.height = 360;

/* VALUES */
let voltage = 6;
let resistance = 3;
let current = voltage / resistance;
let shortCircuit = false;

/* ANIMATION */
let electronOffset = 0;
let warningPulse = 0;

/* DOM */
const vEl = document.getElementById("voltage");
const rEl = document.getElementById("resistance");
const iEl = document.getElementById("current");
const calcText = document.getElementById("calcText");
const discoveriesBox = document.getElementById("discoveries");

const discovered = new Set();

/* DISCOVERIES */
function discover(text, key) {
  if (discovered.has(key)) return;
  discovered.add(key);
  const d = document.createElement("div");
  d.className = "discovery";
  d.textContent = text;
  discoveriesBox.appendChild(d);
}

/* CONTROLS */
document.getElementById("vUp").onclick = () => voltage++;
document.getElementById("vDown").onclick = () => voltage = Math.max(1, voltage - 1);

document.getElementById("rUp").onclick = () => resistance++;
document.getElementById("rDown").onclick = () => resistance = Math.max(0.5, resistance - 1);

document.getElementById("short").onclick = () => {
  resistance = 0.2;
  shortCircuit = true;
};

document.getElementById("reset").onclick = () => {
  voltage = 6;
  resistance = 3;
  shortCircuit = false;
  electronOffset = 0;
  warningPulse = 0;
  discovered.clear();
  discoveriesBox.innerHTML = "<h3>💡 Discoveries</h3>";
};

/* DRAW CIRCUIT */
function drawCircuit() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  /* WIRE WARNING GLOW */
  let glow = shortCircuit ? 20 + Math.sin(warningPulse) * 10 : 0;

  if (shortCircuit) {
    ctx.shadowColor = "red";
    ctx.shadowBlur = glow;
    ctx.strokeStyle = "#dc2626";
  } else {
    ctx.shadowBlur = 0;
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "#374151";
  }

  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(120, 180);
  ctx.lineTo(300, 180);
  ctx.lineTo(300, 100);
  ctx.lineTo(600, 100);
  ctx.lineTo(600, 180);
  ctx.lineTo(780, 180);
  ctx.stroke();

  ctx.shadowBlur = 0;

  /* BATTERY */
  ctx.strokeStyle = "#1e40af";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(120, 150);
  ctx.lineTo(120, 210);
  ctx.moveTo(140, 160);
  ctx.lineTo(140, 200);
  ctx.stroke();

  /* RESISTOR */
  ctx.strokeStyle = "#7c2d12";
  ctx.lineWidth = 4;
  ctx.beginPath();
  for (let i = 0; i < 7; i++) {
    ctx.lineTo(360 + i * 20, i % 2 === 0 ? 80 : 120);
  }
  ctx.stroke();

  /* BULB */
  const bulbGlow = Math.min(current * 60, 255);
  ctx.fillStyle = shortCircuit
    ? "black"
    : `rgb(255, ${255 - bulbGlow}, 0)`;
  ctx.beginPath();
  ctx.arc(720, 180, shortCircuit ? 12 : 20, 0, Math.PI * 2);
  ctx.fill();

  /* ELECTRONS (SLOW + ON WIRE) */
  ctx.fillStyle = "#2563eb";
  const wireStart = 160;
  const wireEnd = 300;
  const spacing = 24;

  for (let i = 0; i < 6; i++) {
    let x = wireStart + ((i * spacing + electronOffset) % (wireEnd - wireStart));
    ctx.beginPath();
    ctx.arc(x, 180, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

/* UPDATE LOOP */
function update() {
  current = voltage / resistance;

  // NCERT: drift velocity is slow
  electronOffset += Math.min(current * 0.4, 1.2);
  warningPulse += 0.15;

  vEl.textContent = voltage;
  rEl.textContent = resistance.toFixed(1);
  iEl.textContent = current.toFixed(2);

  calcText.innerHTML = `
    I = V / R<br>
    I = ${voltage} / ${resistance.toFixed(1)}<br>
    I = ${current.toFixed(2)} A
  `;

  discover("Electric current is the flow of electric charge", "current");
  discover("Ohm’s Law: V = I × R", "ohm");

  if (shortCircuit) {
    discover("Short circuit causes very high current", "short");
    discover("High current heats wires and can damage appliances", "damage");
  }

  drawCircuit();
  requestAnimationFrame(update);
}

update();
