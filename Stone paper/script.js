const startPage = document.getElementById("start-page");
const gamePage = document.getElementById("game-page");
const startBtn = document.getElementById("start-btn");
const roundsSelect = document.getElementById("rounds");

const choices = document.querySelectorAll(".choice");
const resultText = document.querySelector(".result");
const playerScoreSpan = document.getElementById("player-score");
const computerScoreSpan = document.getElementById("computer-score");
const resetBtn = document.getElementById("reset-btn");
const returnBtn = document.getElementById("return-btn");
const playerBox = document.getElementById("player-box");
const computerBox = document.getElementById("computer-box");

const popup = document.getElementById("popup");
const popupMessage = document.getElementById("popup-message");
const popupClose = document.getElementById("popup-close");

let playerScore = 0, computerScore = 0, maxRounds = 7;
let difficulty = "easy"; 

const images = {
  stone: "images/rock.jpg",
  paper: "images/paper.png",
  scissors: "images/scissor.png"
};

startBtn.addEventListener("click", () => {
  maxRounds = parseInt(roundsSelect.value);

  difficulty = Math.random() < 0.5 ? "easy" : "hard";
  console.log("Game started in", difficulty.toUpperCase(), "mode"); // for debugging

  resetGame();
  startPage.classList.remove("active");
  gamePage.classList.add("active");
});

choices.forEach(choice => {
  choice.addEventListener("click", () => {
    if (isGameOver()) return;
    const playerChoice = choice.dataset.choice;
    const computerChoice = getComputerChoice(playerChoice);
    const winner = getWinner(playerChoice, computerChoice);
    showResult(winner, playerChoice, computerChoice);
    if (isGameOver()) {
      if (playerScore > computerScore) {
        showPopup(`🏆 You won Best of ${maxRounds}!`);
      } else if (computerScore > playerScore) {
        showPopup(`💻 Computer won Best of ${maxRounds}!`);
      } else {
        showPopup("🤝 It's a draw!");
      }
    }
  });
});

function getComputerChoice(playerChoice = null) {
  const options = ["stone","paper","scissors"];

  if (!playerChoice) {
    return options[Math.floor(Math.random()*3)];
  }

  if (difficulty === "easy") {
    if (Math.random() < 0.6) {
      if (playerChoice === "stone") return "scissors";
      if (playerChoice === "paper") return "stone";
      if (playerChoice === "scissors") return "paper";
    }
  } else if (difficulty === "hard") {
    if (Math.random() < 0.6) {
      if (playerChoice === "stone") return "paper";
      if (playerChoice === "paper") return "scissors";
      if (playerChoice === "scissors") return "stone";
    }
  }
  return options[Math.floor(Math.random()*3)];
}

function getWinner(p, c) {
  if (p === c) return "draw";
  if (
    (p==="stone" && c==="scissors") ||
    (p==="paper" && c==="stone") ||
    (p==="scissors" && c==="paper")
  ) return "player";
  return "computer";
}

function showResult(winner, player, computer) {
  playerBox.innerHTML = `<img src="${images[player]}" alt="${player}">`;
  computerBox.innerHTML = `<img src="${images[computer]}" alt="${computer}">`;

  if (winner === "draw") {
    resultText.textContent = `Draw! Both chose ${player}.`;
  } else if (winner === "player") {
    resultText.textContent = `You Win! ${player} beats ${computer}.`;
    playerScore++;
    playerScoreSpan.textContent = playerScore;
  } else {
    resultText.textContent = `You Lose! ${computer} beats ${player}.`;
    computerScore++;
    computerScoreSpan.textContent = computerScore;
  }
}

function isGameOver() {
  let neededWins = Math.ceil(maxRounds / 2);
  return playerScore >= neededWins || computerScore >= neededWins;
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  playerScoreSpan.textContent = 0;
  computerScoreSpan.textContent = 0;
  resultText.textContent = "Choose your move!";
  playerBox.textContent = "?";
  computerBox.textContent = "?";
}

function showPopup(message) {
  popupMessage.textContent = message;
  popup.style.display = "flex";
}

popupClose.addEventListener("click", () => {
  popup.style.display = "none";
});

resetBtn.addEventListener("click", resetGame);

returnBtn.addEventListener("click", () => {
  gamePage.classList.remove("active");
  startPage.classList.add("active");
  resetGame();
});
