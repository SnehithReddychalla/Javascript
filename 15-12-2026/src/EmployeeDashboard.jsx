import React, { useEffect, useState } from "react";

function EmployeeDashboard() {

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchEmployees = async () => {

      try {

        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch employees");
        }

        const data = await response.json();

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

  if (employees.length === 0) {
    return <h2>No employees found</h2>;
  }

  return (
    <div>

      <h1>Employee Dashboard</h1>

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

export default EmployeeDashboard;