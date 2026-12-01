// Assembles src/page.html + src/core.js + src/tests.js into index.html
const fs = require("fs");
const read = f => fs.readFileSync(__dirname + "/src/" + f, "utf8");
const html = read("page.html")
  .replace("/*@CORE@*/", () => read("core.js"))
  .replace("/*@TESTS@*/", () => read("tests.js"));
fs.writeFileSync(__dirname + "/index.html", html);
console.log("Built index.html");
