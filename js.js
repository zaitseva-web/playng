const boardEl = document.getElementById('board');
const newGameBtn = document.getElementById('new-game');

let solution = [];
let puzzle = [];

function isValid(grid, row, col, num) {
  for (let i = 0; i < 9; i++) {
    if (grid[row][i] === num || grid[i][col] === num) return false;
  }
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if (grid[r][c] === num) return false;
    }
  }
  return true;
}

function fillGrid(grid) {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (grid[r][c] === 0) {
        const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);
        for (const num of nums) {
          if (isValid(grid, r, c, num)) {
            grid[r][c] = num;
            if (fillGrid(grid)) return true;
            grid[r][c] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

function generatePuzzle(holes = 40) {
  const full = Array.from({ length: 9 }, () => Array(9).fill(0));
  fillGrid(full);
  solution = full.map(row => [...row]);

  const game = full.map(row => [...row]);
  let removed = 0;
  while (removed < holes) {
    const r = Math.floor(Math.random() * 9);
    const c = Math.floor(Math.random() * 9);
    if (game[r][c] !== 0) {
      game[r][c] = 0;
      removed++;
    }
  }
  return game;
}

function renderBoard() {
  boardEl.innerHTML = '';
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const input = document.createElement('input');
      input.type = 'text';
      input.maxLength = 1;
      input.className = 'cell' + (r === 2 || r === 5 ? ' row-border' : '');

      const val = puzzle[r][c];
      if (val !== 0) {
        input.value = val;
        input.readOnly = true;
        input.classList.add('fixed');
      } else {
        input.addEventListener('input', () => {
          const digit = input.value.replace(/[^1-9]/g, '');
          input.value = digit;
          input.classList.remove('error');
          if (digit && Number(digit) !== solution[r][c]) {
            input.classList.add('error');
          }
        });
      }
      boardEl.appendChild(input);
    }
  }
}

function startNewGame() {
  puzzle = generatePuzzle(40);
  renderBoard();
}

newGameBtn.addEventListener('click', startNewGame);
startNewGame();