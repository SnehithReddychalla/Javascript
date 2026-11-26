import { useEmployees } from "../Context/EmployeeContext";
function EmployeeData() {
  const { state, fetchEmployees } = useEmployees();

  if (state.loading) {
    return <h3>Loading employees...</h3>;
  }

  if (state.error) {
    return (
      <div>
        <h3>{state.error}</h3>

        <button onClick={fetchEmployees}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2>Employee List</h2>

      <h3>Total Employees: {state.employees.length}</h3>

      <button onClick={fetchEmployees}>
        Refresh
      </button>

      {state.employees.map((employee) => (
        <div key={employee.id}>
          <h3>{employee.name}</h3>
          <p>{employee.email}</p>
          <p>{employee.company.name}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default EmployeeData;