const level = document.getElementById("level");
const startBtn = document.getElementById("startBtn");
const gameArea = document.getElementById("gameArea");
const range = document.getElementById("range");
const guess = document.getElementById("guess");
const guessBtn = document.getElementById("guessBtn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");


let randomNumber;
let maxNumber;
let attempts;



// Change range text when level changes

level.addEventListener("change", function(){


    if(level.value == "easy"){

        range.innerHTML = "Guess a number between 1 and 20";

    }
    else if(level.value == "medium"){

        range.innerHTML = "Guess a number between 1 and 50";

    }
    else{

        range.innerHTML = "Guess a number between 1 and 100";

    }


});




// Start Game

function startGame(){


    attempts = 0;

    attemptsText.innerHTML = attempts;

    message.innerHTML = "";

    guess.value = "";



    if(level.value == "easy"){

        maxNumber = 20;

    }
    else if(level.value == "medium"){

        maxNumber = 50;

    }
    else{

        maxNumber = 100;

    }



    randomNumber = Math.floor(Math.random() * maxNumber) + 1;



    gameArea.style.display = "block";


    guess.focus();

}




// Check Guess

function checkGuess(){


    let value = Number(guess.value);



    if(value == ""){

        message.className="text-danger text-center fw-bold";
        message.innerHTML="Please enter a number.";
        return;

    }



    if(value < 1 || value > maxNumber){

        message.className="text-danger text-center fw-bold";
        message.innerHTML=
        "Enter a number between 1 and " + maxNumber;

        return;

    }



    attempts++;

    attemptsText.innerHTML = attempts;



    if(value == randomNumber){


        message.className="text-success text-center fw-bold";

        message.innerHTML=
        "🎉 Congratulations! You guessed it in "
        + attempts + " attempt(s).";


    }


    else if(value < randomNumber){


        message.className="text-warning text-center fw-bold";

        message.innerHTML="⬆ Too Low! Try Again.";


    }


    else{


        message.className="text-danger text-center fw-bold";

        message.innerHTML="⬇ Too High! Try Again.";


    }



    guess.value="";


}





startBtn.addEventListener("click", startGame);

guessBtn.addEventListener("click", checkGuess);



guess.addEventListener("keydown", function(event){

    if(event.key == "Enter"){

        checkGuess();

    }

});
