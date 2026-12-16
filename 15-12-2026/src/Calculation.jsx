import React, { useMemo, useState } from "react";

function Calculation() {
  const [number, setNumber] = useState(1);
  const [count, setCount] = useState(0);

  const result = useMemo(() => {
    console.log("Calculating...");
    return number * 100;
  }, [number]);

  return (
    <div>
      <h2>useMemo Example</h2>

      <h3>Number: {number}</h3>
      <h3>Result: {result}</h3>

      <button onClick={() => setNumber(number + 1)}>
        Change Number
      </button>

      <hr />

      <h3>Count: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increment Count
      </button>
    </div>
  );
}

export default Calculation;