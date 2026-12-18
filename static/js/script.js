let player1 = ''
let player2 = ''
let currentPlayer = 'X'
let gameStarted = false
let gameOver = false
let board = ['','','','','','','','','']
let statusText = document.querySelector('#status-text')
const winningPatterns = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]

function startGame() {
    player1 = document.querySelector('#input1').value.trim()
    player2 = document.querySelector('#input2').value.trim()

    if(!checkFillInputs(player1, player2)) return
    if(ClickStart(player1, player2))
    return
}

function checkFillInputs(p1, p2) {
  if (!p1 || !p2) return !(statusText.textContent = "Please enter both player's names!")
  return true
}

function ClickStart(p1, p2) {
    document.getElementById("input1").style.display = "none"
    document.getElementById("input2").style.display = "none"
    document.querySelector(".players-name button").style.display = "none"
    document.getElementById("player1-name").innerText = p1
    document.getElementById("player2-name").innerText = p2
    document.getElementById("player1-name").style.display = "inline"
    document.getElementById("player2-name").style.display = "inline"
    document.getElementById("vs-text").style.display = "inline"
    gameStarted = true
    statusText.textContent = p1 + "'s turn [ X ]"
    return
}

function clickCell(id) {
    if(checkGameStartedOrGameOver()) return
    let currentCell = document.getElementById(id)
    let index = Number(id.substring(1)) -1
    if (board[index] !== "") return
    checkCurrentPlayer(index,currentCell)
    if(checkWinner())return
    checkDraw()
}

function checkGameStartedOrGameOver() {
    if (!gameStarted || gameOver) return true
    return false
}

function checkCurrentPlayer(i,cc) {
    board[i] = currentPlayer

    if (currentPlayer === 'X') {
        cc.setAttribute('src','./static/img/x-img.png')
    } else {
        cc.setAttribute('src', './static/img/o-img.png')
    }
    
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X'
    let currentName = currentPlayer === 'X' ? player1 : player2
    statusText.textContent = currentName + "'s Turn " + '[ ' + currentPlayer + ' ]'
}

function checkWinner() {
    for (let [a, b, c] of winningPatterns) {
        if (board[a] !== '' && board[a] === board[b] && board[b] == board[c]) {
            let winner = board[a] === 'X' ? player1 : player2
            statusText.textContent = winner + ' Wins'
            gameOver = true
            return true
        }
    }
    return false
}

function checkDraw() {
    if (!board.includes('')){
        statusText.textContent = "It's a Draw"
        gameOver = true
    }
    return
}

function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""]
    currentPlayer = 'X'
    gameOver = false

    let cells = document.querySelectorAll(".row img")

    cells.forEach((c)=> c.setAttribute('src', './static/img/cell-bg.png'))

    if (gameStarted) {
        statusText.textContent = player1 + "'s Turn [X]"
    } else
        statusText.textContent = "Enter player's name to start"
}