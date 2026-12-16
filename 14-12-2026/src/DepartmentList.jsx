import React from "react";

function DepartmentList() {

  const departments = [
    {
      id: 1,
      name: "IT",
      employees: ["Rahul", "Priya", "Arjun"]
    },
    {
      id: 2,
      name: "HR",
      employees: ["Sneha", "Kiran"]
    },
    {
      id: 3,
      name: "Finance",
      employees: ["Ravi", "Divya"]
    }
  ];

  return (
    <div>
      <h2>Company Departments</h2>

      {departments.map((department) => (
        <div key={department.id}>
          <h3>{department.name}</h3>

          <ul>
            {department.employees.map((employee, index) => (
              <li key={index}>{employee}</li>
            ))}
          </ul>

        </div>
      ))}
    </div>
  );
}

export default DepartmentList;