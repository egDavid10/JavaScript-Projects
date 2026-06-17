const userInput = document.querySelector("#userInput");
const button = document.querySelector("#btn");
const possibleOutcome = document.querySelector("#outcomes");
const attempts = document.querySelector("#attempts");
const showDetails = document.querySelector("#details");
const resetBtn = document.querySelector("#resetBtn");
const pTag = document.querySelector("#randomNumber");
const toggle = document.querySelector("#toggle");
const difficulty = document.querySelectorAll(".btn");
const instruction = document.querySelector("#instruction");
const rightDiv = document.querySelector(".rightSide");

let randomNumber = Math.floor(Math.random() * 100) + 1;
let userChoice = 100;
difficulty.forEach((btn) => {
  btn.addEventListener("click", function () {
    difficulty.forEach((button) => button.classList.remove("active"));
    this.classList.add("active");

    if (this.textContent === "Medium(1-100)") {
      userChoice = 100;
      randomNumber = Math.floor(Math.random() * userChoice) + 1;
    } else if (this.textContent === "Easy(1-50)") {
      userChoice = 50;
      randomNumber = Math.floor(Math.random() * userChoice) + 1;
    } else if (this.textContent === "Difficult(1-500)") {
      userChoice = 500;
      randomNumber = Math.floor(Math.random() * userChoice) + 1;
    }
    console.log(randomNumber);
    instruction.textContent = ` Guess the secret number (between 1 and ${userChoice}) in as few attempts as
      possible.`;
  });
});

const attemptsList = [];
userInput.addEventListener("input", function (event) {
  const isEmpty = event.target.value.trim() === "";
  button.disabled = isEmpty;
});

const compareInputs = () => {
  if (userInput.value === "") {
    alert("Enter a number");
  } else if (userInput.value > userChoice || userInput.value < 1) {
    alert(`Your Guess must be between 1 and ${userChoice}`);
  } else {
    const userGuess = Number(userInput.value);
    const difference = randomNumber - userGuess;
    attemptsList.push(userGuess);

    if (randomNumber === userGuess) {
      possibleOutcome.textContent = "Correct!! Secret number has changed.";
      possibleOutcome.style.color = "rgb(0, 255, 0)";
      attemptsList.length = 0;
      randomNumber = Math.floor(Math.random() * userChoice) + 1;
      userInput.value = "";
    } else if (difference <= 10 && difference > 0) {
      possibleOutcome.textContent = "Close, think higher.";
      possibleOutcome.style.color = "rgb(0, 80, 0)";
    } else if (difference < 0 && difference >= -11) {
      possibleOutcome.textContent = "Close, think lower.";
      possibleOutcome.style.color = "rgb(0, 80, 0)";
    } else if (userGuess > randomNumber) {
      possibleOutcome.textContent = "Too high.";
      possibleOutcome.style.color = "red";
    } else {
      possibleOutcome.textContent = "Too low.";
      possibleOutcome.style.color = "orangered";
    }
  }
  userInput.focus();
};

button.addEventListener("click", () => {
  compareInputs();
  attempts.textContent = `Total Attempts: ${attemptsList.length}`;
  const newGuess = document.createElement("p");
  newGuess.classList.add("newGuess");
  newGuess.textContent = "";
  attemptsList.forEach((att) => {
    newGuess.textContent = att;
    rightDiv.appendChild(newGuess);
  });

  if (attemptsList.length > 9) {
    showDetails.classList.add("showDetails");
  } else if (attemptsList.length < 9) {
    showDetails.classList.remove("showDetails");
    pTag.classList.remove("randomNumber");
  }
});

showDetails.addEventListener("click", () => {
  pTag.textContent = randomNumber;
  pTag.classList.add("randomNumber");
  resetBtn.before(pTag);
});

resetBtn.addEventListener("click", () => {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  userInput.value = "";
  userInput.focus();
  attemptsList.length = 0;
  possibleOutcome.textContent = "";
  attempts.textContent = `Attempts and secret number has been reset.`;
  showDetails.classList.remove("showDetails");
  pTag.classList.remove("randomNumber");
  rightDiv.textContent = "";
});

let isActive = false;
toggle.innerHTML = "<i class='fas fa-moon'></i> Dark";
toggle.addEventListener("click", function () {
  isActive = !isActive;

  if (isActive) {
    toggle.innerHTML = "<i class='fas fa-solid fa-sun'></i> Light";
    document.body.style.backgroundColor = "#fff";
    document.body.style.color = "#000";
    toggle.style.backgroundColor = "#000";
    toggle.style.color = "#fff";
    rightDiv.style.color = "#000";
  } else {
    toggle.innerHTML = "<i class='fas fa-moon'></i> Dark";
    document.body.style.backgroundColor = "#000";
    document.body.style.color = "#fff";
    toggle.style.backgroundColor = "#fff";
    toggle.style.color = "#000";
    rightDiv.style.color = "#fff";
  }
});
