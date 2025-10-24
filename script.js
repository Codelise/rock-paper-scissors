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

const getHumanChoice = () => {
  let humanChoice = prompt(
    "Choose between Rock, Paper or Scissors: "
  ).toLowerCase();
  return humanChoice;
};

const playGame = () => {
  let humanScore = 0;
  let computerScore = 0;
  const playRound = (humanChoice, computerChoice) => {
    if (computerChoice === "rock" && humanChoice === "rock") {
      return "Tie";
    } else if (computerChoice === "rock" && humanChoice === "paper") {
      humanScore++;
      return "Player wins";
    } else if (computerChoice === "rock" && humanChoice === "scissor") {
      computerScore++;
      return "Computer wins";
    } else if (humanChoice === "rock" && computerChoice === "paper") {
      computerScore++;
      return "Computer wins";
    } else if (humanChoice === "paper" && computerChoice === "paper") {
      return "Tie";
    } else if (humanChoice === "scissor" && computerChoice === "paper") {
      humanScore++;
      return "Player wins";
    } else if (humanChoice === "rock" && computerChoice === "scissor") {
      humanScore++;
      return "Player wins";
    } else if (humanChoice === "paper" && computerChoice === "scissor") {
      computerScore++;
      return "Computer Wins";
    } else if (humanChoice === "scissor" && computerChoice === "scissor") {
      return "Tie";
    } else {
      console.log("Please choose between the given options");
    }
  };

  for (let i = 0; i < 5; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    console.log(playRound(humanSelection, computerSelection));

    console.log(`Round ${i + 1}:`);
    console.log(`Player chose: ${humanSelection}`);
    console.log(`Computer chose: ${computerSelection}`);

    const result = playRound(humanSelection, computerSelection);
    console.log(`Result: ${result}`);
    console.log(`Player Score: ${humanScore}`);
    console.log(`Computer Score: ${computerScore}`);
    console.log("-------------------");
  }

  if (computerScore > humanScore) {
    console.log("Computer is the Winner!");
  } else if (computerScore < humanScore) {
    console.log("Player is the winner!");
  } else {
    console.log("Tie");
  }
};

playGame();
