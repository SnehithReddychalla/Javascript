function FunctionReference() {

  function handleClick() {
    alert("Employee Added Successfully!");
  }

  return (
    <div>
      <h2>Employee Management</h2>

      <button onClick={handleClick}>
        Add Employee
      </button>
    </div>
  );
}

export default FunctionReference;