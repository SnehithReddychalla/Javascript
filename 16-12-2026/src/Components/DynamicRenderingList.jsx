import { useState } from "react";

function DynamicEmployeeList() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Ramesh", role: "React Developer" },
    { id: 2, name: "Suresh", role: "Frontend Developer" }
  ]);

  const [name, setName] = useState("");

  function addEmployee() {
    if (name.trim() === "") {
      alert("Please enter employee name");
      return;
    }

    const newEmployee = {
      id: Date.now(),
      name: name,
      role: "Software Developer"
    };

    setEmployees([...employees, newEmployee]);
    setName("");
  }

  function deleteEmployee(id) {
    setEmployees(
      employees.filter((employee) => employee.id !== id)
    );
  }

  return (
    <div>
      <h2>NYB Infotech - Employee Management</h2>

      <input
        type="text"
        placeholder="Enter employee name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={addEmployee}>Add Employee</button>

      <h3>Employee List</h3>

      {employees.length === 0 ? (
        <p>No employees available.</p>
      ) : (
        employees.map((employee) => (
          <div key={employee.id}>
            <h4>{employee.name}</h4>
            <p>{employee.role}</p>

            <button onClick={() => deleteEmployee(employee.id)}>
              Delete
            </button>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default DynamicEmployeeList;