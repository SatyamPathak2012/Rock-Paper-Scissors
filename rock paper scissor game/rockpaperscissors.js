let message = document.querySelector("#msg")
let comp_score = document.querySelector(".comp-score")
let user_score = document.querySelector(".player-score")
console.log(message);

let userscore = 0;
let compscore = 0;

let choices = document.querySelectorAll(".choice");

let genCompChoice = () => {
    let options = ["rock", "paper", "scissors"]
    let randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx];
}

let playGame = (userChoice) => {
    console.log("User Choice = ", userChoice);
    let compChoice = genCompChoice();
    console.log("Computer choice = ", compChoice)

    if(userChoice === compChoice){
        message.innerHTML = `Computer chose ${compChoice} <br> Both chose same choice <br> Game Draw`;
        message.style.backgroundColor = "black";
        message.style.border = "1px solid black";
    }else if(userChoice === "rock" && compChoice === "paper"){
        message.innerHTML = `Computer chose ${compChoice} <br> Paper beats Rock <br> Computer Won`;
        compscore++;
        comp_score.innerHTML = compscore;
        message.style.backgroundColor = "Red";
        message.style.border = "1px solid Red";
    }else if(userChoice === "paper" && compChoice === "rock"){
        message.innerHTML = `Computer chose ${compChoice} <br> Paper beats Rock <br> Player Won`;
        userscore++;
        user_score.innerHTML = userscore;
        message.style.backgroundColor = "Green";
        message.style.border = "1px solid Green";
    }else if(userChoice === "paper" && compChoice === "scissors"){
        message.innerHTML = `Computer chose ${compChoice} <br> Scissors beats Paper <br> Computer Won`;
        compscore++;
        comp_score.innerHTML = compscore;
        message.style.backgroundColor = "Red";
        message.style.border = "1px solid Red";
    }else if(userChoice === "scissors" && compChoice === "paper"){
        message.innerHTML = `Computer chose ${compChoice} <br> Scissors beats paper <br> Player Won`;
        userscore++;
        user_score.innerHTML = userscore;
        message.style.backgroundColor = "Green";
        message.style.border = "1px solid Green";
    }else if(userChoice === "rock" && compChoice === "scissors"){
        message.innerHTML = `Computer chose ${compChoice} <br> Rock beats Paper <br> Player Won`;
        userscore++;
        user_score.innerHTML = userscore;
        message.style.backgroundColor = "Green";
        message.style.border = "1px solid Green";
    }else if(userChoice === "scissors" && compChoice === "rock"){
        message.innerHTML = `Computer chose ${compChoice} <br> Rock beats Paper <br> Computer Won`;
        compscore++;
        comp_score.innerHTML = compscore;
        message.style.backgroundColor = "Red";
        message.style.border = "1px solid Red";
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        let userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})

