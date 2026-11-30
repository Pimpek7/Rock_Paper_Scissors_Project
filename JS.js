let computerChoice;
let humanChoice;

function getComputerChoice(){
    let number = Math.random() * 100;
    if (number < 66 && number > 33){
        computerChoice = "Rock";
    }
    else if (number <= 33){
        computerChoice = "Paper";
    }
    else {
        computerChoice = "Scissors";
    }
    return computerChoice;
}
console.log(getComputerChoice());

function getHumanChoice(){
    humanChoice = prompt("Choose your weapon!", "Rock, Paper, Scissors");
    return humanChoice;
}
console.log(getHumanChoice());

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toUpperCase();
    computerChoice = computerChoice.toUpperCase();

    if (humanChoice === computerChoice){
        console.log("It is a DRAW!");
    }
    else if(humanChoice === "ROCK" && computerChoice === "SCISSORS"){
        console.log("Congrats! You WON!");
    }
    else if(humanChoice === "SCISSORS" && computerChoice === "PAPER"){
        console.log("Congrats! You WON!");
    }
    else if(humanChoice === "PAPER" && computerChoice === "ROCK"){
        console.log("Congrats! You WON!");
    }
    else if(computerChoice === "ROCK" && humanChoice === "SCISSORS"){
        console.log("You lose! Computer beats you...");
    }
    else if(computerChoice === "SCISSORS" && humanChoice === "PAPER"){
        console.log("You lose! Computer beats you...");
    }
    else if(computerChoice === "PAPER" && humanChoice === "ROCK"){
        console.log("You lose! Computer beats you...");
    }
}
playRound(humanChoice, computerChoice);