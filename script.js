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



let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice , computerChoice){

    if(humanChoice == computerChoice){
        return "Tie!";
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

const boxbtn = document.createElement('div');
const rock_btn = document.createElement('button');
const paper_btn = document.createElement('button');
const sciss_btn = document.createElement('button');
const reset_btn = document.createElement('button');

rock_btn.textContent = 'Rock';
paper_btn.textContent = 'Paper';
sciss_btn.textContent = 'Scissor';

reset_btn.textContent = 'Play Again!';
reset_btn.style.display = 'none';

rock_btn.id= 'rock'
paper_btn.id = 'paper';
sciss_btn.id = 'scissor';

boxbtn.appendChild(rock_btn);
boxbtn.appendChild(paper_btn);
boxbtn.appendChild(sciss_btn);
document.body.appendChild(boxbtn);
document.body.appendChild(reset_btn)

const content = document.createElement('div');
document.body.appendChild(content);

boxbtn.addEventListener('click',(e) =>{
    if (e.target.tagName == "BUTTON"){
        content.textContent = "";
        const computerChoice = getComputerChoice();

        let result = playRound(e.target.id,computerChoice);
        content.textContent = `${result}\nHuman Score: ${humanScore}\nComputer Score: ${computerScore}`;
        if(humanScore == 5 || computerScore == 5){
            content.textContent = "Game end!";
            rock_btn.disabled = true;
            paper_btn.disabled = true;
            sciss_btn.disabled = true;
            reset_btn.style.display = 'block';
        }
        content.style.whiteSpace = 'pre-line';

    }
})

reset_btn.addEventListener('click',(e) =>{
    humanScore = 0;
    computerScore = 0;

    content.textContent = "";

    rock_btn.disabled = false;
    paper_btn.disabled =  false;
    sciss_btn.disabled =  false;

    reset_btn.style.display = 'none';
});

