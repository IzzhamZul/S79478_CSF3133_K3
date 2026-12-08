// ---------- Game state ----------
let gameStarted = false;   // becomes true after Start Game is clicked
let playerName = "";
let wins = 0;
let losses = 0;
let draws = 0;
let round = 0;
let results = [];          // stores "Win", "Lose" or "Draw" for every round

// ---------- Start the game ----------
function startGame() {
  playerName = document.getElementById("playerName").value.trim();

  // Stop if the name is empty
  if (playerName === "") {
    alert("Please enter your name.");
    return;
  }

  // Greet the player and show the start date and time
  document.getElementById("welcome").innerHTML = "Welcome, " + playerName + "!";
  document.getElementById("startTime").innerHTML = "Game started: " + new Date();
  gameStarted = true;
}

// ---------- Computer picks a random move ----------
function getComputerChoice() {
  let choices = ["rock", "paper", "scissors"];
  let index = Math.floor(Math.random() * 3);   // 0, 1 or 2
  return choices[index];
}

// ---------- Play one round ----------
function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  let computerChoice = getComputerChoice();
  let outcome;

  // Decide the winner: rock beats scissors, scissors beats paper, paper beats rock
  if (playerChoice === computerChoice) {
    outcome = "Draw";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    outcome = "Win";
  } else {
    outcome = "Lose";
  }

  // Show both choices
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";

  // Show the result in colour and update the score
  let resultEl = document.getElementById("result");
  if (outcome === "Win") {
    wins++;
    resultEl.innerHTML = "You win!";
    resultEl.style.color = "green";
  } else if (outcome === "Lose") {
    losses++;
    resultEl.innerHTML = "You lose!";
    resultEl.style.color = "red";
  } else {
    draws++;
    resultEl.innerHTML = "It's a draw!";
    resultEl.style.color = "grey";
  }
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Store the result and add a row to the history table
  results.push(outcome);
  round++;
  document.getElementById("historyBody").innerHTML +=
    "<tr><td>" + round + "</td><td>" + playerChoice + "</td><td>" +
    computerChoice + "</td><td>" + outcome + "</td></tr>";
}

// ---------- Summary of all rounds ----------
function showSummary() {
  let winCount = 0;

  // Count wins with a for loop
  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  let message;
  if (results.length === 0) {
    message = "No rounds played yet.";
  } else {
    let percent = Math.round((winCount / results.length) * 100);
    message = "You played " + results.length + " rounds and won " + percent + "%";
  }
  document.getElementById("summary").innerHTML = message;
}

// ---------- Reset everything ----------
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  round = 0;
  results = [];
  document.getElementById("wins").innerHTML = 0;
  document.getElementById("losses").innerHTML = 0;
  document.getElementById("draws").innerHTML = 0;
  document.getElementById("historyBody").innerHTML = "";   // clear history rows
  document.getElementById("result").innerHTML = "";        // clear result message
  document.getElementById("summary").innerHTML = "";
}