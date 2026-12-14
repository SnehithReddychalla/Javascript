function EmployeeActions() {

  function deleteEmployee(id) {
    alert("Employee ID " + id + " Deleted");
  }

  return (
    <div>
      <h2>Employee Management</h2>

      <button onClick={() => deleteEmployee(101)}>
        Delete Employee
      </button>

      <button onClick={() => deleteEmployee(102)}>
        Delete Another Employee
      </button>

    </div>
  );
}

export default EmployeeActions;