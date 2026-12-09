import React, { useState } from "react";

function WithoutMemo() {

  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(10);

  function calculateSquare(num) {
    console.log("Calculating square...");

    let result = 0;

    for (let i = 0; i < 100000000; i++) {
      result = num * num;
    }

    return result;
  }

  const square = calculateSquare(number);

  return (
    <div>
      <h2>Without useMemo</h2>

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

export default WithoutMemo;