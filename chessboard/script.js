
const container = document.getElementById("chess-container");

// Main page styling using JavaScript
Object.assign(document.body.style, {
    margin: "0",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#1e293b",
    fontFamily: "Arial, sans-serif"
});

// Container styling
Object.assign(container.style, {
    textAlign: "center",
    padding: "20px"
});

// Heading
const heading = document.createElement("h1");
heading.textContent = "♟ Chessboard";

Object.assign(heading.style, {
    color: "white",
    marginBottom: "20px",
    fontSize: "32px"
});

container.appendChild(heading);

// Chessboard
const board = document.createElement("div");

Object.assign(board.style, {
    display: "grid",
    gridTemplateColumns: "repeat(8, 1fr)",
    width: "min(80vw, 560px)",
    aspectRatio: "1 / 1",
    border: "8px solid #5b3924",
    boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
});

container.appendChild(board);

// Chess pieces
const pieces = [
    ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
    ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
    ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"]
];

// Create 64 squares dynamically
for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {

        const square = document.createElement("div");

        // Alternate square colors
        const isLight = (row + col) % 2 === 0;

        square.style.backgroundColor = isLight
            ? "#f0d9b5"
            : "#b58863";

        Object.assign(square.style, {
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            fontSize: "clamp(22px, 7vw, 52px)",
            cursor: "pointer",
            userSelect: "none",
            aspectRatio: "1 / 1"
        });

        // Add chess piece
        square.textContent = pieces[row][col];

        // Piece colors
        if (row < 2) {
            square.style.color = "#222";
            square.style.textShadow =
                "1px 1px 2px white";
        } else if (row > 5) {
            square.style.color = "#fff";
            square.style.textShadow =
                "1px 1px 2px black";
        }

        // Add coordinates
        if (row === 7) {
            const fileLabel = document.createElement("span");
            fileLabel.textContent = "ABCDEFGH"[col];

            Object.assign(fileLabel.style, {
                position: "absolute",
                bottom: "2px",
                right: "4px",
                fontSize: "12px",
                fontWeight: "bold",
                color: isLight ? "#b58863" : "#f0d9b5"
            });

            square.appendChild(fileLabel);
        }

        if (col === 0) {
            const rankLabel = document.createElement("span");
            rankLabel.textContent = 8 - row;

            Object.assign(rankLabel.style, {
                position: "absolute",
                top: "2px",
                left: "4px",
                fontSize: "12px",
                fontWeight: "bold",
                color: isLight ? "#b58863" : "#f0d9b5"
            });

            square.appendChild(rankLabel);
        }

        // Hover effect
        square.addEventListener("mouseenter", function () {
            square.style.outline = "3px solid #facc15";
            square.style.outlineOffset = "-3px";
        });

        square.addEventListener("mouseleave", function () {
            square.style.outline = "none";
        });

        // Click effect
        square.addEventListener("click", function () {
            square.style.boxShadow =
                "inset 0 0 0 4px #22c55e";

            setTimeout(() => {
                square.style.boxShadow = "none";
            }, 300);
        });

        board.appendChild(square);
    }
}
