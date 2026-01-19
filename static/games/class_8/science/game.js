const canvas = document.getElementById("world");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight - 120;
}
resize();
window.addEventListener("resize", resize);

let focus = "cell";
let t = 0;

const discoveries = new Set();
const infoBox = document.getElementById("info");

/* ---------- DISCOVERIES ---------- */
function discover(text, key) {
  if (discoveries.has(key)) return;
  discoveries.add(key);

  const d = document.createElement("div");
  d.className = "discovery";
  d.textContent = text;

  infoBox.appendChild(d);

  while (infoBox.children.length > 6) {
    infoBox.removeChild(infoBox.children[1]);
  }
}

/* ---------- CONTROLS ---------- */
document.querySelectorAll("#controls button").forEach(btn => {
  btn.onclick = () => {
    const part = btn.dataset.part;
    focus = part === "reset" ? "cell" : part;
  };
});

/* ---------- LABEL ---------- */
function label(text, x, y, lx, ly, active) {
  ctx.strokeStyle = active ? "#1b5e20" : "#81c784";
  ctx.lineWidth = active ? 1.8 : 1;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(lx, ly);
  ctx.stroke();

  ctx.fillStyle = active ? "#1b5e20" : "#4caf50";
  ctx.font = active ? "bold 14px system-ui" : "14px system-ui";
  ctx.fillText(text, lx + 6, ly + 4);
}

/* ---------- DRAW CELL ---------- */
function drawCell() {
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;

  /* Cell membrane */
  const membrane = ctx.createRadialGradient(cx, cy, 120, cx, cy, 165);
  membrane.addColorStop(0, "#e8f5e9");
  membrane.addColorStop(1, "#66bb6a");
  ctx.fillStyle = membrane;
  ctx.beginPath();
  ctx.arc(cx, cy, 165, 0, Math.PI * 2);
  ctx.fill();

  /* Cytoplasm */
  ctx.fillStyle = "#dff3e3";
  ctx.beginPath();
  ctx.arc(cx, cy, 145, 0, Math.PI * 2);
  ctx.fill();

  /* Nucleus */
  const nx = cx - 35;
  const ny = cy - 25;
  ctx.fillStyle = focus === "nucleus" ? "#7e57c2" : "#b39ddb";
  ctx.beginPath();
  ctx.arc(nx, ny, 46, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#5e35b1";
  ctx.beginPath();
  ctx.arc(nx + 10, ny + 6, 16, 0, Math.PI * 2);
  ctx.fill();

  /* Vacuole */
  ctx.fillStyle = focus === "vacuole" ? "#4dd0e1" : "#80deea";
  ctx.beginPath();
  ctx.arc(cx - 70, cy + 65, 30, 0, Math.PI * 2);
  ctx.fill();

  /* Mitochondria */
  ctx.fillStyle = focus === "mitochondria" ? "#ff7043" : "#ffab91";
  ctx.beginPath();
  ctx.ellipse(cx + 70, cy + 50, 34, 16, 0.5, 0, Math.PI * 2);
  ctx.fill();

  /* Ribosomes */
  ctx.fillStyle = focus === "ribosome" ? "#1b5e20" : "#66bb6a";
  for (let i = 0; i < 14; i++) {
    const angle = i * Math.PI / 7 + t * 0.1;
    ctx.beginPath();
    ctx.arc(
      cx + Math.cos(angle) * 95,
      cy + Math.sin(angle) * 95,
      3,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  /* Labels */
  label("Nucleus", nx, ny, cx - 190, cy - 120, focus === "nucleus");
  label("Vacuole", cx - 70, cy + 65, cx - 200, cy + 140, focus === "vacuole");
  label("Mitochondria", cx + 70, cy + 50, cx + 160, cy + 120, focus === "mitochondria");
  label("Ribosomes", cx + 95, cy, cx + 180, cy - 30, focus === "ribosome");
  label("Cell Membrane", cx + 165, cy, cx + 220, cy, focus === "cell");
}

/* ---------- DISCOVERY LOGIC ---------- */
function updateDiscoveries() {
  if (focus === "cell") {
    discover("The cell is the basic unit of life", "cell");
  }
  if (focus === "nucleus") {
    discover("Nucleus controls all activities of the cell", "nucleus");
  }
  if (focus === "mitochondria") {
    discover("Mitochondria release energy during respiration", "mito");
  }
  if (focus === "ribosome") {
    discover("Ribosomes help in protein synthesis", "ribosome");
  }
  if (focus === "vacuole") {
    discover("Vacuole stores materials and maintains shape", "vacuole");
  }
}

/* ---------- LOOP ---------- */
function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  t += 0.01;
  drawCell();
  updateDiscoveries();
  requestAnimationFrame(loop);
}

loop();
