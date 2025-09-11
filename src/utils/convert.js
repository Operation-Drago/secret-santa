const path = require("path");
const { convertXLSXtoCSV } = require("./XLSXtoCSV");

const employeesXLSX = path.resolve(__dirname, "../../data/employees.xlsx");
const lastYearXLSX = path.resolve(__dirname, "../../data/last_year.xlsx");


const employeesCSV = path.resolve(__dirname, "../../data/employees.xlsx");
const lastYearCSV = path.resolve(__dirname, "../../data/last_year.xlsx");


convertXLSXtoCSV(employeesXLSX, employeesCSV);
convertXLSXtoCSV(lastYearXLSX, lastYearCSV);
