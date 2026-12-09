import React, { useMemo, useState } from "react";

function EmployeeMemo() {

  const [count, setCount] = useState(0);

  const [employees, setEmployees] = useState([
    { id: 1, name: "Rahul", salary: 30000 },
    { id: 2, name: "Priya", salary: 40000 },
    { id: 3, name: "Arun", salary: 50000 }
  ]);

  const totalSalary = useMemo(() => {

    console.log("Calculating Total Salary...");

    return employees.reduce(
      (total, emp) => total + emp.salary,
      0
    );

  }, [employees]);

  return (
    <div>
      <h1>Employee Management</h1>

      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase Counter
      </button>

      <h2>Employee List</h2>

      {employees.map(emp => (
        <div key={emp.id}>
          <p>Name: {emp.name}</p>
          <p>Salary: ₹{emp.salary}</p>
        </div>
      ))}

      <h2>Total Salary: ₹{totalSalary}</h2>

      <button
        onClick={() =>
          setEmployees(prev =>
            prev.map(emp =>
              emp.id === 1
                ? { ...emp, salary: emp.salary + 5000 }
                : emp
            )
          )
        }
      >
        Increase Rahul's Salary
      </button>

    </div>
  );
}

export default EmployeeMemo;