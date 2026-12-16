function DepartmentList({ departments }) {
  return (
    <div>
      {departments.map((department) => (
        <div key={department.id}>
          <h3>{department.name}</h3>

          <ul>
            {department.employees.map((employee) => (
              <li key={employee.id}>
                {employee.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default DepartmentList;