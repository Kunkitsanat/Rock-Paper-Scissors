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


