var displayValue = "";
var displayAddValue = "";
var display_plus = "";
var plus, divide, minus, times, result;

function exit() {
    document.getElementById("for_close").style.display = "none";
}

function number(event) {
    displayValue += event.target.innerHTML;
    document.getElementById("display").innerHTML = displayValue;
    displayAddValue += event.target.innerHTML;
    document.getElementById("add").innerHTML = displayAddValue;
}

function clean() {
    document.getElementById("display").innerHTML = "0";
    displayValue = "";
    document.getElementById("add").innerHTML = "0";
    displayAddValue = "";
}


function opt_plus(event) {
    plus = document.getElementById("display").innerHTML;
    displayValue = "";
    displayAddValue += "+";
    document.getElementById("add").innerHTML = displayAddValue;
}

function opt_divide() {
    divide = document.getElementById("display").innerHTML;
    displayValue = "";
    displayAddValue += "/";
    document.getElementById("add").innerHTML = displayAddValue;
}

function opt_minus() {
    minus = document.getElementById("display").innerHTML;
    displayValue = "";
    displayAddValue += "-";
    document.getElementById("add").innerHTML = displayAddValue;
}

function opt_times() {
    times = document.getElementById("display").innerHTML;
    displayValue = "";
    displayAddValue += "*";
    document.getElementById("add").innerHTML = displayAddValue;
}

function ending() {

    // plus

    if (plus > 0) {
        plus = Number(plus);
        displayValue = Number(displayValue);
        result = plus + displayValue;
        document.getElementById("display").innerHTML = result;
        plus = "";
    }

    // divide

    if (divide > 0) {
        divide = Number(divide);
        displayValue = Number(displayValue);
        result = divide / displayValue;
        document.getElementById("display").innerHTML = result;
        divide = "";
    }

    // minus

    if (minus > 0) {
        minus = Number(minus);
        displayValue = Number(displayValue);
        result = minus - displayValue;
        document.getElementById("display").innerHTML = result;
        minus = "";
    }

    // times

    if (times > 0) {
        times = Number(times);
        displayValue = Number(displayValue);
        result = times * displayValue;
        document.getElementById("display").innerHTML = result;
        times = "";
    }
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

