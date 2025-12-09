let firstNumber = "";
let secondNumber = "";
let operator = "";
let isSecond = false;
const display = document.getElementById("display");
let btns = document.querySelectorAll(".btn");
btns.forEach(element => {
    element.addEventListener("click", (e) => {
        if(!isSecond) {
            firstNumber += element.innerHTML;
            display.value = firstNumber;
        } else {
            secondNumber += element.innerHTML;
            display.value = secondNumber;
        }
    })
})
let btnsOp = document.querySelectorAll(".btn-op");
btnsOp.forEach(element => {
    element.addEventListener("click", () => {
        if(firstNumber === "") return;
        display.value = `${firstNumber}${element.innerHTML}`;
        operator = element.innerHTML;
        isSecond = true;
    })
})
function calculate() {
    if(firstNumber === "" && secondNumber === "" && operator === "") return;
    const a = parseFloat(firstNumber);
    const b = parseFloat(secondNumber);
    let result = 0;

    switch(operator) {
        case "+":
            result = a + b;
            break;
        case "−":
            result = a - b;
            break;
        case "×":
            result = a * b;
            break;
        case "÷":
            result = a / b;
            break;
    }
    display.value = result;
    firstNumber = result.toString();
    operator = "";
    secondNumber = "";
    isSecond = false;
}
function clearDisplay() {
    firstNumber = "";
    secondNumber = "";
    operator = "";
    isSecond = false;
    display.value = "";
}