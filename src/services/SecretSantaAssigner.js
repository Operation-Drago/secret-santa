class SecretSantaAssigner {
  constructor(employees, lastYearAssignments) {
    this.employees = employees;
    this.lastYearAssignments = lastYearAssignments;
  }

  wasAssignedLastYear(giver, receiver) {
    return this.lastYearAssignments.some(
      a => a.Employee_Name === giver && a.Secret_Child_Name === receiver
    );
  }

  assign() {
    const givers = [...this.employees];
    const receivers = [...this.employees];
    const assignments = [];

    if (this.backtrack(givers, receivers, assignments)) {
      return assignments;
    } else {
      throw new Error("No valid assignment found");
    }
  }

  backtrack(givers, receivers, assignments) {
    if (givers.length === 0) {
      return true; // all assigned
    }

    const giver = givers[0];
    for (let i = 0; i < receivers.length; i++) {
      const receiver = receivers[i];

      // skip invalid cases
      if (
        giver.name === receiver.name || // no self
        this.wasAssignedLastYear(giver.name, receiver.name) // no repeat from last year
      ) {
        continue;
      }

      // choose
      assignments.push({
        Employee_Name: giver.name,
        Employee_EmailID: giver.email,
        Secret_Child_Name: receiver.name,
        Secret_Child_EmailID: receiver.email,
      });

      // recurse with reduced sets
      const remainingGivers = givers.slice(1);
      const remainingReceivers = receivers.slice(0, i).concat(receivers.slice(i + 1));

      if (this.backtrack(remainingGivers, remainingReceivers, assignments)) {
        return true;
      }

      // undo choice
      assignments.pop();
    }

    return false; // no valid option for this giver
  }
}

module.exports = SecretSantaAssigner;
