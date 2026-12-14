# 🎮 Hangman Game | CodeAlpha Python Programming Internship

A classic word-guessing game developed using **Python**, with an additional interactive browser version built using **HTML, CSS, and JavaScript**.

This project demonstrates programming fundamentals, logical problem-solving, input validation, game-state management, and frontend development.

🌐 **Live Demo:** [Play Hangman](https://codealpha-hangmangame.beebijan10.workers.dev/)

💻 **GitHub Repository:** [CodeAlpha_HangmanGame](https://github.com/Beebijan-cse/CodeAlpha_HangmanGame)

---

## 📌 Project Overview

Hangman is a word-guessing game in which a player attempts to discover a hidden word by guessing one letter at a time.

The player gets a maximum of **six incorrect guesses** to identify the complete word. Each incorrect guess reveals another part of the Hangman drawing.

The game ends when the player correctly guesses the complete word or uses all six incorrect attempts.

This project was developed as **Task 1 – Hangman Game** for the CodeAlpha Python Programming Internship.

### Project Implementations

This repository contains two implementations:

| Version | Description |
|---|---|
| Python Console Version | Primary implementation of the CodeAlpha internship task |
| Web Browser Version | Additional interactive implementation developed using HTML, CSS, and JavaScript |

**Note:** The live demo hosts the browser version. The Python console implementation is available in this repository and runs locally using Python.

---

## ✨ Key Features

### 1. Python Console Version

- Random selection from five predefined words.
- One-letter-at-a-time guessing.
- Maximum of six incorrect attempts.
- Input validation to prevent invalid entries.
- Repeated-letter guess detection.
- Live display of correctly guessed letters.
- Remaining-attempt counter.
- Winning and losing conditions.
- Clear console messages and game instructions.

### 2. Web Browser Version

- Interactive A–Z alphabet keyboard.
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

| Technology | Purpose |
|---|---|
| Python | Core console game implementation |
| HTML5 | Browser game structure |
| CSS3 | Styling, layout, and responsive design |
| JavaScript | Browser game logic and interactions |
| SVG | Visual Hangman drawing |

**External dependencies:** None required for the provided implementations.

---

## 📂 Project Structure

```text
CodeAlpha_HangmanGame/
│
├── hangman.py       # Python console implementation
├── index.html       # Browser game structure
├── style.css        # Styling and responsive design
├── script.js        # Browser game functionality
└── README.md        # Project documentation
```

---

## 🚀 Getting Started

Follow these steps to run the project on your computer.

### Prerequisites

- Python 3 installed on your system.
- A code editor such as Visual Studio Code.
- A modern web browser.

### 1. Clone the Repository

```bash
git clone https://github.com/Beebijan-cse/CodeAlpha_HangmanGame.git
```

### 2. Navigate to the Project Directory

```bash
cd CodeAlpha_HangmanGame
```

### 3. Run the Python Console Version

Execute:

```bash
python hangman.py
```

The game will start in your terminal.

### 4. Run the Browser Version

1. Open the project folder in Visual Studio Code.
2. Open `index.html` in a web browser.
3. Alternatively, use the VS Code Live Server extension.
4. Start guessing letters using the on-screen keyboard.

No additional package installation is required.

---

## 🧠 Python Concepts Demonstrated

This project applies fundamental Python concepts to solve a practical programming problem.

| Python Concept | Application |
|---|---|
| Variables | Store attempts, guessed letters, and the secret word |
| Lists | Maintain predefined words and guessed letters |
| Random Module | Select a random word |
| Conditional Statements | Check guesses and game conditions |
| While Loop | Continue gameplay until the game ends |
| For Loop | Display the hidden word |
| Strings | Process and compare guessed letters |
| Input Validation | Reject invalid and repeated guesses |
| Boolean Logic | Determine winning and losing conditions |
| Functions and Built-in Operations | Organise and perform game operations |

---

## ⚙️ How the Game Works

1. A word is randomly selected from the predefined word list.
2. The player sees the hidden word represented by underscores.
3. The player enters or selects one letter.
4. The program checks whether the letter exists in the secret word.
5. Correct guesses reveal the matching letters.
6. Incorrect guesses increase the wrong-attempt count.
7. The Hangman drawing updates after incorrect guesses in the browser version.
8. The game ends when the complete word is guessed or six incorrect attempts are reached.

---

## 🎯 Learning Outcomes

Developing this project helped me practise and strengthen my understanding of:

- Translating a problem statement into working program logic.
- Applying Python fundamentals in a practical application.
- Working with lists, strings, loops, and conditional statements.
- Using random selection to generate gameplay variations.
- Validating user input and handling repeated guesses.
- Managing game states and winning or losing conditions.
- Building an interactive interface using HTML, CSS, and JavaScript.
- Using SVG for visual elements.
- Organising project files and documenting code.
- Publishing a project on GitHub and deploying a browser application using Cloudflare Workers.

---

## 🌐 Live Deployment

The interactive browser version of this project is deployed using **Cloudflare Workers**.

**Play the game here:**

[https://codealpha-hangmangame.beebijan10.workers.dev/](https://codealpha-hangmangame.beebijan10.workers.dev/)

The deployed version allows users to play the Hangman game directly through a web browser without installing Python or additional packages.

---

## 🔗 LinkedIn Project Showcase

I have also shared this project on LinkedIn, explaining its development, features, technologies, and learning outcomes.

**Read my LinkedIn project post:**

[Hangman Game | CodeAlpha Python Programming Internship – Task 1](https://www.linkedin.com/posts/a-beebijan-76703b42a_codealpha-python-pythonprogramming-activity-7535757384313540608-KPMk)

---

## 🔮 Future Improvements

Some features that could be added in future versions include:

- More word categories and difficulty levels.
- A scoring and leaderboard system.
- A larger word collection.
- Persistent high-score tracking.
- Additional keyboard input support.
- Improved game customisation.

---

## 👩‍💻 Author

**A Beebijan**

B.Tech Computer Science and Engineering Student

- **GitHub:** [Beebijan-cse](https://github.com/Beebijan-cse)
- **LinkedIn Profile:** [A. Beebijan](https://www.linkedin.com/in/a-beebijan-76703b42a/)
- **LinkedIn Project Post:** [View Hangman Game Project](https://www.linkedin.com/posts/a-beebijan-76703b42a_codealpha-python-pythonprogramming-activity-7535757384313540608-KPMk)

---

## 🏁 Internship Details

| Detail | Information |
|---|---|
| Internship | CodeAlpha Python Programming Internship |
| Project | Hangman Game |
| Task Number | Task 1 |
| Primary Programming Language | Python |
| Additional Technologies | HTML, CSS, JavaScript, SVG |
| Deployment Platform | Cloudflare Workers |

---

## 💡 Final Note

This project represents my effort to apply programming fundamentals to a practical application while exploring frontend development.

I believe consistent practice, project building, and continuous learning are important steps towards becoming a skilled software engineer.

**Thank you for visiting my project!** ⭐

If you find this project useful, consider giving the repository a star.
