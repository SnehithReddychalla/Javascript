import React, { useState } from "react";
import PureEmployee from "./PureEmployee";

function PureDemo() {

  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Pure Component Example</h2>

      <button onClick={() => setCount(count + 1)}>
        Update Parent: {count}
      </button>

      <PureEmployee
        name="Rahul"
        department="IT"
      />
    </div>
  );
}

export default PureDemo;