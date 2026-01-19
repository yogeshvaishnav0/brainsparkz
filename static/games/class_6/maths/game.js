const canvas = document.getElementById("world");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const LINE_Y = canvas.height / 2 + 40;
const UNIT = 60;
const MIN = -50;
const MAX = 50;

let actualPosition = 0;
let visualPosition = 0;
let targetPosition = 0;

let cameraX = 0;
let discoveries = new Set();

function discover(text, key) {
  if (discoveries.has(key)) return;
  discoveries.add(key);
  const d = document.createElement("div");
  d.className = "discovery";
  d.textContent = text;
  document.getElementById("discoveries").appendChild(d);
}

/* -------- DRAW -------- */

function drawNumberLine() {
  ctx.strokeStyle = "#4527a0";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-5000, LINE_Y);
  ctx.lineTo(5000, LINE_Y);
  ctx.stroke();

  for (let i = MIN; i <= MAX; i++) {
    const x = i * UNIT - cameraX;

    if (x < -100 || x > canvas.width + 100) continue;

    ctx.beginPath();
    ctx.moveTo(x, LINE_Y - (i % 5 === 0 ? 14 : 8));
    ctx.lineTo(x, LINE_Y + (i % 5 === 0 ? 14 : 8));
    ctx.stroke();

    if (i % 5 === 0) {
      ctx.fillStyle = "#311b92";
      ctx.font = "14px system-ui";
      ctx.fillText(i, x - 8, LINE_Y + 36);
    }
  }
}

function drawPlayer() {
  const x = visualPosition * UNIT - cameraX;

  ctx.beginPath();
  ctx.arc(x, LINE_Y - 30, 18, 0, Math.PI * 2);
  ctx.fillStyle = "#ff7043";
  ctx.fill();

  ctx.fillStyle = "white";
  ctx.font = "14px system-ui";
  ctx.fillText(actualPosition, x - 8, LINE_Y - 26);
}

/* -------- LOGIC -------- */

function updateLogic() {
  visualPosition += (targetPosition - visualPosition) * 0.15;
  cameraX += (visualPosition * UNIT - cameraX - canvas.width / 2) * 0.1;

  if (Math.abs(visualPosition - targetPosition) < 0.01) {
    visualPosition = targetPosition;
  }

  if (actualPosition > 0) discover("Numbers right of zero are positive", "positive");
  if (actualPosition < 0) discover("Numbers left of zero are negative", "negative");
  if (Math.abs(actualPosition) >= 10)
    discover("Bigger numbers are farther from zero", "distance10");
  if (Math.abs(actualPosition) >= 25)
    discover("Large jumps cover more distance", "distance25");
  if (actualPosition === 0)
    discover("Zero is the center of the number line", "zero");
}

/* -------- DRAG -------- */

document.querySelectorAll(".tool").forEach(t => {
  t.addEventListener("dragstart", e => {
    e.dataTransfer.setData("step", t.dataset.step);
  });
});

canvas.addEventListener("dragover", e => e.preventDefault());

canvas.addEventListener("drop", e => {
  const step = e.dataTransfer.getData("step");

  if (step === "reset") {
    actualPosition = 0;
  } else {
    actualPosition += parseInt(step, 10);
    actualPosition = Math.max(MIN, Math.min(MAX, actualPosition));
  }

  targetPosition = actualPosition;
});

/* -------- LOOP -------- */

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawNumberLine();
  drawPlayer();
  updateLogic();
  requestAnimationFrame(loop);
}

loop();
