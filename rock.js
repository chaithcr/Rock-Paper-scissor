const rockbutton = document.getElementById("rock");
const paperbutton = document.getElementById("paper");
const scissorbutton = document.getElementById("scissor");
const result = document.getElementById("result");
const score = document.getElementById("score");

let playerScore = 0;
let computerScore = 0;

const choices = ["rock", "paper", "scissor"];

// add event listeners to all choice buttons
document.querySelectorAll(".choice button").forEach(btn => {
    btn.addEventListener("click", function () {
        let playerChoice = this.id;
        let computerChoice = choices[Math.floor(Math.random() * choices.length)];

        let resultMessage = determineWinner(playerChoice, computerChoice);

        result.innerText = `Your choice: ${playerChoice} | Computer choice: ${computerChoice}\n${resultMessage}`;
        score.innerText = `Player score: ${playerScore} | Computer score: ${computerScore}`;
    });
});

function determineWinner(player, computer) {
    if (player === computer) {
        return "It's a tie!";
    } else if (
        (player === "rock" && computer === "scissor") ||
        (player === "scissor" && computer === "paper") ||
        (player === "paper" && computer === "rock")
    ) {
        playerScore++;
        return "You win!";
    } else {
        computerScore++;
        return "Computer wins!";
    }
}
