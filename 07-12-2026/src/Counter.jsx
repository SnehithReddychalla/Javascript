import useCounter from "./useCounter";

function Counter() {
  const { count, increment } = useCounter();

  return (
    <>
      <h2>Count: {count}</h2>

      <button onClick={increment}>
        Increment
      </button>
    </>
  );
}

export default Counter;