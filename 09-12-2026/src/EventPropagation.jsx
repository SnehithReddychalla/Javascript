function EventPropagation() {

  return (
    <div
      onClick={() => alert("Parent Clicked")}
      style={{
        padding: "30px",
        backgroundColor: "lightblue"
      }}
    >

      <h2>Parent Component</h2>

      <button
        onClick={() => alert("Child Clicked")}
      >
        Click Me
      </button>

    </div>
  );
}

export default EventPropagation;