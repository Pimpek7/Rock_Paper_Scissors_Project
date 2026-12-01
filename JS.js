function playGame(){

let computerChoice;
let humanChoice;
let humanScore = 0;
let computerScore = 0;



    function playRound(humanChoice, computerChoice){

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

    console.log(getComputerChoice(computerChoice));

    function getHumanChoice(){
        humanChoice = prompt("Choose your weapon!", "Rock, Paper, Scissors");
        return humanChoice;
    }

    console.log(getHumanChoice(humanChoice));

    humanChoice = humanChoice.toUpperCase();
    computerChoice = computerChoice.toUpperCase();

        if (humanChoice === computerChoice){
            console.log("It is a DRAW!");
        }
        else if(humanChoice === "ROCK" && computerChoice === "SCISSORS"){
            humanScore++;
            console.log("Congrats! You WON!");
        }
        else if(humanChoice === "SCISSORS" && computerChoice === "PAPER"){
            humanScore++;
            console.log("Congrats! You WON!");
        }
        else if(humanChoice === "PAPER" && computerChoice === "ROCK"){
            humanScore++;
            console.log("Congrats! You WON!");
        }
        else if(computerChoice === "ROCK" && humanChoice === "SCISSORS"){
            computerScore++;
            console.log("You lose! Computer beats you...");
        }
        else if(computerChoice === "SCISSORS" && humanChoice === "PAPER"){
            computerScore++;
            console.log("You lose! Computer beats you...");
        }
        else{
            computerScore++;
            console.log("You lose! Computer beats you...");
        }
        console.log("Score: Human - " + humanScore + " Computer - " + computerScore);
    }
    
    for (let numberOfGames = 0; numberOfGames < 5; numberOfGames++){
        playRound(humanChoice, computerChoice);
    }
}

playGame();