import React, { useEffect, useState } from "react";

function EmployeeAPI() {

  const [employees, setEmployees] = useState([]);

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => response.json())
      .then(data => {
        setEmployees(data);
      })
      .catch(error => {
        console.log(error);
      });

  }, []);

  return (
    <div>
      <h2>Employee Dashboard</h2>

      {employees.map(employee => (
        <div key={employee.id}>
          <h3>{employee.name}</h3>
          <p>{employee.email}</p>
          <p>{employee.company.name}</p>
        </div>
      ))}

    </div>
  );
}

export default EmployeeAPI;