
import random

# CodeAlpha Python Programming Internship
# Project 1: Hangman Game

# List of predefined words
words = ["PYTHON", "CODING", "COMPUTER", "PROGRAM", "SOFTWARE"]

# Game variables
max_attempts = 6
wrong_attempts = 0
guessed_letters = []

# Select a random word
secret_word = random.choice(words)

print("\n" + "=" * 40)
print("          WELCOME TO HANGMAN")
print("=" * 40)

print("\nGuess the hidden word one letter at a time.")
print("You have 6 chances to make incorrect guesses.")

# Main game loop
while wrong_attempts < max_attempts:

    display_word = ""

    # Display guessed and hidden letters
    for letter in secret_word:
        if letter in guessed_letters:
            display_word += letter + " "
        else:
            display_word += "_ "

    print("\n" + "-" * 40)
    print("Word:", display_word)
    print("Guessed letters:", ", ".join(guessed_letters) if guessed_letters else "None")
    print("Attempts remaining:", max_attempts - wrong_attempts)
    print("-" * 40)

    # Check winning condition
    if all(letter in guessed_letters for letter in secret_word):
        print("\nCONGRATULATIONS! YOU WON!")
        print("You guessed the word:", secret_word)
        break

    # Get input from player
    guess = input("\nEnter a letter: ").strip().upper()

    # Validate input
    if len(guess) != 1 or not guess.isalpha():
        print("Invalid input! Please enter only one letter.")
        continue

    # Check repeated guesses
    if guess in guessed_letters:
        print("You have already guessed that letter!")
        continue

    # Store guessed letter
    guessed_letters.append(guess)

    # Check the guessed letter
    if guess in secret_word:
        print("Great! Your guess is correct.")
    else:
        wrong_attempts += 1
        print("Oops! That letter is not in the word.")

# Losing condition
else:
    print("\n" + "=" * 40)
    print("             GAME OVER!")
    print("=" * 40)
    print("The correct word was:", secret_word)
    print("Better luck next time!")

print("\nThank you for playing Hangman!")
