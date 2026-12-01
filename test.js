// Runs the same test cases the page shows in its Test cases tab
const fs = require("fs");
const src = f => fs.readFileSync(__dirname + "/src/" + f, "utf8");
const results = new Function(src("core.js") + "\n" + src("tests.js") + "\nreturn runTests();")();
let failed = 0;
for (const r of results) {
  if (!r.pass) { failed++; console.log(`FAIL  [${r.g}] ${r.name}  expected ${r.expect}, got ${r.got}`); }
}
console.log(`${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
