import React, { useState } from "react";
import Employee from "./Employee";
function MemoDemo() {

  const [count, setCount] = useState(0);

  console.log("Parent Component Rendered");

  return (
    <div>
      <h1>Employee Dashboard</h1>

      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Update Count
      </button>

      <Employee
        name="Rahul"
        department="IT"
      />
    </div>
  );
}

export default MemoDemo;