var displayValue = "";
var displayAddValue = "";
var sign = "", result = 0, tip = 0, dis = 0, p = 0, before = "", identify = 0, st = 0;

function exit() {
    document.getElementById("for_close").style.display = "none";
}
function fix() {
    if (tip == 0) {
        document.getElementById("for_close").style.width = "100vw";
        document.getElementById("for_close").style.height = "100vh";
        document.getElementById("zoom_fix").innerHTML = "&#10064";
        tip = 1;
    }
    else {
        document.getElementById("for_close").style.width = "600px";
        document.getElementById("for_close").style.height = "auto";
        document.getElementById("zoom_fix").innerHTML = "&#9744"
        tip = 0;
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
function clean() {
    result = 0;
    sign = "";
    displayMain(result);
    displayAdd(result);
    displayValue = "";
    displayAddValue = "";
    identify = 0;
    before = 0;
    p = 0;
}
function eraser() {
    var lenthMain = displayValue.length - 1;
    var lenthAdd = displayAddValue.length - 1;
    if (displayValue != 0) {
        displayValue = displayValue.slice(0, lenthMain);
        document.getElementById("display").innerHTML = displayValue;
        if (lenthMain == 0) {
            result = 0;
            displayMain(result);
        }
        displayAddValue = displayAddValue.slice(0, lenthAdd);
        document.getElementById("add").innerHTML = displayAddValue;
        if (lenthAdd == 0) {
            document.getElementById("add").innerHTML = "0";
        }
    }
}

function divide(event) {
    identify = 0;
    displayAddValue += event.target.innerHTML;
    displayAdd(displayAddValue);
    displayValue = Number(displayValue);
    if (st != 0) {
        if (sign == "*") {
            if (before == "+") {
                result *= displayValue;
                result += p;
                p = 0;
                before = "";
            }
            else if (before == "-") {
                result *= displayValue;
                result = p - result;
                p = 0;
                before = "";
            }
            displayMain(result);
            displayAdd(displayAddValue);
            displayValue = "";
            identify = 1;
            sign = "*";
            st = 0;
        }
        else if (sign == "/") {
            if (before == "+") {
                result /= displayValue;
                result += p;
                p = 0;
                before = "";
            }
            else if (before == "-") {
                result /= displayValue;
                result = p - result;
                p = 0;
                before = "";
            }
            displayMain(result);
            displayAdd(displayAddValue);
            displayValue = "";
            identify = 1;
            sign = "/";
            st = 0;
        }

    }
    if (p != 0) {
        console.log("before ============ ");
        if (sign == "+") {
            before = "+";
        }
        else {
            before = "-";
        }
        result = displayValue;
        sign = "*";
        identify = 1;
        st = 1;
        displayValue = "";
    }
    if (identify == 0) {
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
            displayValue = "";
            displayAdd(displayAddValue);
        }
    }

}

function times(event) {
    identify = 0;
    displayAddValue += event.target.innerHTML;
    displayAdd(displayAddValue);
    displayValue = Number(displayValue);
    if (st != 0) {
        if (sign == "*") {
            if (before == "+") {
                result *= displayValue;
                result += p;
                p = 0;
                before = "";
            }
            else if (before == "-") {
                result *= displayValue;
                result = p - result;
                p = 0;
                before = "";
            }
            displayMain(result);
            displayAdd(displayAddValue);
            displayValue = "";
            identify = 1;
            sign = "*";
            st = 0;
        }
        else if (sign == "/") {
            if (before == "+") {
                result /= displayValue;
                result += p;
                p = 0;
                before = "";
            }
            else if (before == "-") {
                result /= displayValue;
                result = p - result;
                p = 0;
                before = "";
            }
            displayMain(result);
            displayAdd(displayAddValue);
            displayValue = "";
            identify = 1;
            sign = "/";
            st = 0;
        }

    }
    if (p != 0) {
        console.log("before ============ ");
        if (sign == "+") {
            before = "+";
        }
        else {
            before = "-";
        }
        result = displayValue;
        sign = "*";
        identify = 1;
        st = 1;
        displayValue = "";
    }
    if (identify == 0) {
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
            displayValue = "";
            displayAdd(displayAddValue);
        }
    }
}

