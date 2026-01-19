// =======================
// DATA TABLE GAME LOGIC
// Class 8 – Mean, Median, Mode (NCERT)
// =======================

let data = [4, 6, 6, 8, 10];

const table = document.getElementById("table");
const meanEl = document.getElementById("mean");
const medianEl = document.getElementById("median");
const modeEl = document.getElementById("mode");

const meanF = document.getElementById("meanFormula");
const medianF = document.getElementById("medianFormula");
const modeF = document.getElementById("modeFormula");

// ---------- CALCULATIONS ----------

function mean(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function median(arr) {
  const s = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 === 0
    ? (s[mid - 1] + s[mid]) / 2
    : s[mid];
}

function mode(arr) {
  const freq = {};
  arr.forEach(v => freq[v] = (freq[v] || 0) + 1);

  let max = 1;
  let result = "No mode";

  for (let k in freq) {
    if (freq[k] > max) {
      max = freq[k];
      result = Number(k);
    }
  }
  return result;
}

// ---------- RENDER ----------

function render() {
  table.innerHTML = "";

  const sorted = [...data].sort((a, b) => a - b);

  const m = mean(sorted);
  const med = median(sorted);
  const mo = mode(sorted);

  meanEl.textContent = m.toFixed(2);
  medianEl.textContent = med;
  modeEl.textContent = mo;

  // ----- NUMBER CARDS -----
  sorted.forEach(v => {
    const card = document.createElement("div");
    card.className = "card";
    card.textContent = v;

    if (v === med) card.classList.add("median");
    if (v === mo) card.classList.add("mode");

    // pop animation
    card.style.animation = "pop 0.3s ease";

    table.appendChild(card);
  });

  // ----- FORMULAS -----

  // Mean
  meanF.innerHTML = `
    <b>Mean</b>
    Mean = (Sum of observations) ÷ (Number of observations)<br>
    = (${sorted.join(" + ")}) ÷ ${sorted.length}<br>
    = ${m.toFixed(2)}
  `;

  // Median
  if (sorted.length % 2 === 0) {
    medianF.innerHTML = `
      <b>Median</b>
      Data arranged in ascending order<br>
      Even number of observations<br>
      Median = average of ${sorted[sorted.length / 2 - 1]} and ${sorted[sorted.length / 2]}<br>
      = ${med}
    `;
  } else {
    medianF.innerHTML = `
      <b>Median</b>
      Data arranged in ascending order<br>
      Odd number of observations<br>
      Median = ${med}
    `;
  }

  // Mode
  modeF.innerHTML = `
    <b>Mode</b>
    Mode = value with highest frequency<br>
    Mode = ${mo}
  `;
}

// ---------- CONTROLS ----------

document.getElementById("add").onclick = () => {
  data.push(Math.floor(Math.random() * 10) + 1);
  render();
};

document.getElementById("remove").onclick = () => {
  if (data.length > 2) {
    data.pop();
    render();
  }
};

document.getElementById("reset").onclick = () => {
  data = [4, 6, 6, 8, 10];
  render();
};

// ---------- ANIMATION STYLE (INJECTED) ----------
const style = document.createElement("style");
style.innerHTML = `
@keyframes pop {
  from { transform: scale(0.85); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}`;
document.head.appendChild(style);

// ---------- INIT ----------
render();
