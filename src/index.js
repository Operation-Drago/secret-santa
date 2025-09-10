const path = require("path");
const { readCSV, writeCSV } = require("./utils/CSVHandler");
const Employee = require("./models/Employee");
const SecretSantaAssigner = require("./services/SecretSantaAssigner");

(async () => {
  const employeesPath = path.join(__dirname, "../data/employees.csv");
  const lastYearPath = path.join(__dirname, "../data/last_year.csv");
  const outputPath = path.join(__dirname, "../output/assignments.csv");

  const employeesData = await readCSV(employeesPath);
  const lastYearData = await readCSV(lastYearPath);


  const employees = employeesData.map(
    row => new Employee(row.Employee_Name, row.Employee_EmailID)
  );

  const assigner = new SecretSantaAssigner(employees, lastYearData);

  try {
    const assignments = assigner.assign();

    console.log("Secret Santa Assignments:");
    console.table(assignments);

    writeCSV(outputPath, assignments);
  } catch (err) {
    console.error(err.message);
  }
})();
