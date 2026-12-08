function EmployeeDashboard() {

  const employees = [
    {
      id: 101,
      name: "Rahul",
      department: "IT",
      salary: 30000
    },
    {
      id: 102,
      name: "Suresh",
      department: "HR",
      salary: 35000
    },
    {
      id: 103,
      name: "Ramesh",
      department: "Finance",
      salary: 40000
    }
  ];

  return (
    <>
      <h1>Employee Dashboard</h1>

      {employees.map((emp) => (
        <React.Fragment key={emp.id}>
          <h3>{emp.name}</h3>
          <p>ID: {emp.id}</p>
          <p>Department: {emp.department}</p>
          <p>Salary: {emp.salary}</p>
          <hr />
        </React.Fragment>
      ))}
    </>
  );
}

export default EmployeeDashboard;