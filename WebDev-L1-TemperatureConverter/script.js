const tempInput = document.getElementById("tempInput");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const errorMsg = document.getElementById("errorMsg");
const resultBox = document.getElementById("resultBox");
const mainResult = document.getElementById("mainResult");
const allResults = document.getElementById("allResults");

convertBtn.addEventListener("click", () => {
  const rawValue = tempInput.value.trim();
  errorMsg.textContent = "";

  // Check empty or non-numeric input
  if (rawValue === "" || isNaN(rawValue)) {
    errorMsg.textContent = "Please enter a valid number.";
    resultBox.classList.add("hidden");
    return;
  }

  const value = parseFloat(rawValue);
  const from = fromUnit.value;
  const to = toUnit.value;

  // Convert input to Celsius first
  let celsius;
  if (from === "C") {
    celsius = value;
  } else if (from === "F") {
    celsius = (value - 32) * (5 / 9);
  } else {
    celsius = value - 273.15;
  }

  // Absolute zero validation
  if (celsius < -273.15) {
    errorMsg.textContent =
      "Temperature cannot be below absolute zero (-273.15°C / -459.67°F / 0 K).";
    resultBox.classList.add("hidden");
    return;
  }

  const fahrenheit = (celsius * 9) / 5 + 32;
  const kelvin = celsius + 273.15;

  const formatted = {
    C: `${celsius.toFixed(2)} °C`,
    F: `${fahrenheit.toFixed(2)} °F`,
    K: `${kelvin.toFixed(2)} K`,
  };

  mainResult.textContent = formatted[to];
  allResults.textContent = `${formatted.C}  |  ${formatted.F}  |  ${formatted.K}`;
  resultBox.classList.remove("hidden");
});
