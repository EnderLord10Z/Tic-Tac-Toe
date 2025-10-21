const cells = document.querySelectorAll('[data-cell]');
const board = document.getElementById('game-board');
const restartButton = document.getElementById('restart-button');
const modeToggle = document.getElementById('mode-toggle');
let currentPlayer = 'X';
let isAiTurn = false; // Flag to indicate if it's the AI's turn

let boardState = ['', '', '', '', '', '', '', '', ''];

function handleClick(event) {
    if (isAiTurn) return; // Prevent player from making a move during AI's turn

    const cell = event.target;

    const cellIndex = Array.from(cells).indexOf(cell);

    if (boardState[cellIndex] !== '' || checkWinner()) {
        return;
    }

    boardState[cellIndex] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add('fade-in');

    if (checkWinner()) {
        setTimeout(() => {
            alert(`${currentPlayer} wins!`);
            restartGame(); // Automatically restart the game
        }, 100);
    } else if (boardState.every(cell => cell !== '')) {
        setTimeout(() => {
            alert("It's a draw!");
            restartGame(); // Automatically restart the game
        }, 100);
    } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X'; 
        isAiTurn = true; // Set flag to indicate it's AI's turn

        if (currentPlayer === 'O') {
            setTimeout(() => {
                const aiMoveIndex = aiMove();
                boardState[aiMoveIndex] = 'O';
                cells[aiMoveIndex].textContent = 'O';
                cells[aiMoveIndex].classList.add('fade-in');
                
                if (checkWinner()) {
                    setTimeout(() => {
                        alert(`O wins!`);
                        restartGame(); // Automatically restart the game
                    }, 100);
                } else if (boardState.every(cell => cell !== '')) {
                    setTimeout(() => {
                        alert("It's a draw!");
                        restartGame(); // Automatically restart the game
                    }, 100);
                }
                currentPlayer = 'X'; // Switch back to human player
                isAiTurn = false; // Reset flag after AI's turn
            }, 1000); // Delay of 1 second before AI makes its move
        }
    }
}

function aiMove() {
    const availableMoves = boardState.map((cell, index) => cell === '' ? index : null).filter(index => index !== null);
    
    // Simple AI strategy: Check for a winning move or block the opponent
    for (let move of availableMoves) {
        boardState[move] = 'O'; // Try the move
        if (checkWinner()) {
            return move; // Winning move found
        }
        boardState[move] = ''; // Undo the move
    }

    // Block opponent's winning move
    for (let move of availableMoves) {
        boardState[move] = 'X'; // Try the opponent's move
        if (checkWinner()) {
            boardState[move] = 'O'; // Block the opponent
            return move;
        }
        boardState[move] = ''; // Undo the move
    }

    // If no winning or blocking move, choose a random available move
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
}

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

function checkWinner() {
    const winner = winningCombinations.find(combination => {
        const [a, b, c] = combination;
        return boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c];
    });

    if (winner) {
        drawWinningLine(winner);
        return true;
    }
    return false;
}

function drawWinningLine(combination) {
    // Remove the winning line functionality
}

function restartGame() {
    // Remove confirmation for restarting the game
    boardState = ['', '', '', '', '', '', '', '', ''];
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('fade-in'); // Remove fade-in class on restart
    });

    currentPlayer = 'X';
}

function toggleMode() {
    document.body.classList.toggle('dark-mode');
}

cells.forEach(cell => {
    cell.addEventListener('click', handleClick);
});

restartButton.addEventListener('click', restartGame);
modeToggle.addEventListener('click', toggleMode);
