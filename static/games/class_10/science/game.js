const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 900;
canvas.height = 350;

let reaction = null;
let stage = 0;

/* ================= BEAKER ================= */

function drawBeaker() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 4;
  ctx.strokeRect(250, 50, 400, 250);
}

/* ================= HELPERS ================= */

function atom(x, y, r, c) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = c;
  ctx.fill();
}

/* ================= REACTIONS ================= */

function drawZnCuSO4() {
  solution(stage < 2 ? 0.35 : 0.15);
  zincStrip();

  if (stage === 0) cuSO4Pairs();
  if (stage === 1) cuBreak();
  if (stage === 2) copperDeposit();
}

function drawFeCuSO4() {
  solution(stage < 2 ? 0.35 : 0.15);
  ironStrip();

  if (stage === 0) cuSO4Pairs();
  if (stage === 1) cuBreak();
  if (stage === 2) copperDeposit();
}

function drawCaCO3() {
  atom(450, 230, 20, "#e5e7eb");

  if (stage > 0) {
    for (let i = 0; i < stage * 2; i++) {
      atom(450 + Math.sin(i) * 30, 230 - i * 10, 6, "#94a3b8");
    }
  }
}

function drawAgCl() {
  solution(0.25);
  if (stage > 0) {
    for (let i = 0; i < stage * 4; i++) {
      atom(300 + i * 20, 260, 6, "#f8fafc");
    }
  }
}

function drawMgO() {
  if (stage === 0) {
    atom(430, 220, 10, "#9ca3af");
    atom(470, 220, 10, "#9ca3af");
  }
  if (stage > 0) {
    atom(430, 220, 10, "#f97316");
    atom(470, 220, 10, "#f97316");
  }
}

/* ================= VISUAL PARTS ================= */

function solution(alpha) {
  ctx.fillStyle = `rgba(37,99,235,${alpha})`;
  ctx.fillRect(252, 120, 396, 178);
}

function zincStrip() {
  ctx.fillStyle = "#9ca3af";
  ctx.fillRect(300, 80, 20, 200);
}

function ironStrip() {
  ctx.fillStyle = "#6b7280";
  ctx.fillRect(300, 80, 20, 200);
}

function cuSO4Pairs() {
  for (let i = 0; i < 6; i++) {
    atom(420 + i * 25, 180, 6, "#2563eb");
    atom(430 + i * 25, 180, 6, "#facc15");
  }
}

function cuBreak() {
  for (let i = 0; i < 6; i++) {
    atom(420 + i * 25, 180, 6, "#2563eb");
    atom(420 + i * 25, 240, 6, "#b45309");
  }
}

function copperDeposit() {
  for (let i = 0; i < 6; i++) {
    atom(420 + i * 25, 260, 7, "#b45309");
  }
}

/* ================= CONTROL ================= */

function startReaction() {
  reaction = document.getElementById("reaction").value;
  stage = 0;
  document.getElementById("balancePanel").style.display = "none";

  const data = {
    zn: ["Zn + CuSO₄ → ZnSO₄ + Cu", "Displacement", "Exothermic"],
    fe: ["Fe + CuSO₄ → FeSO₄ + Cu", "Displacement", "Exothermic"],
    caco3: ["CaCO₃ → CaO + CO₂", "Decomposition", "Endothermic"],
    agno3: ["AgNO₃ + NaCl → AgCl + NaNO₃", "Double Displacement", "Neutral"],
    mg: ["Mg + O₂ → MgO", "Combination", "Exothermic"]
  };

  document.getElementById("type").innerText = "Reaction: " + data[reaction][1];
  document.getElementById("energy").innerText = "Energy: " + data[reaction][2];
  document.getElementById("equation").innerText = data[reaction][0];
  document.getElementById("unbalancedEq").innerText = data[reaction][0];

  setTimeout(() => stage = 1, 800);
  setTimeout(() => stage = 2, 2000);
  setTimeout(() => document.getElementById("balancePanel").style.display = "block", 2600);
}

function balance() {
  const balanced = {
    mg: "2Mg + O₂ → 2MgO",
    zn: "Zn + CuSO₄ → ZnSO₄ + Cu",
    fe: "Fe + CuSO₄ → FeSO₄ + Cu",
    caco3: "CaCO₃ → CaO + CO₂",
    agno3: "AgNO₃ + NaCl → AgCl + NaNO₃"
  };

  document.getElementById("balancedEq").innerText =
    "Balanced: " + balanced[reaction];
}

/* ================= LOOP ================= */

function animate() {
  drawBeaker();

  if (reaction === "zn") drawZnCuSO4();
  if (reaction === "fe") drawFeCuSO4();
  if (reaction === "caco3") drawCaCO3();
  if (reaction === "agno3") drawAgCl();
  if (reaction === "mg") drawMgO();

  requestAnimationFrame(animate);
}

animate();
