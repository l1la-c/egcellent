// ======== Popup Functions ========
function openPopup(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = 'block';
  el.setAttribute('aria-hidden', 'false');

  // Setup minigame if it's opened
  if (id === "minigamePopup") {
    setupGrid();
    status.textContent = "Click Start to play!";
    sequence = [];
    playerSequence = [];
    level = 0;
    allowClicks = false;
  }
}

function closePopup(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = 'none';
  el.setAttribute('aria-hidden', 'true');
}

// ======== Tip Popup Logic ========
let tipInterval; // store interval ID
let tipsDisabled = false; // track if tips should stop

function showTipPopup() {
  const tip = document.getElementById('tipPopup');
  if (!tip || tip.classList.contains('disabled') || tipsDisabled) return;
  tip.style.display = 'block';
  tip.setAttribute('aria-hidden', 'false');
}

// Open confirmation and hide tip when clicking "Get Key"
function tipGetKey() {
  // hide tip
  closePopup('tipPopup');

  // permanently stop future tips
  tipsDisabled = true;
  if (tipInterval) {
    clearInterval(tipInterval);
    tipInterval = null;
  }

  // close any interfering popups
  ['minigamePopup', 'confirmPopup'].forEach(id => {
    const el = document.getElementById(id);
    if (el) closePopup(id);
  });

  // show confirmation popup
  openPopup('confirmPopup');
}

// auto-show tip popup on page load and repeat every 25 seconds
window.addEventListener('load', () => {
  showTipPopup(); // first appearance
  tipInterval = setInterval(() => {
    showTipPopup();
  }, 25000);
});

// ======== Egg-terrogation Navigation ========
function nextInterrogation() {
  closePopup('interrogation');
  setTimeout(() => openPopup('interrogation2'), 120);
}
function prevInterrogation() {
  closePopup('interrogation2');
  setTimeout(() => openPopup('interrogation'), 120);
}

// ======== Minigame Logic ========
const grid = document.getElementById("minigameGrid");
const status = document.getElementById("gameStatus");
const startBtn = document.getElementById("startBtn");

let sequence = [];
let playerSequence = [];
let level = 0;
const MAX_LEVEL = 5;
let allowClicks = false;

// Create 3x3 grid
function setupGrid() {
  if (!grid) return;
  grid.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.addEventListener("click", () => handleClick(i));
    grid.appendChild(cell);
  }
}

// Light up a cell
function lightUp(index) {
  const cells = grid.children;
  cells[index].classList.add("active");
  setTimeout(() => cells[index].classList.remove("active"), 500);
}

// Generate random sequence
function generateSequence() {
  sequence.push(Math.floor(Math.random() * 9));
}

// Show sequence to player (disable clicks during display)
function showSequence() {
  allowClicks = false;
  let i = 0;
  status.textContent = `Level ${level}: Watch the pattern`;

  const interval = setInterval(() => {
    lightUp(sequence[i]);
    i++;
    if (i >= sequence.length) {
      clearInterval(interval);
      allowClicks = true;
      playerSequence = [];
      status.textContent = `Level ${level}: Repeat the pattern`;
    }
  }, 700);
}

// Handle player clicks
function handleClick(i) {
  if (!allowClicks) return;

  playerSequence.push(i);
  lightUp(i);

  if (sequence[playerSequence.length - 1] !== i) {
    status.textContent = "❌ Wrong! Watch carefully and try again.";
    playerSequence = [];
    setTimeout(showSequence, 800);
    return;
  }

  if (playerSequence.length === sequence.length) {
    if (level >= MAX_LEVEL) {
      completeMinigame();
      return;
    }
    // Next level
    level++;
    generateSequence();
    status.textContent = `Level ${level}: Watch the pattern`;
    allowClicks = false;
    setTimeout(showSequence, 800);
  }
}

// Start game button
if (startBtn) {
  startBtn.addEventListener("click", () => {
    sequence = [];
    playerSequence = [];
    level = 1;
    setupGrid();
    generateSequence();
    showSequence();
  });
}

// Complete minigame
function completeMinigame() {
  // Disable all other popups so they won't reopen
  ['tipPopup','confirmPopup','minigamePopup'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add('disabled');
    closePopup(id);
  });

  openPopup('finalKeyPopup');

  // Auto-close final key popup after 5 seconds
  setTimeout(() => {
    closePopup('finalKeyPopup');
  }, 5000);
}

function completeMinigame() {
  const ids = ['tipPopup','confirmPopup','minigamePopup'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add('disabled');
  });

  closePopup('minigamePopup');
  openPopup('finalKeyPopup');

  // Auto-close final key popup after 5 seconds
  setTimeout(() => {
    closePopup('finalKeyPopup');
    // Redirect to Page 2
    window.location.href = 'page2.html';
  }, 5000);
}

document.getElementById('gotoPage2Btn').addEventListener('click', () => {
  window.location.href = 'page2.html';
});
