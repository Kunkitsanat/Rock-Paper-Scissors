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

    if (humanChoice == "rock" && computerChoice == "paper"){
        console.log("You Lose! Paper beats Rock.");
        computerScore++;
    }
    else if(humanChoice == "rock" && computerChoice == "scissor"){
        console.log("You Win! Rock beats Scissor.");
        humanScore++;
    }
    else if(humanChoice == "paper" && computerChoice == "rock"){
        console.log("You Win! Paper beats Rock.");
        humanScore++;
    }
    else if(humanChoice == "paper" && computerChoice == "scissor"){
        console.log("You Lose! Scissor beats Paper.");
        computerScore++;
    }
    else if(humanChoice == "scissor" && computerChoice == "rock"){
        console.log("You Lose! Rock beats Scissor.");
        computerScore++;
    }
    else if(humanChoice == "scissor" && computerChoice == "paper"){
        console.log("You Win! Scissor beats Paper.");
        humanScore++;
    }
}

