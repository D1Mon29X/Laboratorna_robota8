let name = prompt("Введи ім’я:");

while (!name || name.trim().length < 2) {
  name = prompt("Ім’я некоректне. Введи ще раз:");
}

document.getElementById("playerName").innerText = `${name}, погнали!`;

let playerScore = 0;
let computerScore = 0;

const playerNum = document.getElementById("playerNum");
const computerNum = document.getElementById("computerNum");
const playerScoreEl = document.getElementById("playerScore");
const computerScoreEl = document.getElementById("computerScore");
const message = document.getElementById("message");
const playBtn = document.getElementById("playBtn");

playBtn.addEventListener("click", () => {
  const p = Math.floor(Math.random() * 10) + 1;
  const c = Math.floor(Math.random() * 10) + 1;

  playerNum.textContent = p;
  computerNum.textContent = c;

  if (p > c) {
    playerScore++;
    message.textContent = "Ти виграв раунд!";
  } else if (c > p) {
    computerScore++;
    message.textContent = "Комп’ютер взяв раунд!";
  } else {
    message.textContent = "Нічия!";
  }

  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;

  if (playerScore === 3) {
    message.textContent = `${name} переміг гру!`;
    playBtn.disabled = true;
  }

  if (computerScore === 3) {
    message.textContent = `Комп’ютер переміг!`;
    playBtn.disabled = true;
  }
});
