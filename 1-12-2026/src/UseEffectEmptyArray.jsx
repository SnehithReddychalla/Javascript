import { useState, useEffect } from "react";

function UseEffectEmptyArray() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Component loaded only once!");
  }, []);

  return (
    <div>
      <h2>useEffect with Empty Array</h2>

      <h3>Count: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default UseEffectEmptyArray;