const input = document.getElementById("calculation");
const button = document.getElementById("start");
const resultParagraph = document.getElementById("result");

button.addEventListener("click", () => {
  const expr = input.value.trim();
  let result;

  if (expr.includes("+")) {
    const [a, b] = expr.split("+").map(Number);
    result = a + b;
  } else if (expr.includes("-")) {
    const [a, b] = expr.split("-").map(Number);
    result = a - b;
  } else if (expr.includes("*")) {
    const [a, b] = expr.split("*").map(Number);
    result = a * b;
  } else if (expr.includes("/")) {
    const [a, b] = expr.split("/").map(Number);
    result = b !== 0 ? a / b : "Cannot divide by zero";
  }

  resultParagraph.textContent = result;
});