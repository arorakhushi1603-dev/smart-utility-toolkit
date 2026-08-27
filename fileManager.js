const fs = require("fs");

const fileName = "test.txt";

console.log("================================");
console.log("     FILE MANAGER USING FS");
console.log("================================");


// CREATE FILE
console.log("\n1. Creating File...");

fs.writeFile(fileName, "Hello Node.js\n", (err) => {
    if (err) {
        console.log("Error creating file:", err.message);
        return;
    }

    console.log("File Created Successfully");


    // READ FILE
    console.log("\n2. Reading File...");

    fs.readFile(fileName, "utf8", (err, data) => {
        if (err) {
            console.log("Error reading file:", err.message);
            return;
        }

        console.log("File Content:");
        console.log(data);


        // UPDATE FILE
        console.log("3. Updating File...");

        fs.appendFile(fileName, "Learning FS Module\n", (err) => {
            if (err) {
                console.log("Error updating file:", err.message);
                return;
            }

            console.log("File Updated Successfully");


            // READ UPDATED FILE
            console.log("\nUpdated File Content:");

            fs.readFile(fileName, "utf8", (err, updatedData) => {
                if (err) {
                    console.log("Error reading updated file:", err.message);
                    return;
                }

                console.log(updatedData);


                // DELETE FILE
                console.log("4. Deleting File...");

                fs.unlink(fileName, (err) => {
                    if (err) {
                        console.log("Error deleting file:", err.message);
                        return;
                    }

                    console.log("File Deleted Successfully");
                    console.log("File Manager operation completed successfully.");
console.log("All CRUD operations were performed.");
                });
            });
        });
    });
});