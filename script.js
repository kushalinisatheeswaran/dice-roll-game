function rollDice() {
    const dice = document.getElementById("dice");
    const result = document.getElementById("result");

    const randomNumber = Math.floor(Math.random() * 6) + 1;

    dice.textContent = randomNumber;
    result.textContent = "You rolled: " + randomNumber;
}

