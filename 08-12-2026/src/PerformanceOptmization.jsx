import React, {
  useState,
  useMemo,
  useCallback,
  memo
} from "react";

// Normal Component
function NormalComponent({ count }) {
  console.log("Normal Component Rendered");

  return <h3>Normal Component: {count}</h3>;
}

// Memo Component
const MemoComponent = memo(function MemoComponent({ count }) {
  console.log("Memo Component Rendered");

  return <h3>Memo Component: {count}</h3>;
});

// Pure Component example
const PureExample = React.memo(function PureExample({ name }) {
  console.log("Pure Example Rendered");

  return <h3>Hello, {name}</h3>;
});

// Child Component using React.memo
const Child = memo(function Child({ onClick }) {
  console.log("Child Component Rendered");

  return (
    <button onClick={onClick}>
      Click Child
    </button>
  );
});

function PerformanceOptimization() {

  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(1);
  const [name, setName] = useState("React");

  // useMemo example
  const expensiveCalculation = useMemo(() => {
    console.log("Calculation Executed");

    let result = 0;

    for (let i = 0; i < 1000000; i++) {
      result += i;
    }

    return result * number;
  }, [number]);

  // useCallback example
  const handleClick = useCallback(() => {
    console.log("Child Button Clicked");
  }, []);

  return (
    <div>
      <h1>React Performance Optimization</h1>

      <hr />

      <h2>1. Normal Component</h2>

      <NormalComponent count={count} />

      <hr />

      <h2>2. React.memo()</h2>

      <MemoComponent count={count} />

      <hr />

      <h2>3. Pure Component</h2>

      <PureExample name={name} />

      <button onClick={() => setName("Developer")}>
        Change Name
      </button>

      <hr />

      <h2>4. useMemo()</h2>

      <p>Calculation Result: {expensiveCalculation}</p>

      <button onClick={() => setNumber(number + 1)}>
        Change Number
      </button>

      <hr />

      <h2>5. useCallback()</h2>

      <Child onClick={handleClick} />

      <hr />

      <h2>6. State Update</h2>

      <h3>Count: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

    </div>
  );
}

export default PerformanceOptimization;