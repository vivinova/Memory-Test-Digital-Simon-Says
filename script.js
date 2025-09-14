let gridSize = parseInt(document.getElementById('gridSize').value) || 3;
let sequence = [];
let playerSequence = [];
let score = 0;
let buttons = [];
const maxColors = 64; // 8x8 grid

const gameContainer = document.getElementById('game');
const startBtn = document.getElementById('start');
const gridSelect = document.getElementById('gridSize');
const scoreDisplay = document.getElementById('scoreDisplay');
const themeSelect = document.getElementById('themeSelect');

let highScore = localStorage.getItem('simonHighScore') || 0;
document.getElementById('highScore').textContent = highScore;

const savedTheme = localStorage.getItem('simonTheme') || 'pastel';
themeSelect.value = savedTheme;
setTheme(savedTheme);

startBtn.addEventListener('click', startGame);
gridSelect.addEventListener('change', e => {
  gridSize = parseInt(e.target.value);
  createGrid(gridSize);
});

function createGrid(size) {
  buttons = [];
  gameContainer.innerHTML = '';
  gameContainer.style.gridTemplateColumns = `repeat(${size}, 60px)`;
  const totalButtons = size * size;

  for (let i = 0; i < totalButtons; i++) {
    const btn = document.createElement('button');
    btn.classList.add('color-button', `pastel-${i % 9}`);
    btn.dataset.index = i;
    btn.addEventListener('click', () => handlePlayerInput(i));
    gameContainer.appendChild(btn);
    buttons.push(btn);
  }
}

function startGame() {
  sequence = [];
  playerSequence = [];
  score = 0;
  setTheme(themeSelect.value);
  updateScore();
  startBtn.disabled = true;
  nextRound();
}

function nextRound() {
  const next = Math.floor(Math.random() * buttons.length);
  sequence.push(next);
  playerSequence = [];
  playSequence();
  updateScore();
}

function playSequence() {
  let delay = 500;
  sequence.forEach((idx, i) => {
    setTimeout(() => {
      activateButton(idx);
    }, delay);
    delay += 700;
  });
}

function activateButton(index) {
  const btn = buttons[index];
  btn.classList.add('active');
  setTimeout(() => {
    btn.classList.remove('active');
  }, 400);
}

function handlePlayerInput(index) {
  const expected = sequence[playerSequence.length];
  playerSequence.push(index);
  activateButton(index);

  if (index !== expected) {
    alert(`Wrong! Final score: ${score}`);
    startBtn.disabled = false;
    return;
  }

  if (playerSequence.length === sequence.length) {
    score++;
    setTimeout(nextRound, 1000);
  }
}

function updateScore() {
  document.getElementById('currentScore').textContent = score;

  if (score > highScore) {
    highScore = score;
    localStorage.setItem('simonHighScore', highScore);
    document.getElementById('highScore').textContent = highScore;
  }
}

themeSelect.addEventListener('change', (e) => {
  setTheme(e.target.value);
});

function setTheme(theme) {
  document.body.classList.remove('theme-pastel', 'theme-dark', 'theme-bw');
  document.body.classList.add(`theme-${theme}`);
  localStorage.setItem('simonTheme', theme);
}

// Initialize default grid
createGrid(gridSize);