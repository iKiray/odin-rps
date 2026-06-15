//2.(3)chaning console.log results to DOM methods
const scoreDiv = document.getElementById("score");
const resultsDiv = document.getElementById("results");

//2.(2)game buttons event listeners
const rockBtn = document.getElementById("rockBtn");
const paperBtn = document.getElementById("paperBtn");
const scissorBtn = document.getElementById("scissorBtn");
rockBtn.addEventListener("click", () => playRound("rock"));
paperBtn.addEventListener("click", () => playRound("paper"));
scissorBtn.addEventListener("click", () => playRound("scissor"));

let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let ranNum = Math.random() * 10;
    let fixNum = ranNum.toFixed(0);
    let parseNum = parseFloat(fixNum);

    if (parseNum <= 3) {
        return "rock";
    } else if (parseNum > 3 && parseNum <= 6) {
        return "paper";
    } else {
        return "scissor";
    }
}

//refactoring by:
//remove top level playGame function.
//old humanChoice function is removed.
//getComputerChoice internally in playRound.
//it displays the score internally.
//it checks for 5 wins internally as well.
//changed console.logs to resultsDiv.
function playRound(humanChoice) {
    const computerChoice = getComputerChoice();

    if ((humanChoice == "rock" && computerChoice == "rock") || (humanChoice == "paper" && computerChoice == "paper") || (humanChoice == "scissor" && computerChoice == "scissor")) {
        resultsDiv.textContent = "Draw!"
    } else if ((humanChoice == "rock" && computerChoice == "scissor") || (humanChoice == "paper" && computerChoice == "rock") || (humanChoice == "scissor" && computerChoice == "paper")) {
        resultsDiv.textContent = "You win! " + humanChoice + " beats " + computerChoice;
        humanScore++;
    } else {
        resultsDiv.textContent = "You lose! " + computerChoice + " beats " + humanChoice;
        computerScore++;
    }

    scoreDiv.textContent = "your score: " + humanScore + " | computer score: " + computerScore;

    if (humanScore === 5) {
        resultsDiv.textContent = "You won the game!";
        humanScore = 0;
        computerScore = 0;
    } else if (computerScore === 5) {
        resultsDiv.textContent = "You lost the game!";
        humanScore = 0;
        computerScore = 0;
    }
}