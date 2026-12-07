
// Predefined words
const words = [
    "PYTHON",
    "CODING",
    "COMPUTER",
    "PROGRAM",
    "SOFTWARE"
];

// Game variables
let secretWord = "";
let guessedLetters = [];
let wrongAttempts = 0;

const maxAttempts = 6;

// HTML elements
const wordDisplay = document.getElementById("wordDisplay");
const attemptsLeft = document.getElementById("attemptsLeft");
const wrongGuesses = document.getElementById("wrongGuesses");
const guessedLettersDisplay = document.getElementById("guessedLetters");
const message = document.getElementById("message");
const keyboard = document.getElementById("keyboard");
const newGameBtn = document.getElementById("newGameBtn");
const drawingCaption = document.getElementById("drawingCaption");

// Hangman body parts in order
const bodyParts = [
    "head",
    "body",
    "leftArm",
    "rightArm",
    "leftLeg",
    "rightLeg"
];

// Start a new game
function startGame() {

    secretWord = words[Math.floor(Math.random() * words.length)];

    guessedLetters = [];
    wrongAttempts = 0;

    message.textContent = "Choose a letter to start the game!";
    message.style.color = "#c4b5fd";

    drawingCaption.textContent =
        "The game begins. Keep the stickman safe!";

    // Hide all body parts
    bodyParts.forEach(function (part) {

        document.getElementById(part).classList.remove("visible");

    });

    createKeyboard();
    updateGame();
}

// Create alphabet buttons
function createKeyboard() {

    keyboard.innerHTML = "";

    for (let i = 65; i <= 90; i++) {

        const letter = String.fromCharCode(i);

        const button = document.createElement("button");

        button.textContent = letter;
        button.classList.add("letter-btn");

        button.addEventListener("click", function () {

            checkGuess(letter, button);

        });

        keyboard.appendChild(button);
    }
}

// Check the guessed letter
function checkGuess(letter, button) {

    if (guessedLetters.includes(letter)) {
        return;
    }

    guessedLetters.push(letter);

    button.disabled = true;

    if (secretWord.includes(letter)) {

        message.textContent = "Excellent! Correct guess!";
        message.style.color = "#4ade80";

    } else {

        wrongAttempts++;

        message.textContent = "Wrong guess! The stickman is in danger.";
        message.style.color = "#fb7185";

        updateHangman();
    }

    updateGame();
    checkGameStatus();
}

// Update the Hangman drawing
function updateHangman() {

    const part = bodyParts[wrongAttempts - 1];

    if (part) {

        document.getElementById(part).classList.add("visible");

    }

    const remaining = maxAttempts - wrongAttempts;

    if (remaining === 5) {
        drawingCaption.textContent = "The head appeared!";
    }
    else if (remaining === 4) {
        drawingCaption.textContent = "The body appeared!";
    }
    else if (remaining === 3) {
        drawingCaption.textContent = "One arm appeared!";
    }
    else if (remaining === 2) {
        drawingCaption.textContent = "Both arms appeared!";
    }
    else if (remaining === 1) {
        drawingCaption.textContent = "Only one chance left!";
    }
    else if (remaining === 0) {
        drawingCaption.textContent = "The Hangman is complete!";
    }
}

// Update game information
function updateGame() {

    let display = "";

    for (let letter of secretWord) {

        if (guessedLetters.includes(letter)) {

            display += letter + " ";

        } else {

            display += "_ ";

        }
    }

    wordDisplay.textContent = display.trim();

    attemptsLeft.textContent = maxAttempts - wrongAttempts;

    wrongGuesses.textContent = wrongAttempts;

    guessedLettersDisplay.textContent =
        guessedLetters.length > 0
            ? guessedLetters.join(", ")
            : "None";
}

// Check win or lose condition
function checkGameStatus() {

    const isWon = [...secretWord].every(function (letter) {

        return guessedLetters.includes(letter);

    });

    if (isWon) {

        message.textContent = "🎉 YOU WON! Excellent guessing!";
        message.style.color = "#4ade80";

        drawingCaption.textContent =
            "Congratulations! You saved the stickman!";

        disableKeyboard();

    }

    else if (wrongAttempts >= maxAttempts) {

        message.textContent =
            "GAME OVER! The word was " + secretWord;

        message.style.color = "#fb7185";

        wordDisplay.textContent = secretWord.split("").join(" ");

        drawingCaption.textContent =
            "The stickman is complete. Better luck next time!";

        disableKeyboard();

    }
}

// Disable all keyboard buttons
function disableKeyboard() {

    const buttons = keyboard.querySelectorAll("button");

    buttons.forEach(function (button) {

        button.disabled = true;

    });
}

// New Game button
newGameBtn.addEventListener("click", startGame);

// Start game when page loads
startGame();
