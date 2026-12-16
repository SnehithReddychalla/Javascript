import EmployeeCard from "../components/EmployeeCard";

function Employees() {
  const employees = [
    { id: 1, name: "Rahul", role: "Developer", salary: 30000 },
    { id: 2, name: "Ravi", role: "Tester", salary: 35000 },
    { id: 3, name: "Priya", role: "Designer", salary: 40000 },
    { id: 4, name: "Kiran", role: "Manager", salary: 50000 }
  ];

  return (
    <div>
      <h2>Employee List</h2>

      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          name={employee.name}
          role={employee.role}
          salary={employee.salary}
        />
      ))}
    </div>
  );
}

export default Employees;