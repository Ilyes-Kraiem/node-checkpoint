const fs = require("fs");
fs.writeFileSync("welcome.txt", "Hello Node", "utf8");
fs.readFile("welcome.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err);
    return;
  }
  console.log("File content:", data);
});