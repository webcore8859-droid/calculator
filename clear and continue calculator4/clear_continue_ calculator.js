var InputNumber = "", displayAddValue = "", operatorValue, result = 0;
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
    document.getElementById("display").style.fontSize = "110px";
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
    InputNumber += event.target.innerHTML;
    displayAddValue += event.target.innerHTML;
    displayMain(InputNumber);
    displayAdd();
    if (InputNumber.length >= 13) {
        document.getElementById("display").style.fontSize = "80px";
    }
}
// display at the main part
function displayMain(event) {
    document.getElementById("display").innerHTML = event;
    document.getElementById("DEC").innerHTML = event;
    document.getElementById("HEX").innerHTML = DictoHex(event);
    document.getElementById("OCT").innerHTML = DictoOct(event);
    document.getElementById("BIN").innerHTML = DictoBin(event);
}
// display at the addition part
function displayAdd() {
    displayAddValue = displayAddValue.replaceAll("*", "×");
    displayAddValue = displayAddValue.replaceAll("-", "−");
    displayAddValue = displayAddValue.replaceAll("/", "÷");
    document.getElementById("add").innerHTML = displayAddValue;
    displayAddValue = displayAddValue.replaceAll("×", "*");
    displayAddValue = displayAddValue.replaceAll("−", "-");
    displayAddValue = displayAddValue.replaceAll("÷", "/");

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
function DictoHex(event){
    return Number(event).toString(16);
}
function DictoOct(event){
    return Number(event).toString(8);
}
function DictoBin(event){
    return Number(event).toString(2);
}







