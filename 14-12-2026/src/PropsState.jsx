import { useState } from "react";

// Child Component
function Employee({ name, role, salary }) {
  return (
    <div>
      <h3>Employee Details</h3>
      <p>Name: {name}</p>
      <p>Role: {role}</p>
      <p>Salary: {salary}</p>
    </div>
  );
}

// Main Component
function PropsState() {

  // State Destructuring
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Props and State Destructuring</h2>

      {/* Passing Props */}
      <Employee
        name="Rahul"
        role="Developer"
        salary={30000}
      />

      <hr />

      <h3>Counter: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>
    </div>
  );
}

export default PropsState;