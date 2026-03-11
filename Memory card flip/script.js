const board = document.getElementById("board");
const stats = document.getElementById("moves");
const timer = document.getElementById("timer");
const restartBtn = document.getElementById("restart");
const popup = document.getElementById("popup");
const popupMsg = document.getElementById("popup-message");

let moves = 0, maxMoves = 0, pairs = 0, totalPairs = 0;
let firstCard = null, secondCard = null, lockBoard = false;
let seconds = 0, timerInterval = null;

const EMOJIS = ["🍎","🍌","🍇","🍉","🍒","🍍","🥝","🍑","🥥","🍋","🍓","🍈"];

function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

function updateStats() {
  stats.textContent = `Moves: ${moves} / ${maxMoves}`;
}

function updateTimer() {
  timer.textContent = `Time: ${seconds}s`;
}

function startTimer() {
  timerInterval = setInterval(() => {
    seconds++;
    updateTimer();
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function cardTemplate(emoji, id) {
  return `<div class="card" data-id="${id}" data-emoji="${emoji}">?</div>`;
}

function startGame(numCards) {
  stopTimer(); seconds = 0; updateTimer();
  moves = 0; pairs = 0;
  firstCard = secondCard = null; lockBoard = false;
  totalPairs = numCards / 2;

  if(numCards === 8){ maxMoves = 8; board.setAttribute("data-mode","easy"); }
  if(numCards === 12){ maxMoves = 12; board.setAttribute("data-mode","hard"); }

  updateStats();

  let chosen = EMOJIS.slice(0,totalPairs);
  let cards = shuffleArray(chosen.concat(chosen));

  board.innerHTML = cards.map((c,i)=>cardTemplate(c,i)).join("");
  board.querySelectorAll(".card").forEach(el =>
    el.addEventListener("click", onCardClick)
  );
}

function onCardClick(e) {
  if(lockBoard) return;
  const card = e.target;
  if(card === firstCard || card.classList.contains("matched")) return;

  card.textContent = card.dataset.emoji;
  card.classList.add("flip");

  if(!firstCard) {
    firstCard = card;
    if(!timerInterval) startTimer();
    return;
  }
  secondCard = card;
  checkMatch();
}

function checkMatch() {
  moves++;
  updateStats();

  if(firstCard.dataset.emoji === secondCard.dataset.emoji) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    pairs++;
    resetSelection();
    if(pairs === totalPairs) {
      stopTimer();
      setTimeout(()=>showPopup("🎉 You Win!"), 500);
    }
  } else {
    lockBoard = true;
    setTimeout(()=>{
      firstCard.textContent = "?";
      secondCard.textContent = "?";
      firstCard.classList.remove("flip");
      secondCard.classList.remove("flip");
      resetSelection();
    }, 800);
  }

  if(moves >= maxMoves && pairs < totalPairs) {
    stopTimer();
    setTimeout(()=>showPopup("❌ You Lose!"), 500);
  }
}

function resetSelection() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

function showPopup(message) {
  popupMsg.textContent = message;
  popup.classList.remove("hidden");
}

restartBtn.addEventListener("click", ()=> {
  const params = new URLSearchParams(window.location.search);
  const mode = params.get("mode");
  if(mode === "easy") startGame(8);
  if(mode === "hard") startGame(12);
});

const params = new URLSearchParams(window.location.search);
const mode = params.get("mode");
if(mode === "easy") startGame(8);
if(mode === "hard") startGame(12);
