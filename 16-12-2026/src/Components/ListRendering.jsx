import React from "react";

function ListRendering() {

  const employees = [
    { id: 1, name: "Rahul", role: "Developer" },
    { id: 2, name: "Priya", role: "Tester" },
    { id: 3, name: "Arun", role: "Designer" },
    { id: 4, name: "Sneha", role: "Manager" }
  ];

  return (
    <div>
      <h2>Employee Management System</h2>

      {employees.map((employee) => (
        <div key={employee.id}>
          <h3>{employee.name}</h3>
          <p>Role: {employee.role}</p>
          <hr />
        </div>
      ))}

    </div>
  );
}

export default ListRendering;