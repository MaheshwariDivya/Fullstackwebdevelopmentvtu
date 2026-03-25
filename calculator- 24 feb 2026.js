const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question("Enter first number: ", (num1) => {
    readline.question("Enter second number: ", (num2) => {
        readline.question("Enter operation (+, -, *, /): ", (op) => {

            num1 = parseFloat(num1);
            num2 = parseFloat(num2);

            let result;

            if (op === "+") result = num1 + num2;
            else if (op === "-") result = num1 - num2;
            else if (op === "*") result = num1 * num2;
            else if (op === "/") result = num1 / num2;
            else console.log("Invalid operation");

            if (result !== undefined) {
                console.log("Result:", result);
            }

            readline.close();
        });
    });
});