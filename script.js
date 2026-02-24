const board = document.getElementById("gameBoard");
const matchedList = document.getElementById("matchedList");
const timerDisplay = document.getElementById("timer");
const restartBtn = document.getElementById("restartBtn");
const themeSelector = document.getElementById("themeSelector");

const images = ["🍎","🍌","🍇","🍓","🍉","🥝","🍒","🍍","🥥","🍑","🥑","🌽"];
let cards = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;
let timer = 0;
let interval = null;

function startTimer() {
    interval = setInterval(() => {
        timer++;
        timerDisplay.textContent = `Tempo: ${timer}s`;
    }, 1000);
}
function stopTimer() {
    clearInterval(interval);
}
function createBoard() {
    board.innerHTML = "";
    matchedList.innerHTML = "";
    cards = [...images, ...images];
    cards.sort(() => 0.5 - Math.random());
    matchedPairs = 0;
    timer = 0;
    timerDisplay.textContent = "Tempo: 0s";

cards.forEach(image => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.image = image;

    const cardInner = document.createElement("div");
    cardInner.classList.add("card-inner");

    const cardFront = document.createElement("div");
    cardFront.classList.add("card-front");

    const cardBack = document.createElement("div");
    cardBack.classList.add("card-back");
    cardBack.textContent = image;

    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);
    card.appendChild(cardInner);

    card.addEventListener("click", flipCard);
    board.appendChild(card);
});
    stopTimer();
    startTimer();
}
function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;
    this.classList.add("flipped");
    if (!firstCard) {
        firstCard = this;
        return;
    }
    secondCard = this;
    checkMatch();
}
function checkMatch() {
    if (firstCard.dataset.image === secondCard.dataset.image) {
        firstCard.classList.add("match");
        secondCard.classList.add("match");
        addToMatched(firstCard.dataset.image);
        matchedPairs++;
        resetTurn();
        if (matchedPairs === images.length) {
            stopTimer();
            setTimeout(() => {
                alert(`🎉 Parabéns! Você venceu em ${timer} segundos!`);
            }, 500);
        }
    } else {
        firstCard.classList.add("wrong");
        secondCard.classList.add("wrong");
        lockBoard = true;
        setTimeout(() => {
            firstCard.classList.remove("flipped", "wrong");
            secondCard.classList.remove("flipped", "wrong");
            resetTurn();
        }, 1000);
    }
}
function addToMatched(image) {
    const li = document.createElement("li");
    li.textContent = image;
    matchedList.appendChild(li);
}
function resetTurn() {
    [firstCard, secondCard] = [null, null];
    lockBoard = false;
}
restartBtn.addEventListener("click", createBoard);
themeSelector.addEventListener("change", (e) => {
    if (e.target.value === "system") {
        document.body.removeAttribute("data-theme");
    } else { 
        document.body.setAttribute("data-theme", e.target.value);
    }
});
createBoard();