const playButton = document.querySelector('#play-button');
const backButton = document.querySelector('#back-button');
const card = document.querySelector('.game-card');
const gameScreen = document.querySelector('#game-screen');
const boardElement = document.querySelector('#board');
const statusElement = document.querySelector('#status');
const resetButton = document.querySelector('#reset-button');
const winLines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const scoreKey = 'pick-your-game-tic-tac-toe-scores';
let board = Array(9).fill('');
let currentPlayer = 'X';
let finished = false;
let scores = loadScores();

function loadScores() {
  try {
    const saved = JSON.parse(localStorage.getItem(scoreKey));
    return { X: Number(saved?.X) || 0, O: Number(saved?.O) || 0, draws: Number(saved?.draws) || 0 };
  } catch { return { X: 0, O: 0, draws: 0 }; }
}
function saveScores() {
  try { localStorage.setItem(scoreKey, JSON.stringify(scores)); } catch { /* Game still works when storage is unavailable. */ }
  renderScores();
}
function renderScores() {
  document.querySelector('#x-score').textContent = scores.X;
  document.querySelector('#o-score').textContent = scores.O;
  document.querySelector('#draw-score').textContent = scores.draws;
}
function startGame() {
  card.hidden = true;
  gameScreen.hidden = false;
  resetGame();
}
function showPicker() {
  gameScreen.hidden = true;
  card.hidden = false;
  playButton.focus();
}
function resetGame() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  finished = false;
  statusElement.textContent = 'Player X’s turn';
  renderBoard();
}
function renderBoard(winningLine = []) {
  boardElement.replaceChildren();
  board.forEach((value, index) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = `cell${value === 'O' ? ' o' : ''}${winningLine.includes(index) ? ' winner' : ''}`;
    cell.textContent = value;
    cell.disabled = Boolean(value) || finished;
    cell.setAttribute('aria-label', value ? `Square ${index + 1}: ${value}` : `Square ${index + 1}, empty`);
    cell.addEventListener('click', () => playTurn(index));
    boardElement.append(cell);
  });
}
function playTurn(index) {
  if (finished || board[index]) return;
  board[index] = currentPlayer;
  const winningLine = winLines.find(line => line.every(square => board[square] === currentPlayer));
  if (winningLine) {
    finished = true;
    scores[currentPlayer] += 1;
    statusElement.textContent = `Player ${currentPlayer} wins! 🎉`;
    saveScores();
    renderBoard(winningLine);
    return;
  }
  if (board.every(Boolean)) {
    finished = true;
    scores.draws += 1;
    statusElement.textContent = 'It’s a draw! Good game.';
    saveScores();
    renderBoard();
    return;
  }
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusElement.textContent = `Player ${currentPlayer}’s turn`;
  renderBoard();
}
playButton.addEventListener('click', startGame);
backButton.addEventListener('click', showPicker);
resetButton.addEventListener('click', resetGame);
renderScores();
