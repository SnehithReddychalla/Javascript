function NestedLists() {
  const departments = [
    {
      id: 1,
      name: "IT",
      employees: [
        { id: 101, name: "Rahul" },
        { id: 102, name: "Ravi" }
      ]
    },
    {
      id: 2,
      name: "HR",
      employees: [
        { id: 201, name: "Priya" },
        { id: 202, name: "Arun" }
      ]
    },
    {
      id: 3,
      name: "Finance",
      employees: [
        { id: 301, name: "Kiran" },
        { id: 302, name: "John" }
      ]
    }
  ];

  return (
    <div>
      <h2>Company Departments</h2>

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

export default NestedLists;