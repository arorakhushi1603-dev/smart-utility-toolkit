const crypto = require("crypto");
console.log("================================");
console.log("       RANDOM DICE GENERATOR");
console.log("================================");
console.log("Generating 5 secure random dice rolls...");
// Function to generate one dice roll
function rollDice() {
    return crypto.randomInt(1, 7);
}


// Generate 5 dice rolls
for (let i = 1; i <= 5; i++) {
    const result = rollDice();

    console.log(`Dice Roll ${i}: ${result}`);
}

console.log("Dice rolling completed.");