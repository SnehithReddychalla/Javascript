import React, { useState, useMemo } from "react";

function WithMemo() {

  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(10);

  const square = useMemo(() => {

    console.log("Calculating square...");

    let result = 0;

    for (let i = 0; i < 100000000; i++) {
      result = number * number;
    }

    return result;

  }, [number]);

  return (
    <div>
      <h2>With useMemo</h2>

      <h3>Counter: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increase Counter
      </button>

      <h3>Number: {number}</h3>

      <button onClick={() => setNumber(number + 1)}>
        Increase Number
      </button>

      <h3>Square: {square}</h3>
    </div>
  );
}

export default WithMemo;