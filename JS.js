function getComputerChoice(){
    let choice;
    let number = Math.random() * 100;
    if (number < 66 && number > 33){
        choice = "Rock";
    }
    else if (number <= 33){
        choice = "Paper";
    }
    else {
        choice = "Scissors";
    }
    return choice;
}
console.log(getComputerChoice());

function getHumanChoice(){
    let humanChoice;
    humanChoice = prompt("Choose your weapon!", "Rock, Paper, Scissors");
    return humanChoice;
}
console.log(getHumanChoice());