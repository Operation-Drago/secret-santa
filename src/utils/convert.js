const path = require("path");
const { convertXLSXtoCSV } = require("./XLSXtoCSV");

const employeesXLSX = path.join(__dirname, "../data/employees.xlsx");
const lastYearXLSX = path.join(__dirname, "../data/last_year.xlsx");

const employeesCSV = path.join(__dirname, "../data/employees.csv");
const lastYearCSV = path.join(__dirname, "../data/last_year.csv");

convertXLSXtoCSV(employeesXLSX, employeesCSV);
convertXLSXtoCSV(lastYearXLSX, lastYearCSV);
