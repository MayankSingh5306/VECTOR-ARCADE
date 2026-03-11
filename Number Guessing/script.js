let secretNumber;
let attempts;
let maxAttempts = 0;
let gameOver = false;

function setDifficulty(level) {
  if (level === "easy") {
    maxAttempts = 12;
  } else if (level === "hard") {
    maxAttempts = 8;
  }
  startGame();
  showScreen("gameScreen");
}

function startGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1; 
  attempts = 0;
  gameOver = false;
  document.getElementById("message").textContent = "";
  document.getElementById("attempts").textContent = `Max Attempts: ${maxAttempts}`;
  document.getElementById("guessInput").value = "";
}

function checkGuess() {
  if (gameOver || maxAttempts === 0) return;

  const guess = parseInt(document.getElementById("guessInput").value);
  attempts++;

  if (isNaN(guess)) {
    document.getElementById("message").textContent = "⚠ Please enter a valid number!";
    return;
  }

  const difference = Math.abs(guess - secretNumber);

  if (guess === secretNumber) {
    document.getElementById("message").textContent = `🎉 Correct! The number was ${secretNumber}`;
    showPopup("🎉 You Win!", `You guessed it in ${attempts} attempts!`);
    gameOver = true;
  } else if (guess < secretNumber) {
    if (difference > 20) {
      document.getElementById("message").textContent = "⬇️ Very Low! Try higher.";
    } else {
      document.getElementById("message").textContent = "📉 Low! Try higher.";
    }
  } else {
    if (difference > 20) {
      document.getElementById("message").textContent = "⬆️ Very High! Try lower.";
    } else {
      document.getElementById("message").textContent = "📈 High! Try lower.";
    }
  }

  document.getElementById("attempts").textContent = `Attempt: ${attempts} / ${maxAttempts}`;

  if (attempts >= maxAttempts && !gameOver) {
    document.getElementById("message").textContent = `❌ Game Over! The number was ${secretNumber}`;
    showPopup("❌ Game Over", `The correct number was ${secretNumber}`);
    gameOver = true;
  }
}

function resetGame() {
  if (maxAttempts === 0) {
    document.getElementById("message").textContent = "⚠ Please choose a difficulty first!";
    return;
  }
  startGame();
}

function backToMenu() {
  showScreen("menuScreen");
}

function showScreen(screenId) {
  document.getElementById("menuScreen").classList.remove("active");
  document.getElementById("gameScreen").classList.remove("active");
  document.getElementById(screenId).classList.add("active");
}

//Popup functions
function showPopup(title, message) {
  document.getElementById("popupTitle").textContent = title;
  document.getElementById("popupMessage").textContent = message;
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}
