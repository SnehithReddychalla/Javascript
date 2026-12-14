function EmployeeList({ employees, onEdit, onDelete }) {

  return (
    <div>

      <h2>Employee List</h2>

      {employees.map((emp) => (

        <div
          key={emp.id}
          style={{
            border: "1px solid gray",
            padding: "15px",
            margin: "10px"
          }}
        >

          <h3>{emp.name}</h3>

          <p>{emp.email}</p>

          <p>{emp.department}</p>

          <button onClick={() => onEdit(emp)}>
            Edit
          </button>

          <button onClick={() => onDelete(emp)}>
            Delete
          </button>

        </div>

      ))}

    </div>
  );
}

export default EmployeeList;