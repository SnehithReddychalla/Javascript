import React, { useState, memo } from "react";

// Child component
const Employee = memo(function Employee({ name, salary }) {
  console.log("Employee Component Rendered");

  return (
    <div>
      <h3>Employee Name: {name}</h3>
      <h3>Salary: ₹{salary}</h3>
    </div>
  );
});

// Parent component
function MemoizationExample() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Employee Dashboard</h2>

      <Employee
        name="Rahul"
        salary={30000}
      />

      <h3>Counter: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increase Counter
      </button>
    </div>
  );
}

export default MemoizationExample;