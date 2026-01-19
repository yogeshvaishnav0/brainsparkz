const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
canvas.width = 500;
canvas.height = 340;

let score = 0;
let target = 628;
let r = 5;
let h = 10;

setupSliders();
newChallenge();

/* ---------- SLIDERS ---------- */

function setupSliders() {
  const s = document.getElementById("sliders");
  s.innerHTML = "";

  s.innerHTML += slider("Radius", "r", r);
  s.innerHTML += slider("Height", "h", h);
}

function slider(label, key, val) {
  return `
    <label>${label}: <b><span id="${key}Val">${val}</span></b></label>
    <input type="range" min="1" max="20" value="${val}"
      oninput="${key}=this.value;
      document.getElementById('${key}Val').innerText=this.value;
      draw();">
  `;
}

/* ---------- GAME ---------- */

function newChallenge() {
  target = [314, 628, 942][Math.floor(Math.random() * 3)];
  document.getElementById("challenge").innerText =
    `🎯 Build a CYLINDER with Volume ≈ ${target} cm³`;
  draw();
}

function checkAnswer() {
  const volume = Math.PI * r * r * h;
  const diff = Math.abs(volume - target);

  if (diff < 20) {
    score += 10;
    document.getElementById("feedback").innerText = "🎉 Perfect Build!";
    document.getElementById("score").innerText = `⭐ Score: ${score}`;
    newChallenge();
  } else {
    document.getElementById("feedback").innerText =
      "❌ Not quite! Adjust dimensions.";
  }
}

/* ---------- DRAW ---------- */

function draw() {
  ctx.clearRect(0,0,canvas.width,canvas.height);

  const scale = r * 5;
  ctx.strokeStyle = "#2563eb";

  ellipse(250, 120, scale, scale/3);
  ellipse(250, 120 + h*5, scale, scale/3);

  ctx.beginPath();
  ctx.moveTo(250-scale,120);
  ctx.lineTo(250-scale,120+h*5);
  ctx.moveTo(250+scale,120);
  ctx.lineTo(250+scale,120+h*5);
  ctx.stroke();

  const volume = Math.PI * r * r * h;
  document.getElementById("values").innerHTML =
    `Radius = ${r}<br>Height = ${h}<br><b>Volume = ${volume.toFixed(1)}</b>`;

  document.getElementById("formula").innerText =
    "Volume = πr²h";
}

function ellipse(x,y,rx,ry){
  ctx.beginPath();
  ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
  ctx.stroke();
}

draw();
