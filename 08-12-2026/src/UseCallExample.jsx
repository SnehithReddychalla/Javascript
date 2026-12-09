import React, { useState, useCallback } from "react";
import EmployeeCard from "./EmployeeCard";

function UseCallbackExample() {
  const [count, setCount] = useState(0);

  const [employees, setEmployees] = useState([
    { id: 1, name: "Rahul" },
    { id: 2, name: "Priya" },
    { id: 3, name: "Arun" }
  ]);

  const deleteEmployee = useCallback((id) => {
    setEmployees((previous) =>
      previous.filter((emp) => emp.id !== id)
    );
  }, []);

  return (
    <div>
      <h2>useCallback Example</h2>

      <h3>Count: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increase Count
      </button>

      <h3>Employee List</h3>

      {employees.map((emp) => (
        <EmployeeCard
          key={emp.id}
          name={emp.name}
          onDelete={() => deleteEmployee(emp.id)}
        />
      ))}
    </div>
  );
}

export default UseCallbackExample;