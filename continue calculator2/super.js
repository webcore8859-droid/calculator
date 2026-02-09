var displayValue = "";
var displayAddValue = "";
var sign = "", result = 0, tip = 0;

function exit() {
    document.getElementById("for_close").style.display = "none";
}
function fix() {
    if (tip == 0) {
        document.getElementById("for_close").style.width = "100vw";
        document.getElementById("for_close").style.height = "100vh";
        document.getElementById("zoom_fix").innerHTML = "&#10064"
        tip = 1;
    }
    else{
        document.getElementById("for_close").style.width = "600px";
        document.getElementById("for_close").style.height = "auto";
        document.getElementById("zoom_fix").innerHTML = "&#9744"
        tip = 0;
    }

    
}
function clean() {
    result = 0;
    sign = "";
    displayMain(result);
    displayAdd(result);
    displayValue = "";
    displayAddValue = "";
}
function eraser() {
    var lenthMain = displayValue.length - 1;
    var lenthAdd = displayAddValue.length - 1;
    if (displayValue != 0) {
        displayValue = displayValue.slice(0, lenthMain);
        document.getElementById("display").innerHTML = displayValue;
        if (lenthMain == 0) {
            document.getElementById("display").innerHTML = "0";
        }
        displayAddValue = displayAddValue.slice(0, lenthAdd);
        document.getElementById("add").innerHTML = displayAddValue;
        if (lenthAdd == 0) {
            document.getElementById("add").innerHTML = "0";
        }
    }
}

function number(event) {
    displayValue += event.target.innerHTML;
    displayAddValue += event.target.innerHTML;
    displayMain(displayValue);
    displayAdd(displayAddValue);
    if (displayValue.length >= 13) {
        document.getElementById("display").style.fontSize = "80px";
    }
}

function divide(event) {
    displayAddValue += event.target.innerHTML;
    displayAdd(displayAddValue);
    displayValue = Number(displayValue);
    if (sign == "/") {
        result /= displayValue;
        displayMain(result);
        displayAdd(displayAddValue);
        displayValue = "";
    }
    else if (sign == "") {
        result = displayValue;
        sign = "/";
        displayValue = "";
        displayAdd(displayAddValue);
    }
    else {
        ending();
        sign = "/";
        console.log(sign);
        displayValue = "";
        displayAdd(displayAddValue);
    }
}

function times(event) {
    displayAddValue += event.target.innerHTML;
    displayAdd(displayAddValue);
    displayValue = Number(displayValue);
    if (sign == "*") {
        result *= displayValue;
        displayMain(result);
        displayAdd(displayAddValue);
        displayValue = "";
    }
    else if (sign == "") {
        result = displayValue;
        sign = "*";
        displayValue = "";
        displayAdd(displayAddValue);
    }
    else {
        ending();
        sign = "*";
        console.log(sign);
        displayValue = "";
        displayAdd(displayAddValue);
    }
}

function plus(event) {
    displayAddValue += event.target.innerHTML;
    displayAdd(displayAddValue);
    displayValue = Number(displayValue);
    if (sign == "+") {
        result += displayValue;
        displayMain(result);
        displayAdd(displayAddValue);
        displayValue = "";
    }
    else if (sign == "") {
        result = displayValue;
        sign = "+";
        displayValue = "";
        displayAdd(displayAddValue);
        console.log("result == " + result);
    }
    else {
        ending();
        sign = "+";
        console.log(sign);
        displayValue = "";
        displayAdd(displayAddValue);
    }
}

function minus(event) {
    displayAddValue += event.target.innerHTML;
    displayAdd(displayAddValue);
    displayValue = Number(displayValue);
    if (sign == "-") {
        result -= displayValue;
        displayMain(result);
        displayAdd(displayAddValue);
        displayValue = "";
    }
    else if (sign == "") {
        result = displayValue;
        sign = "-";
        displayValue = "";
        displayAdd(displayAddValue);
    }
    else {
        ending();
        sign = "-";
        console.log(sign);
        displayValue = "";
        displayAdd(displayAddValue);
    }
}

function displayMain(event) {
    document.getElementById("display").innerHTML = event;
}

function displayAdd(event) {
    document.getElementById("add").innerHTML = event;
}



function ending() {
    displayValue = Number(displayValue);
    if (sign == "+") {
        result += displayValue;
    }
    if (sign == "-") {
        result -= displayValue;
    }
    if (sign == "*") {
        result *= displayValue;
    }
    if (sign == "/") {
        result /= displayValue;
    }
    console.log("result === " + result);
    displayMain(result);
    displayAdd(result);
    // tip = 1;
}

function displayResult() {
    ending();
    sign = "";
    displayValue = result;
}




