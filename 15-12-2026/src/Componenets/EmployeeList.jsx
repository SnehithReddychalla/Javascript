import React, { useEffect, useState } from "react";

import { getEmployees } from "../services/employeeService";

function EmployeeList() {

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchEmployees = async () => {

      try {

        const data = await getEmployees();

        setEmployees(data);

      } catch (err) {

        setError(err.message);

      } finally {

        setLoading(false);

      }
    };

    fetchEmployees();

  }, []);

  if (loading) {
    return <h2>Loading employees...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>

      <h1>Employee Management System</h1>

      {employees.map(employee => (
        <div key={employee.id}>
          <h3>{employee.name}</h3>
          <p>{employee.email}</p>
        </div>
      ))}

    </div>
  );
}

export default EmployeeList;