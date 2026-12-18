
let player1 = "";
let player2 = "";

let currentPlayer = "X";

let gameStarted = false;
let gameOver = false;

let board = ["", "", "", "", "", "", "", "", ""];

function saveGameDetails() {

    player1 = document.getElementById("input1").value.trim();
    player2 = document.getElementById("input2").value.trim();

    if (player1 === "" || player2 === "") {
        alert("Please enter both player names!");
        return;
    }

    // Hide input fields
    document.getElementById("input1").style.display = "none";
    document.getElementById("input2").style.display = "none";

    // Hide start button
    document.querySelector(".players-name button").style.display = "none";

    // Display player names
    document.getElementById("player1-name").innerText = player1;
    document.getElementById("player2-name").innerText = player2;

    document.getElementById("player1-name").style.display = "inline";
    document.getElementById("player2-name").style.display = "inline";

    document.getElementById("vs-text").style.display = "inline";

    gameStarted = true;

    document.getElementById("turn").innerText = player1 + "'s turn (X)";
}


function clickCell(id) {

    if (!gameStarted || gameOver) {
        return;
    }

    let cell = document.getElementById(id);

    let index = Number(id.substring(1)) - 1;

    // Prevent clicking an already filled cell
    if (board[index] !== "") {
        return;
    }

    // Save current move
    board[index] = currentPlayer;

    // Display X or O image
    if (currentPlayer === "X") {
        cell.src = "./static/img/x-img.png";
    } else {
        cell.src = "./static/img/o-img.png";
    }

    // Check winner
    if (checkWinner()) {

        let winner = currentPlayer === "X" ? player1 : player2;

        document.getElementById("turn").innerText =
            winner + " wins! 🎉";

        gameOver = true;
        return;
    }

    // Check draw
    if (!board.includes("")) {

        document.getElementById("turn").innerText = "It's a draw!";

        gameOver = true;
        return;
    }

    // Change player
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    let currentName = currentPlayer === "X" ? player1 : player2;

    document.getElementById("turn").innerText =
        currentName + "'s turn (" + currentPlayer + ")";
}


function checkWinner() {

    let winningPatterns = [

        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]

    ];

    return winningPatterns.some(pattern => {

        let [a, b, c] = pattern;

        return (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        );

    });

}


function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";
    gameOver = false;

    let cells = document.querySelectorAll(".row img");

    cells.forEach(cell => {
        cell.src = "./static/img/cell-bg.png";
    });

    if (gameStarted) {
        document.getElementById("turn").innerText =
            player1 + "'s turn (X)";
    } else {
        document.getElementById("turn").innerText =
            "Enter player names to start";
    }

}
