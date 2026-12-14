function Employee() {

  function deleteEmployee(id) {
    alert("Employee ID: " + id);
  }

  return (
    <div>
      <button onClick={() => deleteEmployee(101)}>
        Delete Employee
      </button>
    </div>
  );
}

export default Employee;