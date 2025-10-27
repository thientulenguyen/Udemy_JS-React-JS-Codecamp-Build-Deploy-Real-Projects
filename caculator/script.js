const display = document.getElementById("display");

function appendDisplay(input) {
    display.value += input;
}

function clearDisplay(input) {
    display.value = "";
}

function caculate(){
    try {
        display.value = eval(display.value)
        display.value = display.value == "Infinity" ? "Zerro Error" : display.value; 
    } catch (error) {
        display.value = "Error";
    }
}