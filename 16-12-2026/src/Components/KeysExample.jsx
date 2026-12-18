import React from "react";

function KeysExample() {

  const employees = [
    { id: 101, name: "Rahul", role: "Developer" },
    { id: 102, name: "Priya", role: "Tester" },
    { id: 103, name: "Arun", role: "Designer" },
    { id: 104, name: "Sneha", role: "Manager" }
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

export default KeysExample;