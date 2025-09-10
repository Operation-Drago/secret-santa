const SecretSantaAssigner = require('../src/services/SecretSantaAssigner');

describe("Secret Santa Assignments", () => {
  let employees, lastYearAssignments, assigner, assignments;

  beforeAll(() => {
    employees = [
      { name: "Alice", email: "alice@acme.com" },
      { name: "Bob", email: "bob@acme.com" },
      { name: "Charlie", email: "charlie@acme.com" }
    ];

    lastYearAssignments = [
      { Employee_Name: "Alice", Secret_Child_Name: "Bob" },
      { Employee_Name: "Bob", Secret_Child_Name: "Charlie" },
      { Employee_Name: "Charlie", Secret_Child_Name: "Alice" }
    ];

    assigner = new SecretSantaAssigner(employees, lastYearAssignments);
    assignments = assigner.assign();
  });

  test("Each employee gets exactly one secret child", () => {
    expect(assignments.length).toBe(employees.length);
  });

  test("No employee is assigned themselves", () => {
    assignments.forEach(a => {
      expect(a.Employee_Name).not.toBe(a.Secret_Child_Name);
    });
  });

  test("No employee repeats last year's secret child", () => {
    assignments.forEach(a => {
      const lastYear = lastYearAssignments.find(l => l.Employee_Name === a.Employee_Name);
      expect(a.Secret_Child_Name).not.toBe(lastYear.Secret_Child_Name);
    });
  });

  test("All secret children are unique", () => {
    const childNames = assignments.map(a => a.Secret_Child_Name);
    const uniqueChildren = new Set(childNames);
    expect(uniqueChildren.size).toBe(employees.length);
  });
});
