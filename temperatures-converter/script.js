const temInput = document.getElementById("tempInput");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");
let temp;

function tempConversion () {
    if (toFahrenheit.checked) {
        temp = Number(temInput.value);
        temp = temp * 9/5 + 32;
        result.textContent = temp.toFixed(2) + "°F"
    }
    else if (toCelsius.checked) {
        temp = Number(temInput.value);
        temp = (temp - 32) * 5/9;
        result.textContent = temp.toFixed(2) + "°C"
    } else {
        result.textContent = "Select a Unit";
    }
}