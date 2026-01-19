const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 900;
canvas.height = 420;

let rule = "SSS";

/* ================= HELPERS ================= */

function clear() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function mid(p1, p2) {
  return { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
}

function triangle(A, B, C, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(A.x, A.y);
  ctx.lineTo(B.x, B.y);
  ctx.lineTo(C.x, C.y);
  ctx.closePath();
  ctx.stroke();
}

function sideTick(p1, p2) {
  const m = mid(p1, p2);
  ctx.strokeStyle = "#22c55e";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(m.x - 6, m.y - 6);
  ctx.lineTo(m.x + 6, m.y + 6);
  ctx.stroke();
}

function sideLabel(p1, p2, text) {
  const m = mid(p1, p2);
  const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
  ctx.save();
  ctx.translate(m.x, m.y);
  ctx.rotate(angle);
  ctx.fillStyle = "#111827";
  ctx.font = "14px system-ui";
  ctx.fillText(text, -14, -6);
  ctx.restore();
}

function angleArc(p) {
  ctx.strokeStyle = "#7c3aed";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(p.x, p.y, 22, 0.2, Math.PI / 2);
  ctx.stroke();
}

function angleText(text, x, y) {
  ctx.fillStyle = "#7c3aed";
  ctx.font = "14px system-ui";
  ctx.fillText(text, x, y);
}

function discovery(html) {
  document.getElementById("discoveries").innerHTML =
    `<h3>🧠 Discoveries</h3>${html}`;
}

/* ================= TRIANGLE POSITIONS ================= */

const L = {
  A: { x: 200, y: 300 },
  B: { x: 380, y: 300 },
  C: { x: 290, y: 140 }
};

const R = {
  A: { x: 520, y: 300 },
  B: { x: 700, y: 300 },
  C: { x: 610, y: 140 }
};

/* ================= DRAW RULES ================= */

function drawSSS() {
  triangle(L.A, L.B, L.C, "#dc2626");
  triangle(R.A, R.B, R.C, "#2563eb");

  [L, R].forEach(T => {
    sideTick(T.A, T.B);
    sideTick(T.B, T.C);
    sideTick(T.C, T.A);
  });

  sideLabel(L.A, L.B, "6 cm");
  sideLabel(L.B, L.C, "5 cm");
  sideLabel(L.C, L.A, "5 cm");

  sideLabel(R.A, R.B, "6 cm");
  sideLabel(R.B, R.C, "5 cm");
  sideLabel(R.C, R.A, "5 cm");

  discovery(`
    <p>All three corresponding sides are equal.</p>
    <p><b>Triangles are congruent by SSS rule.</b></p>
  `);
}

function drawSAS() {
  triangle(L.A, L.B, L.C, "#dc2626");
  triangle(R.A, R.B, R.C, "#2563eb");

  sideTick(L.A, L.B);
  sideTick(L.A, L.C);
  angleArc(L.A);
  angleText("60°", L.A.x + 18, L.A.y - 6);

  sideTick(R.A, R.B);
  sideTick(R.A, R.C);
  angleArc(R.A);
  angleText("60°", R.A.x + 18, R.A.y - 6);

  sideLabel(L.A, L.B, "6 cm");
  sideLabel(L.A, L.C, "5 cm");
  sideLabel(R.A, R.B, "6 cm");
  sideLabel(R.A, R.C, "5 cm");

  discovery(`
    <p>Two sides and the included angle are equal.</p>
    <p><b>Triangles are congruent by SAS rule.</b></p>
  `);
}

function drawASA() {
  triangle(L.A, L.B, L.C, "#dc2626");
  triangle(R.A, R.B, R.C, "#2563eb");

  angleArc(L.A);
  angleArc(L.B);
  sideTick(L.A, L.B);

  angleArc(R.A);
  angleArc(R.B);
  sideTick(R.A, R.B);

  angleText("50°", L.A.x + 10, L.A.y - 6);
  angleText("60°", L.B.x - 35, L.B.y - 6);
  angleText("50°", R.A.x + 10, R.A.y - 6);
  angleText("60°", R.B.x - 35, R.B.y - 6);

  sideLabel(L.A, L.B, "6 cm");
  sideLabel(R.A, R.B, "6 cm");

  discovery(`
    <p>Two angles and the included side are equal.</p>
    <p><b>Triangles are congruent by ASA rule.</b></p>
  `);
}

function drawAAA() {
  triangle(L.A, L.B, L.C, "#dc2626");

  const big = {
    A: { x: 520, y: 300 },
    B: { x: 760, y: 300 },
    C: { x: 640, y: 120 }
  };

  triangle(big.A, big.B, big.C, "#2563eb");

  [L, big].forEach(T => {
    angleArc(T.A);
    angleArc(T.B);
    angleArc(T.C);
  });

  angleText("60°", L.A.x + 6, L.A.y);
  angleText("60°", big.A.x + 6, big.A.y);

  discovery(`
    <p>All angles are equal but sizes differ.</p>
    <p><b>AAA does NOT give congruence.</b></p>
  `);
}

/* ================= MAIN DRAW ================= */

function draw() {
  clear();
  ctx.shadowColor = "#93c5fd";
  ctx.shadowBlur = 6;

  if (rule === "SSS") drawSSS();
  if (rule === "SAS") drawSAS();
  if (rule === "ASA") drawASA();
  if (rule === "AAA") drawAAA();

  ctx.shadowBlur = 0;
}

/* ================= BUTTONS ================= */

document.querySelectorAll("button").forEach(btn => {
  btn.onclick = () => {
    const t = btn.textContent;
    if (t.includes("SSS")) rule = "SSS";
    if (t.includes("SAS")) rule = "SAS";
    if (t.includes("ASA")) rule = "ASA";
    if (t.includes("AAA")) rule = "AAA";
    if (t.includes("Reset")) rule = "SSS";
  };
});

/* ================= LOOP ================= */

function loop() {
  draw();
  requestAnimationFrame(loop);
}
loop();
