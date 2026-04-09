const display = document.getElementById("display");

function appendTodisplay(input) {
    display.value += input;
}


function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        let expression = display.value;

      
        expression = expression.replace(/x/g, "*");

        let result = eval(expression);
        display.value = result;
    } catch (error) {
        display.value = "Error";
    }
}