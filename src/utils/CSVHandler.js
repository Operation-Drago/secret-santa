const fs = require("fs");
const csv = require("csv-parser");

function readCSV(filePath) {
  return new Promise((resolve, reject) => {
    const results = [];
    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (row) => results.push(row))
      .on("end", () => resolve(results))
      .on("error", (err) => reject(err));
  });
}

function writeCSV(filePath, data) {
  const headers = Object.keys(data[0]).join(",") + "\n";
  const rows = data.map(obj => Object.values(obj).join(",")).join("\n");

  fs.writeFileSync(filePath, headers + rows, "utf8");
  console.log(`CSV written to ${filePath}`);
}

module.exports = { readCSV, writeCSV };
