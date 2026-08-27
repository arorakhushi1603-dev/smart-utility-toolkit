const isEven = require("./modules/isEven");
const logger = require("./modules/logger");

logger.log("Starting custom module demonstration...");

const numbers = [2, 5, 8, 11, 20, 25, 30];

numbers.forEach((number) => {
    if (isEven(number)) {
        logger.log(`${number} is even`);
    } else {
        logger.log(`${number} is odd`);
    }
});

logger.log("Custom module demonstration completed.");