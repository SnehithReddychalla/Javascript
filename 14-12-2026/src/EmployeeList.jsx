import React from "react";

function EmployeeList() {

  const employees = [
    { id: 1, name: "Rahul", role: "Developer" },
    { id: 2, name: "Priya", role: "Designer" },
    { id: 3, name: "Arjun", role: "Tester" },
    { id: 4, name: "Sneha", role: "Manager" }
  ];

  return (
    <div>
      <h2>Employee List</h2>

      {employees.map((employee) => (
        <div key={employee.id}>
          <h3>{employee.name}</h3>
          <p>{employee.role}</p>
        </div>
      ))}
    </div>
  );
}

export default EmployeeList;