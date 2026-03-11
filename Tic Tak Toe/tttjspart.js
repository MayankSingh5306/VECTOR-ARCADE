const modeSelection = document.getElementById('mode-selection');
const gameContainer = document.getElementById('game-container');
const pvcButton = document.getElementById('pvc-button');
const pvpButton = document.getElementById('pvp-button');
const statusDisplay = document.getElementById('status-display');
const gameBoard = document.getElementById('game-board');
const restartButton = document.getElementById('restart-button');
const changeModeButton = document.getElementById('change-mode-button');
const winnerPopup = document.getElementById('winner-popup');
const winnerMessage = document.getElementById('winner-message');
const closePopup = document.getElementById('close-popup');


let gameActive = true;
let currentPlayer = 'X';
let gameState = ["", "", "", "", "", "", "", "", ""];
let gameMode = null;

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

const winningMessage = () => `Player ${currentPlayer} has won!`;
const drawMessage = () => `Game ended in a draw!`;
const currentPlayerTurn = () => {
    if (gameMode === 'pvp') {
        return `It's Player ${currentPlayer}'s turn`;
    } else {
        return `It's ${currentPlayer === 'X' ? 'Your' : "Computer's"} turn`;
    }
};

function startGame(selectedMode) {
    gameMode = selectedMode;
    modeSelection.classList.add('hidden');
    gameContainer.classList.remove('hidden');
    createBoard();
    handleRestartGame();
}

function createBoard() {
    gameBoard.innerHTML = '';
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell', 'border-gray-400');
        if (i < 3) cell.classList.add('border-b-4');
        if (i > 5) cell.classList.add('border-t-4');
        if (i % 3 === 0) cell.classList.add('border-r-4');
        if (i % 3 === 2) cell.classList.add('border-l-4');
        cell.dataset.cellIndex = i;
        cell.addEventListener('click', handleCellClick);
        gameBoard.appendChild(cell);
    }
}

function handleCellClick(e) {
    const clickedCell = e.target;
    const clickedCellIndex = parseInt(clickedCell.dataset.cellIndex);

    if (gameState[clickedCellIndex] !== "" || !gameActive) return;
    if (gameMode === 'pvc' && currentPlayer === 'O') return;

    handleCellPlayed(clickedCell, clickedCellIndex);
    handleResultValidation();
}

function handleCellPlayed(cell, index) {
    gameState[index] = currentPlayer;
    cell.innerHTML = currentPlayer;
    cell.classList.add(currentPlayer === 'X' ? 'player-x' : 'player-o', 'disabled');
}

function handleResultValidation() {
    let roundWon = false;
    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusDisplay.innerHTML = winningMessage();
        winnerMessage.textContent = `Player ${currentPlayer} WON! 🎉`;
        winnerPopup.classList.remove('hidden'); 
        gameActive = false;
        return;
    }

    if (!gameState.includes("")) {
        statusDisplay.innerHTML = drawMessage();
        winnerMessage.textContent = "It's a DRAW!";
        winnerPopup.classList.remove('hidden'); 
        gameActive = false;
        return;
    }

    handlePlayerChange();
}

function handlePlayerChange() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusDisplay.innerHTML = currentPlayerTurn();

    if (gameMode === 'pvc' && currentPlayer === 'O' && gameActive) {
        setTimeout(computerMove, 750);
    }
}

function handleRestartGame() {
    gameActive = true;
    currentPlayer = "X";
    gameState = ["", "", "", "", "", "", "", "", ""];
    statusDisplay.innerHTML = currentPlayerTurn();
    document.querySelectorAll('.cell').forEach(cell => {
        cell.innerHTML = "";
        cell.classList.remove('player-x', 'player-o', 'disabled');
    });
    winnerPopup.classList.add('hidden'); // hide popup on restart
}

function computerMove() {
    if (!gameActive) return;

    let bestMove = -1;

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (gameState[a] === 'O' && gameState[b] === 'O' && gameState[c] === '') bestMove = c;
        else if (gameState[a] === 'O' && gameState[c] === 'O' && gameState[b] === '') bestMove = b;
        else if (gameState[b] === 'O' && gameState[c] === 'O' && gameState[a] === '') bestMove = a;
        if (bestMove !== -1) break;
    }

    if (bestMove === -1) {
        for (let i = 0; i < winningConditions.length; i++) {
            const [a, b, c] = winningConditions[i];
            if (gameState[a] === 'X' && gameState[b] === 'X' && gameState[c] === '') bestMove = c;
            else if (gameState[a] === 'X' && gameState[c] === 'X' && gameState[b] === '') bestMove = b;
            else if (gameState[b] === 'X' && gameState[c] === 'X' && gameState[a] === '') bestMove = a;
            if (bestMove !== -1) break;
        }
    }

    if (bestMove === -1) {
        const availableCells = gameState.map((cell, index) => cell === "" ? index : null).filter(val => val !== null);
        if (availableCells.length > 0) {
            bestMove = availableCells[Math.floor(Math.random() * availableCells.length)];
        }
    }
    7
    if (bestMove !== -1) {
        const cellToPlay = document.querySelector(`[data-cell-index='${bestMove}']`);
        handleCellPlayed(cellToPlay, bestMove);
        handleResultValidation();
    }
}

pvcButton.addEventListener('click', () => startGame('pvc'));
pvpButton.addEventListener('click', () => startGame('pvp'));
restartButton.addEventListener('click', handleRestartGame);
changeModeButton.addEventListener('click', () => location.reload());
closePopup.addEventListener('click', () => winnerPopup.classList.add('hidden'));
