# 🎮 Hangman Game | CodeAlpha Python Programming Internship

A classic word-guessing game built using Python, with an additional interactive browser version developed using HTML, CSS, and JavaScript.

The project demonstrates programming fundamentals, logical problem-solving, input validation, game-state management, and frontend development.

---

## 📌 Project Overview

Hangman is a word-guessing game in which a player attempts to discover a hidden word by guessing one letter at a time.

The player gets **six incorrect guesses** to identify the complete word. Every incorrect guess reveals another part of the Hangman drawing. The game ends when the player correctly guesses the word or uses all six incorrect attempts.

This project was developed as **Task 1 – Hangman Game** for the CodeAlpha Python Programming Internship.

### Project Versions

This repository contains two implementations:

1. **Python Console Version:** The primary implementation of the CodeAlpha task.
2. **Web Browser Version:** An additional interactive version created using HTML, CSS, and JavaScript to improve the user experience.

---

## ✨ Key Features

### Python Console Version

- Random selection from five predefined words.
- One-letter-at-a-time guessing.
- Maximum of six incorrect attempts.
- Input validation to prevent invalid entries.
- Repeated-letter guess detection.
- Live display of correctly guessed letters.
- Remaining-attempt counter.
- Winning and losing conditions.
- Clear console messages and game instructions.

### Web Browser Version

- Interactive alphabet keyboard.
- Visual Hangman drawing using SVG.
- Stick figure updates after incorrect guesses.
- Live attempts and wrong-guess counters.
- Hidden-word display.
- Used-letter tracking.
- Win and game-over messages.
- New Game functionality.
- Responsive layout for desktop and mobile screens.

---

## 🛠️ Technologies Used

| Technology | Purpose                                        |
| ---------- | ---------------------------------------------- |
| Python     | Core console game implementation               |
| HTML5      | Browser game structure                         |
| CSS3       | Styling, layout, animations and responsiveness |
| JavaScript | Browser game logic and interactions            |
| SVG        | Hangman drawing                                |

**External dependencies:** None required.

---

## 📂 Project Structure

```text
CodeAlpha_HangmanGame/
│
├── hangman.py       # Python console implementation
├── index.html       # Browser game structure
├── style.css        # Game styling and responsive design
├── script.js        # Browser game functionality
└── README.md        # Project documentation
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Beebijan-cse/CodeAlpha_HangmanGame.git
```

### 2. Navigate to the Project Directory

```bash
cd CodeAlpha_HangmanGame
```

### 3. Run the Python Console Version

Make sure Python 3 is installed.

```bash
python hangman.py
```

The game will start in your terminal.

### 4. Run the Browser Version

1. Open the project folder in VS Code.
2. Open `index.html` in a web browser.
3. Alternatively, use the VS Code Live Server extension.
4. Start guessing letters using the on-screen keyboard.

No additional package installation is required.

---

## 🧠 Python Concepts Demonstrated

This project applies fundamental Python concepts to solve a practical programming problem.

| Concept                         | Application                                         |
| ------------------------------- | --------------------------------------------------- |
| Variables                       | Store attempts, guessed letters and the secret word |
| Lists                           | Maintain predefined words and guessed letters       |
| Random module                   | Select a random word                                |
| Conditional statements          | Check guesses and game conditions                   |
| While loop                      | Continue gameplay until the game ends               |
| For loop                        | Display the hidden word                             |
| Strings                         | Process and compare guessed letters                 |
| Input validation                | Reject invalid and repeated guesses                 |
| Boolean logic                   | Determine winning conditions                        |
| Functions / built-in operations | Check whether all letters have been guessed         |

---

## ⚙️ How the Game Works

1. A word is randomly selected from the predefined word list.
2. The player sees the hidden word as underscores.
3. The player enters or selects one letter.
4. The program checks whether the letter exists in the secret word.
5. Correct guesses reveal the matching letters.
6. Incorrect guesses increase the wrong-attempt count.
7. The game ends when the word is guessed or six incorrect attempts are reached.

The browser version follows the same basic game rules, with a visual representation of the Hangman.

---

## 🎯 Learning Outcomes

Through this project, I practised:

- Translating a problem statement into working program logic.
- Applying Python fundamentals in a practical application.
- Working with lists, strings, loops and conditional statements.
- Validating user input.
- Managing game states and winning or losing conditions.
- Connecting HTML, CSS and JavaScript to create an interactive interface.
- Organising project files and documenting implementation details.

---

## 🔮 Future Improvements

Potential enhancements include:

- Adding more word categories and difficulty levels.
- Introducing a scoring and leaderboard system.
- Adding a larger word collection.
- Implementing a persistent high-score feature.
- Adding keyboard input support in the browser version.

---

## 👩‍💻 Author

**A Beebijan**

B.Tech Computer Science and Engineering Student

GitHub: [Beebijan-cse](https://github.com/Beebijan-cse)

LinkedIn: [A. Beebijan](https://www.linkedin.com/in/a-beebijan-76703b42a/)

---

## 🏁 Internship Project

**Program:** CodeAlpha Python Programming Internship

**Task:** Task 1 – Hangman Game

**Primary Language:** Python

Built as a learning project to strengthen programming fundamentals and practical problem-solving skills.

---

*Thank you for exploring this project!*
