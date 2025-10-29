const btn = document.querySelectorAll(".btn");
const btnOp = document.querySelectorAll(".btn.btn-op");
const btnZero = document.querySelectorAll(".btn.btn-zero");
const btnEqual = document.querySelectorAll(".btn.btn-equal");
const container = document.querySelector("#container");
const result = document.querySelector("#result");

function add(a, b) {
    return Number(a) + Number(b);
}

function subtract(a, b) {
    return Number(a) - Number(b);
}

function divide(a, b) {
   return b == 0 ? "Erro" : Number(a) / Number(b);
}

function multiply(a, b) {
    return Number(a) * Number(b);
}


let displayValue = "";
let currentInput = "";
let previousInput = "";
let operator = null;

btn.forEach(btn => {

btn.addEventListener('click', (e) => {
    const target = e.target.textContent;
    result.textContent = target;
    if(target === "C") {
        displayValue = "";
        currentInput = "";
        previousInput = "";
        operator = null;
        result.textContent = "0";
        return;
    }

    if(["+", "-", "X", "/"].includes(target)) {
        if(currentInput === "") return


    }


})
})