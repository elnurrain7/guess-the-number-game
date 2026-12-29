// Random number between 1 and 10
let randomNumber = Math.floor(Math.random() * 10) + 1;

// Game variables
let attempts = 0;
let score = 100;

// Select HTML elements
const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");

const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");
const scoreText = document.getElementById("score");

// Check Guess
guessBtn.addEventListener("click", function(){

    let userGuess = Number(guessInput.value);

    attempts++;

    if(userGuess < randomNumber){

        message.textContent = "📉 Too Low!";
        score -= 10;

    }

    else if(userGuess > randomNumber){

        message.textContent = "📈 Too High!";
        score -= 10;

    }

    else{

        message.textContent = "🎉 Correct Guess!";
        document.body.style.backgroundColor = "green";

    }

    attemptsText.textContent = "Attempts: " + attempts;
    scoreText.textContent = "Score: " + score;

});


// Restart Game
restartBtn.addEventListener("click", function(){

    randomNumber = Math.floor(Math.random() * 10) + 1;

    attempts = 0;
    score = 100;

    attemptsText.textContent = "Attempts: 0";
    scoreText.textContent = "Score: 100";

    message.textContent = "Start guessing...";

    guessInput.value = "";

    document.body.style.backgroundColor = "#121212";

});
