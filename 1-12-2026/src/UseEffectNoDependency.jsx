import { useState, useEffect } from "react";

function UseEffectNoDependency() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("useEffect is running");
  });

  return (
    <div>
      <h1>useEffect Without Dependency Array</h1>

      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default UseEffectNoDependency;