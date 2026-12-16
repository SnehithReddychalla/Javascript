function Child({ name }) {

  console.log("Child component rendered");

  return (
    <div>
      <h2>Hello {name}</h2>
    </div>
  );
}

export default Child;