function plus(event) {
    identify = 0;
    displayAddValue += event.target.innerHTML;
    displayAdd(displayAddValue);
    displayValue = Number(displayValue);
    if (st != 0) {
        if (sign == "*") {
            if (before == "+") {
                result *= displayValue;
                result += p;
                p = 0;
                before = "";
            }
            else if (before == "-") {
                result *= displayValue;
                result = p - result;
                p = 0;
                before = "";
            }
            displayMain(result);
            displayAdd(displayAddValue);
            displayValue = "";
            identify = 1;
            sign = "*";
            st = 0;
            console.log("result" + result);
        }
        else if (sign == "/") {
            if (before == "+") {
                result /= displayValue;
                result += p;
                p = 0;
                before = "";
            }
            else if (before == "-") {
                result /= displayValue;
                result = p - result;
                p = 0;
                before = "";
            }
            displayMain(result);
            displayAdd(displayAddValue);
            displayValue = "";
            identify = 1;
            sign = "/";
            st = 0;
        }
        console.log("iden" + identify);
    }
    if (identify == 0) {
        if (sign == "+") {
            result += displayValue;
            displayMain(result);
            displayAdd(displayAddValue);
        }
        else if (sign == "") {
            result = displayValue;
            sign = "+";
            displayAdd(displayAddValue);
        }
        if (before == "") {
            p = displayValue;
            displayValue = "";
        }
        else {
            ending();
            sign = "+";
            displayValue = "";
            displayAdd(displayAddValue);
        }
    }

}

function minus(event) {
    identify = 0;
    displayAddValue += event.target.innerHTML;
    displayAdd(displayAddValue);
    displayValue = Number(displayValue);
    if (st != 0) {
        if (sign == "*") {
            if (before == "+") {
                result *= displayValue;
                result += p;
                p = 0;
                before = "";
            }
            else if (before == "-") {
                result *= displayValue;
                result = p - result;
                p = 0;
                before = "";
            }
            displayMain(result);
            displayAdd(displayAddValue);
            displayValue = "";
            identify = 1;
            sign = "*";
            st = 0;
        }
        else if (sign == "/") {
            if (before == "+") {
                result /= displayValue;
                result += p;
                p = 0;
                before = "";
            }
            else if (before == "-") {
                result /= displayValue;
                result = p - result;
                p = 0;
                before = "";
            }
            displayMain(result);
            displayAdd(displayAddValue);
            displayValue = "";
            identify = 1;
            sign = "/";
            st = 0;
        }

    }
    if (identify == 0) {
        if (sign == "-") {
            result -= displayValue;
            displayMain(result);
            displayAdd(displayAddValue);
        }
        else if (sign == "") {
            result = displayValue;
            sign = "-";
            displayAdd(displayAddValue);
        }
        if (before == "") {
            p = displayValue;
            console.log("ok");
        }
        else {
            ending();
            sign = "-";
            displayAdd(displayAddValue);
        }
        displayValue = "";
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
    displayMain(result);
    displayAdd(result);
    if (sign == "") {
        displayMain(displayValue);
        displayAdd(displayAddValue);
    }
    if (dis == 1) {
        displayAddValue = result;
        dis = 0;
    }
}

function displayResult() {
    if (p != 0) {
        if (sign == "*") {
            if (before == "+") {
                result *= displayValue;
                result += p;
                p = 0;
            }
            else if (before == "-") {
                result *= displayValue;
                result = p - result;
                p = 0;
            }
            displayMain(result);
            displayAdd(displayAddValue);
            displayValue = "";
        }
        if (sign == "/") {
            if (before == "+") {
                result /= displayValue;
                result += p;
                p = 0;
            }
            else if (before == "-") {
                result /= displayValue;
                result = p - result;
                p = 0;
            }
            displayMain(result);
            displayAdd(displayAddValue);
            displayValue = "";
        }
    }
    else {
        dis = 1;
        ending();
        sign = "";
        displayValue = result;
    }
}






