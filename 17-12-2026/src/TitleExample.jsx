import React, { useState, useEffect } from "react";

function TitleExample() {

  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = 'Count: ${count}';
  }, [count]);

  return (
    <div>
      <h2>useEffect Example</h2>

      <h3>Count: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default TitleExample;