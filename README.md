# 🎮 Guess The Number Game

A simple, interactive number guessing game built with **HTML, CSS and JavaScript**. The game challenges users to guess a randomly generated number between 1 and 10 while tracking their attempts and score.

This project demonstrates fundamental JavaScript programming concepts, including DOM manipulation, event handling, conditional statements, mathematical operations and dynamic updates to webpage content.

## 📸 Application Screenshots

### Initial Game Screen

![Initial Game Screen](screenshots/game-initial-state.png)

### Incorrect Guess

![Incorrect Guess](screenshots/game-incorrect-guess.png)

### Correct Guess

![Correct Guess](screenshots/game-correct-guess.png)

## ✨ Features

- **Random Number Generation:** Generates a random number between 1 and 10 at the beginning of each game.
- **Interactive Gameplay:** Allows users to enter guesses and check their answers.
- **Instant Feedback:** Displays whether the submitted guess is too high, too low or correct.
- **Attempt Tracking:** Keeps track of the number of guesses made.
- **Score System:** Starts with 100 points and deducts 10 points for every incorrect guess.
- **Restart Functionality:** Allows users to restart the game with a new random number.
- **Dynamic Interface:** Updates game messages, attempts, scores and background colours based on user interactions.

## 🛠️ Technologies Used

| Technology | Purpose                                 |
| ---------- | --------------------------------------- |
| HTML5      | Structures the game interface           |
| CSS3       | Handles styling and layout              |
| JavaScript | Implements game logic and interactivity |

## 🧠 JavaScript Concepts Demonstrated

This project provides practical experience with the following JavaScript concepts:

- Variables and variable reassignment.
- `Math.random()` and `Math.floor()` for random number generation.
- DOM selection using `document.getElementById()`.
- Event listeners using `addEventListener()`.
- Conditional statements (`if`, `else if` and `else`).
- Converting input values using `Number()`.
- Updating webpage content using `textContent`.
- Modifying CSS properties through JavaScript.
- Creating interactive functionality without page reloads.

## 📁 Project Structure

```text
guess-the-number-game/
│
├── index.html
├── style.css
├── script.js
│
└── screenshots/
    ├── game-initial-state.png
    ├── game-incorrect-guess.png
    └── game-correct-guess.png
```

## ⚙️ Installation and Setup

Follow these steps to run the application locally.

### 1. Clone the repository

```bash
git clone https://github.com/elnurrain7/guess-the-number-game
```

### 2. Navigate into the project directory

```bash
cd guess-the-number-game
```

### 3. Open the application

Open `index.html` directly in your web browser.

Alternatively, you can use the Live Server extension in Visual Studio Code.

No additional dependencies or installations are required.

## 🎯 How to Play

1. Open the application in your browser.
2. Enter a number between 1 and 10.
3. Click the **Check Guess** button.
4. Read the feedback displayed on the screen.
5. Keep guessing until you find the correct number.
6. Monitor your attempts and score as you play.
7. Click **Restart Game** to start a new round.

## 🚀 Future Improvements

Potential improvements for future versions include:

- Input validation to prevent empty or out-of-range guesses.
- Preventing additional guesses after a correct answer.
- Displaying the number of attempts required to win.
- Adding difficulty levels.
- Introducing a high-score system.
- Improving mobile responsiveness and accessibility.
- Adding animations and sound effects.

## 👨‍💻 Author

**Muhammad Nurrain**

GitHub: [@elnurrain7](https://github.com/elnurrain7)

---

_Built as a practical project to strengthen my understanding of JavaScript fundamentals, DOM manipulation and interactive web development._
