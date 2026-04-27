const fs = require("fs");

fs.writeFileSync("welcome.txt", "Hello Node");
console.log("welcome.txt created successfully");

const data = fs.readFileSync("welcome.txt", "utf8");
console.log("Content of welcome.txt:");
console.log(data);
