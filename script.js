// DOM Elements
const gameBoard = document.getElementById("gameBoard");
const restartButton = document.getElementById("restart");
const movesLeftSpan = document.getElementById("movesLeft");
const gameStatus = document.getElementById("gameStatus");

// Array of card pairs (emojis)
const cardsArray = ["🐶", "🐶", "🐱", "🐱", "🐭", "🐭", "🐹", "🐹", "🦊", "🦊", "🐻", "🐻"];

// Game state variables
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 15;
let matchedPairs = 0;

// Shuffle the cards using Fisher-Yates algorithm
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Create game board with shuffled cards
function createBoard() {
    const shuffled = shuffle([...cardsArray]);
    gameBoard.innerHTML = "";
    matchedPairs = 0;
    moves = 15;
    updateMoves();
    gameStatus.textContent = "";

    shuffled.forEach((icon) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
      <div class="front">${icon}</div>
      <div class="back"></div>
    `;
        card.addEventListener("click", handleFlip);
        gameBoard.appendChild(card);
    });
}

// Update move counter display
function updateMoves() {
    movesLeftSpan.textContent = `Moves Left: ${moves}`;
}

// Handle card flipping
function handleFlip() {
    if (lockBoard || this.classList.contains("flipped")) return;
    this.classList.add("flipped");

    if (!firstCard) {
        firstCard = this;
        return;
    }

    secondCard = this;
    moves--;
    updateMoves();
    checkMatch();
}

// Check if flipped cards match
function checkMatch() {
    const isMatch =
        firstCard.querySelector(".front").textContent ===
        secondCard.querySelector(".front").textContent;

    if (isMatch) {
        matchedPairs++;
        firstCard.removeEventListener("click", handleFlip);
        secondCard.removeEventListener("click", handleFlip);
        resetTurn();

        if (matchedPairs === cardsArray.length / 2) {
            gameStatus.textContent = "🎉 You Won!";
        }
    } else {
        lockBoard = true;
        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");
            resetTurn();
        }, 1000);
    }

    if (moves === 0 && matchedPairs < cardsArray.length / 2) {
        gameStatus.textContent = "😢 Game Over! Try Again.";
        disableAllCards();
    }
}

// Disable all cards (used when game is lost)
function disableAllCards() {
    document.querySelectorAll(".card").forEach((card) => {
        card.removeEventListener("click", handleFlip);
    });
}

// Reset turn state
function resetTurn() {
    [firstCard, secondCard] = [null, null];
    lockBoard = false;
}

// Event listeners
restartButton.addEventListener("click", createBoard);
window.addEventListener("load", createBoard);
