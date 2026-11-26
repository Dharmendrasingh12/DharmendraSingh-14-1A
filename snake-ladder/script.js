
const board = document.getElementById("board");
const dice = document.getElementById("dice");
const rollButton = document.getElementById("roll-button");
const restartButton = document.getElementById("restart-button");
const turnMessage = document.getElementById("turn-message");
const gameMessage = document.getElementById("game-message");

const player1Position = document.getElementById("player1-position");
const player2Position = document.getElementById("player2-position");

// Snakes: head position -> tail position
const snakes = {
    99: 54,
    70: 55,
    52: 42,
    25: 2,
    95: 72,
    89: 68,
    62: 18,
    46: 36
};

// Ladders: bottom position -> top position
const ladders = {
    4: 14,
    9: 31,
    20: 38,
    28: 84,
    40: 59,
    51: 67,
    63: 81,
    71: 91
};

let players = [0, 0];
let currentPlayer = 0;
let gameOver = false;

// Create all 100 board cells
function createBoard() {
    board.innerHTML = "";

    for (let number = 1; number <= 100; number++) {
        const cell = document.createElement("div");
        cell.className = "cell";

        // Calculate serpentine board position
        const rowFromBottom = Math.floor((number - 1) / 10);
        const columnInRow = (number - 1) % 10;

        const column = rowFromBottom % 2 === 0
            ? columnInRow
            : 9 - columnInRow;

        const row = 9 - rowFromBottom;

        cell.style.gridRow = row + 1;
        cell.style.gridColumn = column + 1;

        // Square number
        const numberLabel = document.createElement("span");
        numberLabel.className = "cell-number";
        numberLabel.textContent = number;

        cell.appendChild(numberLabel);

        // Snake starting point
        if (snakes[number]) {
            cell.classList.add("snake-start");

            const special = document.createElement("span");
            special.className = "cell-special";
            special.textContent = "🐍";

            cell.appendChild(special);
        }

        // Ladder starting point
        if (ladders[number]) {
            cell.classList.add("ladder-start");

            const special = document.createElement("span");
            special.className = "cell-special";
            special.textContent = "🪜";

            cell.appendChild(special);
        }

        // Player tokens
        const playerContainer = document.createElement("div");
        playerContainer.className = "players";

        cell.appendChild(playerContainer);

        board.appendChild(cell);
    }

    updatePlayers();
}

// Update player positions on board
function updatePlayers() {
    const cells = board.querySelectorAll(".cell");

    cells.forEach(function (cell) {
        const playerContainer = cell.querySelector(".players");
        playerContainer.innerHTML = "";
    });

    players.forEach(function (position, index) {
        if (position === 0) return;

        const cell = [...cells].find(function (cell) {
            return Number(
                cell.querySelector(".cell-number").textContent
            ) === position;
        });

        if (cell) {
            const token = document.createElement("span");
            token.textContent = index === 0 ? "🔴" : "🔵";

            cell.querySelector(".players").appendChild(token);
        }
    });

    player1Position.textContent =
        "Position: " + players[0];

    player2Position.textContent =
        "Position: " + players[1];
}

// Roll dice
function rollDice() {
    if (gameOver) return;

    const roll = Math.floor(Math.random() * 6) + 1;

    dice.textContent = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][roll - 1];

    const oldPosition = players[currentPlayer];
    let newPosition = oldPosition + roll;

    gameMessage.textContent =
        `Player ${currentPlayer + 1} rolled ${roll}.`;

    // Player must land exactly on 100
    if (newPosition > 100) {
        gameMessage.textContent =
            "You need an exact number to reach 100!";
    } else {
        players[currentPlayer] = newPosition;

        // Check ladder
        if (ladders[newPosition]) {
            players[currentPlayer] = ladders[newPosition];

            gameMessage.textContent =
                `Great! You climbed a ladder to ${ladders[newPosition]}!`;
        }

        // Check snake
        else if (snakes[newPosition]) {
            players[currentPlayer] = snakes[newPosition];

            gameMessage.textContent =
                `Oops! A snake brought you down to ${snakes[newPosition]}!`;
        }
    }

    updatePlayers();

    // Check winner
    if (players[currentPlayer] === 100) {
        gameOver = true;

        turnMessage.textContent =
            `🎉 Player ${currentPlayer + 1} Wins!`;

        gameMessage.textContent =
            "Congratulations! You reached 100.";

        rollButton.disabled = true;
        return;
    }

    // Change turn
    currentPlayer = currentPlayer === 0 ? 1 : 0;

    turnMessage.textContent =
        `Player ${currentPlayer + 1}'s turn`;
}

// Restart game
function restartGame() {
    players = [0, 0];
    currentPlayer = 0;
    gameOver = false;

    dice.textContent = "🎲";
    turnMessage.textContent = "Player 1's turn";
    gameMessage.textContent = "Good luck!";

    rollButton.disabled = false;

    updatePlayers();
}

// Button events
rollButton.addEventListener("click", rollDice);
restartButton.addEventListener("click", restartGame);

// Start game
createBoard();
