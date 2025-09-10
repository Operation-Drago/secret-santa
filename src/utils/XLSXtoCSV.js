const XLSX = require("xlsx");
const fs = require("fs");
const path = require("path");

function convertXLSXtoCSV(inputPath, outputPath) {
 
  const workbook = XLSX.readFile(inputPath);

  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const csvData = XLSX.utils.sheet_to_csv(worksheet);

  fs.writeFileSync(outputPath, csvData, "utf8");

  console.log(`Converted: ${path.basename(inputPath)} → ${path.basename(outputPath)}`);
}

module.exports = { convertXLSXtoCSV };
