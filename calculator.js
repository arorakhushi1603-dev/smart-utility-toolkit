console.log("Smart Utility Toolkit - Calculator");

const args = process.argv.slice(2);

const operation = args[0];
const num1 = Number(args[1]);
const num2 = Number(args[2]);

console.log("Starting Calculator...");

if (!operation || Number.isNaN(num1) || Number.isNaN(num2)) {
    console.log("Invalid input.");
    console.log("Usage: node calculator.js <operation> <number1> <number2>");
    console.log("Operations: add, subtract, multiply, divide");
    process.exit(1);
}

let result;

switch (operation.toLowerCase()) {
    case "add":
        result = num1 + num2;
        break;

    case "subtract":
        result = num1 - num2;
        break;

    case "multiply":
        result = num1 * num2;
        break;

    case "divide":
        if (num2 === 0) {
            console.log("Error: Cannot divide by zero.");
            process.exit(1);
        }

        result = num1 / num2;
        break;

    default:
        console.log("Invalid operation.");
        console.log("Use: add, subtract, multiply, divide");
        process.exit(1);
}

console.log(`Operation: ${operation}`);
console.log(`Number 1: ${num1}`);
console.log(`Number 2: ${num2}`);
console.log(`Result: ${result}`);