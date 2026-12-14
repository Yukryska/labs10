"use strict";

function readNatural(message, maximum) {
  while (true) {
    const input = prompt(message);
    if (input === null) return null;

    const number = Number(input.trim());
    if (Number.isInteger(number) && number >= 1 && number <= maximum) {
      return number;
    }
    alert("Введи ціле число від 1 до " + maximum + ".");
  }
}

function showResult(task, text) {
  document.getElementById(task + "-output").textContent = text;
  console.log(text);
}

function drawDiamond() {
  const n = readNatural("Введи розмір ромба (від 1 до 200):", 200);
  if (n === null) return;

  const cellWidth = String(n).length;
  let diamond = "";

  for (let row = 1; row <= 2 * n - 1; row++) {
    const peak = row <= n ? row : 2 * n - row;
    let line = " ".repeat((n - peak) * cellWidth);

    for (let digit = 1; digit <= peak; digit++) {
      line += String(digit).padStart(cellWidth);
    }
    for (let digit = peak - 1; digit >= 1; digit--) {
      line += String(digit).padStart(cellWidth);
    }
    diamond += line;
    if (row < 2 * n - 1) diamond += "\n";
  }
  showResult("diamond", diamond);
}

function sumSeries() {
  const n = readNatural("Введи кількість членів ряду (від 1 до 10000):", 10000);
  if (n === null) return;

  let k = 1;
  let sum = 0;
  let series = "";
  while (k <= n) {
    series += k === 1 ? "1" : " + 1/" + k;
    sum += 1 / k;
    k++;
  }
  const roundedSum = sum.toLocaleString("uk-UA", { maximumFractionDigits: 6 });
  showResult("series", series + "\nСума ряду: " + roundedSum);
}

function playGuessingGame() {
  const secret = Math.floor(Math.random() * 20) + 1;
  let attempts = 0;
  let guess;
  let history = "";

  do {
    guess = readNatural("Вгадай ціле число від 1 до 20:", 20);
    if (guess === null) {
      showResult("game", history + "Гру завершено.");
      return;
    }
    attempts++;
    if (guess !== secret) {
      const hint = guess < secret ? "Загадане число більше." : "Загадане число менше.";
      history += guess + " — " + hint + "\n";
      console.log(hint);
      alert(hint);
    }
  } while (guess !== secret);

  const message = "Вгадано! Число " + secret + ". Кількість спроб: " + attempts + ".";
  alert(message);
  showResult("game", history + message);
}

for (const button of document.querySelectorAll("button[data-task]")) {
  button.addEventListener("click", () => {
    switch (button.dataset.task) {
      case "diamond":
        drawDiamond();
        break;
      case "series":
        sumSeries();
        break;
      case "game":
        playGuessingGame();
        break;
    }
  });
}
