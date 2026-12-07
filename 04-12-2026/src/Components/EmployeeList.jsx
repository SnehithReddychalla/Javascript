function EmployeeList({ employees }) {
  return (
    <div>
      <h2>Employee List</h2>

      {employees.length === 0 ? (
        <p>No employees found</p>
      ) : (
        employees.map((employee) => (
          <div key={employee.id}>
            <h3>{employee.name}</h3>
            <p>{employee.email}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default EmployeeList;