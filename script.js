function getComputerChoice(){
    let x = Math.floor(Math.random() * (3)+0);
    if (x == 0){
        return "rock";
    }
    else if(x == 1){
        return "paper";
    }
    else {
        return "scissor";
    }

}


function getHumanChoice(){
    let answer = prompt("Rock Paper Scissor! : ");
    return answer;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice , computerChoice){

    if(humanChoice == computerChoice){
        return "tie";
    }

    else if (humanChoice == "rock" && computerChoice == "paper"){
        computerScore++;
        return "You Lose! Paper beats Rock.";
    }
    else if(humanChoice == "rock" && computerChoice == "scissor"){
        humanScore++;
        return "You Win! Rock beats Scissor."
    }
    else if(humanChoice == "paper" && computerChoice == "rock"){
        humanScore++;
        return "You Win! Paper beats Rock.";
    }
    else if(humanChoice == "paper" && computerChoice == "scissor"){
        computerScore++;
        return "You Lose! Scissor beats Paper.";
    }
    else if(humanChoice == "scissor" && computerChoice == "rock"){
        computerScore++;
        return "You Lose! Rock beats Scissor.";
    }
    else if(humanChoice == "scissor" && computerChoice == "paper"){
        humanScore++;
        return "You Win! Scissor beats Paper.";
    }
}


function playGame(){
    let round = 1;

    while(round <= 5){
        let human = getHumanChoice().toLowerCase();
        let computer = getComputerChoice();
        let result = playRound(human,computer);
        while(result == "tie"){
            console.log("tie play again!");
            human = getHumanChoice().toLowerCase();
            computer = getComputerChoice();
            result = playRound(human,computer);
        }
        console.log(result);
        console.log("Human Score: ",humanScore);
        console.log("Computer Score: ",computerScore);
        round++;
    }

    if(humanScore >= computerScore){
        console.log("You Win!");
    }
    else{
        console.log("Noob!");
    }
    console.log("Game End!");
}

playGame();
