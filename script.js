console.log(firstNumber, currentOperator, secondNumber);
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    return "Error: Cannot divide by 0!";
  }
  return a / b;
}
const display = document.getElementById("display");
let firstNumber = "";
let secondNumber = "";
let currentOperator = null;
let shouldResetDisplay = false;

function updateDisplay(value) {
  if (shouldResetDisplay) {
    display.textContent = "";
    shouldResetDisplay = false;
  }
  display.textContent += value;
}

document.querySelectorAll(".digit").forEach(button => {
  button.addEventListener("click", () => {
    updateDisplay(button.textContent);
  });
});

document.querySelectorAll(".operator").forEach(button => {
  button.addEventListener("click", () => {
    if (currentOperator !== null) {
      secondNumber = display.textContent;
      const result = operate(currentOperator, parseFloat(firstNumber), parseFloat(secondNumber));
      display.textContent = Math.round(result * 1000) / 1000; // round decimals
      firstNumber = display.textContent;
    } else {
      firstNumber = display.textContent;
    }
    currentOperator = button.textContent;
    shouldResetDisplay = true;
  });
});

document.getElementById("equals").addEventListener("click", () => {
  if (currentOperator === null) return;
  secondNumber = display.textContent;
  const result = operate(currentOperator, parseFloat(firstNumber), parseFloat(secondNumber));
  display.textContent = Math.round(result * 1000) / 1000;
  currentOperator = null;
});

document.getElementById("clear").addEventListener("click", () => {
  display.textContent = "0";
  firstNumber = "";
  secondNumber = "";
  currentOperator = null;
});

document.getElementById("backspace").addEventListener("click", () => {
  display.textContent = display.textContent.slice(0, -1) || "0";
});

document.getElementById("decimal").addEventListener("click", () => {
  if (!display.textContent.includes(".")) {
    updateDisplay(".");
  }
});