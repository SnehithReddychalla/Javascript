import React, { useState } from "react";

function ReRenderExample() {
  const [count, setCount] = useState(0);

  console.log("Component Rendered");

  return (
    <div>
      <h2>Re-rendering Example</h2>

      <h3>Count: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default ReRenderExample;