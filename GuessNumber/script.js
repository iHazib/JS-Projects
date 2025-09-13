let allGuesses = [];
let randomNumber = Math.floor(Math.random() * 100) + 1;
let count = 10;

const form = document.querySelector('.form');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const guessNo = parseInt(document.querySelector('#guessField').value);
    let guessCount = document.querySelector('.lastResult');
    const result = document.querySelector('.lowOrHi');
    const prevGuess = document.querySelector('.guesses');

    if (guessNo == '' || guessNo < 1 || guessNo > 100 || isNaN(guessNo)) {
        result.innerText = "Please provide number between 1-100";
        return;
    }

    allGuesses.push(guessNo);
    prevGuess.innerText = allGuesses.join(", ");

    count--; 
    guessCount.innerText = count;

    if (count == 0) {
        result.innerText = "You have run out of attempts!";
        document.querySelector('.guessField').disabled = true;
        return;
    }

    if (guessNo == randomNumber) {
        result.innerText = "Congrats! Correct guess";
        document.querySelector('.guessField').disabled = true;
    } else if (guessNo > randomNumber) {
        result.innerText = "High! try again";
    } else if (guessNo < randomNumber) {
        result.innerText = "Low! try again";
    }
});
