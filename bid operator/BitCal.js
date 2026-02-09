var InputNumber = "", displayAddValue = "", operatorValue, result = 0, sign;
// exit this calculator
function exit() {
    document.getElementById("closeWindow").style.display = "none";
}
// fix this window of calculator
function fix() {
    if (tip == 0) {
        document.getElementById("closeWindow").style.width = "100vw";
        document.getElementById("closeWindow").style.height = "100vh";
        document.getElementById("zoom_fix").innerHTML = "&#10064";
        tip = 1;
    }
    else {
        document.getElementById("closeWindow").style.width = "600px";
        document.getElementById("closeWindow").style.height = "auto";
        document.getElementById("zoom_fix").innerHTML = "&#9744"
        tip = 0;
    }
}
// format this history
function clean_btn() {
    result = 0;
    displayAddValue = "0";
    displayMain(result);
    displayAdd();
    displayAddValue = "";
    InputNumber = "";
    document.getElementById("display").style.fontSize = "100px";
}
// delete the last number
function eraser() {
    var lenthMain = InputNumber.length - 1;
    var lenthAdd = displayAddValue.length - 1;
    if (InputNumber != 0) {
        InputNumber = InputNumber.slice(0, lenthMain);
        document.getElementById("display").innerHTML = InputNumber;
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
// get number and display
function getNumber_btn(event) {
    if (InputNumber.length > 17) {
        displayMain(InputNumber);
        displayAdd();
    }
    else {
        InputNumber += event.target.innerHTML;
        displayAddValue += event.target.innerHTML;
        displayMain(InputNumber);
        displayAdd();
    }
    reduce();
}
// display at the main part
function displayMain(event) {
    document.getElementById("display").innerHTML = event;
    document.getElementById("DEC").innerHTML = event;
    // if (sign == 1) {
        document.getElementById("BIN").innerHTML = BINtoDEC(event);
        document.getElementById("HEX").innerHTML = decToHex(event);
        document.getElementById("OCT").innerHTML = decToOct(event);
        reduce();
    // }

}
// display at the addition part
function displayAdd() {
    displayAddValue = displayAddValue.replaceAll("*", "×");
    displayAddValue = displayAddValue.replaceAll("-", "−");
    displayAddValue = displayAddValue.replaceAll("/", "÷");
    displayAddValue = displayAddValue.replaceAll("<<", "&lt;&lt;");
    displayAddValue = displayAddValue.replaceAll(">>", "&gt;&gt;");
    document.getElementById("add").innerHTML = displayAddValue;
    displayAddValue = displayAddValue.replaceAll("×", "*");
    displayAddValue = displayAddValue.replaceAll("−", "-");
    displayAddValue = displayAddValue.replaceAll("÷", "/");
    displayAddValue = displayAddValue.replaceAll("&lt;&lt;", "<<");
    displayAddValue = displayAddValue.replaceAll("&gt;&gt;", ">>");

}
// operate and display
function operator_btn(event) {
    operatorValue = event.target.innerHTML;
    displayMain(eval(displayAddValue));
    displayAddValue += operatorValue;
    displayAdd();
    InputNumber = "";
}
// display the result
function displayResult() {
    displayMain(eval(displayAddValue));
    if (displayAddValue.includes("/0") == true) {
        displayMain("Cannot divide by zero");
        document.getElementById("display").style.fontSize = "60px";
    }
    else {
        displayAddValue = eval(displayAddValue);
        document.getElementById("add").innerHTML = displayAddValue;
        InputNumber = "";
    }
}
function reduce() {
    if (InputNumber.length >= 10) {
        document.getElementById("display").style.fontSize = "100px";
    }
    if (InputNumber.length >= 11) {
        document.getElementById("display").style.fontSize = "90px";
    }
    if (InputNumber.length >= 12) {
        document.getElementById("display").style.fontSize = "80px";
    }
    if (InputNumber.length >= 13) {
        document.getElementById("display").style.fontSize = "70px";
    }
    if (InputNumber.length >= 16) {
        document.getElementById("display").style.fontSize = "60px";
    }
}
function BINtoDEC(x) {
    return formatBits(BigInt(x).toString(2));
}
function decToHex(n) {
    return format(Number(n).toString(16).toUpperCase());
}
function decToOct(m) {
    return format(Number(m).toString(8));
}
function formatBits(bits, totalBits = 8) {
    const padded = bits.padStart(totalBits, "0");
    return padded.replace(/\B(?=(\d{4})+(?!\d))/g, " ");
}
function format(padded) {
    return padded.replace(/\B(?=(\d{4})+(?!\d))/g, " ");
}
function change_Dec() {
    sign = 1;
    stick(sign);
    const elements = document.getElementsByClassName("Middle");

    for (let i = 0; i < elements.length; i++) {
        elements[i].style.backgroundColor = "#292924";
        elements[i].style.cursor = "default";
    }
    const dot = document.getElementsByClassName("strong");
    dot[11].style.backgroundColor = "#44443c";
    dot[0].style.backgroundColor = "#44443c";
    dot[1].style.backgroundColor = "#44443c";
    dot[2].style.backgroundColor = "#44443c";
    dot[3].style.backgroundColor = "#44443c";
    dot[4].style.backgroundColor = "#44443c";
    dot[5].style.backgroundColor = "#44443c";
    dot[7].style.backgroundColor = "#44443c";
    dot[8].style.backgroundColor = "#44443c";
}
function change_Hex() {
    sign = 0;
    stick(sign);
    const elements = document.getElementsByClassName("Middle");
    for (let i = 0; i < elements.length; i++) {
        elements[i].style.backgroundColor = "#44443c";
        elements[i].style.cursor = "pointer";
    }
    const dot = document.getElementsByClassName("strong");
    dot[11].style.backgroundColor = "#44443c";
    dot[0].style.backgroundColor = "#44443c";
    dot[1].style.backgroundColor = "#44443c";
    dot[2].style.backgroundColor = "#44443c";
    dot[3].style.backgroundColor = "#44443c";
    dot[4].style.backgroundColor = "#44443c";
    dot[5].style.backgroundColor = "#44443c";
    dot[7].style.backgroundColor = "#44443c";
    dot[8].style.backgroundColor = "#44443c";
}
function change_Oct() {
    sign = 2;
    stick(sign);
    const elements = document.getElementsByClassName("Middle");

    for (let i = 0; i < elements.length; i++) {
        elements[i].style.backgroundColor = "#292924";
        elements[i].style.cursor = "pointer";
    }
    const dot = document.getElementsByClassName("strong");
    dot[11].style.backgroundColor = "#44443c";
    dot[0].style.backgroundColor = "#44443c";
    dot[1].style.backgroundColor = "#292924";
    dot[2].style.backgroundColor = "#292924";
    dot[3].style.backgroundColor = "#44443c";
    dot[4].style.backgroundColor = "#44443c";
    dot[5].style.backgroundColor = "#44443c";
    dot[7].style.backgroundColor = "#44443c";
    dot[8].style.backgroundColor = "#44443c";
}
function change_Bin() {
    sign = 3;
    stick(3);
    const elements = document.getElementsByClassName("Middle");

    for (let i = 0; i < elements.length; i++) {
        elements[i].style.backgroundColor = "#292924";
        elements[i].style.cursor = "pointer";
    }
    const dot = document.getElementsByClassName("strong");
    dot[11].style.backgroundColor = "#292924";
    dot[0].style.backgroundColor = "#292924";
    dot[1].style.backgroundColor = "#292924";
    dot[2].style.backgroundColor = "#292924";
    dot[3].style.backgroundColor = "#292924";
    dot[4].style.backgroundColor = "#292924";
    dot[5].style.backgroundColor = "#292924";
    dot[7].style.backgroundColor = "#292924";
    dot[8].style.backgroundColor = "#292924";
}

function stick(event) {
    event = Number(event);
    const NumberCnt = document.getElementsByClassName("stick");
    for (let i = 0; i < 4; i++) {
        if (i != event) NumberCnt[i].style.display = "none";
        else NumberCnt[i].style.display = "block";
    }
}
// function hexToDec(hex) {
//     return parseInt(hex, 16);
// }
// function octToDec(hex) {
//     return parseInt(hex, 8);
// }
// function binToDec(hex) {
//     return parseInt(hex, 2);
// }
