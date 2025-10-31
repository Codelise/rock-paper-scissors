const getComputerChoice = () => {
  let computerChoice = Math.floor(Math.random() * 3);

  if (computerChoice === 0) {
    return "rock";
  } else if (computerChoice === 1) {
    return "paper";
  } else if (computerChoice === 2) {
    return "scissor";
  } else {
    return "null";
  }
};

// const getHumanChoice = () => {
//   let humanChoice = prompt(
//     "Choose between Rock, Paper or Scissors: "
//   ).toLowerCase();
//   humanChoice;
// };

const playGame = () => {
  let humanScore = 0;
  let computerScore = 0;
  const maxScore = 5;
  let gameOver = false;

  const rockBtn = document.querySelector("#rock");
  const paperBtn = document.querySelector("#paper");
  const scissorBtn = document.querySelector("#scissor");
  const displayResult = document.querySelector(".display-result");
  const h2Result = document.createElement("h2");
  const pScore = document.createElement("p");
  const winner = document.createElement("h1");
  displayResult.setAttribute(
    "style",
    "border: 2px solid black; height: 10rem;"
  );

  displayResult.appendChild(h2Result);
  displayResult.appendChild(pScore);
  displayResult.appendChild(winner);

  pScore.textContent = `Player: ${humanScore} | Computer ${computerScore}`;
  winner.textContent = "";
  const playRound = (humanChoice, computerChoice) => {
    if (gameOver) return;

    let resultText = "";

    if (computerChoice === "rock" && humanChoice === "rock") {
      resultText = "Tie";
    } else if (computerChoice === "rock" && humanChoice === "paper") {
      humanScore++;
      resultText = "Player wins";
    } else if (computerChoice === "rock" && humanChoice === "scissor") {
      computerScore++;
      resultText = "Computer Wins";
    } else if (humanChoice === "rock" && computerChoice === "paper") {
      computerScore++;
      resultText = "Computer wins";
    } else if (humanChoice === "paper" && computerChoice === "paper") {
      resultText = "Tie";
    } else if (humanChoice === "scissor" && computerChoice === "paper") {
      humanScore++;
      resultText = "Player wins";
    } else if (humanChoice === "rock" && computerChoice === "scissor") {
      humanScore++;
      resultText = "Player wins";
    } else if (humanChoice === "paper" && computerChoice === "scissor") {
      computerScore++;
      resultText = "Computer wins";
    } else if (humanChoice === "scissor" && computerChoice === "scissor") {
      resultText = "Tie";
    } else {
      resultText = "Please choose between the given options";
    }

    h2Result.textContent = resultText;
    pScore.textContent = `Player Score: ${humanScore} | Computer Score: ${computerScore}`;

    if (humanScore >= maxScore) {
      winner.textContent = "Player is the Winner!";
      h2Result.textContent = "GAME OVER";
      gameOver = true;
    } else if (computerScore >= maxScore) {
      h2Result.textContent = "GAME OVER";
      winner.textContent = "Computer is the Winner!";
      gameOver = true;
    }
  };

  rockBtn.addEventListener("click", (humanChoice) => {
    humanChoice = playRound("rock", getComputerChoice());
    console.log(humanChoice);
  });

  paperBtn.addEventListener("click", (humanChoice) => {
    humanChoice = playRound("paper", getComputerChoice());
    console.log(humanChoice);
  });

  scissorBtn.addEventListener("click", (humanChoice) => {
    humanChoice = playRound("scissor", getComputerChoice());
    console.log(humanChoice);
  });

  // if (computerScore > humanScore) {
  //   winnerResult.textContent = "Computer is the Winner!";
  //   displayScore.textContent = computerScore;
  //   console.log("Computer is the Winner!");
  // } else if (computerScore < humanScore) {
  //   winnerResult.textContent = "Player is the winner!";
  //   displayScore.textContent = humanScore;
  //   console.log("Player is the winner!");
  // } else {
  //   winnerResult.textContent = "It's a Tie!";
  //   console.log("Tie");
  // }

  // for (let i = 0; i < 5; i++) {
  //   const humanSelection = getHumanChoice();
  //   const computerSelection = getComputerChoice();
  //   console.log(playRound(humanSelection, computerSelection));

  //   console.log(`Round ${i + 1}:`);
  //   console.log(`Player chose: ${humanSelection}`);
  //   console.log(`Computer chose: ${computerSelection}`);

  //   const result = playRound(humanSelection, computerSelection);
  //   console.log(`Result: ${result}`);
  //   console.log(`Player Score: ${humanScore}`);
  //   console.log(`Computer Score: ${computerScore}`);
  //   console.log("-------------------");
  // }

  // const winnerResult = document.createElement("p");
  // const displayScore = document.createElement("h2");

  // displayResult.appendChild(winnerResult);
  // displayResult.appendChild(displayScore);
};

playGame();
