const display = document.getElementById("display");
const buttons = document.querySelectorAll("button[data-key]");

let firstValue ;
let operator ;
let SecondValue;

/*For the calculator to function: 
● Write the add function which adds two numbers. 
● Write the subtract function which subtracts the first number from the second 
number. 
● Write the multiplication function which multiplies the two numbers. 
● Write the division function which divides the first number with the second entry. 
● Make 0 the default number. That means that it is displayed by default. */
function add(a, b) {
    return a + b;
}
function substract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function division(a, b) {
    if (b === 0) return "Error";
    return a / b;
}

function calculate(a, b, op) {
    if (op === "+") return add(a, b);
    if (op === "-") return substract(a, b);
    if (op === "*") return multiply(a, b);
    if (op === "/") return division(a, b);
}

//  listen for key presses.
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const key = button.dataset.key;

        // When a user hits a number key which is not zero, that number replaces  0(which is the default number) 
          if (!isNaN(key)) {
            if (display.value === "0" || SecondValue) {
                display.value = key;
                SecondValue = false;
            } else {
                display.value += key;
            }
        } 
         //  When a user hits the decimal key, it is also appended to the entries in the same way. 
        if (key === ".") {
            if (!display.value.includes(".")) {
                display.value += ".";
            }
            return;
        } 

        
        // When a user hits an operator key, there will be no change but the operation will be recorded.
        if (["+", "-", "*", "/"].includes(key)) {
            firstValue = parseFloat(display.value);
            operator = key;                                                                       
            SecondValue = true;
            return;
        }

        // There should be a clear key which is represented by CE.  
        if (key === "CE") {
            display.value = "0";
            return;
        }

        /*When a user hits equal after entering two sets of numbers and there is a 
saved operator, the will get the result of the two numbers based on the 
pressed operator. */ 
        if (key === "enter") {
            if (operator && firstValue !== null) {
                const Num2 = parseFloat(display.value);
                const result = calculate(firstValue, Num2, operator);
                display.value = result;
            }
            return;
        }

       

    
       
    });
}); 

   
    



          
